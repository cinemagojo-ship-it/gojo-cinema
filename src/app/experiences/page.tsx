import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ExperienceCard } from "@/components/ExperienceCard";
import { getPublicSiteData } from "@/lib/db";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Experiences | Private Movie Screenings, Dining & Celebrations — Gojo Cinema",
  description:
    "Explore six bespoke private cinema experiences at Gojo Cinema: private movie screenings, birthday celebrations, kitty parties, private dining, anniversaries, and private parties.",
  path: "/experiences",
});

export const dynamic = "force-dynamic";

export default async function ExperiencesPage() {
  const { experiences, contact } = await getPublicSiteData();

  return (
    <div className="bg-canvas pt-24 text-ink">
      <section className="border-b border-slate-100 bg-gradient-to-br from-[#FFFDF9] via-[#EFF6FF] to-[#FFF1F4] py-16 text-center lg:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-crimson">
            Gojo Cinema Experiences
          </p>
          <h1 className="mt-4 font-serif text-4xl font-bold text-ink sm:text-5xl lg:text-6xl">
            DISCOVER YOUR KIND OF{" "}
            <span className="text-crimson">EXPERIENCE</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slatecopy">
            Every suite at Gojo Cinema adapts effortlessly to your occasion—from
            intimate movie nights and romantic dinners to spirited birthday and
            kitty party celebrations.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {experiences.map((exp, idx) => (
              <ExperienceCard
                key={exp.slug}
                experience={exp}
                whatsappNumber={contact.whatsappNumber}
                index={idx}
              />
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-crimson/20 bg-gradient-to-r from-[#FFF1F4] via-white to-[#EFF6FF] p-8 text-center shadow-card sm:p-12">
            <h2 className="font-serif text-3xl font-bold text-ink">
              Not Sure Which Experience Fits Best?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slatecopy">
              Share your occasion, date, and guest count with our hospitality
              team and we will tailor a private screening and dining package for
              you.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-crimson-glow transition-colors hover:bg-crimson-dark"
              >
                BOOK YOUR EXPERIENCE
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-cobalt/30 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-cobalt transition-colors hover:bg-cobalt hover:text-white"
              >
                SPEAK WITH US
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
