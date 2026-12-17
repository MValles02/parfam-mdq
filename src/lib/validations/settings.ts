import { z } from "zod";
import { phoneSchema } from "@/lib/validations/checkout";
import { optionalText } from "@/lib/validations/product";
import * as copy from "@/lib/copy/es";

const instagramHandle = z
  .string()
  .trim()
  .max(60, copy.admin.maxChars(60))
  // The administrator may enter "@parfam_mdq" or "parfam_mdq". Storage omits
  // the at sign because the display component supplies it.
  .transform((v) => v.replace(/^@/, ""))
  .transform((v) => (v === "" ? null : v))
  .nullable()
  .default(null);

/**
 * Shared client and server schema for `/admin/configuracion`. It reuses the
 * checkout phone rule (libphonenumber-js, AR region) because
 * `SiteSetting.whatsappNumber` and `Order.customerPhone` use E.164.
 */
export const settingsSchema = z.object({
  whatsappNumber: phoneSchema,
  whatsappMessageTemplate: z
    .string()
    .trim()
    .min(1, copy.admin.settings.templateMissing)
    .max(2000, copy.admin.settings.templateLong),
  instagramHandle,
  shippingInfo: optionalText(300),
  seoDefaultTitle: optionalText(70),
  seoDefaultDescription: optionalText(180),
});

export type SettingsFormInput = z.input<typeof settingsSchema>;
export type SettingsFormValues = z.output<typeof settingsSchema>;
