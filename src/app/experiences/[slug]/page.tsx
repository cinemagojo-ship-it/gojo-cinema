import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExperienceDetailView } from "@/components/ExperienceDetailView";
import { getExperienceBySlug, getPublicSiteData } from "@/lib/db";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const experience = await getExperienceBySlug(slug);
  if (!experience) {
    return buildMetadata({
      title: "Experience Not Found | Gojo Cinema",
      description: "Explore private cinema experiences at Gojo Cinema.",
      path: `/experiences/${slug}`,
    });
  }
  return buildMetadata({
    title: experience.seoTitle,
    description: experience.seoDescription,
    path: `/experiences/${experience.slug}`,
    image: experience.heroImage,
  });
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { experiences, contact } = await getPublicSiteData();
  const experience = experiences.find((item) => item.slug === slug);

  if (!experience) {
    notFound();
  }

  const otherExperiences = experiences.filter((item) => item.slug !== slug);

  return (
    <ExperienceDetailView
      experience={experience}
      otherExperiences={otherExperiences}
      contact={contact}
    />
  );
}
