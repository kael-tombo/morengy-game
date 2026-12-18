"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ConceptLabel } from "@/components/ui/StatusBadge";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** Optional hero image (concept art only unless verified otherwise). */
  image?: { src: string; alt: string; label: string };
}

/** Consistent inner-page hero. */
export function PageHeader({ eyebrow, title, subtitle, image }: PageHeaderProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-moraingy-gold/15 bg-moraingy-deep">
      {image && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 hero-overlay" aria-hidden />
        </>
      )}
      <div className="container-page relative py-24 md:py-32">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h1 className="text-4xl text-moraingy-ivory md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-lg text-moraingy-ivory/80 md:text-xl">
              {subtitle}
            </p>
          )}
          {image && (
            <p className="mt-6">
              <ConceptLabel />
              <span className="ml-3 text-xs text-moraingy-stone">
                {image.label}
              </span>
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
