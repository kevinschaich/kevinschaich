import type { Metadata } from "next";
import { metadata as siteMetadata } from "@/app/layout";
import { KITS } from "./kits";
import { Shell, SLATE } from "./shell";

const TITLE = "Free files from my posts | Kevin Schaich";
const DESCRIPTION = "The files behind what I post on X. No email, no course.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/kits" },
  openGraph: { ...siteMetadata.openGraph, title: TITLE, description: DESCRIPTION, url: "https://kevinschaich.com/kits" },
  twitter: { ...siteMetadata.twitter, title: TITLE, description: DESCRIPTION },
};

export default function Kits() {
  return (
    <Shell sheet="KS-KT-000">
      <header className="text-center">
        <p className={`${SLATE} text-ink-55`}>Free files</p>
        <h1 className="mt-5 font-serif text-[clamp(2rem,8vw,2.75rem)] leading-[.96] heading-weight tracking-[-.045em]">
          Which one do you <span className="glow-hot italic">want?</span>
        </h1>
        <p className="mt-5 text-ink-66">{DESCRIPTION}</p>
      </header>

      <nav aria-label="Files" className="mt-[clamp(32px,6vh,56px)] border-t border-hair">
        <ul>
          {KITS.map((kit) => (
            <li key={kit.slug}>
              <a
                href={`/kits/${kit.slug}`}
                className="group flex items-baseline justify-between gap-5 border-b border-hair py-[15px] transition-colors duration-300 hover:text-gold"
              >
                <span>
                  <span className="block text-[1.0625rem]">{kit.title}</span>
                  <span className="mt-1 block font-mono text-[11px] tracking-[.18em] text-ink-52 uppercase transition-colors duration-300 group-hover:text-gold">
                    {kit.tag}
                  </span>
                </span>
                <span aria-hidden className="text-ink-52 group-hover:text-gold">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </Shell>
  );
}
