"use client";

import { SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart, useCartQuantity, useHydrated } from "@/lib/cart";
import * as copy from "@/lib/copy/es";
import { CartItemList } from "@/components/store/cart/cart-item-list";
import { CartTotalAnnouncer } from "@/components/store/cart/cart-total-announcer";
import { CartSummary } from "@/components/store/cart/cart-summary";
import { SheetCloseButton } from "@/components/store/sheet-close-button";

/**
 * Cart drawer content. Header owns its Sheet because both desktop and mobile
 * triggers must control the same drawer; the close callback closes it before
 * a navigation while the header remains mounted.
 */
export function CartDrawer({ close }: { close: () => void }) {
  const hydrated = useHydrated();
  const quantity = useCartQuantity();
  const items = useCart((state) => state.items);
  const label = copy.units.count(quantity);

  return (
    <SheetContent
      showCloseButton={false}
      // The toaster lives outside the dialog, so tapping a toast action (e.g.
      // "Deshacer" after removing a line) would count as an outside click and
      // close the drawer.
      onInteractOutside={(event) => {
        if ((event.target as Element).closest("[data-sonner-toaster]"))
          event.preventDefault();
      }}
      className="flex flex-col gap-0 p-0 data-[side=right]:w-full sm:max-w-[470px]"
    >
      <SheetHeader className="flex-row items-baseline gap-2.5 space-y-0 border-b border-border px-7 py-6">
        <SheetTitle className="text-xl font-extrabold tracking-[-0.02em]">
          {copy.cart.drawerTitle}
        </SheetTitle>
        {hydrated && quantity > 0 ? (
          <span className="text-[13px] text-muted-foreground">{label}</span>
        ) : null}
      </SheetHeader>

      <CartTotalAnnouncer />
      <div className="flex-1 overflow-y-auto px-7 py-5">
        <CartItemList onNavigate={close} />
      </div>

      {hydrated && items.length > 0 ? (
        <div className="border-t border-border px-7 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <CartSummary onNavigate={close} />
        </div>
      ) : null}
      <SheetCloseButton />
    </SheetContent>
  );
}
