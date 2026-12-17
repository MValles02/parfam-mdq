import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrderById } from "@/lib/admin/orders";
import { OrderDetail } from "../_components/order-detail";
import * as copy from "@/lib/copy/es";

export async function generateMetadata(
  props: PageProps<"/admin/pedidos/[id]">,
): Promise<Metadata> {
  const { id } = await props.params;
  const order = await getOrderById(id);
  return { title: order ? order.number : copy.admin.orders.one };
}

export default async function Page(props: PageProps<"/admin/pedidos/[id]">) {
  const { id } = await props.params;
  const order = await getOrderById(id);
  if (!order) notFound();

  return (
    <>
      <h1 className="sr-only">{copy.admin.orders.heading(order.number)}</h1>
      <p className="px-6 pt-4 text-xs text-muted-foreground">
        <Link href="/admin/pedidos" className="hover:text-foreground">
          {copy.admin.orders.title}
        </Link>
      </p>
      <OrderDetail order={order} />
    </>
  );
}
