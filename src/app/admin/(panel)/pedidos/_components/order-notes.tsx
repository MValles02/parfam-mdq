"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { saveOrderNotes } from "../actions";
import * as copy from "@/lib/copy/es";

export function OrderNotes({
  id,
  initialNotes,
}: {
  id: string;
  initialNotes: string | null;
}) {
  const [notes, setNotes] = useState(initialNotes ?? "");
  const [isPending, startTransition] = useTransition();

  function saveNotes() {
    startTransition(async () => {
      const result = await saveOrderNotes(id, notes);
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      toast.success(copy.admin.orders.notesSaved);
    });
  }

  return (
    <div className="flex flex-col gap-2.5">
      <Textarea
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        placeholder={copy.admin.orders.notesPlaceholder}
        className="min-h-24"
      />
      <div>
        <Button
          type="button"
          variant="outline"
          onClick={saveNotes}
          disabled={isPending}
        >
          {copy.admin.orders.saveNotes}
        </Button>
      </div>
    </div>
  );
}
