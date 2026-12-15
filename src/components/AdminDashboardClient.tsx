"use client";

import {
  Calendar,
  CheckCircle2,
  Eye,
  FileSpreadsheet,
  ImagePlus,
  Inbox,
  LogOut,
  MessageSquareQuote,
  Phone,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { BrandLogo } from "./BrandLogo";
import {
  BookingEnquiry,
  ContactInfo,
  EnquiryStatus,
  ExperienceItem,
  GalleryCategory,
  GalleryItem,
  SiteDatabase,
  TestimonialItem,
} from "@/lib/types";

type AdminTab =
  | "enquiries"
  | "gallery"
  | "experiences"
  | "testimonials"
  | "contact";

const ENQUIRY_STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "Confirmed",
  "Completed",
  "Cancelled",
];

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  New: "border-crimson/30 bg-crimson-soft text-crimson",
  Contacted: "border-cobalt/30 bg-cobalt-soft text-cobalt",
  Confirmed: "border-emerald-300 bg-emerald-50 text-emerald-700",
  Completed: "border-slate-300 bg-slate-100 text-ink",
  Cancelled: "border-red-300 bg-red-50 text-red-700",
};

const GALLERY_CATEGORIES: GalleryCategory[] = [
  "Our Theatre",
  "Movie Experiences",
  "Birthday Celebrations",
  "Kitty Parties",
  "Food & Dining",
  "Special Celebrations",
];

export function AdminDashboardClient({
  initialData,
}: {
  initialData: SiteDatabase;
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("enquiries");
  const [toast, setToast] = useState("");

  // Enquiries state
  const [enquiries, setEnquiries] = useState<BookingEnquiry[]>(
    initialData.enquiries
  );
  const [expFilter, setExpFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] =
    useState<BookingEnquiry | null>(null);
  const [notesDraft, setNotesDraft] = useState("");

  // Gallery state
  const [gallery, setGallery] = useState<GalleryItem[]>(initialData.gallery);
  const [galTitle, setGalTitle] = useState("");
  const [galCategory, setGalCategory] =
    useState<GalleryCategory>("Our Theatre");
  const [galUrl, setGalUrl] = useState("");
  const [galAlt, setGalAlt] = useState("");
  const [uploading, setUploading] = useState(false);

  // Experiences state
  const [experiences, setExperiences] = useState<ExperienceItem[]>(
    initialData.experiences
  );
  const [selectedExpSlug, setSelectedExpSlug] = useState(
    initialData.experiences[0]?.slug || "private-movie"
  );
  const currentExp = useMemo(
    () => experiences.find((e) => e.slug === selectedExpSlug) || experiences[0],
    [experiences, selectedExpSlug]
  );

  // Testimonials state
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(
    initialData.testimonials
  );
  const [testGuest, setTestGuest] = useState("");
  const [testOccasion, setTestOccasion] = useState("");
  const [testQuote, setTestQuote] = useState("");
  const [testPlaceholder, setTestPlaceholder] = useState(false);

  // Contact state
  const [contact, setContact] = useState<ContactInfo>(initialData.contact);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      if (expFilter && item.experience !== expFilter) return false;
      if (dateFilter && item.preferredDate !== dateFilter) return false;
      if (statusFilter && item.status !== statusFilter) return false;
      return true;
    });
  }, [enquiries, expFilter, dateFilter, statusFilter]);

  async function handleUpdateEnquiry(
    id: string,
    patch: { status?: EnquiryStatus; notes?: string }
  ) {
    const res = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    const data = await res.json();
    if (res.ok && data.enquiry) {
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? data.enquiry : item))
      );
      if (selectedEnquiry?.id === id) {
        setSelectedEnquiry(data.enquiry);
      }
      notify("Enquiry updated.");
    }
  }

  async function handleImageUpload(file: File) {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.imageUrl) {
        setGalUrl(data.imageUrl);
        notify("Image uploaded. Enter title and save to gallery.");
      } else {
        notify(data.error || "Upload failed.");
      }
    } finally {
      setUploading(false);
    }
  }

  async function handleAddGallery(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "addGallery",
        title: galTitle,
        category: galCategory,
        imageUrl: galUrl,
        alt: galAlt || galTitle,
      }),
    });
    const data = await res.json();
    if (res.ok && data.item) {
      setGallery((prev) => [data.item, ...prev]);
      setGalTitle("");
      setGalUrl("");
      setGalAlt("");
      notify("Gallery image added.");
    }
  }

  async function handleDeleteGallery(id: string) {
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "deleteGallery", id }),
    });
    if (res.ok) {
      setGallery((prev) => prev.filter((item) => item.id !== id));
      notify("Gallery item removed.");
    }
  }

  async function handleSaveExperience(e: FormEvent) {
    e.preventDefault();
    if (!currentExp) return;
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "updateExperience",
        slug: currentExp.slug,
        patch: {
          title: currentExp.title,
          tagline: currentExp.tagline,
          heroTitle: currentExp.heroTitle,
          shortDescription: currentExp.shortDescription,
          detailedDescription: currentExp.detailedDescription,
          idealFor: currentExp.idealFor,
          suggestedDuration: currentExp.suggestedDuration,
          customisationOptions: currentExp.customisationOptions,
        },
      }),
    });
    if (res.ok) {
      notify("Experience details saved.");
    }
  }

  async function handleAddTestimonial(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "addTestimonial",
        guestName: testGuest,
        occasion: testOccasion,
        quote: testQuote,
        isPlaceholder: testPlaceholder,
      }),
    });
    const data = await res.json();
    if (res.ok && data.item) {
      setTestimonials((prev) => [data.item, ...prev]);
      setTestGuest("");
      setTestOccasion("");
      setTestQuote("");
      setTestPlaceholder(false);
      notify("Testimonial added.");
    }
  }

  async function handleDeleteTestimonial(id: string) {
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "deleteTestimonial", id }),
    });
    if (res.ok) {
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
      notify("Testimonial deleted.");
    }
  }

  async function handleSaveContact(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "updateContact", contact }),
    });
    if (res.ok) {
      notify("Contact information updated across the website.");
    }
  }

  const experienceNames = useMemo(
    () => Array.from(new Set(experiences.map((e) => e.bookingLabel))),
    [experiences]
  );

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Top Bar */}
      <header className="border-b border-slate-200 bg-white px-5 py-3.5 shadow-sm sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <BrandLogo href="/admin" size="sm" />

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-full border border-slate-200 bg-canvas px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              View Live Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full bg-crimson px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-crimson-dark"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-5 top-20 z-50 flex items-center gap-2 rounded-full border border-emerald-300 bg-white px-5 py-3 text-xs font-semibold text-ink shadow-card">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {toast}
        </div>
      )}

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {/* Stats Summary */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slatecopy">
              Total Enquiries
            </span>
            <p className="mt-2 font-serif text-3xl font-bold text-ink">
              {enquiries.length}
            </p>
          </div>
          <div className="rounded-2xl border border-crimson/20 bg-blush/60 p-5 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-crimson">
              New Enquiries
            </span>
            <p className="mt-2 font-serif text-3xl font-bold text-crimson">
              {enquiries.filter((e) => e.status === "New").length}
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700">
              Confirmed Bookings
            </span>
            <p className="mt-2 font-serif text-3xl font-bold text-emerald-700">
              {enquiries.filter((e) => e.status === "Confirmed").length}
            </p>
          </div>
          <div className="rounded-2xl border border-cobalt/20 bg-skysoft/70 p-5 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cobalt">
              Gallery Photos
            </span>
            <p className="mt-2 font-serif text-3xl font-bold text-cobalt">
              {gallery.length}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {[
            { id: "enquiries", label: "Booking Enquiries", icon: Inbox },
            { id: "gallery", label: "Gallery Images", icon: ImagePlus },
            { id: "experiences", label: "Experiences", icon: Sparkles },
            {
              id: "testimonials",
              label: "Testimonials",
              icon: MessageSquareQuote,
            },
            { id: "contact", label: "Contact Details", icon: Phone },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "border-crimson bg-crimson text-white shadow-crimson-glow"
                    : "border-slate-200 bg-white text-slatecopy hover:border-crimson/40 hover:text-crimson"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: BOOKING ENQUIRIES */}
        {activeTab === "enquiries" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-end gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-slatecopy">
                  Filter by Experience
                </label>
                <select
                  value={expFilter}
                  onChange={(e) => setExpFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-canvas px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                >
                  <option value="">All Experiences</option>
                  {experienceNames.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-slatecopy">
                  Filter by Booking Date
                </label>
                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-canvas px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-slatecopy">
                  Filter by Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-canvas px-3.5 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                >
                  <option value="">All Statuses</option>
                  {ENQUIRY_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {(expFilter || dateFilter || statusFilter) && (
                <button
                  type="button"
                  onClick={() => {
                    setExpFilter("");
                    setDateFilter("");
                    setStatusFilter("");
                  }}
                  className="rounded-full border border-crimson/30 bg-blush px-4 py-2 text-xs font-bold uppercase tracking-wider text-crimson hover:bg-crimson hover:text-white"
                >
                  Clear Filters
                </button>
              )}

              <a
                href="/api/admin/enquiries/export"
                className="ml-auto inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-50 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white"
              >
                <FileSpreadsheet className="h-4 w-4" />
                Export Excel (.xlsx)
              </a>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center text-sm text-slatecopy">
                No booking enquiries match the current filter.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full min-w-[820px] text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-[0.16em] text-cobalt">
                    <tr>
                      <th className="px-5 py-4">Reference</th>
                      <th className="px-5 py-4">Guest</th>
                      <th className="px-5 py-4">Experience</th>
                      <th className="px-5 py-4">Date &amp; Time</th>
                      <th className="px-5 py-4">Guests</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredEnquiries.map((enq) => (
                      <tr
                        key={enq.id}
                        className="transition-colors hover:bg-blush/30"
                      >
                        <td className="px-5 py-4 font-mono text-xs font-bold text-crimson">
                          {enq.referenceCode}
                        </td>
                        <td className="px-5 py-4">
                          <div className="font-semibold text-ink">
                            {enq.fullName}
                          </div>
                          <div className="text-xs text-slatecopy">
                            {enq.mobileNumber}
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="font-medium text-ink">
                            {enq.experience}
                          </div>
                          {enq.preferredSpace && (
                            <div className="text-xs font-semibold text-cobalt">
                              {enq.preferredSpace}
                            </div>
                          )}
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-1.5 font-medium text-ink">
                            <Calendar className="h-3.5 w-3.5 text-cobalt" />
                            {enq.preferredDate}
                          </div>
                          <div className="text-xs text-slatecopy">
                            {enq.preferredTime}
                          </div>
                        </td>
                        <td className="px-5 py-4 font-medium text-ink">
                          {enq.numberOfGuests}
                        </td>
                        <td className="px-5 py-4">
                          <select
                            value={enq.status}
                            onChange={(e) =>
                              handleUpdateEnquiry(enq.id, {
                                status: e.target.value as EnquiryStatus,
                              })
                            }
                            className={`rounded-full border px-3 py-1 text-xs font-semibold focus:outline-none ${STATUS_BADGE[enq.status]}`}
                          >
                            {ENQUIRY_STATUSES.map((st) => (
                              <option
                                key={st}
                                value={st}
                                className="bg-white text-ink"
                              >
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedEnquiry(enq);
                              setNotesDraft(enq.notes || "");
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full border border-cobalt/30 bg-skysoft px-3.5 py-1.5 text-xs font-semibold text-cobalt hover:bg-cobalt hover:text-white"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: GALLERY MANAGEMENT */}
        {activeTab === "gallery" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddGallery}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-4"
            >
              <h2 className="font-serif text-2xl font-bold text-ink">
                Add Gallery Photo
              </h2>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={galTitle}
                  onChange={(e) => setGalTitle(e.target.value)}
                  placeholder="e.g. Candlelit Birthday Table"
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Category *
                </label>
                <select
                  value={galCategory}
                  onChange={(e) =>
                    setGalCategory(e.target.value as GalleryCategory)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                >
                  {GALLERY_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Upload Image File
                </label>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-crimson/40 bg-blush/50 px-4 py-3 text-xs font-bold uppercase tracking-wider text-crimson hover:bg-blush">
                  <Upload className="h-4 w-4" />
                  {uploading ? "Uploading..." : "Choose JPG / PNG / WebP"}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleImageUpload(f);
                    }}
                  />
                </label>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Or Image URL *
                </label>
                <input
                  type="text"
                  required
                  value={galUrl}
                  onChange={(e) => setGalUrl(e.target.value)}
                  placeholder="/uploads/... or https://..."
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Alt Text (SEO)
                </label>
                <input
                  type="text"
                  value={galAlt}
                  onChange={(e) => setGalAlt(e.target.value)}
                  placeholder="Describe the photograph"
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-crimson py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-crimson-dark"
              >
                Add to Gallery
              </button>
            </form>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.alt}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="flex items-center justify-between p-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-cobalt">
                        {item.category}
                      </span>
                      <h3 className="font-serif text-base font-semibold text-ink">
                        {item.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteGallery(item.id)}
                      aria-label={`Delete ${item.title}`}
                      className="rounded-xl border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: EXPERIENCES EDITOR */}
        {activeTab === "experiences" && currentExp && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-4">
              {experiences.map((exp) => (
                <button
                  key={exp.slug}
                  type="button"
                  onClick={() => setSelectedExpSlug(exp.slug)}
                  className={`block w-full rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                    exp.slug === currentExp.slug
                      ? "border-crimson bg-blush/70 text-crimson shadow-sm"
                      : "border-slate-200 bg-white text-ink hover:border-crimson/40"
                  }`}
                >
                  <span className="block font-serif text-lg font-semibold">
                    {exp.title}
                  </span>
                  <span className="text-xs text-slatecopy">/{exp.slug}</span>
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSaveExperience}
              className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-8"
            >
              <h2 className="font-serif text-2xl font-bold text-ink">
                Edit: {currentExp.title}
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                    Title
                  </label>
                  <input
                    type="text"
                    value={currentExp.title}
                    onChange={(e) =>
                      setExperiences((prev) =>
                        prev.map((item) =>
                          item.slug === currentExp.slug
                            ? { ...item, title: e.target.value }
                            : item
                        )
                      )
                    }
                    className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={currentExp.tagline}
                    onChange={(e) =>
                      setExperiences((prev) =>
                        prev.map((item) =>
                          item.slug === currentExp.slug
                            ? { ...item, tagline: e.target.value }
                            : item
                        )
                      )
                    }
                    className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Hero Headline
                </label>
                <input
                  type="text"
                  value={currentExp.heroTitle}
                  onChange={(e) =>
                    setExperiences((prev) =>
                      prev.map((item) =>
                        item.slug === currentExp.slug
                          ? { ...item, heroTitle: e.target.value }
                          : item
                      )
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Card Short Description
                </label>
                <textarea
                  rows={2}
                  value={currentExp.shortDescription}
                  onChange={(e) =>
                    setExperiences((prev) =>
                      prev.map((item) =>
                        item.slug === currentExp.slug
                          ? { ...item, shortDescription: e.target.value }
                          : item
                      )
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Detailed Page Paragraphs (one paragraph per blank line)
                </label>
                <textarea
                  rows={5}
                  value={currentExp.detailedDescription.join("\n\n")}
                  onChange={(e) =>
                    setExperiences((prev) =>
                      prev.map((item) =>
                        item.slug === currentExp.slug
                          ? {
                              ...item,
                              detailedDescription: e.target.value
                                .split(/\n\s*\n/)
                                .filter(Boolean),
                            }
                          : item
                      )
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                    Ideal For
                  </label>
                  <input
                    type="text"
                    value={currentExp.idealFor}
                    onChange={(e) =>
                      setExperiences((prev) =>
                        prev.map((item) =>
                          item.slug === currentExp.slug
                            ? { ...item, idealFor: e.target.value }
                            : item
                        )
                      )
                    }
                    className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                    Suggested Duration
                  </label>
                  <input
                    type="text"
                    value={currentExp.suggestedDuration}
                    onChange={(e) =>
                      setExperiences((prev) =>
                        prev.map((item) =>
                          item.slug === currentExp.slug
                            ? { ...item, suggestedDuration: e.target.value }
                            : item
                        )
                      )
                    }
                    className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="rounded-full bg-crimson px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-crimson-dark"
              >
                Save Experience Changes
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: TESTIMONIALS */}
        {activeTab === "testimonials" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddTestimonial}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-4"
            >
              <h2 className="font-serif text-2xl font-bold text-ink">
                Add Testimonial
              </h2>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Guest Name *
                </label>
                <input
                  type="text"
                  required
                  value={testGuest}
                  onChange={(e) => setTestGuest(e.target.value)}
                  placeholder="Guest name"
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Occasion
                </label>
                <input
                  type="text"
                  value={testOccasion}
                  onChange={(e) => setTestOccasion(e.target.value)}
                  placeholder="e.g. Birthday Celebration"
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Quote *
                </label>
                <textarea
                  rows={4}
                  required
                  value={testQuote}
                  onChange={(e) => setTestQuote(e.target.value)}
                  placeholder="Genuine guest feedback..."
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-slatecopy">
                <input
                  type="checkbox"
                  checked={testPlaceholder}
                  onChange={(e) => setTestPlaceholder(e.target.checked)}
                />
                Mark as sample placeholder
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-crimson py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-crimson-dark"
              >
                Add Testimonial
              </button>
            </form>

            <div className="space-y-4 lg:col-span-8">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div>
                    <p className="font-serif text-lg text-ink">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <p className="mt-3 text-sm font-bold text-crimson">
                      {t.guestName}
                    </p>
                    <p className="text-xs font-medium text-cobalt">
                      {t.occasion}
                      {t.isPlaceholder ? " · Placeholder" : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteTestimonial(t.id)}
                    aria-label="Delete testimonial"
                    className="rounded-xl border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: CONTACT DETAILS */}
        {activeTab === "contact" && (
          <form
            onSubmit={handleSaveContact}
            className="max-w-3xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div>
              <h2 className="font-serif text-2xl font-bold text-ink">
                Business Contact &amp; Social Details
              </h2>
              <p className="mt-1 text-xs text-slatecopy">
                Updating these fields updates the Footer, Contact Page, and
                WhatsApp enquiry links across the entire site.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={contact.phone}
                  onChange={(e) =>
                    setContact({ ...contact, phone: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  WhatsApp Number (with country code, e.g. 9198XXXXXXXX)
                </label>
                <input
                  type="text"
                  value={contact.whatsappNumber}
                  onChange={(e) =>
                    setContact({ ...contact, whatsappNumber: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Email Address
                </label>
                <input
                  type="text"
                  value={contact.email}
                  onChange={(e) =>
                    setContact({ ...contact, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  City / Neighbourhood (for SEO)
                </label>
                <input
                  type="text"
                  value={contact.cityRegion}
                  onChange={(e) =>
                    setContact({ ...contact, cityRegion: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                Full Venue Address
              </label>
              <input
                type="text"
                value={contact.address}
                onChange={(e) =>
                  setContact({ ...contact, address: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                Operating Hours
              </label>
              <input
                type="text"
                value={contact.hours}
                onChange={(e) =>
                  setContact({ ...contact, hours: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Instagram URL
                </label>
                <input
                  type="url"
                  value={contact.instagramUrl}
                  onChange={(e) =>
                    setContact({ ...contact, instagramUrl: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Facebook URL
                </label>
                <input
                  type="url"
                  value={contact.facebookUrl}
                  onChange={(e) =>
                    setContact({ ...contact, facebookUrl: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="rounded-full bg-crimson px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-crimson-dark"
            >
              Save Contact Details
            </button>
          </form>
        )}
      </div>

      {/* Customer Detail Modal */}
      {selectedEnquiry && (
        <div
          onClick={() => setSelectedEnquiry(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="font-mono text-xs font-bold text-crimson">
                  {selectedEnquiry.referenceCode}
                </span>
                <h3 className="mt-1 font-serif text-2xl font-bold text-ink">
                  {selectedEnquiry.fullName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="rounded-full border border-slate-200 p-1.5 text-slatecopy hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slatecopy">Mobile</span>
                <span className="font-medium text-ink">
                  {selectedEnquiry.mobileNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slatecopy">Email</span>
                <span className="font-medium text-ink">
                  {selectedEnquiry.emailAddress || "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slatecopy">Theatre / Hall</span>
                <span className="font-semibold text-cobalt">
                  {selectedEnquiry.preferredSpace || "Any Available Space"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slatecopy">Experience</span>
                <span className="font-semibold text-crimson">
                  {selectedEnquiry.experience}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slatecopy">Date &amp; Time</span>
                <span className="font-medium text-ink">
                  {selectedEnquiry.preferredDate} ·{" "}
                  {selectedEnquiry.preferredTime}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slatecopy">Guests</span>
                <span className="font-medium text-ink">
                  {selectedEnquiry.numberOfGuests}
                </span>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <span className="block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Special Requirements
                </span>
                <p className="mt-1.5 rounded-xl bg-canvas p-3 text-ink">
                  {selectedEnquiry.specialRequirements || "None specified"}
                </p>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slatecopy">
                  Internal Notes
                </label>
                <textarea
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Add callback notes, package quote, or confirmation details..."
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <select
                value={selectedEnquiry.status}
                onChange={(e) =>
                  handleUpdateEnquiry(selectedEnquiry.id, {
                    status: e.target.value as EnquiryStatus,
                  })
                }
                className="rounded-xl border border-crimson/30 bg-blush px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-crimson focus:outline-none"
              >
                {ENQUIRY_STATUSES.map((st) => (
                  <option key={st} value={st} className="bg-white text-ink">
                    {st}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() =>
                  handleUpdateEnquiry(selectedEnquiry.id, { notes: notesDraft })
                }
                className="rounded-full bg-crimson px-6 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-crimson-dark"
              >
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
