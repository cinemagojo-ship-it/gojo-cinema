"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  CalendarHeart,
  Check,
  ChevronRight,
  Cloud,
  Gamepad2,
  Lock,
  MessageCircle,
  PartyPopper,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  UtensilsCrossed,
} from "lucide-react";
import Link from "next/link";
import { AutoImageSlider } from "./AutoImageSlider";
import { ExperienceCard } from "./ExperienceCard";
import { GallerySection } from "./GallerySection";
import { Reveal } from "./MotionPrimitives";
import { TestimonialsSlider } from "./TestimonialsSlider";
import { VenueMapCard } from "./VenueMapCard";
import {
  ContactInfo,
  ExperienceItem,
  GalleryItem,
  TestimonialItem,
} from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const WHY_CHOOSE_FEATURES = [
  {
    icon: Lock,
    title: "Complete Privacy",
    description: "Enjoy your moments in your own private space.",
    accent: "bg-crimson-soft text-crimson",
  },
  {
    icon: Sparkles,
    title: "Personalised Experiences",
    description: "Celebrate the way you want.",
    accent: "bg-cobalt-soft text-cobalt",
  },
  {
    icon: UtensilsCrossed,
    title: "Entertainment & Dining",
    description: "Enjoy movies and food together.",
    accent: "bg-violetbrand-soft text-violetbrand",
  },
  {
    icon: PartyPopper,
    title: "Perfect for Every Occasion",
    description: "From movie dates to birthday parties.",
    accent: "bg-amberwarm-soft text-amber-700",
  },
  {
    icon: ShieldCheck,
    title: "Comfortable Ambience",
    description: "A beautiful atmosphere for memorable moments.",
    accent: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: CalendarHeart,
    title: "Special Memories",
    description: "Make ordinary days extraordinary.",
    accent: "bg-crimson-soft text-crimson",
  },
];

const INTRO_SLIDER_IMAGES = [
  {
    src: "/images/intro-lounge.jpg",
    alt: "Gojo Cinema private velvet lounge suite with emerald and violet sofas and ceiling projector",
    caption: "Velvet Mural Lounge",
  },
  {
    src: "/images/hero-theatre.jpg",
    alt: "Gojo Cinema private screening suite with plush burgundy recliners and starry ceiling",
    caption: "Signature Screening Suite",
  },
  {
    src: "/images/gal-cloud-suite.jpg",
    alt: "Blue velvet private cinema suite with illuminated cloud ceiling",
    caption: "Cloud-Ceiling Velvet Suite",
  },
  {
    src: "/images/gal-reception-lounge.jpg",
    alt: "Gojo Cinema welcoming reception lounge with chandelier and plush sofa",
    caption: "Reception & Waiting Lounge",
  },
];

const SIGNATURE_SPACES = [
  {
    id: "cloudy-theatre",
    name: "Cloudy Theatre",
    badge: "Theatre 01 · Illuminated Cloud Ceiling",
    icon: Cloud,
    accentBadge: "bg-skysoft text-cobalt border-cobalt/25",
    accentIconBg: "bg-cobalt-soft text-cobalt",
    accentCheck: "bg-cobalt text-white",
    sectionBg: "from-[#CFE4FF] via-[#ECF5FF] to-[#DCEBFF]",
    description:
      "Step beneath a glowing 3D cloud ceiling that shifts from dreamy twilight blue to warm golden ambience. Designed with plush deep-blue velvet seating, warm wall sconces, and a cinema-grade projection screen for intimate screenings and heartfelt celebrations.",
    highlights: [
      "Signature illuminated 3D cloud ceiling with mood lighting",
      "Deep-blue velvet sofa & cushioned lounge seating",
      "Large-format HD projection & warm acoustic sconces",
      "Custom balloon & birthday/couple decor ready",
    ],
    images: [
      {
        src: "/images/gal-cloud-suite.jpg",
        alt: "Cloudy Theatre blue velvet suite with glowing 3D cloud ceiling",
        caption: "Cloudy Theatre — Illuminated Cloud Ceiling",
      },
      {
        src: "/images/gal-blue-birthday.jpg",
        alt: "Cloudy Theatre styled with warm cloud lighting and birthday balloons",
        caption: "Cloudy Theatre — Birthday & Celebration Mode",
      },
    ],
  },
  {
    id: "star-theatre",
    name: "Star Theatre",
    badge: "Theatre 02 · Starry Night-Sky Ceiling",
    icon: Star,
    isDark: true,
    accentBadge: "bg-white/10 border-white/20 backdrop-blur-sm",
    accentIconBg: "bg-amber-400/20 text-amber-300",
    accentCheck: "bg-crimson text-white",
    sectionBg: "from-[#0B1026] via-[#17163B] to-[#2B1033]",
    description:
      "Experience true cinema luxury beneath a twinkling fibre-optic starry ceiling. Sink into plush burgundy velvet recliners surrounded by acoustic suede walls, rainbow architectural sconces, and crisp big-screen projection.",
    highlights: [
      "Fibre-optic starry night-sky ceiling overhead",
      "Plush burgundy velvet recliners for multi-hour comfort",
      "Neon geometric wall accents & ambient prism lighting",
      "Ideal for private movie nights, dates & family surprises",
    ],
    images: [
      {
        src: "/images/hero-theatre.jpg",
        alt: "Star Theatre private suite with burgundy recliners and starry ceiling",
        caption: "Star Theatre — Full Private Screening Suite",
      },
      {
        src: "/images/exp-private-movie.jpg",
        alt: "Star Theatre plush burgundy velvet recliners and rainbow wall lights",
        caption: "Star Theatre — VIP Burgundy Recliners",
      },
      {
        src: "/images/exp-birthday.jpg",
        alt: "Family birthday celebration inside Star Theatre",
        caption: "Star Theatre — Big-Screen Birthday Celebrations",
      },
    ],
  },
  {
    id: "sky-theatre",
    name: "Sky Theatre",
    badge: "Theatre 03 · Illuminated Sky Ceiling",
    icon: Sun,
    accentBadge: "bg-violetbrand-soft text-violetbrand border-violetbrand/25",
    accentIconBg: "bg-violetbrand-soft text-violetbrand",
    accentCheck: "bg-cobalt text-white",
    sectionBg: "from-[#BAE6FD] via-[#E0F2FE] to-[#FEF3C7]/85",
    description:
      "Dine and watch beneath an illuminated blue-sky ceiling framed in cool cobalt cove light. Sky Theatre pairs tiered champagne quilted recliners with cup holders, waveform LED wall lines, RGB prism sconces, and crisp big-screen projection.",
    highlights: [
      "Backlit blue-sky ceiling panel with glowing cobalt cove",
      "3-tier champagne quilted recliners with built-in cup holders",
      "Waveform LED light strips & RGB prism wall accents",
      "Geometric navy-gold carpet & large cinema projection screen",
    ],
    images: [
      {
        src: "/images/sky-theatre-1.jpg",
        alt: "Sky Theatre wide view with backlit blue-sky ceiling, waveform LED walls, and big screen",
        caption: "Sky Theatre — Illuminated Sky Ceiling & Screen",
      },
      {
        src: "/images/sky-theatre-2.jpg",
        alt: "Sky Theatre 3-tier champagne quilted recliners with cup holders and sky ceiling",
        caption: "Sky Theatre — Tiered Quilted Recliners",
      },
      {
        src: "/images/sky-theatre-3.jpg",
        alt: "Sky Theatre seating view beneath blue-sky ceiling and ceiling projector",
        caption: "Sky Theatre — Plush Seating & Projection",
      },
      {
        src: "/images/sky-theatre-4.jpg",
        alt: "Sky Theatre geometric navy-gold carpet, quilted recliners, and RGB sconces",
        caption: "Sky Theatre — Waveform Lighting & Lounge Craft",
      },
    ],
  },
  {
    id: "party-gaming-hall",
    name: "Party & Gaming Hall",
    badge: "Space 04 · Celebrations, Kitty & Gaming",
    icon: Gamepad2,
    isDark: true,
    accentBadge: "bg-white/10 border-white/20 backdrop-blur-sm",
    accentIconBg: "bg-crimson/25 text-amber-300",
    accentCheck: "bg-crimson text-white",
    sectionBg: "from-[#120B24] via-[#1D1036] to-[#2A0E2E]",
    description:
      "Our lively celebration & gaming hall built for unforgettable parties and group moments. Featuring neon V-light geometric walls, party disco ceiling lights, plush lounge sofa seating, big-screen music & gaming playback, and bespoke balloon & rose-petal decor.",
    highlights: [
      "Neon V-light geometric walls & party disco ceiling lighting",
      "Plush lounge sofa seating & dedicated cake celebration tables",
      "Big-screen music, gaming & custom photo/video playback",
      "Custom balloon arches, rose petals & themed birthday decor",
    ],
    images: [
      {
        src: "/images/party-hall-1.jpg",
        alt: "Party & Gaming Hall lounge sofa seating, neon V-light wall, rose petals, and big music screen",
        caption: "Party & Gaming Hall — Lounge, Music & Big Screen",
      },
      {
        src: "/images/party-hall-2.jpg",
        alt: "Party & Gaming Hall with disco spotlight, Happy Birthday balloons, tulle drape, and rose petals",
        caption: "Party & Gaming Hall — Party Lighting & Decor",
      },
      {
        src: "/images/party-hall-3.jpg",
        alt: "Black and gold balloon arch framing the neon V-light Happy Birthday backdrop",
        caption: "Party & Gaming Hall — Black & Gold Balloon Arch",
      },
      {
        src: "/images/party-hall-4.jpg",
        alt: "Couple celebrating birthday in front of big cinema screen with candles and balloons",
        caption: "Party & Gaming Hall — Private Celebration Moments",
      },
    ],
  },
];

const FEATURED_CELEBRATIONS = [
  {
    title: "Birthday Decorations",
    subtitle: "Custom balloon styling, cake tables & big-screen birthday tributes",
    images: [
      { src: "/images/exp-birthday.jpg", alt: "Family birthday celebration in Gojo Cinema suite" },
      { src: "/images/gal-birthday-suite.jpg", alt: "Golden birthday balloon & rose-petal suite decor" },
      { src: "/images/gal-blue-birthday.jpg", alt: "Cloud-ceiling birthday suite with balloons" },
    ],
    href: "/experiences/birthday-celebration",
    span: "lg:col-span-2 lg:row-span-2",
    badge: "Birthdays",
  },
  {
    title: "Romantic Anniversary Setups",
    subtitle: "Rose petals, festive balloons & private screenings for two",
    images: [
      { src: "/images/exp-anniversary.jpg", alt: "Romantic Happy Anniversary balloon & rose petal decor" },
      { src: "/images/gal-couple-celebration.jpg", alt: "Couple celebrating with red roses in private suite" },
      { src: "/images/gal-cloud-suite.jpg", alt: "Blue velvet private screening suite" },
    ],
    href: "/experiences/anniversary",
    span: "lg:col-span-1 lg:row-span-1",
    badge: "Romance",
  },
  {
    title: "Kitty Party Celebrations",
    subtitle: "Private lounge laughter, games & refreshing cafe drinks",
    images: [
      { src: "/images/exp-kitty-party.jpg", alt: "Friends gathering at Gojo Cinema cafe lounge" },
      { src: "/images/intro-lounge.jpg", alt: "Velvet sofa lounge with mural and projector" },
      { src: "/images/gal-reception-lounge.jpg", alt: "Gojo Cinema lounge seating" },
    ],
    href: "/experiences/kitty-party",
    span: "lg:col-span-1 lg:row-span-1",
    badge: "Kitty Parties",
  },
  {
    title: "Private Movie Screenings",
    subtitle: "Plush burgundy recliners, starry ceiling & cinema projection",
    images: [
      { src: "/images/exp-private-movie.jpg", alt: "Plush burgundy velvet recliners under starry ceiling" },
      { src: "/images/hero-theatre.jpg", alt: "Signature private cinema suite" },
      { src: "/images/gal-cloud-suite.jpg", alt: "Cloud-ceiling blue velvet cinema suite" },
    ],
    href: "/experiences/private-movie",
    span: "lg:col-span-1 lg:row-span-1",
    badge: "Screenings",
  },
  {
    title: "Food & Dining Experiences",
    subtitle: "Freshly prepared snacks, platters & desserts served to your suite",
    images: [
      { src: "/images/exp-private-dining.jpg", alt: "Butter pav bhaji and chocolate-chip ice cream platter" },
      { src: "/images/gal-pizza-dining.jpg", alt: "Freshly baked loaded veggie pizza" },
      { src: "/images/gal-family-feast.jpg", alt: "Group banquet dining at Gojo Cinema" },
      { src: "/images/gal-noodles-bowl.jpg", alt: "Steaming Hakka noodles bowl" },
    ],
    href: "/experiences/private-dining",
    span: "lg:col-span-1 lg:row-span-1",
    badge: "Dining",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Choose Your Experience",
    description:
      "Select a movie screening, birthday party, kitty party or dining experience.",
    color: "text-crimson bg-crimson-soft",
  },
  {
    number: "02",
    title: "Personalise Your Moment",
    description:
      "Tell us your preferred date, time, guest count and any special requirements.",
    color: "text-cobalt bg-cobalt-soft",
  },
  {
    number: "03",
    title: "Celebrate With Gojo Cinema",
    description:
      "Confirm your booking and enjoy a memorable experience.",
    color: "text-violetbrand bg-violetbrand-soft",
  },
];

export function HomeClient({
  experiences,
  gallery,
  testimonials,
  contact,
}: {
  experiences: ExperienceItem[];
  gallery: GalleryItem[];
  testimonials: TestimonialItem[];
  contact: ContactInfo;
}) {
  return (
    <div className="bg-canvas text-ink">
      {/* B. LIGHT & CATCHY HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFFDF9] via-[#FFF1F4] to-[#EFF6FF] pb-20 pt-28 sm:pt-36 lg:pb-28">
        {/* Soft colourful ambient shapes */}
        <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-crimson/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-cobalt/10 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-crimson/25 bg-white px-4 py-2 shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-crimson" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-crimson">
                Your Moments. Your Cinema. Your Experience.
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="font-serif text-4xl font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              YOUR PRIVATE WORLD OF{" "}
              <span className="text-crimson">ENTERTAINMENT</span>{" "}
              <span className="text-cobalt">&amp; CELEBRATIONS</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slatecopy sm:text-lg"
            >
              From unforgettable movie nights to extraordinary celebrations,
              experience every special moment in your own private space.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3 }}
              className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
            >
              <Link
                href="/book"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-crimson px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-crimson-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-crimson-dark sm:w-auto"
              >
                BOOK YOUR EXPERIENCE
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#experiences"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-cobalt/25 bg-white px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-cobalt shadow-sm transition-all duration-300 hover:border-cobalt hover:bg-cobalt hover:text-white sm:w-auto"
              >
                EXPLORE EXPERIENCES
                <ChevronRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* Quick Catchy Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 flex flex-wrap gap-3 text-xs font-semibold text-ink/80"
            >
              <span className="rounded-full bg-white px-4 py-2 shadow-sm">
                🎬 100% Private Suites
              </span>
              <span className="rounded-full bg-white px-4 py-2 shadow-sm">
                🎉 Custom Birthday &amp; Kitty Decor
              </span>
              <span className="rounded-full bg-white px-4 py-2 shadow-sm">
                🍽️ Private Dining &amp; Gaming Zone
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border-4 border-white bg-white shadow-2xl">
              <div className="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden bg-[#05060A]">
                {/* Subtle ambient crimson & cobalt glows */}
                <div className="pointer-events-none absolute -left-12 -top-12 h-52 w-52 rounded-full bg-crimson/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-12 -right-12 h-56 w-56 rounded-full bg-cobalt/20 blur-3xl" />
                <motion.img
                  src="/images/gojo-logo.jpg"
                  alt="Gojo Cinema Logo"
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative z-10 h-[78%] w-[78%] object-contain mix-blend-lighten will-change-transform"
                />
              </div>
              <div className="flex items-center justify-between bg-white px-5 py-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/gojo-logo.jpg"
                    alt="Gojo Cinema Crest"
                    className="h-10 w-10 rounded-lg border border-crimson/40 bg-[#05060A] object-contain p-0.5"
                  />
                  <div>
                    <p className="font-serif text-sm font-bold text-ink">
                      GOJO CINEMA SUITE
                    </p>
                    <p className="text-[11px] font-medium text-crimson">
                      Exclusive Private Screenings &amp; Lounge
                    </p>
                  </div>
                </div>
                <Link
                  href="/gallery"
                  className="rounded-full bg-skysoft px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-cobalt transition-colors hover:bg-cobalt hover:text-white"
                >
                  View Gallery
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Subtle Scroll-Down Indicator */}
        <motion.a
          href="#introduction"
          aria-label="Scroll to introduction"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-12 flex flex-col items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-crimson/80 hover:text-crimson"
        >
          <span>Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </motion.a>
      </section>

      {/* C. INTRODUCTION SECTION */}
      <section
        id="introduction"
        className="border-t border-slate-100 bg-white py-20 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-blush/50 p-3 shadow-card">
              <AutoImageSlider
                images={INTRO_SLIDER_IMAGES}
                aspectClass="aspect-[4/3]"
                roundedClass="rounded-2xl"
                intervalMs={3400}
                showCaption
              />
              <div className="mt-3 flex items-center justify-between px-2 pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slatecopy">
                <span>Private Screening &amp; Lounge Suite</span>
                <span className="rounded-full bg-crimson-soft px-3 py-0.5 text-crimson">
                  100% Exclusive
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt">
              More Than Movies. It&apos;s Your Private Celebration.
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl">
              NOT JUST A CINEMA.{" "}
              <span className="text-crimson">
                YOUR PERSONAL CELEBRATION SPACE.
              </span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slatecopy">
              At Gojo Cinema, we believe every moment deserves a special setting.
              Whether you&apos;re planning a movie date, celebrating a birthday,
              hosting a kitty party or simply spending quality time with your
              loved ones, we bring entertainment, comfort and celebration
              together under one roof.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-crimson-glow transition-all duration-300 hover:bg-crimson-dark"
              >
                BOOK YOUR EXPERIENCE
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:border-cobalt hover:text-cobalt"
              >
                OUR STORY
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* C2. OUR 4 SIGNATURE SPACES (3 THEATRES + 1 PARTY & GAMING HALL) */}
      <section
        id="spaces"
        className="border-t border-slate-100 bg-canvas py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto mb-14 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-crimson">
              3 Private Theatres &amp; 1 Party Hall
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              EXPLORE OUR <span className="text-cobalt">4 SIGNATURE SPACES</span>
            </h2>
            <p className="mt-4 text-base text-slatecopy">
              Every space at Gojo Cinema is uniquely themed—choose from our three
              distinct private theatres or our dedicated party &amp; gaming hall.
            </p>
          </Reveal>

          <div className="space-y-10">
            {SIGNATURE_SPACES.map((space, idx) => {
              const Icon = space.icon;
              const isReversed = idx % 2 === 1;
              const isDark = "isDark" in space && Boolean(space.isDark);
              const spaceWhatsapp = buildWhatsAppUrl(
                contact.whatsappNumber,
                `Hi Gojo Cinema! I would like to enquire about booking the "${space.name}". Please share available slots and packages.`
              );

              return (
                <section
                  key={space.id}
                  id={space.id}
                  className={`relative overflow-hidden rounded-3xl border bg-gradient-to-br p-6 shadow-card sm:p-10 lg:p-12 ${
                    isDark ? "border-indigo-400/25" : "border-slate-200/80"
                  } ${space.sectionBg}`}
                >
                  {space.id === "cloudy-theatre" && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden"
                    >
                      {/* Soft sky & mist radial blooms */}
                      <div className="absolute -left-20 -top-16 h-64 w-64 rounded-full bg-white/80 blur-2xl" />
                      <div className="absolute right-8 top-6 h-56 w-80 rounded-full bg-white/85 blur-2xl" />
                      <div className="absolute -bottom-16 left-1/3 h-64 w-96 rounded-full bg-white/90 blur-2xl" />
                      <div className="absolute -bottom-12 -right-12 h-60 w-72 rounded-full bg-cobalt/10 blur-3xl" />

                      {/* Drifting fluffy cloud 1 (top-right) */}
                      <motion.svg
                        viewBox="0 0 260 120"
                        animate={{ x: [0, 18, 0], y: [0, -5, 0] }}
                        transition={{
                          duration: 13,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute -right-8 -top-4 h-36 w-72 text-white/85 drop-shadow-[0_12px_24px_rgba(37,99,235,0.1)]"
                      >
                        <path
                          fill="currentColor"
                          d="M52 104h156c22 0 38-14 38-33 0-17-12-30-29-33-5-22-25-36-49-36-18 0-34 9-43 23-7-5-16-8-26-8-22 0-40 16-43 37-19 2-34 15-34 32 0 11 10 18 30 18z"
                        />
                      </motion.svg>

                      {/* Drifting fluffy cloud 2 (bottom-right) */}
                      <motion.svg
                        viewBox="0 0 260 120"
                        animate={{ x: [0, -20, 0], y: [0, 6, 0] }}
                        transition={{
                          duration: 16,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute -bottom-6 right-12 h-40 w-80 text-white/80 drop-shadow-[0_10px_22px_rgba(37,99,235,0.08)]"
                      >
                        <path
                          fill="currentColor"
                          d="M44 106h172c21 0 36-13 36-31 0-16-12-29-28-32-6-21-26-36-50-36-19 0-36 10-44 25-7-5-16-8-25-8-21 0-39 15-42 35-18 2-32 14-32 30 0 10 6 17 13 17z"
                        />
                      </motion.svg>

                      {/* Drifting fluffy cloud 3 (left behind image) */}
                      <motion.svg
                        viewBox="0 0 260 120"
                        animate={{ x: [0, 14, 0], y: [0, 4, 0] }}
                        transition={{
                          duration: 15,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute -bottom-8 -left-10 h-40 w-80 text-white/75"
                      >
                        <path
                          fill="currentColor"
                          d="M48 106h166c21 0 36-14 36-32 0-16-12-28-28-31-6-22-25-37-49-37-18 0-35 9-43 24-7-5-16-8-25-8-22 0-40 16-43 36-18 2-32 14-32 31 0 10 8 17 18 17z"
                        />
                      </motion.svg>

                      {/* Soft misty cloud bank along bottom edge */}
                      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/75 via-white/30 to-transparent" />
                    </div>
                  )}

                  {space.id === "star-theatre" && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden"
                    >
                      {/* Nebula glows */}
                      <div className="absolute -left-16 -top-16 h-72 w-72 rounded-full bg-cobalt/25 blur-3xl" />
                      <div className="absolute right-10 top-6 h-64 w-64 rounded-full bg-crimson/20 blur-3xl" />
                      <div className="absolute -bottom-16 left-1/3 h-64 w-80 rounded-full bg-violetbrand/25 blur-3xl" />

                      {/* Twinkling starfield dots */}
                      {[
                        { top: "10%", left: "8%", size: "h-1.5 w-1.5", delay: 0 },
                        { top: "18%", left: "26%", size: "h-1 w-1", delay: 0.6 },
                        { top: "12%", left: "48%", size: "h-2 w-2", delay: 1.1 },
                        { top: "24%", left: "66%", size: "h-1 w-1", delay: 0.3 },
                        { top: "14%", left: "84%", size: "h-1.5 w-1.5", delay: 1.5 },
                        { top: "42%", left: "14%", size: "h-1 w-1", delay: 0.9 },
                        { top: "58%", left: "42%", size: "h-1.5 w-1.5", delay: 1.8 },
                        { top: "74%", left: "22%", size: "h-1.5 w-1.5", delay: 0.4 },
                        { top: "82%", left: "58%", size: "h-1 w-1", delay: 1.2 },
                        { top: "68%", left: "88%", size: "h-2 w-2", delay: 0.7 },
                        { top: "36%", left: "92%", size: "h-1.5 w-1.5", delay: 1.4 },
                        { top: "88%", left: "76%", size: "h-1.5 w-1.5", delay: 0.2 },
                      ].map((st, sIdx) => (
                        <motion.span
                          key={sIdx}
                          animate={{ opacity: [0.25, 1, 0.25], scale: [0.85, 1.35, 0.85] }}
                          transition={{
                            duration: 2.6 + (sIdx % 3) * 0.7,
                            delay: st.delay,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          style={{ top: st.top, left: st.left }}
                          className={`absolute rounded-full bg-amber-100 shadow-[0_0_10px_rgba(253,230,138,0.9)] ${st.size}`}
                        />
                      ))}

                      {/* 4-point twinkling sparkle stars */}
                      <motion.svg
                        viewBox="0 0 64 64"
                        animate={{ opacity: [0.55, 1, 0.55], rotate: [0, 12, 0] }}
                        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute left-6 top-5 h-10 w-10 text-amber-200 drop-shadow-[0_0_12px_rgba(253,230,138,0.8)]"
                      >
                        <path
                          fill="currentColor"
                          d="M32 2l6 24 24 6-24 6-6 24-6-24-24-6 24-6z"
                        />
                      </motion.svg>
                      <motion.svg
                        viewBox="0 0 64 64"
                        animate={{ opacity: [0.4, 0.95, 0.4], scale: [0.9, 1.12, 0.9] }}
                        transition={{ duration: 3.8, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute right-8 top-8 h-8 w-8 text-white/90 drop-shadow-[0_0_10px_rgba(255,255,255,0.85)]"
                      >
                        <path
                          fill="currentColor"
                          d="M32 2l5.5 24.5L62 32l-24.5 5.5L32 62l-5.5-24.5L2 32l24.5-5.5z"
                        />
                      </motion.svg>
                      <motion.svg
                        viewBox="0 0 64 64"
                        animate={{ opacity: [0.45, 1, 0.45], scale: [0.92, 1.15, 0.92] }}
                        transition={{ duration: 4.2, delay: 1.4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-8 left-1/2 h-7 w-7 text-amber-200/90 drop-shadow-[0_0_10px_rgba(253,230,138,0.75)]"
                      >
                        <path
                          fill="currentColor"
                          d="M32 2l5.5 24.5L62 32l-24.5 5.5L32 62l-5.5-24.5L2 32l24.5-5.5z"
                        />
                      </motion.svg>
                    </div>
                  )}

                  {space.id === "sky-theatre" && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden"
                    >
                      {/* Upper sky dome & sunlit horizon glow */}
                      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-sky-300/35 to-transparent" />
                      <div className="absolute -left-20 top-10 h-60 w-60 rounded-full bg-white/50 blur-3xl" />

                      {/* Warm sun halo in the upper-right sky */}
                      <motion.div
                        animate={{ scale: [1, 1.08, 1], opacity: [0.65, 0.88, 0.65] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -right-10 -top-12 h-56 w-56 rounded-full bg-amber-200/65 blur-2xl"
                      />
                      <div className="absolute right-6 top-4 h-24 w-24 rounded-full bg-amber-100/80 blur-xl" />

                      {/* Diagonal soft sunbeams */}
                      <div className="absolute -top-20 right-16 h-96 w-36 -rotate-12 bg-gradient-to-b from-white/55 via-white/15 to-transparent blur-xl" />
                      <div className="absolute -top-16 right-44 h-80 w-24 -rotate-12 bg-gradient-to-b from-white/40 via-white/10 to-transparent blur-xl" />

                      {/* High-altitude drifting sky wisps */}
                      <motion.svg
                        viewBox="0 0 320 90"
                        animate={{ x: [0, 22, 0] }}
                        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute left-8 top-4 h-20 w-72 text-white/65"
                      >
                        <path
                          fill="currentColor"
                          d="M28 66h234c18 0 30-9 30-21 0-11-10-19-24-21-7-12-23-20-43-20-16 0-30 6-39 15-8-4-17-6-27-6-22 0-40 10-46 24-18 1-32 8-35 18-16 1-30 5-50 11z"
                        />
                      </motion.svg>
                      <motion.svg
                        viewBox="0 0 300 80"
                        animate={{ x: [0, -18, 0] }}
                        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-3 right-10 h-20 w-72 text-white/60"
                      >
                        <path
                          fill="currentColor"
                          d="M24 62h226c16 0 28-8 28-18 0-10-9-17-22-19-7-10-21-17-39-17-15 0-28 5-36 13-7-3-16-5-25-5-20 0-37 9-42 21-16 1-28 7-31 15-16 1-30 4-59 10z"
                        />
                      </motion.svg>
                    </div>
                  )}

                  {space.id === "party-gaming-hall" && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden"
                    >
                      {/* Subtle arcade neon grid */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(167,139,250,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(167,139,250,0.08)_1px,transparent_1px)] bg-[size:34px_34px]" />

                      {/* Party disco & neon ambient glows */}
                      <div className="absolute -left-12 -top-12 h-72 w-72 rounded-full bg-crimson/25 blur-3xl" />
                      <div className="absolute right-8 -top-10 h-64 w-64 rounded-full bg-cobalt/25 blur-3xl" />
                      <div className="absolute -bottom-16 left-1/3 h-72 w-80 rounded-full bg-violetbrand/25 blur-3xl" />

                      {/* Sweeping disco spotlight beams */}
                      <motion.div
                        animate={{ rotate: [-14, -4, -14], opacity: [0.35, 0.65, 0.35] }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-24 left-12 h-96 w-40 origin-top bg-gradient-to-b from-crimson/30 via-violetbrand/10 to-transparent blur-xl"
                      />
                      <motion.div
                        animate={{ rotate: [16, 6, 16], opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 8, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-24 right-20 h-96 w-40 origin-top bg-gradient-to-b from-cobalt/30 via-amber-400/10 to-transparent blur-xl"
                      />

                      {/* Neon V-light accent echoing the hall wall */}
                      <svg
                        viewBox="0 0 220 180"
                        className="absolute -right-6 bottom-0 h-44 w-56 text-crimson/25 drop-shadow-[0_0_12px_rgba(225,29,72,0.5)]"
                      >
                        <path
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M20 10 L110 155 L200 10"
                        />
                        <path
                          fill="none"
                          stroke="#60A5FA"
                          strokeOpacity="0.35"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M46 10 L110 115 L174 10"
                        />
                      </svg>

                      {/* Floating party confetti & arcade accents */}
                      {[
                        { top: "14%", left: "10%", color: "bg-amber-300", shape: "rounded-full h-2 w-2", delay: 0 },
                        { top: "22%", left: "34%", color: "bg-crimson-light", shape: "rotate-45 h-2.5 w-2.5 rounded-sm", delay: 0.5 },
                        { top: "16%", left: "58%", color: "bg-cobalt-light", shape: "rounded-full h-2 w-2", delay: 1.1 },
                        { top: "26%", left: "82%", color: "bg-violet-300", shape: "rotate-45 h-2 w-2 rounded-sm", delay: 0.3 },
                        { top: "64%", left: "18%", color: "bg-amber-300", shape: "rotate-45 h-2 w-2 rounded-sm", delay: 1.4 },
                        { top: "76%", left: "44%", color: "bg-crimson-light", shape: "rounded-full h-2 w-2", delay: 0.8 },
                        { top: "70%", left: "68%", color: "bg-cobalt-light", shape: "rotate-45 h-2.5 w-2.5 rounded-sm", delay: 1.6 },
                        { top: "84%", left: "88%", color: "bg-amber-200", shape: "rounded-full h-2 w-2", delay: 0.4 },
                      ].map((p, pIdx) => (
                        <motion.span
                          key={pIdx}
                          animate={{ y: [0, -10, 0], opacity: [0.35, 0.95, 0.35] }}
                          transition={{
                            duration: 3.2 + (pIdx % 3) * 0.6,
                            delay: p.delay,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          style={{ top: p.top, left: p.left }}
                          className={`absolute ${p.color} ${p.shape}`}
                        />
                      ))}
                    </div>
                  )}
                  <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    <motion.div
                      initial={{ opacity: 0, x: isReversed ? 24 : -24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.6 }}
                      className={`lg:col-span-6 ${
                        isReversed ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl">
                        <AutoImageSlider
                          images={space.images}
                          aspectClass="aspect-[4/3]"
                          roundedClass="rounded-none"
                          intervalMs={3100 + idx * 350}
                          showCaption
                        />
                      </div>
                    </motion.div>

                    <Reveal
                      delay={0.08}
                      className={`lg:col-span-6 ${
                        isReversed ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 shadow-sm ${space.accentBadge}`}
                      >
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full ${space.accentIconBg}`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span
                          className={`text-[11px] font-bold uppercase tracking-[0.18em] ${
                            isDark ? "text-white" : "text-ink"
                          }`}
                        >
                          {space.badge}
                        </span>
                      </div>

                      <h3
                        className={`mt-4 font-serif text-3xl font-bold sm:text-4xl ${
                          isDark ? "text-white" : "text-ink"
                        }`}
                      >
                        {space.name}
                      </h3>

                      <p
                        className={`mt-4 text-base leading-relaxed ${
                          isDark ? "text-slate-200" : "text-slatecopy"
                        }`}
                      >
                        {space.description}
                      </p>

                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {space.highlights.map((feat) => (
                          <li
                            key={feat}
                            className={`flex items-start gap-2.5 text-sm ${
                              isDark ? "text-slate-100" : "text-ink/90"
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${space.accentCheck}`}
                            >
                              <Check className="h-3 w-3" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8 flex flex-wrap items-center gap-3.5">
                        <Link
                          href={`/book?space=${encodeURIComponent(space.name)}`}
                          className="inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-crimson-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-crimson-dark"
                        >
                          Book {space.name}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                        <a
                          href={spaceWhatsapp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] transition-colors ${
                            isDark
                              ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500 hover:text-white"
                              : "border-emerald-500/35 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white"
                          }`}
                        >
                          <MessageCircle className="h-4 w-4" />
                          WhatsApp
                        </a>
                      </div>
                    </Reveal>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. OUR EXPERIENCES SECTION */}
      <section
        id="experiences"
        className="border-t border-slate-100 bg-gradient-to-b from-skysoft/65 via-canvas to-blush/50 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-crimson">
              Signature Offerings
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              DISCOVER YOUR KIND OF EXPERIENCE
            </h2>
            <p className="mt-4 text-base text-slatecopy">
              Something special for every occasion.
            </p>
          </Reveal>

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
        </div>
      </section>

      {/* E. WHY CHOOSE GOJO CINEMA? */}
      <section className="border-t border-slate-100 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-cobalt">
              The Gojo Difference
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              WHY GOJO CINEMA?
            </h2>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Reveal
                  key={feat.title}
                  delay={idx * 0.06}
                  className="group rounded-2xl border border-slate-200/80 bg-canvas p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-crimson/30 hover:bg-white hover:shadow-card"
                >
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${feat.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {feat.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slatecopy">
                    {feat.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. FEATURED CELEBRATIONS SECTION (ASYMMETRIC GRID) */}
      <section className="border-t border-slate-100 bg-lilac/65 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-crimson">
                Bespoke Celebrations
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                MAKE EVERY OCCASION EXTRA SPECIAL
              </h2>
            </div>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-crimson-glow transition-all duration-300 hover:bg-crimson-dark"
            >
              PLAN YOUR CELEBRATION
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid auto-rows-[240px] gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[250px]">
            {FEATURED_CELEBRATIONS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                className={`group relative overflow-hidden rounded-2xl border-2 border-white bg-white shadow-card ${item.span}`}
              >
                <Link href={item.href} className="relative block h-full w-full">
                  <AutoImageSlider
                    images={item.images}
                    aspectClass="h-full w-full"
                    roundedClass="rounded-none"
                    intervalMs={3100 + idx * 400}
                    interactive={false}
                    showArrows={false}
                    showDots={false}
                  />
                  <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                  <span className="pointer-events-none absolute left-4 top-4 z-20 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-crimson shadow-sm">
                    {item.badge}
                  </span>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-6">
                    <h3 className="font-serif text-xl font-semibold text-white transition-colors group-hover:text-crimson-light sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/90 sm:text-sm">
                      {item.subtitle}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* G. GALLERY SECTION */}
      <section
        id="gallery"
        className="border-t border-slate-100 bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <GallerySection items={gallery} showHeading />
          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-crimson/30 bg-blush px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-crimson transition-colors hover:bg-crimson hover:text-white"
            >
              View Full Gallery
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* H. HOW IT WORKS SECTION */}
      <section className="border-t border-slate-100 bg-gradient-to-b from-blush/50 to-skysoft/50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-cobalt">
              Seamless Planning
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              YOUR EXPERIENCE IN 3 SIMPLE STEPS
            </h2>
          </Reveal>

          <div className="grid gap-7 md:grid-cols-3">
            {STEPS.map((step, idx) => (
              <Reveal
                key={step.number}
                delay={idx * 0.1}
                className="relative rounded-3xl border border-slate-200/80 bg-white p-8 shadow-card"
              >
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl font-serif text-xl font-bold ${step.color}`}
                >
                  {step.number}
                </span>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slatecopy">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/book"
              className="inline-flex items-center gap-2.5 rounded-full bg-crimson px-9 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-crimson-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-crimson-dark"
            >
              BOOK NOW
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* I. TESTIMONIALS SECTION */}
      <section className="border-t border-slate-100 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-crimson">
              Guest Reflections
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              MEMORIES THAT SPEAK FOR THEMSELVES
            </h2>
          </Reveal>

          <TestimonialsSlider testimonials={testimonials} />
        </div>
      </section>

      {/* J. FINAL CTA SECTION (LIGHT & VIBRANT) */}
      <section className="relative overflow-hidden border-t border-crimson/15 bg-gradient-to-r from-[#FFF1F4] via-[#FFFFFF] to-[#EFF6FF] py-20 lg:py-28">
        <Reveal className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
          <div className="mx-auto mb-6 inline-flex items-center gap-3 rounded-full border border-crimson/25 bg-white px-4 py-1.5 shadow-sm">
            <img
              src="/images/gojo-logo.jpg"
              alt="Gojo Cinema Logo"
              className="h-7 w-7 rounded-md bg-[#05060A] object-contain p-0.5"
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-crimson">
              Gojo Cinema Private Hospitality
            </span>
          </div>
          <h2 className="font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
            YOUR NEXT UNFORGETTABLE MOMENT{" "}
            <span className="text-crimson">STARTS HERE.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slatecopy">
            Whether it&apos;s a movie night, a birthday celebration or a special
            get-together, Gojo Cinema is ready to make it memorable.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/book"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-crimson px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-crimson-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-crimson-dark sm:w-auto"
            >
              BOOK YOUR EXPERIENCE
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-full border-2 border-cobalt/25 bg-white px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-cobalt transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white sm:w-auto"
            >
              CONTACT US
            </Link>
          </div>
        </Reveal>
      </section>

      {/* K. COMPACT GOOGLE MAPS LOCATION SECTION */}
      <section className="border-t border-slate-100 bg-canvas py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <VenueMapCard address={contact.address} compact />
        </div>
      </section>
    </div>
  );
}
