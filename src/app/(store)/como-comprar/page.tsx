import Link from "next/link";
import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/settings";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import {
  CONTENT_PAGE_CLASS,
  CONTENT_PAGE_LEAD_CLASS,
  CONTENT_PAGE_TITLE_CLASS,
  ContentPageBreadcrumb,
  getContentPageBreadcrumbs,
} from "@/components/store/content-page";
import { JsonLd } from "@/components/store/json-ld";
import { PageCtaPair } from "@/components/store/page-cta-pair";
import * as copy from "@/lib/copy/es";

const { title: PAGE_TITLE, description } = copy.pages.howToBuy;
const PAGE_PATH = "/como-comprar";
const { howToBuy } = copy;
const { faqs } = howToBuy;

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description,
  path: PAGE_PATH,
});

const breadcrumbs = getContentPageBreadcrumbs(PAGE_TITLE, PAGE_PATH);

function buildSteps(shippingInfo: string) {
  return [
    ...howToBuy.steps,
    { title: howToBuy.lastStep, description: shippingInfo },
  ];
}

function buildFaqs(shippingInfo: string) {
  return [
    faqs.original,
    {
      question: faqs.decant.question,
      answer: (
        <>
          {faqs.decant.answer}{" "}
          <Link
            href="/presentaciones"
            className="relative underline underline-offset-2 before:absolute before:inset-x-0 before:-inset-y-3 hover:text-foreground"
          >
            {copy.pages.presentations.title}
          </Link>
          .
        </>
      ),
    },
    { question: faqs.shipping.question, answer: shippingInfo },
    faqs.charge,
    faqs.change,
  ];
}

export default async function HowToBuyPage() {
  const settings = await getSiteSettings();
  const steps = buildSteps(settings.shippingInfo);
  const faqs = buildFaqs(settings.shippingInfo);

  return (
    <div className={CONTENT_PAGE_CLASS}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <ContentPageBreadcrumb title={PAGE_TITLE} />

      <h1 className={CONTENT_PAGE_TITLE_CLASS}>{PAGE_TITLE}</h1>
      <p className={CONTENT_PAGE_LEAD_CLASS}>{howToBuy.lead}</p>

      <ol className="mt-10 flex flex-col gap-8">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-5">
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground"
            >
              {index + 1}
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-bold">{step.title}</h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <PageCtaPair
        whatsappNumber={settings.whatsappNumber}
        message={copy.whatsapp.beforeBuying}
      />

      <section className="mt-16 border-t border-border pt-10">
        <h2 className="text-sm font-bold tracking-[0.12em] text-muted-foreground uppercase">
          {howToBuy.faqTitle}
        </h2>
        <dl className="mt-6 flex flex-col gap-6">
          {faqs.map((faq) => (
            <div key={faq.question} className="flex flex-col gap-1.5">
              <dt className="text-base font-bold">{faq.question}</dt>
              <dd className="text-base leading-relaxed text-muted-foreground">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
