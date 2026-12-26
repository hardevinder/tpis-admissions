"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

import { gallery as items } from "@/config/content";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  const openAt = (index: number) => {
    setActive(index);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (delta: number) => setActive((i) => (i === null ? i : (i + delta + items.length) % items.length)),
    [],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    dialog.addEventListener("keydown", onKey);
    return () => dialog.removeEventListener("keydown", onKey);
  }, [step]);

  const current = active === null ? null : items[active];

  return (
    <>
      <ul className="mt-10 grid auto-rows-[7.5rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:grid-cols-3 sm:gap-4 lg:auto-rows-[13rem] lg:grid-cols-4">
        {items.map((item, i) => (
          <li key={item.src.src} className={i === 0 ? "col-span-2 row-span-2" : i === 5 ? "col-span-2" : ""}>
            <button
              type="button"
              onClick={() => openAt(i)}
              className="group relative block h-full w-full overflow-hidden rounded-xl bg-sand text-left"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes={i === 0 || i === 5 ? "(min-width: 1024px) 50vw, (min-width: 640px) 66vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"}
                placeholder="blur"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-navy-950/80 to-transparent p-3 pt-10 text-xs font-medium text-white opacity-100 transition-opacity sm:text-sm lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
                {item.caption}
                <Expand className="h-4 w-4 shrink-0" aria-hidden="true" />
              </span>
              <span className="sr-only">: open larger photo</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Photo viewer"
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-navy-950/92"
      >
        {current && (
          <div className="flex h-full flex-col items-center justify-center px-3 py-16 sm:px-16">
            <figure className="relative flex max-h-full w-full max-w-5xl flex-col items-center">
              <Image
                key={current.src.src}
                src={current.src}
                alt={current.alt}
                sizes="(min-width: 1024px) 1024px, 100vw"
                placeholder="blur"
                className="h-auto max-h-[78dvh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
              />
              <figcaption className="mt-4 text-center text-sm text-white/85" aria-live="polite">
                {current.caption}
                <span className="ml-2 text-white/50">
                  {(active ?? 0) + 1} / {items.length}
                </span>
              </figcaption>
            </figure>
            <button
              type="button"
              onClick={close}
              className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">Close photo viewer</span>
            </button>
            <button
              type="button"
              onClick={() => step(-1)}
              className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              <span className="sr-only">Previous photo</span>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
              <span className="sr-only">Next photo</span>
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
