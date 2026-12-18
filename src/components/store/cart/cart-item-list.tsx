"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useCart, useHydrated } from "@/lib/cart";
import { useCartReconciliation } from "@/lib/store/use-cart-reconciliation";
import { PriceChangeAlert } from "@/components/store/cart/price-change-alert";
import { CartItemRow } from "@/components/store/cart/cart-item-row";
import { CATALOG_HREF } from "@/lib/store/links";
import * as copy from "@/lib/copy/es";

/**
 * Empty-cart placeholder shared by the cart list (drawer and /carrito) and the
 * checkout page.
 */
export function EmptyCart({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded border border-dashed border-border p-16 text-center">
      <p className="text-sm text-muted-foreground">{copy.cart.empty}</p>
      <Button asChild onClick={onNavigate} className="min-h-11 lg:min-h-0">
        <Link href={CATALOG_HREF}>{copy.cart.goToCatalog}</Link>
      </Button>
    </div>
  );
}

/**
 * Renders cart items and the empty state for both the drawer and /carrito.
 * It owns the reconciliation trigger for both surfaces; when both are mounted
 * they share one database request (see `useCartReconciliation`).
 */
export function CartItemList({ onNavigate }: { onNavigate?: () => void }) {
  const hydrated = useHydrated();
  const items = useCart((state) => state.items);
  const { changes, discardChanges } = useCartReconciliation();

  if (!hydrated) return null;

  if (items.length === 0) {
    return <EmptyCart onNavigate={onNavigate} />;
  }

  return (
    <div className="flex flex-col gap-3.5">
      <PriceChangeAlert changes={changes} onDiscard={discardChanges} />
      {items.map((item) => (
        <CartItemRow key={item.variantId} item={item} onNavigate={onNavigate} />
      ))}

      <Link
        href={CATALOG_HREF}
        onClick={onNavigate}
        className="rounded border border-dashed border-border p-4 text-center text-[13px] font-medium text-muted-foreground hover:border-foreground hover:text-foreground"
      >
        {copy.cart.keepBrowsing}
      </Link>
    </div>
  );
}
