import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BookingEnquiryForm } from "@/components/BookingEnquiryForm";
import { SocialLinks } from "@/components/SocialLinks";
import { VenueMapCard } from "@/components/VenueMapCard";
import { getPublicSiteData } from "@/lib/db";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us | Gojo Cinema Private Theatre & Celebrations",
  description:
    "Get in touch with Gojo Cinema for private movie screenings, birthday party bookings, kitty parties, private dining, and custom event enquiries.",
  path: "/contact",
});

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { contact } = await getPublicSiteData();
  const whatsapp = buildWhatsAppUrl(contact.whatsappNumber);

  return (
    <div className="bg-canvas pt-24 text-ink">
      <section className="border-b border-slate-100 bg-gradient-to-br from-[#FFFDF9] via-[#EFF6FF] to-[#FFF1F4] py-14 text-center lg:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-crimson">
            Connect With Us
          </p>
          <h1 className="mt-4 font-serif text-4xl font-bold text-ink sm:text-5xl">
            CONTACT <span className="text-crimson">GOJO CINEMA</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slatecopy">
            Have questions about suite capacity, decor customisation, or private
            dining menus? Send an enquiry or reach out directly.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-card sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cobalt">
                Venue &amp; Concierge Details
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-ink">
                Reach Our Hospitality Team
              </h2>

              <div className="mt-7 space-y-5 text-sm">
                <div className="flex items-start gap-3.5 border-b border-slate-100 pb-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-crimson" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-slatecopy">
                      Phone
                    </span>
                    {contact.phone.includes("[ADD") ? (
                      <span className="mt-1 block text-base font-medium text-ink">
                        {contact.phone}
                      </span>
                    ) : (
                      <a
                        href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                        className="mt-1 block text-base font-semibold text-ink hover:text-crimson"
                      >
                        {contact.phone}
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-b border-slate-100 pb-4">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-slatecopy">
                      WhatsApp
                    </span>
                    <a
                      href={whatsapp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-base font-semibold text-emerald-700 hover:underline"
                    >
                      {contact.whatsappNumber}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-b border-slate-100 pb-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-violetbrand" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-slatecopy">
                      Email
                    </span>
                    {contact.email.includes("[ADD") ? (
                      <span className="mt-1 block text-base font-medium text-ink">
                        {contact.email}
                      </span>
                    ) : (
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-1 block text-base font-semibold text-ink hover:text-crimson"
                      >
                        {contact.email}
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-b border-slate-100 pb-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-slatecopy">
                      Address
                    </span>
                    <span className="mt-1 block text-base font-medium text-ink">
                      {contact.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-slatecopy">
                      Hours
                    </span>
                    <span className="mt-1 block text-base font-medium text-ink">
                      {contact.hours}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                MESSAGE ON WHATSAPP
              </a>

              <div className="mt-4">
                <SocialLinks
                  instagramUrl={contact.instagramUrl}
                  facebookUrl={contact.facebookUrl}
                  variant="buttons"
                />
              </div>
            </div>

            <VenueMapCard address={contact.address} compact />
          </div>

          <div className="lg:col-span-7">
            <BookingEnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
