"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { OrderStatus } from "@/generated/prisma/enums";
import { changeOrderStatus } from "../actions";
import * as copy from "@/lib/copy/es";

/** Advances an order to its next lifecycle step or cancels it. */
export function NextStatusActions({
  id,
  status,
  nextStatus,
}: {
  id: string;
  status: OrderStatus;
  nextStatus: OrderStatus | null;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function change(target: OrderStatus) {
    startTransition(async () => {
      const result = await changeOrderStatus(id, target);
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      toast.success(copy.admin.orders.statusUpdated);
      router.refresh();
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {nextStatus ? (
        <Button disabled={isPending} onClick={() => change(nextStatus)}>
          {copy.admin.orders.moveTo(copy.labels.orderStatus[nextStatus])}
        </Button>
      ) : null}
      {status !== "CANCELLED" && status !== "DELIVERED" ? (
        <Button
          variant="outline"
          disabled={isPending}
          onClick={() => change("CANCELLED")}
        >
          {copy.admin.orders.cancel}
        </Button>
      ) : null}
    </div>
  );
}
