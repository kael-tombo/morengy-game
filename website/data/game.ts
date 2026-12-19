import type { GameFeature, LocalizedContent } from "@/types";

/**
 * Game content. Statuses describe what exists in this repository:
 * IN_DEVELOPMENT = C# scripts are written, but no Unity project, scene or
 * build exists to test them in. Nothing is AVAILABLE.
 */
export const features: GameFeature[] = [
  {
    id: "combat",
    name: { en: "Strikes, blocks and stamina", fr: "Frappes, parades et endurance" },
    description: {
      en: "Light and heavy attacks, blocking, dodging, knockback, and a stamina cost for every choice.",
      fr: "Attaques légères et lourdes, parade, esquive, recul, et un coût d'endurance pour chaque choix.",
    },
    status: "IN_DEVELOPMENT",
    evidence: "CombatSystem.cs, FighterController.cs, FighterStats.cs",
  },
  {
    id: "combos",
    name: { en: "Combos", fr: "Enchaînements" },
    description: {
      en: "Chains of linked strikes, tracked and rewarded.",
      fr: "Des séries de frappes liées, suivies et récompensées.",
    },
    status: "IN_DEVELOPMENT",
    evidence: "ComboTracker.cs",
  },
  {
    id: "grappling",
    name: { en: "Clinch and grappling", fr: "Corps à corps et lutte" },
    description: {
      en: "Reserved for disciplines whose rules allow it. It is not presented as traditional Moraingy.",
      fr: "Réservé aux disciplines dont les règles l'autorisent. Ce n'est pas présenté comme du moraingy traditionnel.",
    },
    status: "IN_DEVELOPMENT",
    evidence: "GrapplingSystem.cs",
  },
  {
    id: "ai",
    name: { en: "Computer opponents", fr: "Adversaires contrôlés par l'ordinateur" },
    description: {
      en: "Opponents with distinct personalities and difficulty levels, some of which adapt to how you fight.",
      fr: "Des adversaires aux personnalités et niveaux distincts, dont certains s'adaptent à votre façon de combattre.",
    },
    status: "IN_DEVELOPMENT",
    evidence: "AIBehavior.cs, AILearningSystem.cs, RivalAI.cs",
  },
  {
    id: "match",
    name: { en: "Rounds and match flow", fr: "Rounds et déroulement du match" },
    description: {
      en: "Rounds, timer, win conditions, announcer, fight display and pause menu.",
      fr: "Rounds, chronomètre, conditions de victoire, annonces, affichage de combat et menu pause.",
    },
    status: "IN_DEVELOPMENT",
    evidence: "GameManager.cs, RoundAnnouncer.cs, FighterHUD.cs, PauseMenu.cs",
  },
  {
    id: "career",
    name: { en: "Career progression", fr: "Progression de carrière" },
    description: {
      en: "A fictional fighter's path from newcomer to champion.",
      fr: "Le parcours d'un combattant fictif, de débutant à champion.",
    },
    status: "IN_DEVELOPMENT",
    evidence: "CareerMode.cs, PlayerProfile.cs",
  },
  {
    id: "characters",
    name: { en: "Characters, arenas and animation", fr: "Personnages, arènes et animation" },
    description: {
      en: "No models, animations, arenas, music or recorded sound exist yet.",
      fr: "Aucun modèle, animation, arène, musique ou son enregistré n'existe encore.",
    },
    status: "PLANNED",
    evidence: "Master Blueprint v2.0 §6",
  },
  {
    id: "android",
    name: { en: "Android build, playable offline", fr: "Version Android, jouable hors ligne" },
    description: {
      en: "The first playable target: two fighters, one arena, against the computer, with no account needed.",
      fr: "Le premier objectif jouable : deux combattants, une arène, contre l'ordinateur, sans compte.",
    },
    status: "PLANNED",
    evidence: "Master Blueprint v2.0 §5",
  },
  {
    id: "hall",
    name: { en: "Hall of Legends", fr: "Hall des Légendes" },
    description: {
      en: "The free in-game museum of fighters, regions and generations.",
      fr: "Le musée gratuit du jeu : combattants, régions et générations.",
    },
    status: "PLANNED",
    evidence: "Master Blueprint v2.0 §4",
  },
  {
    id: "online",
    name: { en: "Online matches", fr: "Matchs en ligne" },
    description: {
      en: "Considered only once the offline game is solid.",
      fr: "Envisagés seulement une fois le jeu hors ligne solide.",
    },
    status: "VISION",
    evidence: "Master Blueprint v2.0 §8–9",
  },
];

export interface GameMode {
  id: string;
  name: LocalizedContent;
  description: LocalizedContent;
  /** Priority tier in Design Bible v3.0. */
  tier: "P0" | "P1" | "P2" | "P3";
}

export const modes: GameMode[] = [
  {
    id: "quick-fight",
    tier: "P0",
    name: { en: "Quick Fight", fr: "Combat rapide" },
    description: {
      en: "Pick a fighter, pick a ground, start. The first mode to be built.",
      fr: "Choisir un combattant, choisir un terrain, commencer. Le premier mode à construire.",
    },
  },
  {
    id: "training",
    tier: "P0",
    name: { en: "Training with Masters", fr: "L'entraînement avec les maîtres" },
    description: {
      en: "Learn timing, distance and defence from fictional mentors.",
      fr: "Apprendre le rythme, la distance et la défense auprès de mentors fictifs.",
    },
  },
  {
    id: "championship",
    tier: "P1",
    name: { en: "National Championship", fr: "Championnat national" },
    description: {
      en: "Regional tournaments leading to a fictional final in the capital.",
      fr: "Des tournois régionaux menant à une finale fictive dans la capitale.",
    },
  },
  {
    id: "journey",
    tier: "P2",
    name: { en: "Journey Across Madagascar", fr: "Le voyage à travers Madagascar" },
    description: {
      en: "The story: a young fictional fighter, a first mentor, forgotten champions, and a torch to pass on.",
      fr: "L'histoire : un jeune combattant fictif, un premier mentor, des champions oubliés et un flambeau à transmettre.",
    },
  },
  {
    id: "legend",
    tier: "P2",
    name: { en: "Become a Legend", fr: "Devenir une légende" },
    description: {
      en: "Create your own fighter and go from village newcomer to mentor.",
      fr: "Créez votre combattant et passez de débutant du village à mentor.",
    },
  },
  {
    id: "online",
    tier: "P3",
    name: { en: "Online Arena", fr: "Arène en ligne" },
    description: {
      en: "Casual and ranked matches, and tournaments linking the diaspora.",
      fr: "Matchs amicaux et classés, et tournois reliant la diaspora.",
    },
  },
];

export const combatLoop: { step: LocalizedContent; detail: LocalizedContent }[] = [
  {
    step: { en: "Observe", fr: "Observer" },
    detail: { en: "Read stance and breath.", fr: "Lire la garde et le souffle." },
  },
  {
    step: { en: "Position", fr: "Se placer" },
    detail: { en: "Win the distance first.", fr: "Gagner d'abord la distance." },
  },
  {
    step: { en: "Engage", fr: "Engager" },
    detail: { en: "Commit, and spend stamina.", fr: "S'engager, et payer en endurance." },
  },
  {
    step: { en: "Defend", fr: "Défendre" },
    detail: { en: "Block, slip or give ground.", fr: "Parer, esquiver ou céder du terrain." },
  },
  {
    step: { en: "Counter", fr: "Contrer" },
    detail: { en: "Punish the opening.", fr: "Punir l'ouverture." },
  },
  {
    step: { en: "Recover", fr: "Récupérer" },
    detail: { en: "Breathe before the next exchange.", fr: "Souffler avant le prochain échange." },
  },
];

export const rulesets: { name: LocalizedContent; description: LocalizedContent }[] = [
  {
    name: { en: "Arcade", fr: "Arcade" },
    description: {
      en: "Immediate and forgiving. For a first fight with family.",
      fr: "Immédiat et indulgent. Pour un premier combat en famille.",
    },
  },
  {
    name: { en: "Authentic", fr: "Authentique" },
    description: {
      en: "Rules researched region by region and reviewed with practitioners.",
      fr: "Des règles étudiées région par région et relues avec des pratiquants.",
    },
  },
  {
    name: { en: "Competitive", fr: "Compétitif" },
    description: {
      en: "One balanced standard. A real athlete's record never sets a character's strength.",
      fr: "Un standard équilibré. Le palmarès d'un athlète réel ne fixe jamais la force d'un personnage.",
    },
  },
];
