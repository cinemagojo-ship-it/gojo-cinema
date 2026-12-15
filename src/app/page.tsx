import { HomeClient } from "@/components/HomeClient";
import { getPublicSiteData } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getPublicSiteData();

  return (
    <HomeClient
      experiences={data.experiences}
      gallery={data.gallery}
      testimonials={data.testimonials}
      contact={data.contact}
    />
  );
}
