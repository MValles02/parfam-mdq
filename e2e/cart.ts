import type { Page } from "@playwright/test";
import { waitForHydration } from "./hydration";

/**
 * Opens a product page and adds its selected variant to the cart. Waits for
 * hydration first: a click that lands earlier (WebKit on a cold server) is
 * lost and the order is created empty. Targets the main button; the mobile
 * sticky bar's copy is named just "Agregar al carrito".
 */
export async function addToCart(page: Page, slug: string) {
  await page.goto(`/producto/${slug}`);
  const button = page.getByRole("button", { name: /^Agregar al carrito · / });
  await waitForHydration(button);
  await button.click();
}
