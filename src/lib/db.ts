import { promises as fs } from "fs";
import path from "path";
import { DEFAULT_DATABASE } from "./default-data";
import { saveBookingsWorkbook } from "./excel";
import {
  BookingEnquiry,
  ContactInfo,
  EnquiryStatus,
  ExperienceItem,
  ExperienceSlug,
  GalleryItem,
  SiteDatabase,
  TestimonialItem,
} from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "gojo-db.json");

let writeQueue: Promise<unknown> = Promise.resolve();

async function ensureDbFile(): Promise<SiteDatabase> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<SiteDatabase>;
    return {
      experiences:
        parsed.experiences && parsed.experiences.length > 0
          ? parsed.experiences
          : DEFAULT_DATABASE.experiences,
      gallery:
        parsed.gallery && parsed.gallery.length > 0
          ? parsed.gallery
          : DEFAULT_DATABASE.gallery,
      testimonials:
        parsed.testimonials && parsed.testimonials.length > 0
          ? parsed.testimonials
          : DEFAULT_DATABASE.testimonials,
      contact: parsed.contact
        ? { ...DEFAULT_DATABASE.contact, ...parsed.contact }
        : DEFAULT_DATABASE.contact,
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    await fs.writeFile(DB_PATH, JSON.stringify(DEFAULT_DATABASE, null, 2), "utf-8");
    return structuredClone(DEFAULT_DATABASE);
  }
}

async function withDbLock<T>(fn: (db: SiteDatabase) => Promise<{ db: SiteDatabase; result: T }>): Promise<T> {
  const next = writeQueue.then(async () => {
    const current = await ensureDbFile();
    const { db, result } = await fn(current);
    const tmpPath = `${DB_PATH}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(db, null, 2), "utf-8");
    await fs.rename(tmpPath, DB_PATH);
    return result;
  });
  writeQueue = next.catch(() => undefined);
  return next;
}

export async function readDatabase(): Promise<SiteDatabase> {
  return ensureDbFile();
}

export async function getPublicSiteData() {
  const db = await ensureDbFile();
  return {
    experiences: db.experiences,
    gallery: db.gallery,
    testimonials: db.testimonials,
    contact: db.contact,
  };
}

export async function getExperienceBySlug(slug: string): Promise<ExperienceItem | undefined> {
  const db = await ensureDbFile();
  return db.experiences.find((item) => item.slug === slug);
}

export async function createEnquiry(
  input: Omit<
    BookingEnquiry,
    "id" | "referenceCode" | "status" | "notes" | "createdAt" | "updatedAt"
  >
): Promise<BookingEnquiry> {
  const now = new Date().toISOString();
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const enquiry: BookingEnquiry = {
    ...input,
    id: crypto.randomUUID(),
    referenceCode: `GOJO-${new Date().getFullYear().toString().slice(-2)}${randomDigits}`,
    status: "New",
    notes: "",
    createdAt: now,
    updatedAt: now,
  };

  await withDbLock(async (db) => {
    db.enquiries.unshift(enquiry);
    await saveBookingsWorkbook(db.enquiries);
    return { db, result: enquiry };
  });

  // Optional Supabase sync when configured
  await syncEnquiryToSupabase(enquiry);

  return enquiry;
}

export async function updateEnquiry(
  id: string,
  patch: {
    status?: EnquiryStatus;
    notes?: string;
    emailNotificationStatus?: BookingEnquiry["emailNotificationStatus"];
  }
): Promise<BookingEnquiry | null> {
  return withDbLock(async (db) => {
    const idx = db.enquiries.findIndex((item) => item.id === id);
    if (idx === -1) return { db, result: null };
    db.enquiries[idx] = {
      ...db.enquiries[idx],
      ...(patch.status ? { status: patch.status } : {}),
      ...(typeof patch.notes === "string" ? { notes: patch.notes } : {}),
      ...(patch.emailNotificationStatus
        ? { emailNotificationStatus: patch.emailNotificationStatus }
        : {}),
      updatedAt: new Date().toISOString(),
    };
    await saveBookingsWorkbook(db.enquiries);
    return { db, result: db.enquiries[idx] };
  });
}

export async function updateContactInfo(contact: ContactInfo): Promise<ContactInfo> {
  return withDbLock(async (db) => {
    db.contact = { ...db.contact, ...contact };
    return { db, result: db.contact };
  });
}

export async function updateExperience(
  slug: ExperienceSlug,
  patch: Partial<ExperienceItem>
): Promise<ExperienceItem | null> {
  return withDbLock(async (db) => {
    const idx = db.experiences.findIndex((item) => item.slug === slug);
    if (idx === -1) return { db, result: null };
    db.experiences[idx] = {
      ...db.experiences[idx],
      ...patch,
      slug,
    };
    return { db, result: db.experiences[idx] };
  });
}

export async function addGalleryItem(
  item: Omit<GalleryItem, "id" | "createdAt">
): Promise<GalleryItem> {
  const newItem: GalleryItem = {
    ...item,
    id: `gal-${crypto.randomUUID().slice(0, 8)}`,
    createdAt: new Date().toISOString(),
  };
  return withDbLock(async (db) => {
    db.gallery.unshift(newItem);
    return { db, result: newItem };
  });
}

export async function deleteGalleryItem(id: string): Promise<boolean> {
  return withDbLock(async (db) => {
    const before = db.gallery.length;
    db.gallery = db.gallery.filter((g) => g.id !== id);
    return { db, result: db.gallery.length < before };
  });
}

export async function addTestimonial(
  item: Omit<TestimonialItem, "id" | "createdAt">
): Promise<TestimonialItem> {
  const created: TestimonialItem = {
    ...item,
    id: `test-${crypto.randomUUID().slice(0, 8)}`,
    createdAt: new Date().toISOString(),
  };
  return withDbLock(async (db) => {
    db.testimonials.unshift(created);
    return { db, result: created };
  });
}

export async function updateTestimonial(
  id: string,
  patch: Partial<TestimonialItem>
): Promise<TestimonialItem | null> {
  return withDbLock(async (db) => {
    const idx = db.testimonials.findIndex((t) => t.id === id);
    if (idx === -1) return { db, result: null };
    db.testimonials[idx] = { ...db.testimonials[idx], ...patch, id };
    return { db, result: db.testimonials[idx] };
  });
}

export async function deleteTestimonial(id: string): Promise<boolean> {
  return withDbLock(async (db) => {
    const before = db.testimonials.length;
    db.testimonials = db.testimonials.filter((t) => t.id !== id);
    return { db, result: db.testimonials.length < before };
  });
}

async function syncEnquiryToSupabase(enquiry: BookingEnquiry): Promise<void> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) return;

  try {
    await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/booking_enquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        id: enquiry.id,
        reference_code: enquiry.referenceCode,
        full_name: enquiry.fullName,
        mobile_number: enquiry.mobileNumber,
        email_address: enquiry.emailAddress || null,
        experience: enquiry.experience,
        preferred_date: enquiry.preferredDate,
        preferred_time: enquiry.preferredTime,
        number_of_guests: enquiry.numberOfGuests,
        special_requirements: enquiry.specialRequirements,
        status: enquiry.status,
        created_at: enquiry.createdAt,
      }),
    });
  } catch (err) {
    console.error("[Supabase Sync Error]", err);
  }
}
