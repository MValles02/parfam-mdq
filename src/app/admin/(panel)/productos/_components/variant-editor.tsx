"use client";

import { useId } from "react";
import {
  Controller,
  useFieldArray,
  useWatch,
  type Control,
} from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { VariantKind } from "@/generated/prisma/enums";
import { VARIANT_KIND_LABELS as variantKindLabels } from "@/lib/catalog";
import type { ProductFormInput } from "@/lib/validations/product";
import { cn } from "@/lib/utils";
import * as copy from "@/lib/copy/es";

/**
 * Column template shared by the header and each row. Warning: Tailwind only
 * generates classes written literally in source, so the `md:` variant that
 * `VariantRow` derives from this string emits no CSS and rows keep
 * `grid-cols-2` at every width. Writing that class literally would change the
 * desktop layout, so it is deliberately left as is.
 */
const COLUMNS = "grid-cols-[1.4fr_0.8fr_1.2fr_1fr_1fr_60px]";

/** Typical sizes for each variant, used only as datalist suggestions. */
const SIZE_SUGGESTIONS_ML: Partial<Record<VariantKind, number[]>> = {
  FULL_BOTTLE: [30, 50, 100, 125, 200],
  DECANT: [2, 3, 5, 10, 15],
};

/** Starting values for "Agregar presentación": the most common decant. */
const NEW_VARIANT: NonNullable<ProductFormInput["variants"]>[number] = {
  id: null,
  kind: VariantKind.DECANT,
  sizeMl: 10,
  priceArs: "",
  isActive: true,
  sku: null,
};

export function VariantEditor({
  control,
  error,
}: {
  control: Control<ProductFormInput>;
  error?: string;
}) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "variants",
  });
  // `useFieldArray` changes `field.id` every render, which causes hydration
  // mismatches for the server/client `list` attribute. `useId` stays stable.
  const datalistId = useId();

  return (
    <div className="flex flex-col gap-2.5">
      <div
        className={cn(
          "hidden gap-3.5 px-3.5 pb-1 md:grid",
          COLUMNS,
          "[&>span]:text-[10px] [&>span]:font-bold [&>span]:tracking-[0.14em] [&>span]:text-muted-foreground [&>span]:uppercase",
        )}
      >
        {copy.admin.products.variants.columns.map((column) => (
          <span key={column}>{column}</span>
        ))}
        <span />
      </div>

      {fields.map((field, index) => (
        <VariantRow
          key={field.id}
          control={control}
          index={index}
          datalistId={datalistId}
          onRemove={() => remove(index)}
        />
      ))}

      {/* One datalist per variant kind prevents irrelevant size suggestions. */}
      {Object.entries(SIZE_SUGGESTIONS_ML).map(([kind, sizes]) => (
        <datalist key={kind} id={`${datalistId}-${kind}`}>
          {sizes?.map((size) => (
            <option key={size} value={size} />
          ))}
        </datalist>
      ))}

      <button
        type="button"
        onClick={() => append({ ...NEW_VARIANT })}
        className="flex items-center justify-center gap-2 rounded-md border border-dashed p-3.5 text-[13px] font-semibold text-muted-foreground hover:border-solid hover:text-foreground disabled:opacity-50"
      >
        <Plus className="size-4" />
        {copy.admin.products.variants.add}
      </button>

      {error ? (
        <p className="text-xs font-medium text-destructive">{error}</p>
      ) : null}
    </div>
  );
}

/**
 * This row owns `useWatch` to select relevant size suggestions. Hooks cannot
 * run from a `.map()` callback.
 */
function VariantRow({
  control,
  index,
  datalistId,
  onRemove,
}: {
  control: Control<ProductFormInput>;
  index: number;
  datalistId: string;
  onRemove: () => void;
}) {
  const variantKind = useWatch({ control, name: `variants.${index}.kind` });

  return (
    <Controller
      control={control}
      name={`variants.${index}.isActive`}
      render={({ field: active }) => (
        <div
          className={cn(
            "grid items-center gap-3.5 rounded-md border p-3 md:p-3.5",
            COLUMNS.replace("grid-cols-", "md:grid-cols-"),
            "grid-cols-2",
            active.value ? "bg-background" : "bg-secondary/60",
          )}
        >
          <Controller
            control={control}
            name={`variants.${index}.kind`}
            render={({ field: kind }) => (
              <Select value={kind.value} onValueChange={kind.onChange}>
                <SelectTrigger className="w-full bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(VariantKind)
                    // Retired kind: only a legacy row keeps showing it.
                    .filter(
                      (k) =>
                        k !== VariantKind.TESTER ||
                        kind.value === VariantKind.TESTER,
                    )
                    .map((k) => (
                      <SelectItem key={k} value={k}>
                        {variantKindLabels[k]}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            )}
          />

          <Controller
            control={control}
            name={`variants.${index}.sizeMl`}
            render={({ field: ml, fieldState }) => (
              <div className="flex flex-col gap-1">
                <div className="relative">
                  <Input
                    inputMode="numeric"
                    placeholder={copy.units.mlUnit}
                    aria-label={copy.admin.products.variants.size}
                    list={`${datalistId}-${variantKind}`}
                    className="bg-background pr-8"
                    value={ml.value ?? ""}
                    onChange={(e) => {
                      const inputValue = e.target.value.replace(/\D/g, "");
                      // An empty input is no fixed size, not zero.
                      ml.onChange(
                        inputValue === "" ? null : Number(inputValue),
                      );
                    }}
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                    {copy.units.mlUnit}
                  </span>
                </div>
                {fieldState.error ? (
                  <p className="text-xs text-destructive">
                    {fieldState.error.message}
                  </p>
                ) : null}
              </div>
            )}
          />

          <Controller
            control={control}
            name={`variants.${index}.priceArs`}
            render={({ field: price, fieldState }) => (
              <div className="flex flex-col gap-1">
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-muted-foreground">
                    $
                  </span>
                  <Input
                    inputMode="decimal"
                    placeholder="0"
                    aria-label={copy.admin.products.variants.price}
                    className="bg-background pl-7 font-semibold"
                    value={price.value ?? ""}
                    onChange={(e) => price.onChange(e.target.value)}
                  />
                </div>
                {fieldState.error ? (
                  <p className="text-xs text-destructive">
                    {fieldState.error.message}
                  </p>
                ) : null}
              </div>
            )}
          />

          <Controller
            control={control}
            name={`variants.${index}.sku`}
            render={({ field: sku, fieldState }) => (
              <div className="flex flex-col gap-1">
                <Input
                  placeholder={copy.admin.products.variants.skuPlaceholder}
                  aria-label={copy.admin.products.variants.sku}
                  className="bg-background"
                  value={sku.value ?? ""}
                  onChange={(e) => sku.onChange(e.target.value)}
                />
                {fieldState.error ? (
                  <p className="text-xs text-destructive">
                    {fieldState.error.message}
                  </p>
                ) : null}
              </div>
            )}
          />

          <label className="flex cursor-pointer items-center gap-2.5">
            <Switch
              checked={active.value ?? true}
              onCheckedChange={active.onChange}
            />
            <span
              className={cn(
                "text-xs font-semibold",
                !active.value && "text-muted-foreground",
              )}
            >
              {active.value
                ? copy.admin.products.variants.active
                : copy.admin.products.variants.hidden}
            </span>
          </label>

          <div className="flex justify-end">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={onRemove}
              aria-label={copy.admin.products.variants.remove}
            >
              <Trash2 className="size-3.5" />
            </Button>
          </div>
        </div>
      )}
    />
  );
}
