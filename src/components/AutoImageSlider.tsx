"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export interface SliderImage {
  src: string;
  alt: string;
  caption?: string;
}

export function AutoImageSlider({
  images,
  aspectClass = "aspect-[4/3]",
  intervalMs = 3400,
  showArrows = true,
  showDots = true,
  showCaption = false,
  roundedClass = "rounded-2xl",
  interactive = true,
  className = "",
}: {
  images: SliderImage[];
  aspectClass?: string;
  intervalMs?: number;
  showArrows?: boolean;
  showDots?: boolean;
  showCaption?: boolean;
  roundedClass?: string;
  interactive?: boolean;
  className?: string;
}) {
  const safeImages = images.length > 0 ? images : [];
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.2 });

  useEffect(() => {
    setIndex(0);
  }, [safeImages.length]);

  useEffect(() => {
    if (safeImages.length <= 1 || paused || !isInView) return;
    const id = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % safeImages.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [safeImages.length, intervalMs, paused, isInView]);

  if (safeImages.length === 0) return null;

  const active = safeImages[index % safeImages.length];

  // Positive direction = slides left -> right across the frame
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "-100%" : "100%",
    }),
    center: {
      x: "0%",
    },
    exit: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
    }),
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`group relative overflow-hidden bg-slate-900 ${aspectClass} ${roundedClass} ${className}`}
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.img
          key={`${active.src}-${index}`}
          src={active.src}
          alt={active.alt}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
          loading="lazy"
        />
      </AnimatePresence>

      {showCaption && active.caption && (
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent p-4 ${
            showDots && safeImages.length > 1 ? "pb-8" : "pb-4"
          }`}
        >
          <p className="font-serif text-sm font-medium text-white sm:text-base">
            {active.caption}
          </p>
        </div>
      )}

      {interactive && showArrows && safeImages.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setDirection(-1);
              setIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
            }}
            aria-label="Previous slide"
            className="absolute left-2.5 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-ink opacity-0 shadow-sm backdrop-blur-sm transition-all hover:bg-crimson hover:text-white group-hover:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setDirection(1);
              setIndex((prev) => (prev + 1) % safeImages.length);
            }}
            aria-label="Next slide"
            className="absolute right-2.5 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-ink opacity-0 shadow-sm backdrop-blur-sm transition-all hover:bg-crimson hover:text-white group-hover:opacity-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      )}

      {showDots && safeImages.length > 1 && (
        <div className="absolute bottom-2.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-ink/45 px-2.5 py-1 backdrop-blur-sm">
          {safeImages.map((img, i) =>
            interactive ? (
              <button
                key={img.src + i}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setDirection(i >= index ? 1 : -1);
                  setIndex(i);
                }}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-5 bg-white" : "w-1.5 bg-white/55 hover:bg-white"
                }`}
              />
            ) : (
              <span
                key={img.src + i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-5 bg-white" : "w-1.5 bg-white/55"
                }`}
              />
            )
          )}
        </div>
      )}
    </div>
  );
}
