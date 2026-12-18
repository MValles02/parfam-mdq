import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Footer } from "@/components/store/footer";
import { Header } from "@/components/store/header";
import { NotFoundContent } from "@/components/store/not-found-content";
import { StoreToaster } from "@/components/store/store-toaster";
import { getSiteSettings } from "@/lib/settings";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import * as copy from "@/lib/copy/es";

export const metadata: Metadata = {
  title: { absolute: copy.pages.notFound.title },
};

/**
 * Unmatched URLs only: they render inside the root layout, not
 * `(store)/layout.tsx`, so the store chrome is mounted here with the same
 * providers. `notFound()` inside `(store)` uses `(store)/not-found.tsx`.
 */
export default async function NotFound() {
  const settings = await getSiteSettings();
  return (
    <NuqsAdapter>
      <Header
        whatsappHref={buildWhatsAppLink(settings.whatsappNumber)}
        instagramHandle={settings.instagramHandle}
      />
      <main className="flex-1">
        <NotFoundContent />
      </main>
      <Footer />
      <StoreToaster />
    </NuqsAdapter>
  );
}
