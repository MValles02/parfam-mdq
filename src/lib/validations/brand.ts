import { z } from "zod";
import { optionalText } from "@/lib/validations/product";
import * as copy from "@/lib/copy/es";

/**
 * The `Brand` slug stays unchanged because it is the `marca` filter value in
 * catalog URLs (`/?marca=<slug>`) and may be bookmarked or shared. Only `name`
 * and `country` can be edited.
 */
export const brandSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, copy.admin.nameRequired)
    .max(120, copy.admin.nameTooLong),
  country: optionalText(80),
});

export type BrandFormInput = z.input<typeof brandSchema>;
export type BrandFormValues = z.output<typeof brandSchema>;
