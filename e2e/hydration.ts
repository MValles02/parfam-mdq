import { expect, type Locator } from "@playwright/test";

/**
 * Waits until React has hydrated the element, so the spec's input reaches its
 * handlers. Without this, a fill on a slower engine (WebKit) can land before
 * hydration: the value is in the input but react-hook-form never sees it, so
 * dirty-only controls such as Guardar never appear. React marks a hydrated
 * DOM node with a `__reactProps$<id>` property.
 */
export async function waitForHydration(locator: Locator) {
  await expect
    .poll(() =>
      locator.evaluate((element) =>
        Object.keys(element).some((key) => key.startsWith("__reactProps$")),
      ),
    )
    .toBe(true);
}
