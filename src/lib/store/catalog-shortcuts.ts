import { GENDER_LABELS } from "@/lib/catalog";
import * as copy from "@/lib/copy/es";
import { catalogHref } from "@/lib/store/filters";

/**
 * Entry points into the filtered catalog used by the home shortcuts and the
 * mobile menu. Only type imports reach Prisma, so client components can use it.
 */
export const GENDER_SHORTCUTS = (["MEN", "WOMEN", "UNISEX"] as const).map(
  (gender) => ({
    label: GENDER_LABELS[gender],
    href: catalogHref({ gender }),
  }),
);

export const KIND_SHORTCUTS = [
  { label: copy.nav.decants, href: catalogHref({ variantKind: "DECANT" }) },
  {
    label: copy.nav.fullBottles,
    href: catalogHref({ variantKind: "FULL_BOTTLE" }),
  },
];

export const LATEST_SHORTCUT = {
  label: copy.nav.latest,
  href: catalogHref({ sort: "latest" }),
};
