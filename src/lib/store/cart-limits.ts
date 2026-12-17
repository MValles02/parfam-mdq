/**
 * Units of one variant a cart line can hold, shared by the cart steppers
 * (`src/lib/cart.ts`) and the checkout contract
 * (`src/lib/validations/checkout.ts`). It lives alone so the cart, loaded on
 * every store page, does not bundle zod and libphonenumber.
 */
export const MAX_ITEM_QUANTITY = 99;
