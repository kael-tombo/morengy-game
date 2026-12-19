import type { HeritageTopic } from "@/types";

/**
 * Heritage topics. Each states who says what; conflicting sources are shown
 * as conflicting. S04, S05, S14 and S15 were read on 2026-12-19.
 */
export const heritage: HeritageTopic[] = [
  {
    id: "drum",
    slug: "drum",
    title: { en: "A fight named after a drum", fr: "Un combat qui porte le nom d'un tambour" },
    summary: {
      en: "According to Studio Sifaka, moraingy is first the name of a percussion instrument. It set the rhythm for the two opponents, much as music does in capoeira, and the combat took its name. A 2025 photo essay also describes bouts accompanied by drumming and chanting.",
      fr: "Selon Studio Sifaka, le moraingy est d'abord le nom d'une percussion. Elle donnait le rythme aux deux adversaires, comme dans la capoeira, et le combat en a pris le nom. Un reportage photo de 2025 décrit lui aussi des combats accompagnés de tambours et de chants.",
    },
    evidenceLevel: "COMMUNITY_TESTIMONY",
    sourceIds: ["S14", "S05"],
    fictionalAdaptationNote: {
      en: "The game plans a rhythm system in which drums carry the momentum of a bout.",
      fr: "Le jeu prévoit un système de rythme où les tambours portent l'élan du combat.",
    },
  },
  {
    id: "techniques",
    slug: "techniques",
    title: { en: "Fists only, or kicks too?", fr: "Les poings seuls, ou aussi les pieds ?" },
    summary: {
      en: "The sources disagree. A practitioner interviewed by Studio Sifaka describes two forms: punches only in the West, punches and kicks in the North-West and South. A Réunion history portal says fighters in Madagascar do not use their feet. A 2025 photo essay lists punches, knee strikes and sometimes headbutts.",
      fr: "Les sources se contredisent. Un pratiquant interrogé par Studio Sifaka décrit deux formes : le poing seul dans l'Ouest, le poing et le pied dans le Nord-Ouest et le Sud. Un portail d'histoire réunionnais affirme que les combattants malgaches n'utilisent pas les pieds. Un reportage photo de 2025 cite poings, genoux et parfois coups de tête.",
    },
    evidenceLevel: "DISPUTED",
    sourceIds: ["S14", "S15", "S05"],
    fictionalAdaptationNote: {
      en: "This is why the game needs separate regional rulesets, not one “official” Moraingy.",
      fr: "C'est pourquoi le jeu a besoin de règles régionales distinctes, et non d'un moraingy « officiel » unique.",
    },
  },
  {
    id: "origins",
    slug: "origins",
    title: { en: "How old is it?", fr: "Depuis quand ?" },
    summary: {
      en: "One source dates Moraingy to the 15th century; another describes it as widely practised in the 17th. We have not yet found the primary evidence behind either date, so the game will not state one as fact.",
      fr: "Une source fait remonter le moraingy au XVe siècle ; une autre le dit largement pratiqué au XVIIe. Nous n'avons pas encore trouvé les preuves primaires de ces dates : le jeu n'en présentera aucune comme un fait.",
    },
    evidenceLevel: "DISPUTED",
    sourceIds: ["S05", "S15"],
  },
  {
    id: "challenge",
    slug: "challenge",
    title: { en: "It begins with a challenge", fr: "Tout commence par un défi" },
    summary: {
      en: "The Réunion portal describes a shared ritual in Madagascar, the Comoros and Réunion: someone steps out of the crowd, provokes an opponent, and musicians hold the beat around the circle.",
      fr: "Le portail réunionnais décrit un rituel commun à Madagascar, aux Comores et à La Réunion : quelqu'un sort de la foule, provoque un adversaire, et les musiciens tiennent le rythme autour du cercle.",
    },
    evidenceLevel: "SCHOLARLY",
    sourceIds: ["S15"],
  },
  {
    id: "diamanga",
    slug: "diamanga",
    title: { en: "Diamanga, the highland footwork", fr: "Le diamanga, l'art des pieds des hautes terres" },
    summary: {
      en: "Called Dakabé or Diamanga, this highland practice is described as fought mainly with the feet. The game will treat it as a tradition of its own and not fold it into Moraingy.",
      fr: "Appelée dakabé ou diamanga, cette pratique des hautes terres est décrite comme un combat mené surtout avec les pieds. Le jeu la traitera comme une tradition à part entière, sans la fondre dans le moraingy.",
    },
    evidenceLevel: "SCHOLARLY",
    sourceIds: ["S15"],
  },
  {
    id: "oceans",
    slug: "oceans",
    title: { en: "Moring, across the water", fr: "Le moring, de l'autre côté de l'eau" },
    summary: {
      en: "Réunion's moring takes its name from the Malagasy word. It was carried by enslaved Malagasy and African people, and it belongs to that history before it belongs to any game.",
      fr: "Le moring de La Réunion tire son nom du mot malgache. Il a été porté par des personnes malgaches et africaines réduites en esclavage, et appartient à cette histoire avant d'appartenir à un jeu.",
    },
    evidenceLevel: "SCHOLARLY",
    sourceIds: ["S15"],
  },
  {
    id: "anaborano",
    slug: "anaborano",
    title: { en: "Anaborano Ifasy", fr: "Anaborano Ifasy" },
    summary: {
      en: "A press article calls this northern locality the cradle of Moraingy, and our register cites it for two historical fighters, Serpagnol and Doudou. We have not been able to re-read it or confirm the claim elsewhere.",
      fr: "Un article de presse désigne cette localité du nord comme le berceau du moraingy, et notre registre le cite pour deux combattants historiques, Serpagnol et Doudou. Nous n'avons pas pu le relire ni confirmer l'affirmation ailleurs.",
    },
    evidenceLevel: "RESEARCH_LEAD",
    sourceIds: ["S11"],
  },
  {
    id: "others",
    slug: "others",
    title: { en: "Doranga, Ringa, Ambia", fr: "Doranga, ringa, ambia" },
    summary: {
      en: "Other names on our research list. Their distribution, rules and techniques are not established here. If you practise one of them, you know more than this page does.",
      fr: "D'autres noms figurent sur notre liste de recherche. Leur répartition, leurs règles et leurs techniques ne sont pas établies ici. Si vous en pratiquez une, vous en savez plus que cette page.",
    },
    evidenceLevel: "RESEARCH_LEAD",
    sourceIds: [],
  },
];
