import { Plus } from "lucide-react";
import * as copy from "@/lib/copy/es";

/** Dashed "Agregar" trigger that opens the accord, note and perfumer pickers. */
export function AddButton(props: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      className="flex items-center gap-1 rounded-sm border border-dashed px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:border-solid hover:text-foreground disabled:opacity-50"
      {...props}
    >
      <Plus className="size-3" />
      {copy.admin.add}
    </button>
  );
}
