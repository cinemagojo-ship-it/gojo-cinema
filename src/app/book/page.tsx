import type { Metadata } from "next";
import { MessageCircle, ShieldCheck, Sparkles, Clock } from "lucide-react";
import { BookingEnquiryForm } from "@/components/BookingEnquiryForm";
import { getPublicSiteData } from "@/lib/db";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  title: "Book Your Experience | Private Theatre Enquiry — Gojo Cinema",
  description:
    "Send a booking enquiry for private movie screenings, birthday celebrations, kitty parties, private dining, and anniversaries at Gojo Cinema.",
  path: "/book",
});

export const dynamic = "force-dynamic";

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ experience?: string; space?: string }>;
}) {
  const { experience, space } = await searchParams;
  const { contact } = await getPublicSiteData();
  const whatsapp = buildWhatsAppUrl(contact.whatsappNumber);

  return (
    <div className="bg-canvas pt-24 text-ink">
      <section className="border-b border-slate-100 bg-gradient-to-br from-[#FFFDF9] via-[#FFF1F4] to-[#EFF6FF] py-14 text-center lg:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-crimson">
            Enquiry &amp; Availability
          </p>
          <h1 className="mt-4 font-serif text-4xl font-bold text-ink sm:text-5xl">
            BOOK YOUR <span className="text-crimson">PRIVATE EXPERIENCE</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slatecopy">
            Tell us your occasion, preferred date, time, and guest count. Our
            team will confirm suite availability and curate every detail with
            you.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <BookingEnquiryForm
              defaultExperience={experience}
              defaultSpace={space}
            />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-card">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cobalt">
                How Enquiries Work
              </p>
              <ul className="mt-5 space-y-5 text-sm text-slatecopy">
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                  <span>
                    <strong className="block text-ink">
                      1. Availability Check
                    </strong>
                    Submitting this form logs an enquiry—not an automated
                    booking—so we verify exact suite availability for your
                    preferred slot.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
                  <span>
                    <strong className="block text-ink">
                      2. Bespoke Customisation
                    </strong>
                    Our concierge helps personalise decor, cake tables, food
                    platters, and big-screen tributes.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    <strong className="block text-ink">
                      3. Confirmed Private Access
                    </strong>
                    Once confirmed by our team, the entire suite is exclusively
                    reserved for your group.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-7">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Prefer Instant Chat?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slatecopy">
                Reach our team directly on WhatsApp for quick package details
                and open slot checks.
              </p>
              <a
                href={whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                ENQUIRE ON WHATSAPP
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
