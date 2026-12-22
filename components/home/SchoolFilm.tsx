"use client";

import { useRef, useState } from "react";
import { PlayCircle, X } from "lucide-react";

/** "Watch our school film" button + native <dialog>. The video loads only when opened. */
export function SchoolFilm({ poster, className = "" }: { poster: string; className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  // The player (and its poster) is only mounted once the visitor asks for it.
  const [mounted, setMounted] = useState(false);

  const open = () => {
    setMounted(true);
    dialogRef.current?.showModal();
    requestAnimationFrame(() => void videoRef.current?.play().catch(() => undefined));
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button type="button" onClick={open} className={className}>
        <PlayCircle className="h-5 w-5" aria-hidden="true" />
        Watch our school film
      </button>
      <dialog
        ref={dialogRef}
        aria-label="The Pathseekers International School campus film"
        onClose={() => videoRef.current?.pause()}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="m-auto w-[min(960px,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-navy-950/85 backdrop:backdrop-blur-sm"
      >
        <div className="relative">
          <button
            type="button"
            onClick={close}
            className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" aria-hidden="true" />
            <span className="sr-only">Close video</span>
          </button>
          {mounted && (
            <video
              ref={videoRef}
              className="aspect-video w-full rounded-xl bg-black shadow-2xl"
              src="/videos/tpis-school-film.mp4"
              poster={poster}
              controls
              playsInline
              preload="none"
            />
          )}
        </div>
      </dialog>
    </>
  );
}
