"use client";

import { usePathname } from "next/navigation";
import { splitPath } from "@/lib/i18n";

// Kept local so a failure in the copy files cannot break the error page itself.
const text = {
  en: { title: "Something went wrong", body: "The page could not be shown. Trying again usually helps.", retry: "Try again" },
  fr: { title: "Un problème est survenu", body: "La page n’a pas pu s’afficher. Réessayer suffit en général.", retry: "Réessayer" },
};

export default function ErrorPage({ reset }: { reset: () => void }) {
  const copy = text[splitPath(usePathname()).locale];
  return (
    <div className="wrap message" role="alert">
      <h1>{copy.title}</h1>
      <p className="lead">{copy.body}</p>
      <button type="button" className="button" onClick={reset}>
        {copy.retry}
      </button>
    </div>
  );
}
