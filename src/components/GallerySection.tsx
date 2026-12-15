"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { GalleryCategory, GalleryItem } from "@/lib/types";

const CATEGORIES: ("All" | GalleryCategory)[] = [
  "All",
  "Our Theatre",
  "Movie Experiences",
  "Birthday Celebrations",
  "Kitty Parties",
  "Food & Dining",
  "Special Celebrations",
];

export function GallerySection({
  items,
  showHeading = true,
}: {
  items: GalleryItem[];
  showHeading?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<"All" | GalleryCategory>(
    "All"
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [cols, setCols] = useState(4);
  const [paused, setPaused] = useState(false);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  const N = filtered.length;
  const shouldSlide = N > cols;
  const [pos, setPos] = useState(N);
  const [instant, setInstant] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(trackRef, { amount: 0.15 });

  useEffect(() => {
    const updateCols = () => {
      if (window.innerWidth >= 1024) setCols(4);
      else if (window.innerWidth >= 640) setCols(2);
      else setCols(1);
    };
    updateCols();
    window.addEventListener("resize", updateCols);
    return () => window.removeEventListener("resize", updateCols);
  }, []);

  useEffect(() => {
    setInstant(true);
    setPos(N);
  }, [N, activeCategory]);

  useEffect(() => {
    if (instant) {
      const id = window.requestAnimationFrame(() => setInstant(false));
      return () => window.cancelAnimationFrame(id);
    }
  }, [instant]);

  // Automatically slide right when scrolled into view
  useEffect(() => {
    if (!shouldSlide || paused || !isInView || lightboxIndex !== null) return;
    const id = window.setInterval(() => {
      setPos((p) => p - 1);
    }, 3000);
    return () => window.clearInterval(id);
  }, [shouldSlide, paused, isInView, lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filtered.length]);

  const activeItem =
    lightboxIndex !== null && filtered[lightboxIndex]
      ? filtered[lightboxIndex]
      : null;

  const loopedItems = useMemo(() => {
    if (!shouldSlide) return filtered;
    return [...filtered, ...filtered, ...filtered];
  }, [filtered, shouldSlide]);

  const handleCarouselComplete = () => {
    if (!shouldSlide || N === 0) return;
    if (pos <= 0 || pos >= 2 * N) {
      setInstant(true);
      setPos(N + ((pos % N) + N) % N);
    }
  };

  return (
    <div>
      {showHeading && (
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.26em] text-crimson">
            Curated Moments
          </p>
          <h2 className="font-serif text-3xl font-semibold tracking-wide text-ink sm:text-4xl lg:text-5xl">
            EXPERIENCE GOJO CINEMA
          </h2>
        </div>
      )}

      {/* Category Filter Pills */}
      <div className="mb-10 flex flex-wrap justify-center gap-2.5">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setLightboxIndex(null);
              }}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                isActive
                  ? "border-crimson bg-crimson text-white shadow-crimson-glow"
                  : "border-slate-200 bg-white text-slatecopy hover:border-crimson/40 hover:text-crimson"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Image Carousel / Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center text-sm text-slatecopy">
          No photographs added to this category yet.
        </div>
      ) : !shouldSlide ? (
        <div ref={trackRef} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25) }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-card focus:outline-none focus:ring-2 focus:ring-crimson"
            >
              <img
                src={item.imageUrl}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                <div>
                  <span className="inline-block rounded-full bg-crimson px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                    {item.category}
                  </span>
                  <span className="mt-1.5 block font-serif text-base font-medium text-white">
                    {item.title}
                  </span>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/90 text-crimson shadow-sm transition-transform group-hover:scale-105">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      ) : (
        <div
          ref={trackRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative"
        >
          <div className="overflow-hidden">
            <motion.div
              className="-mx-2.5 flex flex-nowrap"
              animate={{ x: `-${(pos * 100) / cols}%` }}
              transition={
                instant
                  ? { duration: 0 }
                  : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
              }
              onAnimationComplete={handleCarouselComplete}
            >
              {loopedItems.map((item, loopIdx) => {
                const origIdx = loopIdx % N;
                return (
                  <div
                    key={`${item.id}-${loopIdx}`}
                    className="w-full shrink-0 px-2.5 sm:w-1/2 lg:w-1/4"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(origIdx)}
                      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-card focus:outline-none focus:ring-2 focus:ring-crimson"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                        <div>
                          <span className="inline-block rounded-full bg-crimson px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                            {item.category}
                          </span>
                          <span className="mt-1.5 block font-serif text-base font-medium text-white">
                            {item.title}
                          </span>
                        </div>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/90 text-crimson shadow-sm transition-transform group-hover:scale-105">
                          <Expand className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </motion.div>
          </div>

          <button
            type="button"
            onClick={() => setPos((p) => p - 1)}
            aria-label="Slide gallery right"
            className="absolute -left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-ink shadow-md transition-colors hover:border-crimson hover:bg-crimson hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setPos((p) => p + 1)}
            aria-label="Slide gallery left"
            className="absolute -right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-ink shadow-md transition-colors hover:border-crimson hover:bg-crimson hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-ink shadow-md transition-colors hover:bg-crimson hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-slate-100">
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.alt}
                  className="h-full w-full object-contain"
                />
                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filtered.length) % filtered.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-2.5 text-ink shadow-md transition-colors hover:bg-crimson hover:text-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filtered.length)
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-2.5 text-ink shadow-md transition-colors hover:bg-crimson hover:text-white"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-2 border-t border-slate-100 bg-white px-6 py-4 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-crimson">
                    {activeItem.category}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {activeItem.title}
                  </h3>
                </div>
                <span className="text-xs font-semibold text-cobalt">
                  {lightboxIndex + 1} / {filtered.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
