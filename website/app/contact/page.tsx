import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UnavailableNotice } from "@/components/ui/UnavailableNotice";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact MORAINGY. The contact channel is being set up — this page shows the real status honestly, with the public repository as the open channel today.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        subtitle="Questions, corrections, contributions — the channel is being built to receive them properly."
      />

      <section className="section bg-moraingy-obsidian">
        <div className="container-page max-w-3xl">
          <UnavailableNotice title="The contact channel is not configured yet">
            <p>
              There is no verified contact email or form backend for this
              project yet. This page will never show a fake success message:
              until a real channel exists, it is honest about the gap.
            </p>
            <p>
              The open channel today is the public repository — issues and
              discussions there are real, visible and archived:
            </p>
            <p>
              <a
                href="https://github.com/kael-tombo/morengy-game"
                target="_blank"
                rel="noopener noreferrer"
                className="text-moraingy-gold underline decoration-moraingy-gold/40 underline-offset-2 hover:text-moraingy-ivory"
              >
                github.com/kael-tombo/morengy-game
              </a>
            </p>
          </UnavailableNotice>

          <div className="mt-10">
            <SectionHeading
              eyebrow="What to Contact About"
              title="Common Reasons"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Corrections",
                  text: "You are a fighter or family member and something published needs correcting.",
                  href: "/community/submit-fighter",
                  cta: "Request a correction",
                },
                {
                  title: "Nominations",
                  text: "You know a documented fighter whose story should be preserved.",
                  href: "/community/submit-fighter",
                  cta: "Nominate a fighter",
                },
                {
                  title: "Press & partnership",
                  text: "Media and partner inquiries — once a channel is configured.",
                  href: "/about",
                  cta: "About the project",
                },
                {
                  title: "Technical issues",
                  text: "Bugs in the website or game — report them on GitHub.",
                  href: "https://github.com/kael-tombo/morengy-game/issues",
                  cta: "Open an issue",
                  external: true,
                },
              ].map((item) => (
                <div key={item.title} className="card p-6">
                  <h3 className="font-display text-base font-semibold text-moraingy-gold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/70">
                    {item.text}
                  </p>
                  <div className="mt-4">
                    <ButtonLink
                      href={item.href}
                      variant="secondary"
                      external={item.external}
                    >
                      {item.cta}
                    </ButtonLink>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
