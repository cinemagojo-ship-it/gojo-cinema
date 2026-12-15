"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AutoImageSlider } from "./AutoImageSlider";
import { BookingEnquiryForm } from "./BookingEnquiryForm";
import { Reveal } from "./MotionPrimitives";
import { ContactInfo, ExperienceItem } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const SLUG_THEMES: Record<
  string,
  {
    badge: string;
    heroBg: string;
    accentPanel: string;
    galleryLayout: "cinema" | "editorial" | "triptych";
  }
> = {
  "private-movie": {
    badge: "Exclusive Screening Suite",
    heroBg: "from-[#FFFDF9] via-[#EFF6FF] to-[#FFF1F4]",
    accentPanel: "border-cobalt/20 bg-skysoft/60",
    galleryLayout: "cinema",
  },
  "birthday-celebration": {
    badge: "Bespoke Birthday Venue",
    heroBg: "from-[#FFFDF9] via-[#FFF1F4] to-[#FEF3C7]/60",
    accentPanel: "border-crimson/20 bg-blush/60",
    galleryLayout: "editorial",
  },
  "kitty-party": {
    badge: "Private Group Soirée",
    heroBg: "from-[#FFFDF9] via-[#F5F3FF] to-[#FFF1F4]",
    accentPanel: "border-violetbrand/20 bg-lilac/70",
    galleryLayout: "triptych",
  },
  "private-dining": {
    badge: "Intimate Culinary Suite",
    heroBg: "from-[#FFFDF9] via-[#FEF3C7]/45 to-[#FFF1F4]",
    accentPanel: "border-amber-300/40 bg-amberwarm-soft/50",
    galleryLayout: "editorial",
  },
  anniversary: {
    badge: "Romantic Sanctuary",
    heroBg: "from-[#FFFDF9] via-[#FFF1F4] to-[#F5F3FF]",
    accentPanel: "border-crimson/25 bg-blush/65",
    galleryLayout: "cinema",
  },
  "private-parties": {
    badge: "Private Event Lounge",
    heroBg: "from-[#FFFDF9] via-[#EFF6FF] to-[#F5F3FF]",
    accentPanel: "border-cobalt/20 bg-skysoft/70",
    galleryLayout: "triptych",
  },
};

export function ExperienceDetailView({
  experience,
  otherExperiences,
  contact,
}: {
  experience: ExperienceItem;
  otherExperiences: ExperienceItem[];
  contact: ContactInfo;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const theme = SLUG_THEMES[experience.slug] || SLUG_THEMES["private-movie"];

  const whatsapp = buildWhatsAppUrl(
    contact.whatsappNumber,
    `Hi Gojo Cinema! I am interested in booking the "${experience.title}" experience. Please share the available packages and slots.`
  );

  return (
    <div className="bg-canvas text-ink">
      {/* Light Editorial Split Hero */}
      <section
        className={`bg-gradient-to-br pb-16 pt-28 sm:pt-36 lg:pb-24 ${theme.heroBg}`}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-crimson/25 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-crimson shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              {theme.badge} · {experience.tagline}
            </span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-ink sm:text-5xl">
              {experience.heroTitle}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slatecopy sm:text-lg">
              {experience.shortDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#book-experience"
                className="inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-crimson-glow transition-all hover:bg-crimson-dark"
              >
                BOOK THIS EXPERIENCE
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-white px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 shadow-sm transition-colors hover:bg-emerald-600 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WHATSAPP ENQUIRY
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-2xl">
              <AutoImageSlider
                aspectClass="aspect-[4/3]"
                roundedClass="rounded-none"
                intervalMs={3400}
                images={[
                  { src: experience.heroImage, alt: experience.title },
                  ...experience.galleryImages
                    .filter((g) => g.src !== experience.heroImage)
                    .map((g) => ({ src: g.src, alt: g.alt })),
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Story + Quick Info */}
      <section className="border-t border-slate-100 bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-crimson">
              The Experience
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-ink sm:text-4xl">
              {experience.title}
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-slatecopy">
              {experience.detailedDescription.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className={`rounded-3xl border p-7 sm:p-8 ${theme.accentPanel}`}>
              <h3 className="font-serif text-2xl font-semibold text-ink">
                Suite Overview
              </h3>
              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5 border-b border-slate-200/70 pb-4">
                  <Users className="mt-0.5 h-5 w-5 shrink-0 text-crimson" />
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                      Ideal For
                    </span>
                    <p className="mt-1 text-ink/90">{experience.idealFor}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 border-b border-slate-200/70 pb-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" />
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-cobalt">
                      Suggested Slot Duration
                    </span>
                    <p className="mt-1 text-ink/90">
                      {experience.suggestedDuration}
                    </p>
                  </div>
                </div>
                <div className="pt-1">
                  <a
                    href={whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-emerald-700 shadow-sm transition-colors hover:bg-emerald-600 hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Ask Packages on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery Showcase */}
      <section className="border-t border-slate-100 bg-skysoft/45 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt">
              Visual Atmosphere
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
              Inside Your Private Setting
            </h2>
          </Reveal>

          <div
            className={`grid gap-5 ${
              theme.galleryLayout === "cinema"
                ? "lg:grid-cols-12"
                : "md:grid-cols-3"
            }`}
          >
            {experience.galleryImages.map((img, idx) => {
              const rotated = [
                ...experience.galleryImages.slice(idx),
                ...experience.galleryImages.slice(0, idx),
              ];
              const spanClass =
                theme.galleryLayout === "cinema"
                  ? idx === 0
                    ? "lg:col-span-8 aspect-[16/10]"
                    : "lg:col-span-4 aspect-[4/3] lg:aspect-auto"
                  : "aspect-[4/3]";
              return (
                <motion.figure
                  key={img.caption + idx}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`group relative overflow-hidden rounded-2xl border-2 border-white bg-white shadow-card ${spanClass}`}
                >
                  <AutoImageSlider
                    images={rotated}
                    aspectClass="h-full w-full"
                    roundedClass="rounded-none"
                    intervalMs={3200 + idx * 450}
                    showArrows={false}
                    showDots={false}
                    showCaption
                  />
                </motion.figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Highlights & Customisation Options */}
      <section className="border-t border-slate-100 bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-crimson">
                Highlights &amp; Facilities
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
                Crafted for Comfort &amp; Privacy
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {experience.highlights.map((item, idx) => (
                <Reveal
                  key={item.title}
                  delay={idx * 0.06}
                  className="rounded-2xl border border-slate-200/80 bg-canvas p-6 shadow-sm"
                >
                  <h3 className="font-serif text-xl font-semibold text-crimson">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slatecopy">
                    {item.detail}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="h-full rounded-3xl border border-crimson/20 bg-blush/50 p-7 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-crimson">
                Tailor Every Detail
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">
                Available Customisations
              </h3>
              <ul className="mt-6 space-y-4">
                {experience.customisationOptions.map((opt) => (
                  <li key={opt} className="flex items-start gap-3 text-sm text-ink/90">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-crimson text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-crimson/15 pt-6">
                <a
                  href="#book-experience"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-crimson px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-crimson-glow transition-colors hover:bg-crimson-dark"
                >
                  ENQUIRE &amp; CUSTOMISE
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-slate-100 bg-lilac/55 py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt">
              Good to Know
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="space-y-3">
            {experience.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:text-crimson"
                  >
                    <span className="font-serif text-lg font-semibold text-ink">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-crimson transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slatecopy">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Direct Booking Enquiry Form */}
      <section
        id="book-experience"
        className="border-t border-slate-100 bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <BookingEnquiryForm defaultExperience={experience.bookingLabel} />
        </div>
      </section>

      {/* Explore Other Experiences */}
      <section className="border-t border-slate-100 bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
              Explore Other Experiences
            </h2>
            <Link
              href="/experiences"
              className="text-xs font-bold uppercase tracking-[0.18em] text-crimson hover:text-crimson-dark"
            >
              View All
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {otherExperiences.slice(0, 3).map((item) => (
              <Link
                key={item.slug}
                href={`/experiences/${item.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-crimson/40 hover:shadow-card"
              >
                <img
                  src={item.cardImage}
                  alt={item.title}
                  className="h-20 w-24 shrink-0 rounded-xl object-cover"
                  loading="lazy"
                />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-cobalt">
                    {item.tagline}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-ink transition-colors group-hover:text-crimson">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
