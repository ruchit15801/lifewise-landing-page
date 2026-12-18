import { GuidePageShell } from "@/components/GuidePageShell";
import { JsonLd } from "@/components/JsonLd";
import { buildGuideMetadata, getGuideBySlug } from "@/lib/guides-data";
import { guidePageSchemas } from "@/lib/json-ld";

const guide = getGuideBySlug("family-trips");
export const metadata = buildGuideMetadata("family-trips");

export default function FamilyTripsPage() {
  return (
    <>
      <JsonLd
        data={guidePageSchemas({
          path: guide.path,
          headline: guide.h1.en,
          description: guide.seoDescription,
          category: guide.category,
          keywords: guide.keywords,
          aboutName: guide.definitionTerm,
          aboutDescription: guide.definitionBody,
          datePublished: guide.updatedAt,
          dateModified: guide.updatedAt,
          stepsTitle: guide.stepsTitle,
          steps: guide.steps,
          qas: guide.qas
        })}
      />
      <GuidePageShell guide={guide} />
    </>
  );
}
