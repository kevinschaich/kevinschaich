"use client";

import { useEffect, useState } from "react";
import type { Kit } from "../kits";

const STEP = "font-mono text-[11px] leading-[22px] tracking-[.18em] uppercase text-ink-55";
const BUTTON =
  "flex w-full items-baseline justify-between gap-5 border border-hair px-5 py-[15px] text-[1.0625rem] transition-colors duration-300";

/**
 * Follow, then download. Nothing here can see whether the visitor follows, and the page says so: the file opens
 * once the follow button has been pressed, and stays open in this browser.
 */
export function Gate({ handle, kit }: { handle: string; kit: Kit }) {
  const key = `kit:${kit.slug}`;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(key) === "1") setOpen(true);
    } catch {}
  }, [key]);

  function unlock() {
    setTimeout(() => {
      setOpen(true);
      try {
        localStorage.setItem(key, "1");
      } catch {}
    }, 600);
  }

  return (
    <section className="mt-[clamp(28px,5vh,44px)]">
      <p className={STEP}>1 · Follow so you get the next one</p>
      <a
        href={`https://x.com/intent/follow?screen_name=${handle}`}
        target="_blank"
        rel="noopener"
        onClick={unlock}
        className={`${BUTTON} mt-2 bg-ink text-bg hover:bg-gold`}
      >
        <span>Follow @{handle}</span>
        <span aria-hidden>𝕏</span>
      </a>

      <p className={`${STEP} mt-6`}>2 · Take the file</p>
      {open ? (
        <a href={kit.file.url} download={kit.file.name} className={`${BUTTON} mt-2 border-gold text-gold hover:bg-gold hover:text-bg`}>
          <span>Download {kit.file.name}</span>
          <span aria-hidden>↓</span>
        </a>
      ) : (
        <span aria-disabled className={`${BUTTON} mt-2 cursor-not-allowed text-ink-52`}>
          <span>Download {kit.file.name}</span>
          <span aria-hidden>↓</span>
        </span>
      )}
      <p className="mt-2 font-mono text-[11px] leading-[1.7] text-ink-52">{kit.file.meta}</p>
      {!open && (
        <p className="mt-2 text-[.875rem] text-ink-55">
          Opens when you press Follow. I can&rsquo;t check that you did. I&rsquo;m trusting you.
        </p>
      )}

      {open && (
        <div className="mt-6">
          {kit.extras.length > 0 && (
            <p className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[12px] text-ink-66">
              {kit.extras.map((extra) => (
                <a key={extra.url} href={extra.url} download={extra.name} className="underline decoration-hair underline-offset-4 hover:text-gold">
                  {extra.label} ↓
                </a>
              ))}
            </p>
          )}
          <ol className="mt-5 list-decimal space-y-1 border-t border-hair pt-4 pl-5 text-[.9375rem] text-ink-66">
            {kit.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
