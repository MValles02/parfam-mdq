import type { ReactNode } from "react";
import Link from "next/link";
import type { Concentration, Gender } from "@/generated/prisma/enums";
import { CONCENTRATION_LABELS, GENDER_LABELS } from "@/lib/catalog";
import { catalogHref } from "@/lib/store/filters";
import { cn } from "@/lib/utils";
import { CollapsibleSection } from "./collapsible-section";
import { CARD_SECTION_CLASS, CARD_SECTION_TITLE_CLASS } from "./section-styles";
import * as copy from "@/lib/copy/es";

type ProductDetails = {
  brandName: string;
  brandSlug: string;
  collection: string | null;
  perfumers: string[];
  year: number | null;
  concentration: Concentration | null;
  gender: Gender | null;
};

/**
 * Omits missing data rows because products may not have perfumers or years.
 */
const d = copy.product.details;

export function TechnicalDetails(product: ProductDetails) {
  const rows: { label: string; value: ReactNode }[] = [
    {
      label: d.brand,
      value: (
        <Link
          href={catalogHref({ brand: product.brandSlug })}
          className="hover:text-muted-foreground"
        >
          {product.brandName}
        </Link>
      ),
    },
    ...(product.collection
      ? [{ label: d.collection, value: product.collection }]
      : []),
    ...(product.perfumers.length > 0
      ? [
          {
            label: d.perfumers(product.perfumers.length),
            value: product.perfumers.join(", "),
          },
        ]
      : []),
    ...(product.year ? [{ label: d.year, value: String(product.year) }] : []),
    ...(product.concentration
      ? [
          {
            label: d.concentration,
            value: CONCENTRATION_LABELS[product.concentration],
          },
        ]
      : []),
    ...(product.gender
      ? [{ label: d.gender, value: GENDER_LABELS[product.gender] }]
      : []),
  ];

  return (
    <CollapsibleSection
      defaultOpenOnMobile
      className={CARD_SECTION_CLASS}
      title={<h2 className={CARD_SECTION_TITLE_CLASS}>{d.title}</h2>}
    >
      <dl className="mt-5 flex flex-col">
        {rows.map((row, index) => (
          <div
            key={row.label}
            className={cn(
              "flex items-center justify-between py-3.5",
              index < rows.length - 1 ? "border-b" : "",
            )}
          >
            <dt className="text-[13px] text-muted-foreground">{row.label}</dt>
            <dd className="text-sm font-semibold">{row.value}</dd>
          </div>
        ))}
      </dl>
    </CollapsibleSection>
  );
}
