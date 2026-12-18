import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Accordion } from "@/components/ui/Accordion";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about MORAINGY: status, platforms, fighters, heritage mission and how to contribute.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    id: "what-is",
    question: "What is MORAINGY?",
    answer:
      "MORAINGY is a combat video game inspired by the fighting traditions of Madagascar, built to preserve and celebrate the legacy of Malagasy fighters — from the southernmost communities to the northernmost villages, across generations and the diaspora.",
  },
  {
    id: "morengy-spelling",
    question: "Is it MORAINGY or MORENGY?",
    answer:
      "MORAINGY is the provisional public brand for the expanded national project; MORENGY is the legacy spelling still used in repository names and technical identifiers. The final spelling is a founder decision.",
  },
  {
    id: "status",
    question: "Is the game finished?",
    answer:
      "No. The Unity project reached a Phase 1 combat prototype milestone in November 2025. The project is currently in its foundations phase (research, verification, audit). No release date exists, and the website never claims otherwise.",
  },
  {
    id: "real-fighters",
    question: "Are real fighters in the game?",
    answer:
      "Real fighters will only appear after identity verification, sourced biography and explicit permission from the fighter or their family — including likeness, voice and commercial use. Today, only clearly labeled fictional concept characters are shown.",
  },
  {
    id: "nominate",
    question: "How do I nominate a fighter?",
    answer:
      "The nomination path is designed (see Submit a Fighter) but not yet live: the secure review backend is not configured. When it opens, nominations are researched and never auto-published.",
  },
  {
    id: "languages",
    question: "Which languages will the game support?",
    answer:
      "Malagasy, French and English are the target languages, with Malagasy as the foundation. Translations will be human-reviewed; provisional translations are marked as such.",
  },
  {
    id: "free",
    question: "Will the Hall of Legends cost money?",
    answer:
      "No. Basic verified biographies and memorials are always free — in the game and on the website. They will never be paywalled or skill-gated.",
  },
  {
    id: "contribute",
    question: "How can I contribute?",
    answer:
      "You can follow development, nominate fighters when the channel opens, contribute verified cultural knowledge, translate, create licensed music or art, or join testing when a build exists. See the Community page.",
  },
  {
    id: "platforms",
    question: "Which platforms?",
    answer:
      "The plan targets Android first (offline, mobile-first), with PC and further platforms proposed for later phases subject to resources and validation. Planning targets, not commitments.",
  },
];

export default function FaqPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Questions"
        title="Frequently Asked"
        subtitle="Straight answers about the game, the heritage mission and how to take part."
      />
      <section className="section bg-moraingy-obsidian">
        <div className="container-page max-w-3xl">
          <Accordion items={faqs} />
        </div>
      </section>
    </div>
  );
}
