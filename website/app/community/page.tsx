import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { UnavailableNotice } from "@/components/ui/UnavailableNotice";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Join the MORAINGY community: nominate fighters, contribute knowledge, translate, create, playtest. Every contribution serves the game and its heritage mission.",
  alternates: { canonical: "/community" },
};

const pathways = [
  {
    title: "Players",
    text: "Follow development, join the waitlist when a real build is ready, and later: playtest and compete.",
  },
  {
    title: "Fighters & Families",
    text: "Current and former fighters — and their families — can nominate names and stories for the Hall of Legends.",
  },
  {
    title: "Historians & Practitioners",
    text: "Cultural practitioners and researchers can contribute verified regional knowledge and review content.",
  },
  {
    title: "Photographers & Videographers",
    text: "Documented, rightfully-owned imagery of documented events can enrich verified records.",
  },
  {
    title: "Translators",
    text: "Malagasy, French and English — human-reviewed translation is a core need.",
  },
  {
    title: "Musicians",
    text: "Licensed Malagasy music and sound is part of the game's soul.",
  },
  {
    title: "3D Artists & Developers",
    text: "Character, environment and engine work — collaboration channels will be announced when ready.",
  },
  {
    title: "Playtesters",
    text: "The first playable prototype will need patient, honest testers.",
  },
  {
    title: "Diaspora Associations",
    text: "Community organizations can help connect the project with families and memories.",
  },
];

export default function CommunityPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Community"
        title="Build the Legacy Together"
        subtitle="MORAINGY is not a social network and not a marketplace. Every path below exists to serve the game and its heritage mission — nothing else."
      />

      <section className="section bg-moraingy-obsidian">
        <div className="container-page">
          <SectionHeading
            eyebrow="Ways to Contribute"
            title="Nine Paths In"
          />
          <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pathways.map((item) => (
              <div key={item.title} className="card card-hover p-6">
                <h3 className="font-display text-base font-semibold text-moraingy-gold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-moraingy-ivory/70">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-moraingy-gold/10 bg-moraingy-deep">
        <div className="container-page max-w-3xl">
          <SectionHeading
            eyebrow="Honest Status"
            title="What Works Today"
          />
          <div className="space-y-5">
            <UnavailableNotice title="Submission channels are being set up">
              <p>
                The fighter nomination form is designed, but the secure review
                backend is not yet configured. Nothing submitted can be
                received yet — so this website does not pretend otherwise.
              </p>
              <p>
                Until the channel opens, the project grows through the public
                repository:{" "}
                <a
                  href="https://github.com/kael-tombo/morengy-game"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-moraingy-gold underline decoration-moraingy-gold/40 underline-offset-2 hover:text-moraingy-ivory"
                >
                  github.com/kael-tombo/morengy-game
                </a>
                .
              </p>
            </UnavailableNotice>
            <div className="flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/community/submit-fighter">
                See the Nomination Form
              </ButtonLink>
              <ButtonLink href="/waitlist" variant="secondary">
                Game Waitlist Status
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
