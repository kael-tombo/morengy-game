import Link from "next/link";
import { brand } from "@/lib/brand";

export default function NotFound() {
  return (
    <div className="section flex min-h-[60vh] items-center bg-moraingy-obsidian">
      <div className="container-page max-w-xl text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-4xl text-moraingy-ivory md:text-5xl">
          This page has not been found
        </h1>
        <p className="mt-4 leading-relaxed text-moraingy-ivory/70">
          The page you are looking for does not exist or has moved. The routes
          of {brand.name} are deliberately simple — start from home.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="rounded-sm bg-moraingy-gold px-6 py-3 font-semibold text-moraingy-deep transition-colors hover:bg-moraingy-ivory"
          >
            Back to Home
          </Link>
          <Link
            href="/fighters"
            className="rounded-sm border border-moraingy-gold px-6 py-3 font-semibold text-moraingy-gold transition-colors hover:bg-moraingy-gold hover:text-moraingy-deep"
          >
            Explore the Fighters
          </Link>
        </div>
      </div>
    </div>
  );
}
