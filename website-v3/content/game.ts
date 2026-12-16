import type { Localized } from "@/lib/i18n";
import { repoUrl } from "@/lib/site";

/**
 * planned     : written in a design document only
 * prototyping : source code exists in the repository, no verified build
 * playtest    : testers have played it in an identified build
 * available   : the public can play it in an identified build
 */
export type Status = "planned" | "prototyping" | "playtest" | "available";

type Evidence =
  | { status: "planned" }
  | { status: "prototyping"; source: string }
  | { status: "playtest" | "available"; source: string; buildId: string };

export type Feature = { id: string; name: Localized; text: Localized } & Evidence;

const script = (path: string) => `${repoUrl}/blob/main/Unity/Assets/Scripts/${path}`;

/** The combat loop of the Game Design Bible, with each phase tied to the code behind it. */
export type Phase = Feature & {
  /** Positions of the two fighters in the ring diagram, in percent. */
  you: [number, number];
  rival: [number, number];
};

export const loop: Phase[] = [
  {
    id: "observe",
    name: { en: "Observe", fr: "Observer" },
    text: {
      en: "Read distance and rhythm before you commit. The computer opponent also starts by watching.",
      fr: "Lisez la distance et le rythme avant de vous engager. L’adversaire ordinateur commence lui aussi par observer.",
    },
    status: "prototyping",
    source: script("AI/AIBehavior.cs"),
    you: [25, 66],
    rival: [73, 32],
  },
  {
    id: "position",
    name: { en: "Position", fr: "Se placer" },
    text: {
      en: "Circle, sprint or crouch to choose the angle. Sprinting costs stamina you will want later.",
      fr: "Tournez, sprintez ou baissez-vous pour choisir l’angle. Le sprint coûte une endurance qui vous manquera plus tard.",
    },
    status: "prototyping",
    source: script("Character/FighterController.cs"),
    you: [36, 74],
    rival: [70, 38],
  },
  {
    id: "engage",
    name: { en: "Engage", fr: "Engager" },
    text: {
      en: "Light attacks are quick, heavy attacks hurt. Chain them within half a second to build a combo.",
      fr: "Les attaques légères sont rapides, les lourdes font mal. Enchaînez en moins d’une demi-seconde pour créer un combo.",
    },
    status: "prototyping",
    source: script("Combat/CombatSystem.cs"),
    you: [52, 56],
    rival: [67, 42],
  },
  {
    id: "defend",
    name: { en: "Defend", fr: "Défendre" },
    text: {
      en: "A guard absorbs half the damage and drains stamina while you hold it. A dodge gives up ground instead.",
      fr: "La garde absorbe la moitié des dégâts mais vide l’endurance tant que vous la tenez. L’esquive, elle, cède du terrain.",
    },
    status: "prototyping",
    source: script("Combat/CombatSystem.cs"),
    you: [30, 64],
    rival: [46, 52],
  },
  {
    id: "counter",
    name: { en: "Counter", fr: "Contrer" },
    text: {
      en: "Raise your guard within 0.2 seconds of the hit and it becomes a perfect block, which feeds your special meter.",
      fr: "Levez la garde moins de 0,2 seconde avant l’impact : la parade devient parfaite et remplit votre jauge spéciale.",
    },
    status: "prototyping",
    source: script("Combat/CombatSystem.cs"),
    you: [40, 42],
    rival: [59, 50],
  },
  {
    id: "recover",
    name: { en: "Recover", fr: "Récupérer" },
    text: {
      en: "Tired fighters hit softer. Break away, breathe, and start the next exchange on your terms.",
      fr: "Un combattant fatigué frappe moins fort. Rompez, soufflez, et relancez l’échange à vos conditions.",
    },
    status: "prototyping",
    source: script("Character/FighterStats.cs"),
    you: [24, 32],
    rival: [72, 64],
  },
];

export type Mode = Feature & { founders: boolean };

export const modes: Mode[] = [
  {
    id: "quick-fight",
    name: { en: "Quick fight", fr: "Combat rapide" },
    text: {
      en: "One against one, offline, against the computer. Best of three rounds.",
      fr: "Un contre un, hors ligne, contre l’ordinateur. Au meilleur des trois rounds.",
    },
    status: "prototyping",
    source: script("Managers/GameManager.cs"),
    founders: true,
  },
  {
    id: "training",
    name: { en: "Training", fr: "Entraînement" },
    text: {
      en: "A quiet ring to learn timing, guard and distance.",
      fr: "Un cercle au calme pour apprendre le timing, la garde et la distance.",
    },
    status: "planned",
    founders: true,
  },
  {
    id: "arcade",
    name: { en: "Arcade", fr: "Arcade" },
    text: {
      en: "A short ladder of opponents with rising difficulty.",
      fr: "Une courte série d’adversaires de plus en plus difficiles.",
    },
    status: "planned",
    founders: true,
  },
  {
    id: "local-versus",
    name: { en: "Local versus", fr: "Versus local" },
    text: {
      en: "Two players on one screen, on PC and consoles, if controller testing goes well.",
      fr: "Deux joueurs sur un écran, sur PC et consoles, si les tests de manettes sont concluants.",
    },
    status: "planned",
    founders: true,
  },
  {
    id: "career",
    name: { en: "Career", fr: "Carrière" },
    text: {
      en: "A fictional newcomer grows from village bouts to national champion, then becomes a mentor.",
      fr: "Un personnage fictif passe des combats de village au titre national, puis devient mentor.",
    },
    status: "prototyping",
    source: script("Managers/CareerMode.cs"),
    founders: false,
  },
  {
    id: "hall",
    name: { en: "Hall of Legends", fr: "Galerie des légendes" },
    text: {
      en: "Reviewed stories of documented fighters, free for everyone, inside the game.",
      fr: "Les histoires vérifiées de combattants documentés, gratuites pour tous, dans le jeu.",
    },
    status: "planned",
    founders: false,
  },
  {
    id: "online",
    name: { en: "Online and tournaments", fr: "En ligne et tournois" },
    text: {
      en: "Ranked play comes only after the offline game is fun and network tests succeed.",
      fr: "Le jeu classé ne viendra que lorsque le jeu hors ligne sera réussi et les tests réseau concluants.",
    },
    status: "planned",
    founders: false,
  },
];

/** Default keyboard bindings read from InputManager.cs. */
export const controls: { key: string; action: Localized }[] = [
  { key: "W A S D", action: { en: "Move", fr: "Se déplacer" } },
  { key: "J", action: { en: "Light attack", fr: "Attaque légère" } },
  { key: "K", action: { en: "Heavy attack", fr: "Attaque lourde" } },
  { key: "L", action: { en: "Special attack", fr: "Attaque spéciale" } },
  { key: "I", action: { en: "Guard", fr: "Garde" } },
  { key: "Space", action: { en: "Dodge", fr: "Esquive" } },
  { key: "Shift", action: { en: "Sprint", fr: "Sprint" } },
  { key: "C", action: { en: "Crouch", fr: "Se baisser" } },
  { key: "R", action: { en: "Catch your breath", fr: "Reprendre son souffle" } },
];
export const controlsSource = script("Core/InputManager.cs");

export type PlatformStatus =
  | "target"
  | "development"
  | "test"
  | "submitted"
  | "approved"
  | "available"
  | "paused";

export type Platform = {
  id: string;
  name: string;
  status: PlatformStatus;
  checkedAt: string;
  /** Only allowed once status is "available". Enforced by tests. */
  storeUrl?: string;
  needs: Localized;
};

const checkedAt = "2026-12-18";
export const platforms: Platform[] = [
  {
    id: "pc",
    name: "PC",
    status: "target",
    checkedAt,
    needs: {
      en: "A verified Windows build, then store review.",
      fr: "Une version Windows vérifiée, puis la validation de la boutique.",
    },
  },
  {
    id: "android",
    name: "Android",
    status: "target",
    checkedAt,
    needs: {
      en: "Testing on modest phones, a closed test, then store review.",
      fr: "Des essais sur téléphones modestes, un test fermé, puis la validation de la boutique.",
    },
  },
  {
    id: "ios",
    name: "iOS",
    status: "target",
    checkedAt,
    needs: {
      en: "Apple enrolment, iPhone testing, then store review.",
      fr: "L’inscription chez Apple, des essais sur iPhone, puis la validation de la boutique.",
    },
  },
  {
    id: "ps5",
    name: "PS5",
    status: "target",
    checkedAt,
    needs: {
      en: "Developer approval, development hardware and certification. None is confirmed.",
      fr: "L’agrément développeur, le matériel de développement et la certification. Rien n’est confirmé.",
    },
  },
  {
    id: "ps4",
    name: "PS4",
    status: "target",
    checkedAt,
    needs: {
      en: "The same as PS5, and confirmation that new PS4 titles are still accepted.",
      fr: "Les mêmes étapes que la PS5, et la confirmation que de nouveaux titres PS4 sont encore acceptés.",
    },
  },
];
