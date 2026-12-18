"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { MediaAsset } from "@/types";
import { MEDIA_KIND_LABELS } from "@/data/media";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface MediaGridProps {
  assets: MediaAsset[];
}

/** Responsive labeled media gallery with an accessible lightbox. */
export function MediaGrid({ assets }: MediaGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  const close = useCallback(() => setActiveIndex(null), []);
  const showNext = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % assets.length)),
    [assets.length]
  );
  const showPrevious = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? null : (i - 1 + assets.length) % assets.length
      ),
    [assets.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrevious();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, showNext, showPrevious]);

  const active = activeIndex !== null ? assets[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {assets.map((asset, index) => (
          <article key={asset.id} className="card card-hover overflow-hidden">
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              className="block w-full text-left"
              aria-label={`Open image: ${asset.title}`}
            >
              <div className="relative aspect-video overflow-hidden bg-moraingy-deep">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset.url}
                  alt={asset.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full border border-moraingy-gold/60 bg-moraingy-deep/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-moraingy-gold">
                  {MEDIA_KIND_LABELS[asset.kind]}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-semibold text-moraingy-ivory">
                  {asset.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-moraingy-ivory/70">
                  {asset.description}
                </p>
                {asset.attribution && (
                  <p className="mt-2 text-xs text-moraingy-stone">
                    {asset.attribution}
                  </p>
                )}
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-moraingy-deep/95 p-4"
            onClick={close}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-sm p-2 text-moraingy-ivory transition-colors hover:text-moraingy-gold"
            >
              <X size={28} aria-hidden />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
              className="absolute left-2 rounded-sm p-3 text-moraingy-ivory transition-colors hover:text-moraingy-gold md:left-6"
            >
              <ChevronLeft size={36} aria-hidden />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-2 rounded-sm p-3 text-moraingy-ivory transition-colors hover:text-moraingy-gold md:right-6"
            >
              <ChevronRight size={36} aria-hidden />
            </button>

            <div
              className="max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.url}
                alt={active.alt}
                className="max-h-[70vh] w-auto rounded-sm border border-moraingy-gold/25"
              />
              <div className="mt-4 text-center">
                <p className="inline-block rounded-full border border-moraingy-gold/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-moraingy-gold">
                  {MEDIA_KIND_LABELS[active.kind]}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-moraingy-ivory">
                  {active.title}
                </h3>
                <p className="mx-auto mt-1 max-w-xl text-sm text-moraingy-ivory/70">
                  {active.description}
                </p>
                <p className="mt-2 text-xs text-moraingy-stone">
                  {activeIndex !== null && `${activeIndex + 1} / ${assets.length}`}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
