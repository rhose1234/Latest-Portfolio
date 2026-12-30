"use client";

import { useEffect, useRef, useState } from "react";
import { ME } from "@/lib/data";

/** The Calendly calendar in a window over the page, so booking a call never leaves the site.
    It opens for any link to ME.calendly, so those stay ordinary links that still work without JavaScript or in a new tab. */
export default function BookingDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [src, setSrc] = useState("");

  useEffect(() => {
    const open = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.("a");
      if (!link?.href.startsWith(ME.calendly)) return;
      event.preventDefault();
      setSrc(`${ME.calendly}?embed_type=Inline&embed_domain=${window.location.host}&primary_color=ea045d`);
      dialog.current?.showModal();
      document.documentElement.style.overflow = "hidden";
    };
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label="Book a call"
      onClose={() => {
        setSrc("");
        document.documentElement.style.overflow = "";
      }}
      // A click on the dialog itself, not its contents, is a click on the backdrop
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-white text-crimson backdrop:bg-crimson/70 backdrop:backdrop-blur-sm md:m-auto md:h-[min(780px,90dvh)] md:w-[min(1060px,92vw)] md:rounded-[28px]"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-crimson/10 py-3 pl-6 pr-3">
          <h2 className="text-lg font-bold tracking-tight">Book a call</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
            className="flex size-11 items-center justify-center rounded-full bg-crimson/5 transition hover:bg-vivid-pink hover:text-white"
          >
            <svg aria-hidden className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="relative flex-1">
          <p className="absolute inset-x-0 top-1/3 text-center text-crimson/70">Loading the calendar…</p>
          {src && <iframe src={src} title="Pick a time on Calendly" className="absolute inset-0 h-full w-full" />}
        </div>
      </div>
    </dialog>
  );
}
