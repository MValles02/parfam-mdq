"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/guard";
import { actionFailure, type ActionResult } from "@/lib/admin/action-result";
import { prisma } from "@/lib/db";
import { getProductPath } from "@/lib/store/links";
import { fieldErrors } from "@/lib/validations/errors";
import { brandSchema } from "@/lib/validations/brand";
import * as copy from "@/lib/copy/es";

/**
 * Every action in this file starts with `requireAdmin()`. A Server Action is
 * a public POST endpoint, so the `/admin` layout does not protect it.
 */

/**
 * Invalidates every page that displays this brand name: the grid, home,
 * each associated product page, and the admin products list. Iterating
 * product pages is sufficient because each brand has relatively few store
 * products.
 */
async function revalidateBrand(brandId: string) {
  const products = await prisma.product.findMany({
    where: { brandId },
    select: { slug: true },
  });

  revalidatePath("/");
  revalidatePath("/admin/productos");
  for (const product of products)
    revalidatePath(getProductPath(product.slug), "page");
}

export async function updateBrand(
  id: string,
  input: unknown,
): Promise<ActionResult> {
  await requireAdmin();

  const parsed = brandSchema.safeParse(input);
  if (!parsed.success) {
    return actionFailure(copy.admin.checkData, fieldErrors(parsed.error));
  }

  const brand = await prisma.brand.update({
    where: { id },
    data: { name: parsed.data.name, country: parsed.data.country },
    select: { id: true },
  });

  await revalidateBrand(brand.id);
  return { ok: true };
}
