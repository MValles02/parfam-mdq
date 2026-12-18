"use client";

import { Controller, type Control, type FieldErrors } from "react-hook-form";
import { Field } from "@/components/admin/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ProductFormInput } from "@/lib/validations/product";
import { Step } from "./step";
import * as copy from "@/lib/copy/es";
import { getProductPath } from "@/lib/store/links";

/** Step 5 of the product form: public slug, source link, and SEO overrides. */
export function SeoStep({
  control,
  errors,
}: {
  control: Control<ProductFormInput>;
  errors: FieldErrors<ProductFormInput>;
}) {
  return (
    <Step
      number={5}
      title={copy.admin.products.seo.title}
      description={copy.admin.products.seo.description}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field
          label={copy.admin.products.seo.slug}
          htmlFor="slug"
          error={errors.slug?.message}
          hint={copy.admin.products.seo.slugHint}
        >
          <Controller
            control={control}
            name="slug"
            render={({ field }) => (
              <div className="flex items-center rounded-md border bg-background pl-3 text-sm">
                <span className="shrink-0 text-muted-foreground">
                  {getProductPath("")}
                </span>
                <Input
                  {...field}
                  id="slug"
                  value={field.value ?? ""}
                  placeholder={copy.admin.products.seo.slugPlaceholder}
                  className="border-0 bg-transparent shadow-none focus-visible:ring-0"
                />
              </div>
            )}
          />
        </Field>

        <Field
          label={copy.admin.products.seo.sourceUrl}
          htmlFor="sourceUrl"
          error={errors.sourceUrl?.message}
          hint={copy.admin.products.seo.sourceUrlHint}
        >
          <Controller
            control={control}
            name="sourceUrl"
            render={({ field }) => (
              <Input
                {...field}
                id="sourceUrl"
                value={field.value ?? ""}
                placeholder={copy.admin.products.seo.sourceUrlPlaceholder}
                className="bg-background"
              />
            )}
          />
        </Field>

        <Field
          label={copy.admin.products.seo.seoTitle}
          htmlFor="seoTitle"
          error={errors.seoTitle?.message}
        >
          <Controller
            control={control}
            name="seoTitle"
            render={({ field }) => (
              <Input
                {...field}
                id="seoTitle"
                value={field.value ?? ""}
                className="bg-background"
              />
            )}
          />
        </Field>

        <Field
          label={copy.admin.products.seo.seoDescription}
          htmlFor="seoDescription"
          error={errors.seoDescription?.message}
        >
          <Controller
            control={control}
            name="seoDescription"
            render={({ field }) => (
              <Textarea
                {...field}
                id="seoDescription"
                rows={2}
                value={field.value ?? ""}
                className="bg-background"
              />
            )}
          />
        </Field>
      </div>
    </Step>
  );
}
