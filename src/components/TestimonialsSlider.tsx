"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";
import { TestimonialItem } from "@/lib/types";

export function TestimonialsSlider({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  const [index, setIndex] = useState(0);

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  const current = testimonials[index % testimonials.length];

  const handlePrev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const handleNext = () =>
    setIndex((i) => (i + 1) % testimonials.length);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="relative overflow-hidden rounded-3xl border border-crimson/15 bg-white px-6 py-12 text-center shadow-card sm:px-14 sm:py-16">
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-blush text-crimson">
          <Quote className="h-5 w-5" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <p className="mx-auto max-w-2xl font-serif text-xl leading-relaxed text-ink sm:text-2xl">
              &ldquo;{current.quote}&rdquo;
            </p>
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt">
                {current.occasion}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {testimonials.length > 1 && (
          <div className="mt-9 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-canvas text-ink transition-colors hover:border-crimson hover:bg-crimson hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-7 bg-crimson"
                      : "w-2 bg-slate-300 hover:bg-crimson/50"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-canvas text-ink transition-colors hover:border-crimson hover:bg-crimson hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
