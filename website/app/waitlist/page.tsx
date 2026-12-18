import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { UnavailableNotice } from "@/components/ui/UnavailableNotice";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Game Waitlist",
  description:
    "MORAINGY game waitlist status: the waitlist opens when a real playable build exists. No fake signup counts, no fake availability.",
  alternates: { canonical: "/waitlist" },
};

export default function WaitlistPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Game Access"
        title="Join the Waitlist"
        subtitle="Be notified when a real playable build exists. No fake scarcity, no fake counters — the waitlist opens when there is something real to test."
      />

      <section className="section bg-moraingy-obsidian">
        <div className="container-page max-w-3xl">
          <UnavailableNotice title="The waitlist is not open yet">
            <p>
              A waitlist is only meaningful when a build is close to being
              testable. MORAINGY is in its foundations phase: research,
              verification workflows and prototype validation.
            </p>
            <p>
              When the waitlist opens, it will collect only an email address,
              a preferred language, an optional platform preference and
              explicit consent — with confirmation and a working unsubscribe
              path.{" "}
              <strong className="text-moraingy-ivory">
                No fake signup counts will ever be displayed.
              </strong>
            </p>
          </UnavailableNotice>

          <div className="card mt-8 p-8">
            <h2 className="font-display text-lg font-semibold text-moraingy-ivory">
              While you wait
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-moraingy-ivory/75">
              <li>
                • Follow the{" "}
                <Link href="/news" className="text-moraingy-gold underline decoration-moraingy-gold/40 underline-offset-2 hover:text-moraingy-ivory">
                  development journal
                </Link>{" "}
                for real milestones.
              </li>
              <li>
                • Read the{" "}
                <Link href="/roadmap" className="text-moraingy-gold underline decoration-moraingy-gold/40 underline-offset-2 hover:text-moraingy-ivory">
                  roadmap
                </Link>{" "}
                to see what comes first.
              </li>
              <li>
                • Watch the{" "}
                <a
                  href="https://github.com/kael-tombo/morengy-game"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-moraingy-gold underline decoration-moraingy-gold/40 underline-offset-2 hover:text-moraingy-ivory"
                >
                  public repository
                </a>{" "}
                — development happens in the open.
              </li>
            </ul>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/news">Follow Development</ButtonLink>
              <ButtonLink href="/community/submit-fighter" variant="secondary">
                Nominate a Fighter
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
