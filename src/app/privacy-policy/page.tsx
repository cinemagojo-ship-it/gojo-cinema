import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Gojo Cinema",
  description:
    "Read how Gojo Cinema handles booking enquiry details and guest privacy.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-canvas pt-28 text-ink">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.26em] text-crimson">
          Legal &amp; Trust
        </p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-ink">
          Privacy Policy
        </h1>
        <div className="mt-8 space-y-6 rounded-3xl border border-slate-200 bg-white p-8 text-sm leading-relaxed text-slatecopy shadow-card">
          <p>
            GOJO CINEMA respects your privacy. Information submitted through our
            booking enquiry forms—such as your full name, mobile number, email
            address, preferred date and time, guest count, and event
            preferences—is used strictly to check suite availability, prepare
            tailored celebration packages, and communicate with you regarding
            your enquiry.
          </p>
          <p>
            We do not sell, rent, or trade guest contact information to third
            parties. Enquiry details are retained securely so our hospitality
            team can coordinate your requested private screening or event.
          </p>
          <p>
            If you would like your enquiry records updated or removed, please
            reach out to our team via the details listed on the Contact Us page.
          </p>
        </div>
      </div>
    </div>
  );
}
