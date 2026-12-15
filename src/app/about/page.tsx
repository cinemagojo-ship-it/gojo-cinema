import type { Metadata } from "next";
import { ArrowRight, Film, HeartHandshake, Sparkles, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { AutoImageSlider } from "@/components/AutoImageSlider";
import { Reveal } from "@/components/MotionPrimitives";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us | The Story Behind Gojo Cinema",
  description:
    "Discover the vision behind Gojo Cinema: bringing together private screenings, gourmet dining, and bespoke celebrations in an intimate atmosphere.",
  path: "/about",
});

const PILLARS = [
  {
    icon: Film,
    title: "Cinema Without Crowds",
    text: "An entire screening room reserved solely for your company—free from distractions, fixed schedules, and crowded aisles.",
    accent: "bg-crimson-soft text-crimson",
  },
  {
    icon: UtensilsCrossed,
    title: "Hospitality & Dining Together",
    text: "Delicious food, crafted mocktails, and warm table service seamlessly paired with your screening or celebration.",
    accent: "bg-cobalt-soft text-cobalt",
  },
  {
    icon: Sparkles,
    title: "Every Occasion Personalised",
    text: "From understated movie nights to styled birthday and anniversary surprises, every detail reflects your moment.",
    accent: "bg-violetbrand-soft text-violetbrand",
  },
  {
    icon: HeartHandshake,
    title: "Warm, Comfortable Ambience",
    text: "Plush seating, acoustic intimacy, and inviting hospitality designed to make guests feel immediately at home.",
    accent: "bg-amberwarm-soft text-amber-700",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-canvas pt-24 text-ink">
      {/* Header */}
      <section className="border-b border-slate-100 bg-gradient-to-br from-[#FFFDF9] via-[#FFF1F4] to-[#EFF6FF] py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-crimson">
            Our Philosophy
          </p>
          <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
            THE STORY BEHIND <span className="text-crimson">GOJO CINEMA</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slatecopy sm:text-lg">
            More than movies. Gojo Cinema was imagined as a vibrant, welcoming
            sanctuary where entertainment, culinary warmth, and meaningful
            personal celebrations come together in complete privacy.
          </p>
        </div>
      </section>

      {/* Split Story & Ambience Showcase */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="space-y-6 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-cobalt">
              Your Moments. Your Cinema. Your Experience.
            </p>
            <h2 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
              Crafted Around Togetherness &amp; Privacy
            </h2>
            <p className="text-base leading-relaxed text-slatecopy">
              Too often, celebrating a milestone means choosing between a noisy
              public restaurant or a rigid multiplex screening where you barely
              get to share a word. Gojo Cinema bridges that divide by offering a
              boutique private space built for both cinema lovers and joyful
              hosts.
            </p>
            <p className="text-base leading-relaxed text-slatecopy">
              Whether you arrive for a quiet date night, a surprise birthday
              reveal, a lively kitty party afternoon, or an intimate family
              dinner, our suites pair plush comfort, large-format projection,
              and attentive hospitality—giving you the freedom to celebrate at
              your own rhythm.
            </p>
            <div className="pt-2">
              <Link
                href="/experiences"
                className="inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-crimson-glow transition-colors hover:bg-crimson-dark"
              >
                EXPLORE EXPERIENCES
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border-2 border-white bg-white shadow-card sm:col-span-2">
              <AutoImageSlider
                aspectClass="aspect-[16/9]"
                roundedClass="rounded-none"
                intervalMs={3200}
                images={[
                  {
                    src: "/images/hero-theatre.jpg",
                    alt: "Gojo Cinema private screening suite with burgundy recliners and starry ceiling",
                  },
                  {
                    src: "/images/gal-cloud-suite.jpg",
                    alt: "Blue velvet private cinema suite with illuminated cloud ceiling",
                  },
                  {
                    src: "/images/exp-private-movie.jpg",
                    alt: "Plush burgundy velvet recliners under starry ceiling",
                  },
                ]}
              />
            </div>
            <div className="overflow-hidden rounded-2xl border-2 border-white bg-white shadow-card">
              <AutoImageSlider
                aspectClass="aspect-[4/3]"
                roundedClass="rounded-none"
                intervalMs={3600}
                showArrows={false}
                images={[
                  {
                    src: "/images/intro-lounge.jpg",
                    alt: "Gojo Cinema private velvet sofa lounge with mural and projector",
                  },
                  {
                    src: "/images/gal-reception-lounge.jpg",
                    alt: "Gojo Cinema welcoming reception lounge",
                  },
                  {
                    src: "/images/exp-kitty-party.jpg",
                    alt: "Private lounge group gathering with chilled drinks",
                  },
                ]}
              />
            </div>
            <div className="overflow-hidden rounded-2xl border-2 border-white bg-white shadow-card">
              <AutoImageSlider
                aspectClass="aspect-[4/3]"
                roundedClass="rounded-none"
                intervalMs={4000}
                showArrows={false}
                images={[
                  {
                    src: "/images/exp-anniversary.jpg",
                    alt: "Gojo Cinema anniversary celebration setup with rose petals and balloons",
                  },
                  {
                    src: "/images/exp-birthday.jpg",
                    alt: "Family birthday celebration inside Gojo Cinema suite",
                  },
                  {
                    src: "/images/gal-couple-celebration.jpg",
                    alt: "Couple celebrating with red roses in private suite",
                  },
                ]}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="border-t border-slate-100 bg-skysoft/50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-crimson">
              What Defines Us
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-ink sm:text-4xl">
              Cinema, Dining &amp; Celebrations Under One Roof
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal
                  key={pillar.title}
                  delay={idx * 0.07}
                  className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm"
                >
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl ${pillar.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slatecopy">
                    {pillar.text}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-100 bg-gradient-to-r from-[#FFF1F4] via-white to-[#EFF6FF] py-16 text-center lg:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
            Ready to Plan Your Private Celebration?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slatecopy">
            Share your occasion and preferred date with our team to check suite
            availability and custom options.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-full bg-crimson px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-crimson-glow transition-colors hover:bg-crimson-dark"
            >
              BOOK YOUR EXPERIENCE
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-cobalt/30 bg-white px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-cobalt transition-colors hover:bg-cobalt hover:text-white"
            >
              CONTACT US
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
