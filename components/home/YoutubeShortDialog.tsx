"use client";

import { useCallback, useEffect, useId, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "@/components/common/LenisContext";

const YOUTUBE_SHORT_ID = "RHBgC_OmQLo";

type YoutubeShortDialogProps = {
  title: string;
  closeAria: string;
  children: (open: () => void) => ReactNode;
};

export default function YoutubeShortDialog({
  title,
  closeAria,
  children,
}: YoutubeShortDialogProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const titleId = useId();
  const lenis = useLenis();

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    lenis?.stop();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [open, close, lenis]);

  return (
    <>
      {children(() => setOpen(true))}
      {mounted && open
        ? createPortal(
            <div
              className="caliber-video-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              data-lenis-prevent=""
              onClick={close}
            >
              <button
                type="button"
                className="caliber-video-dialog__close"
                aria-label={closeAria}
                onClick={close}
              >
                <span aria-hidden>×</span>
              </button>
              <div
                className="caliber-video-dialog__frame"
                onClick={(event) => event.stopPropagation()}
              >
                <h2 id={titleId} className="visually-hidden">
                  {title}
                </h2>
                <iframe
                  src={`https://www.youtube.com/embed/${YOUTUBE_SHORT_ID}?autoplay=1&rel=0&modestbranding=1`}
                  title={title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

export function PlayIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      version="1.1"
      viewBox="0 0 18 18"
      aria-hidden
    >
      <path d="M5,2h3v2h3v2h3v2h2v2h-2v2h-3v2h-3v2h-3V2Z" />
    </svg>
  );
}
