import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  addGalleryItem,
  addTestimonial,
  deleteGalleryItem,
  deleteTestimonial,
  readDatabase,
  updateContactInfo,
  updateExperience,
  updateTestimonial,
} from "@/lib/db";
import { ExperienceSlug, GalleryCategory } from "@/lib/types";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = await readDatabase();
  return NextResponse.json(db);
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const action = String(body.action || "");

    if (action === "updateContact") {
      const contact = await updateContactInfo(body.contact);
      return NextResponse.json({ ok: true, contact });
    }

    if (action === "updateExperience") {
      const slug = body.slug as ExperienceSlug;
      const updated = await updateExperience(slug, body.patch || {});
      if (!updated) {
        return NextResponse.json({ error: "Experience not found." }, { status: 404 });
      }
      return NextResponse.json({ ok: true, experience: updated });
    }

    if (action === "addGallery") {
      const title = String(body.title || "").trim();
      const imageUrl = String(body.imageUrl || "").trim();
      const category = body.category as GalleryCategory;
      const alt = String(body.alt || title).trim();
      if (!title || !imageUrl || !category) {
        return NextResponse.json(
          { error: "Title, category, and image URL are required." },
          { status: 400 }
        );
      }
      const item = await addGalleryItem({
        title,
        imageUrl,
        category,
        alt,
        featured: Boolean(body.featured),
      });
      return NextResponse.json({ ok: true, item });
    }

    if (action === "deleteGallery") {
      const deleted = await deleteGalleryItem(String(body.id || ""));
      return NextResponse.json({ ok: deleted });
    }

    if (action === "addTestimonial") {
      const guestName = String(body.guestName || "").trim();
      const occasion = String(body.occasion || "").trim();
      const quote = String(body.quote || "").trim();
      if (!guestName || !quote) {
        return NextResponse.json(
          { error: "Guest name and quote are required." },
          { status: 400 }
        );
      }
      const item = await addTestimonial({
        guestName,
        occasion: occasion || "Private Celebration",
        quote,
        isPlaceholder: Boolean(body.isPlaceholder),
      });
      return NextResponse.json({ ok: true, item });
    }

    if (action === "updateTestimonial") {
      const updated = await updateTestimonial(String(body.id || ""), body.patch || {});
      if (!updated) {
        return NextResponse.json({ error: "Testimonial not found." }, { status: 404 });
      }
      return NextResponse.json({ ok: true, item: updated });
    }

    if (action === "deleteTestimonial") {
      const deleted = await deleteTestimonial(String(body.id || ""));
      return NextResponse.json({ ok: deleted });
    }

    return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
  } catch (err) {
    console.error("[POST /api/admin/content Error]", err);
    return NextResponse.json({ error: "Failed to update content." }, { status: 500 });
  }
}
