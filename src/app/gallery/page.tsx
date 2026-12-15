import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GallerySection } from "@/components/GallerySection";
import { getPublicSiteData } from "@/lib/db";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Gallery | Experience Gojo Cinema Suites & Celebrations",
  description:
    "Browse photos of Gojo Cinema's private theatre suites, movie experiences, birthday celebrations, kitty parties, private dining, and romantic setups.",
  path: "/gallery",
});

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const { gallery } = await getPublicSiteData();

  return (
    <div className="bg-canvas pt-24 text-ink">
      <section className="border-b border-slate-100 bg-gradient-to-br from-[#FFFDF9] via-[#F5F3FF] to-[#FFF1F4] py-16 text-center lg:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-crimson">
            Visual Showcase
          </p>
          <h1 className="mt-4 font-serif text-4xl font-bold text-ink sm:text-5xl lg:text-6xl">
            EXPERIENCE <span className="text-cobalt">GOJO CINEMA</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slatecopy">
            Explore the atmosphere of our private theatre suites, curated
            decorations, intimate dining tables, and celebration gatherings.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <GallerySection items={gallery} showHeading={false} />

          <div className="mt-16 text-center">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-full bg-crimson px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-crimson-glow transition-colors hover:bg-crimson-dark"
            >
              BOOK YOUR EXPERIENCE
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
