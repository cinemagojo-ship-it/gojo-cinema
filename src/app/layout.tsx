import type { Metadata } from "next";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { getPublicSiteData } from "@/lib/db";
import { BRAND_NAME, BRAND_TAGLINE, buildMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `${BRAND_NAME} | Private Cinema, Dining & Celebrations`,
  description:
    "Gojo Cinema is a private entertainment and celebration destination for exclusive movie screenings, birthday celebrations, kitty parties, private dining, and romantic milestones.",
  path: "/",
  image: "/images/gojo-logo.jpg",
});

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { contact } = await getPublicSiteData();

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "EntertainmentBusiness",
    name: BRAND_NAME,
    description:
      "Private entertainment and celebration destination offering exclusive movie screenings, private dining, birthday celebrations, kitty parties, and romantic events.",
    slogan: BRAND_TAGLINE,
    url: SITE_URL,
    telephone: contact.phone.includes("[ADD") ? undefined : contact.phone,
    email: contact.email.includes("[ADD") ? undefined : contact.email,
    address: contact.address.includes("[ADD")
      ? undefined
      : {
          "@type": "PostalAddress",
          streetAddress: contact.address,
          addressLocality: contact.cityRegion,
        },
  };

  return (
    <html lang="en">
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer contact={contact} />
        <WhatsAppFloat whatsappNumber={contact.whatsappNumber} />
      </body>
    </html>
  );
}
