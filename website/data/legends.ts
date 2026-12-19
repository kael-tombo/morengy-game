import type { LocalizedContent } from "@/types";

/** The four generations of the legacy system: Master Blueprint v2.0 §4. */
export const generations: { name: LocalizedContent; text: LocalizedContent }[] = [
  {
    name: { en: "Ancestors", fr: "Les ancêtres" },
    text: {
      en: "Those who carried the art before anyone wrote it down.",
      fr: "Celles et ceux qui ont porté cet art avant qu'on ne l'écrive.",
    },
  },
  {
    name: { en: "Forgotten legends", fr: "Les légendes oubliées" },
    text: {
      en: "Champions whose names survive only in someone's memory.",
      fr: "Des champions dont le nom ne survit que dans une mémoire.",
    },
  },
  {
    name: { en: "Living legends", fr: "Les légendes vivantes" },
    text: {
      en: "Veterans who can still tell the story themselves.",
      fr: "Des vétérans qui peuvent encore raconter eux-mêmes.",
    },
  },
  {
    name: { en: "The next ones", fr: "La relève" },
    text: {
      en: "Adult fighters stepping into the circle today.",
      fr: "Des combattants adultes qui entrent dans le cercle aujourd'hui.",
    },
  },
];
