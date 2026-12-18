import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/page-header";
import { OrderStatusChip } from "@/components/admin/order-status-chip";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getDashboardStats } from "@/lib/admin/dashboard";
import { serializeOrderListParams } from "@/lib/admin/order-list-params";
import { auth } from "@/lib/auth";
import { formatArsPrice } from "@/lib/catalog";
import { formatRelativeDate } from "@/lib/date";
import { SITE_LOCALE } from "@/lib/site";
import * as copy from "@/lib/copy/es";

const text = copy.admin.dashboard;

export const metadata: Metadata = { title: copy.admin.panel };

function Card({
  label,
  value,
  hint,
  href,
}: {
  label: string;
  value: number;
  hint?: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="flex flex-col gap-1 rounded border bg-card p-5 transition-colors hover:border-foreground/30"
    >
      <span className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
        {label}
      </span>
      <span className="text-4xl font-extrabold tracking-tight">
        {value.toLocaleString(SITE_LOCALE)}
      </span>
      {hint ? (
        <span className="text-xs text-muted-foreground">{hint}</span>
      ) : null}
    </Link>
  );
}

function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <h2 className="text-lg font-bold tracking-tight">{title}</h2>
      {subtitle ? (
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      ) : null}
    </div>
  );
}

const dateFormatter = new Intl.DateTimeFormat(SITE_LOCALE, {
  dateStyle: "full",
  timeZone: "America/Argentina/Buenos_Aires",
});

export default async function AdminHomePage() {
  const [stats, session] = await Promise.all([getDashboardStats(), auth()]);
  const firstName =
    session?.user?.name?.trim().split(/\s+/)[0] ?? copy.admin.defaultName;

  return (
    <>
      <PageHeader
        title={copy.admin.greeting(firstName)}
        description={dateFormatter.format(new Date())}
        action={
          <Button asChild>
            <Link href="/admin/productos/nuevo">
              + {copy.admin.products.new}
            </Link>
          </Button>
        }
      />

      <div className="flex flex-col gap-8 p-4 sm:p-8">
        <section aria-label={text.toResolve} className="flex flex-col gap-3">
          <SectionTitle title={text.toResolve} />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Card
              label={text.pendingOrders}
              value={stats.pendingOrders}
              hint={
                stats.oldestPendingAt
                  ? text.oldestPending(
                      formatRelativeDate(stats.oldestPendingAt),
                    )
                  : text.nothingPending
              }
              href={serializeOrderListParams("/admin/pedidos", {
                estado: "pendientes",
              })}
            />
            <Card
              label={text.drafts}
              value={stats.draftProducts}
              href="/admin/productos?estado=borradores"
            />
            <Card
              label={text.withoutImages}
              value={stats.publishedWithoutImages}
              href="/admin/productos"
            />
            <Card
              label={text.withoutVariants}
              value={stats.publishedWithoutActiveVariants}
              href="/admin/productos"
            />
          </div>
        </section>

        <section aria-label={text.last7Days} className="flex flex-col gap-3">
          <SectionTitle title={text.last7Days} subtitle={text.last7DaysLead} />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Card
              label={text.received}
              value={stats.last7Days.total}
              href="/admin/pedidos"
            />
            {(["PENDING", "CONFIRMED", "DELIVERED"] as const).map((status) => (
              <Card
                key={status}
                label={text.statusNow(copy.labels.orderStatus[status])}
                value={stats.last7Days.byStatus[status] ?? 0}
                href="/admin/pedidos"
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            {text.confirmedTotal}{" "}
            <span className="font-semibold text-foreground">
              {formatArsPrice(stats.last7Days.confirmedAndDeliveredArs)}
            </span>
          </p>
        </section>

        <section aria-label={text.recent} className="flex flex-col gap-3">
          <SectionTitle title={text.recent} subtitle={text.recentLead} />
          {stats.recentOrders.length === 0 ? (
            <p className="rounded border border-dashed p-8 text-center text-sm text-muted-foreground">
              {copy.admin.orders.none}
            </p>
          ) : (
            <div className="overflow-hidden rounded border bg-card">
              <Table>
                <TableHeader>
                  <TableRow>
                    {text.columns.map((column) => (
                      <TableHead key={column}>{column}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stats.recentOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>
                        <Link
                          href={serializeOrderListParams("/admin/pedidos", {
                            pedido: order.id,
                          })}
                          className="font-semibold hover:underline"
                        >
                          {order.number}
                        </Link>
                      </TableCell>
                      <TableCell>{order.customerName}</TableCell>
                      <TableCell className="max-w-56 truncate text-muted-foreground">
                        {order.itemNames.join(", ")}
                      </TableCell>
                      <TableCell>
                        <OrderStatusChip status={order.status} />
                      </TableCell>
                      <TableCell className="font-semibold">
                        {formatArsPrice(order.totalArs)}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatRelativeDate(order.createdAt)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
