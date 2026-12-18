"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import type { OrderStatus } from "@/generated/prisma/enums";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { canChangeOrderStatus } from "@/lib/admin/order-status";
import { changeOrderStatus } from "../actions";
import * as copy from "@/lib/copy/es";

const STATUS_ORDER: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "DELIVERED",
  "CANCELLED",
];

export function StatusSelector({
  id,
  status,
}: {
  id: string;
  status: OrderStatus;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function changeStatus(value: string) {
    const nextStatus = value as OrderStatus;
    if (nextStatus === status) return;
    startTransition(async () => {
      const result = await changeOrderStatus(id, nextStatus);
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      toast.success(copy.admin.orders.statusUpdated);
      router.refresh();
    });
  }

  return (
    <Select value={status} onValueChange={changeStatus} disabled={isPending}>
      <SelectTrigger size="default" className="w-44">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {STATUS_ORDER.filter(
          (s) => s === status || canChangeOrderStatus(status, s),
        ).map((orderStatus) => (
          <SelectItem key={orderStatus} value={orderStatus}>
            {copy.labels.orderStatus[orderStatus]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
