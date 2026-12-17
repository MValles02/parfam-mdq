import * as copy from "@/lib/copy/es";

const { presentations, concentrations, howToBuy, contact } = copy.pages;

const PRESENTATIONS = { href: "/presentaciones", label: presentations.title };
const CONCENTRATIONS = {
  href: "/concentraciones",
  label: concentrations.title,
};
const HOW_TO_BUY = { href: "/como-comprar", label: howToBuy.title };
const CONTACT = { href: "/contacto", label: contact.title };

/** The two buying guides, linked from each other's side nav. */
export const GUIDE_LINKS = [PRESENTATIONS, CONCENTRATIONS] as const;

/** Store content pages linked from the footer. */
export const STORE_INFO_LINKS = [...GUIDE_LINKS, HOW_TO_BUY] as const;

/**
 * The desktop nav stays at three links; the concentrations guide is reachable
 * from the mobile menu, the footer and the product page chip.
 */
export const NAVIGATION_LINKS = [PRESENTATIONS, HOW_TO_BUY, CONTACT] as const;

/** The mobile menu adds the concentrations guide. */
export const MOBILE_NAVIGATION_LINKS = [
  PRESENTATIONS,
  CONCENTRATIONS,
  HOW_TO_BUY,
  CONTACT,
] as const;

/** Accessible name of every logo link back to the home page. */
export const HOME_LINK_LABEL = copy.nav.homeLink;
