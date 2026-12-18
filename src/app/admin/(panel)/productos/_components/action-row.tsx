"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Copy, MoreVertical, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import {
  changeProductStatus,
  duplicateProduct,
  deleteProduct,
} from "../actions";
import { getAdminProductPath } from "../paths";
import * as copy from "@/lib/copy/es";

const text = copy.admin.products;

/**
 * The status chip, publish switch and action menu render in non-adjacent table
 * columns, so they remain separate components in this file.
 */

export function StatusChip({ isPublished }: { isPublished: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-semibold",
        isPublished
          ? "border-success-border bg-success text-success-foreground"
          : "border-border bg-muted text-muted-foreground",
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          isPublished ? "bg-success-foreground" : "bg-muted-foreground/60",
        )}
      />
      {copy.labels.productStatus[isPublished ? "PUBLISHED" : "DRAFT"]}
    </span>
  );
}

export function VisibleSwitch({
  id,
  name,
  isPublished,
}: {
  id: string;
  name: string;
  isPublished: boolean;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function toggleStatus() {
    startTransition(async () => {
      const result = await changeProductStatus(id, !isPublished);
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      router.refresh();
    });
  }

  return (
    <Switch
      checked={isPublished}
      onCheckedChange={toggleStatus}
      disabled={isPending}
      aria-label={text.visible(name)}
    />
  );
}

export function ActionMenu({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const [isDuplicating, startDuplicating] = useTransition();
  const [isDeleting, startDeleting] = useTransition();
  const [isDeleteConfirmationOpen, setIsDeleteConfirmationOpen] =
    useState(false);

  function duplicate() {
    startDuplicating(async () => {
      const result = await duplicateProduct(id);
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      toast.success(text.duplicated);
      router.push(getAdminProductPath(result.data.id));
    });
  }

  function deleteCurrentProduct() {
    startDeleting(async () => {
      const result = await deleteProduct(id);
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      setIsDeleteConfirmationOpen(false);
      toast.success(text.deleted);
      router.refresh();
    });
  }

  return (
    <>
      <div className="flex items-center justify-end gap-1.5">
        <Button variant="outline" size="icon" asChild>
          <Link
            href={getAdminProductPath(id)}
            aria-label={text.editNamed(name)}
          >
            <Pencil />
          </Link>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              aria-label={text.moreActions(name)}
            >
              <MoreVertical />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href={getAdminProductPath(id)}>
                <Pencil /> {copy.admin.edit}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem disabled={isDuplicating} onSelect={duplicate}>
              <Copy /> {text.duplicate}
            </DropdownMenuItem>
            <DropdownMenuItem
              variant="destructive"
              onSelect={() => setIsDeleteConfirmationOpen(true)}
            >
              <Trash2 /> {text.delete}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AlertDialog
        open={isDeleteConfirmationOpen}
        onOpenChange={setIsDeleteConfirmationOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{text.deleteTitle(name)}</AlertDialogTitle>
            <AlertDialogDescription>{text.deleteBody}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>
              {text.cancel}
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={isDeleting}
              onClick={(e) => {
                e.preventDefault();
                deleteCurrentProduct();
              }}
            >
              {text.delete}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
