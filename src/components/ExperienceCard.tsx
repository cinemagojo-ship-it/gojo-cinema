"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { AutoImageSlider, SliderImage } from "./AutoImageSlider";
import { ExperienceItem } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function ExperienceCard({
  experience,
  whatsappNumber,
  index = 0,
}: {
  experience: ExperienceItem;
  whatsappNumber: string;
  index?: number;
}) {
  const whatsapp = buildWhatsAppUrl(
    whatsappNumber,
    `Hi Gojo Cinema! I am interested in booking the "${experience.title}" experience. Please share the available slots and customisation options.`
  );

  const seen = new Set<string>();
  const sliderImages: SliderImage[] = [];
  for (const img of [
    { src: experience.cardImage, alt: experience.title },
    ...experience.galleryImages.map((g) => ({ src: g.src, alt: g.alt })),
  ]) {
    if (img.src && !seen.has(img.src)) {
      seen.add(img.src);
      sliderImages.push(img);
    }
  }

  return (
    <motion.article
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.08, 0.3) }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-crimson/40 hover:shadow-card-hover"
    >
      <Link
        href={`/experiences/${experience.slug}`}
        className="relative aspect-[4/3] overflow-hidden bg-blush"
      >
        <AutoImageSlider
          images={sliderImages}
          aspectClass="h-full w-full"
          roundedClass="rounded-none"
          intervalMs={3200 + index * 350}
          interactive={false}
          showArrows={false}
          showDots
        />
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
        <span className="pointer-events-none absolute left-4 top-4 z-20 rounded-full bg-white/95 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-crimson shadow-sm backdrop-blur-sm">
          {experience.tagline}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-ink transition-colors group-hover:text-crimson">
            <Link href={`/experiences/${experience.slug}`}>
              {experience.title}
            </Link>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slatecopy">
            {experience.shortDescription}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <Link
            href={`/experiences/${experience.slug}`}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-crimson transition-colors hover:text-crimson-dark"
          >
            Explore More
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <a
            href={whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp enquiry for ${experience.title}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </motion.article>
  );
}
