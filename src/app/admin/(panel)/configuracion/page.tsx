import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/page-header";
import { getEditableSettings } from "@/lib/admin/settings";
import { SITE_URL } from "@/lib/seo";
import { siteDefaults } from "@/lib/site";
import { SettingsForm } from "./_components/settings-form";
import * as copy from "@/lib/copy/es";

export const metadata: Metadata = { title: copy.admin.settings.title };

export default async function SettingsPage() {
  const settings = await getEditableSettings();

  return (
    <>
      <PageHeader
        title={copy.admin.settings.title}
        description={copy.admin.settings.lead}
      />
      <div className="p-4 sm:p-8">
        <SettingsForm
          settings={settings}
          brandName={siteDefaults.name}
          siteHost={new URL(SITE_URL).host}
        />
      </div>
    </>
  );
}
