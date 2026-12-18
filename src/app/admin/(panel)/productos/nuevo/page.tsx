import type { Metadata } from "next";
import { listAccords } from "@/lib/admin/products";
import { isR2Configured } from "@/lib/r2";
import { env } from "@/lib/env";
import { ProductForm } from "../_components/product-form";
import { ProductPageHeader } from "../_components/product-page-header";
import * as copy from "@/lib/copy/es";

export const metadata: Metadata = { title: copy.admin.products.new };

export default async function Page() {
  const accords = await listAccords();

  return (
    <>
      <ProductPageHeader
        breadcrumb={copy.admin.products.newCrumb}
        title={copy.admin.products.new}
      />

      <ProductForm
        product={null}
        accords={accords}
        isR2Configured={isR2Configured()}
        publicBaseUrl={env.R2_PUBLIC_URL ?? null}
      />
    </>
  );
}
