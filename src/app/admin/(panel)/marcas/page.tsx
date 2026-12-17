import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/page-header";
import { countUncorrectedBrands, listBrands } from "@/lib/admin/brands";
import { loadBrandListParams } from "@/lib/admin/brand-list-params";
import { AdminSearch } from "@/components/admin/admin-search";
import { EmptyState } from "@/components/admin/empty-state";
import { BrandsTable } from "./_components/brands-table";
import * as copy from "@/lib/copy/es";

const text = copy.admin.brands;

export const metadata: Metadata = { title: text.title };

export default async function BrandsPage(props: PageProps<"/admin/marcas">) {
  // `filtro` is the user-facing Spanish querystring name; `listBrands` calls
  // the same option `filter`.
  const { q, filtro } = await loadBrandListParams(props.searchParams);

  const [brands, uncorrected] = await Promise.all([
    listBrands(q, filtro),
    countUncorrectedBrands(),
  ]);

  return (
    <>
      <PageHeader
        title={text.title}
        description={text.lead}
        action={<AdminSearch placeholder={text.search} />}
      />

      <div className="flex flex-col gap-4 p-8 pt-6">
        {uncorrected > 0 || filtro === "sin-corregir" ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-warning-foreground/30 bg-warning px-4 py-3 text-sm text-warning-foreground">
            <span>{text.uncorrected(uncorrected)}</span>
            <Link
              href={
                filtro === "sin-corregir"
                  ? "/admin/marcas"
                  : "/admin/marcas?filtro=sin-corregir"
              }
              className="font-semibold underline"
            >
              {filtro === "sin-corregir" ? text.showAll : text.showOnly}
            </Link>
          </div>
        ) : null}

        {brands.length === 0 ? (
          <EmptyState
            message={
              q.trim() || filtro === "sin-corregir"
                ? copy.admin.noMatches(text.things)
                : text.none
            }
          />
        ) : (
          <BrandsTable rows={brands} />
        )}
      </div>
    </>
  );
}
