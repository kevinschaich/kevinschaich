import { Dust } from "@/app/components/dust/dust";
import { HANDLE } from "./kits";

export const SLATE = "font-mono text-[11px] leading-[22px] tracking-[.18em] uppercase";

/** The frame both /kits pages stand in: the home page's slate line, column and bottom strip. */
export function Shell({ sheet, children }: { sheet: string; children: React.ReactNode }) {
  return (
    <>
      <Dust />
      <main className="relative z-[2] flex min-h-dvh flex-col">
        <div
          className={`mx-auto flex w-[min(1560px,calc(100%-clamp(24px,6vw,128px)))] items-center justify-between gap-4 border-t border-hair pt-[10px] ${SLATE}`}
        >
          <a href="/" className="text-gold">
            kevinschaich.com
          </a>
          <span className="text-ink-52">{sheet}</span>
        </div>

        <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center px-5 pt-[clamp(24px,5vh,48px)] pb-[clamp(32px,6vh,64px)]">
          {children}
        </div>

        <footer className="panel border-t border-hair">
          <div className="mx-auto flex w-[min(1560px,calc(100%-clamp(24px,6vw,128px)))] items-center justify-between gap-5 py-[20px] font-mono text-[11px] tracking-[.06em] whitespace-nowrap text-ink-52">
            <a href={`https://x.com/${HANDLE}`} target="_blank" rel="noopener me">
              @{HANDLE.toUpperCase()}
            </a>
            <span>NO EMAIL. NO COURSE.</span>
          </div>
        </footer>
      </main>
    </>
  );
}
