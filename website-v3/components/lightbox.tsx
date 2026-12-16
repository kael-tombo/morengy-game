"use client";

import Image from "next/image";
import { useRef } from "react";

type Props = {
  image: { src: string; width: number; height: number; alt: string; title: string };
  caption: string;
  credit: string;
  labels: { open: string; close: string };
  children: React.ReactNode;
};

/** The native dialog provides the focus trap, Escape and focus return. */
export function Lightbox({ image, caption, credit, labels, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      {children}
      <button type="button" className="text-link" onClick={() => dialog.current?.showModal()}>
        {labels.open}
        <span className="sr-only">: {image.title}</span>
      </button>
      <dialog ref={dialog} className="lightbox" aria-label={image.title}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 75rem) 72rem, 100vw"
          loading="lazy"
        />
        <p>
          <strong>{caption}</strong> {credit}
        </p>
        <button type="button" className="button" onClick={() => dialog.current?.close()}>
          {labels.close}
        </button>
      </dialog>
    </>
  );
}
