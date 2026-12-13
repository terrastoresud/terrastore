import Link from "next/link";
import type { FigureLink, RelatedLink } from "@/content/types";
import { Icon } from "@/components/icon";
import { Media } from "@/components/media";
import { mailtoHref, phoneHref, siteConfig, whatsappHref } from "@/lib/site-config";
import { frTypo } from "@/lib/typography";

export function SolutionFigures({ title, items }: { title: string; items: FigureLink[] }) {
  if (!items.length) return null;
  return (
    <section className="mt-16 border-t border-line pt-10 md:mt-24 md:pt-14" aria-labelledby="figures-titre">
      <h2 id="figures-titre" className="text-[1.7rem] leading-[1.15] font-medium md:text-4xl">
        {frTypo(title)}
      </h2>
      <ul className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={`${item.href}-${item.imageId}`}>
            <Link href={item.href} className="group block">
              <p className="mb-3 text-sm font-medium tracking-wide underline-offset-4 group-hover:underline">{frTypo(item.label)}</p>
              <Media id={item.imageId} caption={item.caption} sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 100vw" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export { MobileCta } from "@/components/mobile-cta";

export function RelatedLinks({
  items,
  title = "Pour aller plus loin",
  id,
}: {
  items: RelatedLink[];
  title?: string;
  id?: string;
}) {
  if (!items.length) return null;
  return (
    <section id={id} className="border-t border-line pt-10 md:pt-14" aria-labelledby="liens-utiles">
      <h2 id="liens-utiles" className="text-[1.7rem] leading-[1.15] font-medium md:text-4xl">
        {title}
      </h2>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="group grid gap-1 py-5 sm:grid-cols-[minmax(0,16rem)_1fr] sm:items-baseline sm:gap-8">
              <span className="text-lg font-medium underline-offset-4 group-hover:underline">{frTypo(item.label)}</span>
              <span className="text-sm leading-6 text-muted">{frTypo(item.text)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CtaBand({
  title,
  text,
  studyHref = "/contact",
  studyLabel = "Étudier mon projet",
  id,
}: {
  title: string;
  text: string;
  studyHref?: string;
  studyLabel?: string;
  id?: string;
}) {
  const tel = phoneHref();
  const mail = mailtoHref();
  const whatsapp = whatsappHref("Bonjour Terrastore, je souhaite étudier un projet.");
  const outline =
    "btn inline-flex w-full min-w-0 gap-2 border border-inverse text-inverse hover:bg-inverse hover:text-ink sm:w-auto";

  return (
    <section id={id} className="band relative overflow-hidden bg-ink text-inverse" aria-labelledby="cta-final">
      <div className="relative mx-auto flex max-w-[1200px] flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between md:gap-12 md:py-16 lg:px-10">
        <div className="min-w-0">
          <h2 id="cta-final" className="max-w-[16ch] text-[1.7rem] leading-[1.15] font-medium md:text-4xl">
            {frTypo(title)}
          </h2>
          <p className="mt-4 max-w-[46ch] leading-7 text-[#ddd6cc]">{frTypo(text)}</p>
        </div>
        <div className="flex min-w-0 flex-col gap-3 md:max-w-[34rem] md:items-end">
          <Link href={studyHref} className="btn inline-flex w-full bg-inverse text-ink hover:bg-sand sm:w-auto" data-track="quote_cta">
            {studyLabel}
          </Link>
          {tel || whatsapp || mail ? (
            <ul className="grid gap-3 sm:flex sm:flex-wrap md:justify-end" aria-label="Contacter Terrastore">
              {tel && siteConfig.phone ? (
                <li className="min-w-0">
                  <a className={outline} href={tel} data-track="phone_click">
                    <Icon name="phone" />
                    <span className="truncate">{siteConfig.phone}</span>
                  </a>
                </li>
              ) : null}
              {whatsapp ? (
                <li className="min-w-0">
                  <a className={outline} href={whatsapp} data-track="whatsapp_click">
                    <Icon name="chat" />
                    WhatsApp
                  </a>
                </li>
              ) : null}
              {mail && siteConfig.email ? (
                <li className="min-w-0">
                  <a className={outline} href={mail}>
                    <Icon name="mail" className="size-[1.35rem]" />
                    <span className="truncate">{siteConfig.email}</span>
                  </a>
                </li>
              ) : null}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
