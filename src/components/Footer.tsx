import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SocialLinks } from "./SocialLinks";
import { ContactInfo } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer({ contact }: { contact: ContactInfo }) {
  const whatsapp = buildWhatsAppUrl(contact.whatsappNumber);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-crimson/15 bg-gradient-to-b from-blush/50 via-white to-skysoft/60 text-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-5">
            <BrandLogo href="/" size="md" />
            <p className="text-sm leading-relaxed text-slatecopy">
              Your private destination for movies, dining and unforgettable
              celebrations.
            </p>
            <p className="font-serif text-xs font-medium italic tracking-wide text-crimson">
              &ldquo;Your Moments. Your Cinema. Your Experience.&rdquo;
            </p>
            <SocialLinks
              instagramUrl={contact.instagramUrl}
              facebookUrl={contact.facebookUrl}
              variant="icon"
            />
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-crimson">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm font-medium text-slatecopy">
              <li>
                <Link href="/" className="transition-colors hover:text-crimson">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-crimson">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/experiences"
                  className="transition-colors hover:text-crimson"
                >
                  Experiences
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition-colors hover:text-crimson">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-crimson">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/book" className="transition-colors hover:text-crimson">
                  Book Your Experience
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Experiences */}
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-cobalt">
              Our Experiences
            </h3>
            <ul className="space-y-3 text-sm font-medium text-slatecopy">
              <li>
                <Link
                  href="/experiences/private-movie"
                  className="transition-colors hover:text-cobalt"
                >
                  Private Movie Screening
                </Link>
              </li>
              <li>
                <Link
                  href="/experiences/birthday-celebration"
                  className="transition-colors hover:text-cobalt"
                >
                  Birthday Celebrations
                </Link>
              </li>
              <li>
                <Link
                  href="/experiences/kitty-party"
                  className="transition-colors hover:text-cobalt"
                >
                  Kitty Parties
                </Link>
              </li>
              <li>
                <Link
                  href="/experiences/private-dining"
                  className="transition-colors hover:text-cobalt"
                >
                  Private Dining
                </Link>
              </li>
              <li>
                <Link
                  href="/experiences/anniversary"
                  className="transition-colors hover:text-cobalt"
                >
                  Special Celebrations
                </Link>
              </li>
              <li>
                <Link
                  href="/experiences/private-parties"
                  className="transition-colors hover:text-cobalt"
                >
                  Private Parties &amp; Get-Togethers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-crimson">
              Contact Details
            </h3>
            <ul className="space-y-3.5 text-sm text-slatecopy">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                {contact.phone.includes("[ADD") ? (
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink/60">
                      Phone
                    </span>
                    {contact.phone}
                  </span>
                ) : (
                  <a
                    href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                    className="transition-colors hover:text-crimson"
                  >
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink/60">
                      Phone
                    </span>
                    {contact.phone}
                  </a>
                )}
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <a
                  href={whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-crimson"
                >
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink/60">
                    WhatsApp
                  </span>
                  {contact.whatsappNumber}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
                <span>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink/60">
                    Address
                  </span>
                  {contact.address}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-violetbrand" />
                {contact.email.includes("[ADD") ? (
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink/60">
                      Email
                    </span>
                    {contact.email}
                  </span>
                ) : (
                  <a
                    href={`mailto:${contact.email}`}
                    className="transition-colors hover:text-crimson"
                  >
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink/60">
                      Email
                    </span>
                    {contact.email}
                  </a>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slatecopy sm:flex-row">
          <p>
            &copy; {year} BALAJI INFOTECH SOLUTIONS. GOJO CINEMA is a unit of
            BALAJI INFOTECH SOLUTIONS. All Rights Reserved.
          </p>
          <div className="flex shrink-0 items-center gap-6 font-medium">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-crimson"
            >
              Privacy Policy
            </Link>
            <Link href="/admin" className="transition-colors hover:text-cobalt">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
