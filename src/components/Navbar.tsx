"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandLogo } from "./BrandLogo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/experiences", label: "Experiences" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-crimson/15 bg-white/95 py-2.5 shadow-card backdrop-blur-md"
            : "bg-white/80 py-3.5 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <BrandLogo href="/" size="md" />

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${
                    active ? "text-crimson" : "text-ink/80 hover:text-crimson"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-crimson" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href="/book"
              className="rounded-full bg-crimson px-6 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-crimson-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-crimson-dark"
            >
              BOOK YOUR EXPERIENCE
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-crimson/25 bg-blush text-crimson transition-colors hover:bg-crimson hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-canvas/98 px-6 pb-10 pt-24 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between border-b border-slate-200 py-4 font-serif text-2xl font-semibold transition-colors ${
                      active ? "text-crimson" : "text-ink hover:text-crimson"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-sans text-xs font-semibold tracking-widest text-cobalt">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="space-y-4">
              <p className="text-center font-serif text-sm italic text-slatecopy">
                &ldquo;Your Moments. Your Cinema. Your Experience.&rdquo;
              </p>
              <Link
                href="/book"
                className="block w-full rounded-full bg-crimson py-4 text-center text-xs font-bold uppercase tracking-[0.18em] text-white shadow-crimson-glow transition-colors hover:bg-crimson-dark"
              >
                BOOK YOUR EXPERIENCE
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
