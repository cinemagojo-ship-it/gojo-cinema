import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const BRAND_NAME = "GOJO CINEMA";
export const BRAND_TAGLINE = "Your Moments. Your Cinema. Your Experience.";
export const BRAND_ALT_TAGLINE =
  "More Than Movies. It's Your Private Celebration.";

export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/images/hero-theatre.jpg",
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
}): Metadata {
  const url = `${SITE_URL.replace(/\/$/, "")}${path}`;
  return {
    title,
    description,
    keywords: [
      "Private Cinema",
      "Private Movie Theatre",
      "Birthday Party Venue",
      "Kitty Party Venue",
      "Private Theatre Booking",
      "Private Dining Experience",
      "Movie Theatre for Couples",
      "Private Celebration Venue",
      "Gojo Cinema",
    ],
    openGraph: {
      title,
      description,
      url,
      siteName: BRAND_NAME,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    alternates: {
      canonical: url,
    },
  };
}
