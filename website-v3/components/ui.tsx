import Image from "next/image";
import { platforms, type Status as StatusValue } from "@/content/game";
import { getCopy } from "@/content/copy";
import type { Step } from "@/content/fighters";
import { getAsset, type AssetId } from "@/lib/assets";
import { chalkRing } from "@/lib/chalk";
import { formatDate, type Locale } from "@/lib/i18n";

/** Proposed wordmark: the O is the chalk ring with two fighters in it. */
export function Wordmark() {
  return (
    <span className="wordmark" aria-hidden="true">
      M
      <span className="wordmark-o">
        O
        <svg viewBox="0 0 40 60">
          <path d={chalkRing({ cx: 20, cy: 30, rx: 15, ry: 24, from: -70, to: 275, wobble: 1.6, seed: 11 })} />
          <path className="wordmark-mark" d="M16 22v16M24 22v16" />
        </svg>
      </span>
      RAINGY
    </span>
  );
}

/** A small ring that fills up as work becomes real. The text always carries the meaning. */
export function Status({ status, locale }: { status: StatusValue; locale: Locale }) {
  return (
    <span className="status" data-status={status}>
      {getCopy(locale).status[status]}
    </span>
  );
}

export function ConceptImage({
  id,
  locale,
  sizes,
  priority,
  className = "",
}: {
  id: AssetId;
  locale: Locale;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const asset = getAsset(id);
  return (
    <figure className={`concept ${className}`}>
      <Image
        src={asset.src}
        alt={asset.alt[locale]}
        width={asset.width}
        height={asset.height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
      <figcaption>{getCopy(locale).concept}</figcaption>
    </figure>
  );
}

/** Footprints in a ring: an abstract signature for a character without portrait art. */
export function FootworkMark({ steps, label, seed }: { steps: Step[]; label: string; seed: number }) {
  const trail = steps.map(([x, y]) => `${x},${y}`).join(" ");
  return (
    <svg className="footwork" viewBox="0 0 200 200" role="img" aria-label={label}>
      <path className="footwork-ring" d={chalkRing({ cx: 100, cy: 100, rx: 92, from: -80, to: 268, wobble: 3, seed })} />
      <polyline className="footwork-trail" points={trail} />
      {steps.map(([x, y, heading], index) => (
        <g
          key={index}
          className="footwork-step"
          style={{ "--step": index } as React.CSSProperties}
          transform={`translate(${x} ${y}) rotate(${heading}) scale(${index % 2 ? -1 : 1} 1)`}
        >
          <path d="M-5-3C-6-12 4-14 6-6 7 0 4 3 3 5-1 7-4 3-5-3Z" />
          <ellipse cx="0.5" cy="11" rx="3.6" ry="4.6" />
        </g>
      ))}
    </svg>
  );
}

export function PlatformList({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  return (
    <dl className="platforms">
      {platforms.map((platform) => (
        <div key={platform.id}>
          <dt>{platform.name}</dt>
          <dd>
            <strong>{copy.platformStatus[platform.status]}</strong>
            <span>{platform.needs[locale]}</span>
            {platform.status === "available" && platform.storeUrl && (
              <a href={platform.storeUrl}>{platform.name}</a>
            )}
            <small>
              {copy.game.checked}:{" "}
              <time dateTime={platform.checkedAt}>{formatDate(platform.checkedAt, locale)}</time>
            </small>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function PageIntro({ title, lead, children }: { title: string; lead: string; children?: React.ReactNode }) {
  return (
    <header className="intro wrap">
      <h1>{title}</h1>
      <div>
        <p className="lead">{lead}</p>
        {children}
      </div>
    </header>
  );
}
