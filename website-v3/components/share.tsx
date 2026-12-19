"use client";

import { useState, useSyncExternalStore } from "react";

const subscribe = (listener: () => void) => {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
};

/** A value after the # of the address. It stays in the browser and is never sent to the server. */
export function useHashValue(name: string): string {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  return new URLSearchParams(hash.slice(1)).get(name) ?? "";
}

export type ShareLabels = { link: string; copy: string; copied: string; select: string };

/** The link is always visible in a field, so it can be copied by hand where the button is refused. */
export function ShareLink({ path, labels }: { path: string; labels: ShareLabels }) {
  const origin = useSyncExternalStore(() => () => {}, () => window.location.origin, () => "");
  const url = origin + path;
  const [answer, setAnswer] = useState({ url: "", text: "" });
  return (
    <div className="share">
      <label>
        {labels.link}
        <input readOnly value={url} onFocus={(event) => event.target.select()} />
      </label>
      <button
        type="button"
        className="button"
        onClick={() =>
          navigator.clipboard.writeText(url).then(
            () => setAnswer({ url, text: labels.copied }),
            () => setAnswer({ url, text: labels.select }),
          )
        }
      >
        {labels.copy}
      </button>
      <p role="status">{answer.url === url && answer.text}</p>
    </div>
  );
}
