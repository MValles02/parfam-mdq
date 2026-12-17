import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { GuideShell } from "@/components/store/guide-nav";
import { PageCtaPair } from "@/components/store/page-cta-pair";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getSiteSettings } from "@/lib/settings";
import * as copy from "@/lib/copy/es";

const { title: PAGE_TITLE, description } = copy.pages.concentrations;
const PAGE_PATH = "/concentraciones";
const text = copy.concentrations;

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description,
  path: PAGE_PATH,
});

// Bar widths are literal classes so Tailwind can see them at build time; one
// per level, in the catalogue's order.
const BARS = ["w-[12%]", "w-[20%]", "w-[45%]", "w-[72%]", "w-full"];

export default async function ConcentracionesPage() {
  const settings = await getSiteSettings();

  return (
    <GuideShell current={PAGE_PATH} title={PAGE_TITLE}>
      <article>
        <h1 className="text-4xl font-extrabold tracking-[-0.03em] lg:text-6xl">
          {text.title}
        </h1>

        <p className="mt-8 text-lg leading-relaxed">{text.lead}</p>

        <h2 className="mt-12 text-lg font-bold">{text.tableTitle}</h2>
        <Table className="mt-4">
          <TableHeader>
            <TableRow>
              {text.columns.map((column) => (
                <TableHead key={column}>{column}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {text.levels.map((level, index) => (
              <TableRow key={level.name}>
                <TableCell className="min-w-40 font-bold whitespace-normal">
                  {level.name}
                  <div
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-full rounded-full bg-secondary"
                  >
                    <div
                      className={`h-full rounded-full bg-primary ${BARS[index]}`}
                    />
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {level.essence}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {level.duration}
                </TableCell>
                <TableCell className="min-w-40 whitespace-normal text-muted-foreground">
                  {level.ideal}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="mt-3 text-sm text-muted-foreground/70">
          {text.tableNote}
        </p>

        <div className="mt-10 flex flex-col gap-4">
          {text.notes.map((note) => (
            <div
              key={note.title}
              className="flex flex-col gap-2 rounded border border-border bg-card p-6"
            >
              <h2 className="text-lg font-bold">{note.title}</h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {note.body}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 rounded bg-secondary p-5 text-base leading-relaxed">
          {text.tip}
        </p>

        <Link
          href="/presentaciones"
          className="mt-12 flex min-h-11 items-center justify-between gap-4 rounded border border-dashed border-input p-5 hover:bg-muted lg:hidden"
        >
          <span className="flex flex-col gap-0.5">
            <span className="text-base font-bold">{text.next.title}</span>
            <span className="text-sm text-muted-foreground">
              {text.next.body}
            </span>
          </span>
          <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
        </Link>

        <PageCtaPair
          whatsappNumber={settings.whatsappNumber}
          message={copy.whatsapp.concentrations}
        />
      </article>
    </GuideShell>
  );
}
