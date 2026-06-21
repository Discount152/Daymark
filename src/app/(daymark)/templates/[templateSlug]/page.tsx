import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { TemplateShowroomPage } from "@/features/templates/template-showroom-page";
import { defaultSeoConfig } from "@/config/seo.config";
import { buildPageMetadata } from "@/lib/metadata";
import {
  getAllTemplates,
  getTemplateBySlug,
} from "@/platform/templates/template-registry";

type TemplateShowroomRouteProps = {
  params: Promise<{ templateSlug: string }>;
};

export async function generateStaticParams() {
  return getAllTemplates().map((entry) => ({
    templateSlug: entry.slug,
  }));
}

export async function generateMetadata({
  params,
}: TemplateShowroomRouteProps): Promise<Metadata> {
  const { templateSlug } = await params;
  const entry = getTemplateBySlug(templateSlug);

  if (!entry) {
    return buildPageMetadata({
      title: "Template",
      description: defaultSeoConfig.defaultDescription,
      pathname: `/templates/${templateSlug}`,
    });
  }

  return buildPageMetadata({
    title: `${entry.name} — Template showroom`,
    description: entry.summary,
    pathname: entry.showroomPath,
  });
}

export default async function TemplateShowroomRoutePage({
  params,
}: TemplateShowroomRouteProps) {
  const { templateSlug } = await params;
  const entry = getTemplateBySlug(templateSlug);

  if (!entry) {
    notFound();
  }

  return <TemplateShowroomPage entry={entry} />;
}
