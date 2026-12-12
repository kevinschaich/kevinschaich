import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { metadata as siteMetadata } from "@/app/layout";
import { HANDLE, KITS } from "../kits";
import { Shell, SLATE } from "../shell";
import { Gate } from "./gate";

export const dynamicParams = false;

export function generateStaticParams() {
  return KITS.map((kit) => ({ slug: kit.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const kit = KITS.find((k) => k.slug === slug);
  if (!kit) return {};
  const title = `${kit.title} | Kevin Schaich`;
  return {
    title,
    description: kit.desc,
    alternates: { canonical: `/kits/${kit.slug}` },
    openGraph: { ...siteMetadata.openGraph, title, description: kit.desc, url: `https://kevinschaich.com/kits/${kit.slug}` },
    twitter: { ...siteMetadata.twitter, title, description: kit.desc },
  };
}

export default async function KitPage({ params }: Props) {
  const { slug } = await params;
  const index = KITS.findIndex((k) => k.slug === slug);
  const kit = KITS[index];
  if (!kit) notFound();

  return (
    <Shell sheet={`KS-KT-${String(index + 1).padStart(3, "0")}`}>
      <header>
        <p className={`${SLATE} text-gold`}>{kit.tag}</p>
        <h1 className="mt-4 font-serif text-[clamp(1.75rem,7vw,2.375rem)] leading-[1] heading-weight tracking-[-.04em]">
          {kit.title}
        </h1>
        <p className="mt-5 text-ink-66">{kit.desc}</p>
      </header>

      <Gate handle={HANDLE} kit={kit} />

      {kit.list.length > 0 && (
        <section className="mt-[clamp(28px,5vh,44px)]">
          <h2 className={`${SLATE} text-ink-55`}>In the file</h2>
          <p className="mt-3 border-t border-hair pt-4 font-mono text-[12px] leading-[1.9] text-ink-66">
            {kit.list.map((item) => (
              <span key={item} className="mr-3 inline-block whitespace-nowrap">
                {kit.listPrefix}
                {item}
              </span>
            ))}
          </p>
        </section>
      )}

      <p className="mt-[clamp(28px,5vh,44px)] text-center">
        <a href="/kits" className={`${SLATE} text-ink-52 transition-colors duration-300 hover:text-gold`}>
          All files →
        </a>
      </p>
    </Shell>
  );
}
