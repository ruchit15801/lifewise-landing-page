import { notFound } from "next/navigation";
import { EditorialGuideView } from "@/components/EditorialGuideView";
import { JsonLd } from "@/components/JsonLd";
import {
  EDITORIAL_GUIDES,
  buildEditorialGuideMetadata,
  getEditorialGuideBySlug
} from "@/lib/editorial-guides";
import { guidePageSchemas } from "@/lib/json-ld";

export const dynamicParams = false;

export function generateStaticParams() {
  return EDITORIAL_GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  return buildEditorialGuideMetadata(params.slug);
}

export default function EditorialGuidePage({ params }: { params: { slug: string } }) {
  const guide = getEditorialGuideBySlug(params.slug);
  if (!guide) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={guidePageSchemas({
          path: guide.path,
          headline: guide.h1,
          description: guide.seoDescription,
          category: guide.category,
          keywords: guide.keywords,
          aboutName: guide.quickTerm,
          aboutDescription: guide.quickBody,
          datePublished: guide.updatedAt,
          dateModified: guide.updatedAt,
          stepsTitle: guide.stepsTitle,
          steps: guide.steps,
          qas: guide.qas
        })}
      />
      <EditorialGuideView guide={guide} />
    </>
  );
}
