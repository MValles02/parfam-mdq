import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { VARIANT_KIND_LABELS } from "@/lib/catalog";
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

const { title: PAGE_TITLE, description } = copy.pages.presentations;
const PAGE_PATH = "/presentaciones";
const text = copy.presentations;

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description,
  path: PAGE_PATH,
});

export default async function PresentationsPage() {
  const settings = await getSiteSettings();

  return (
    <GuideShell current={PAGE_PATH} title={PAGE_TITLE}>
      <article>
        <h1 className="text-4xl font-extrabold tracking-[-0.03em] lg:text-6xl">
          {text.title}
        </h1>

        <p className="mt-8 text-lg leading-relaxed">{text.lead}</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {text.cards.map((card) => (
            <div
              key={card.name}
              className="flex flex-col gap-2 rounded border border-border bg-card p-6"
            >
              <h2 className="text-lg font-bold">{card.name}</h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 text-lg font-bold">{text.comparisonTitle}</h2>
        <Table className="mt-4">
          <TableHeader>
            <TableRow>
              <TableHead>
                <span className="sr-only">{text.comparisonRow}</span>
              </TableHead>
              <TableHead>{VARIANT_KIND_LABELS.DECANT}</TableHead>
              <TableHead>{VARIANT_KIND_LABELS.FULL_BOTTLE}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {text.comparison.map((item) => (
              <TableRow key={item.row}>
                <TableCell className="font-bold whitespace-normal">
                  {item.row}
                </TableCell>
                <TableCell className="whitespace-normal text-muted-foreground">
                  {item.decant}
                </TableCell>
                <TableCell className="whitespace-normal text-muted-foreground">
                  {item.bottle}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <h2 className="mt-12 text-lg font-bold">{text.choicesTitle}</h2>
        <dl className="mt-4 flex flex-col gap-5">
          {text.choices.map((choice) => (
            <div key={choice.situation} className="flex flex-col gap-1">
              <dt className="text-base font-bold">
                {choice.situation} → {choice.pick}
              </dt>
              <dd className="text-base leading-relaxed text-muted-foreground">
                {choice.reason}
              </dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-12 text-lg font-bold">{text.faqTitle}</h2>
        <dl className="mt-4 flex flex-col gap-5">
          {text.faqs.map((faq) => (
            <div key={faq.question} className="flex flex-col gap-1">
              <dt className="text-base font-bold">{faq.question}</dt>
              <dd className="text-base leading-relaxed text-muted-foreground">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>

        <Link
          href="/concentraciones"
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
          message={copy.whatsapp.presentations}
        />
      </article>
    </GuideShell>
  );
}
