import { notFound } from "next/navigation";

/** Sends every unknown path to the localized not-found page with a real 404 status. */
export default function Missing(): never {
  notFound();
}
