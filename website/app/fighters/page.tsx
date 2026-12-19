import { Suspense } from "react";
import { FightersIntro } from "@/components/pages/FightersIntro";
import { FighterExplorer } from "@/components/pages/FightersView";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/fighters",
  title: "Fighters",
  description:
    "A sourced research register of Malagasy fighters, from traditional Moraingy to modern combat.",
});

export default function Page() {
  return (
    <>
      <FightersIntro />
      <div className="shell py-12 md:py-16">
        {/* Reads URL parameters, so it renders in the browser. */}
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <FighterExplorer />
        </Suspense>
      </div>
    </>
  );
}
