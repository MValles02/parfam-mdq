"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import * as copy from "@/lib/copy/es";

const text = copy.admin.orders;

export function CopyPhoneButton({ phone }: { phone: string }) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(phone);
          toast.success(text.phoneCopied);
        } catch {
          toast.error(text.phoneCopyFailed);
        }
      }}
    >
      <Copy />
      {text.copyPhone}
    </Button>
  );
}
