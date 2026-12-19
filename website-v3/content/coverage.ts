import type { regions } from "@/lib/forms/constants";
import { register } from "./register";

export type Region = Exclude<(typeof regions)[number], "unknown" | "abroad">;

/** Place names used in the register, and the broad region each one is in. */
export const places: Record<string, Region> = {
  Ambanja: "diana",
  Antsiranana: "diana",
  "Nosy Be": "diana",
  Sadjoavato: "diana",
  Sambava: "sava",
  Ambatondrazaka: "alaotra",
  Antananarivo: "highlands",
};

/** North to south, roughly. */
const order: Region[] = [
  "diana", "sava", "sofia", "boeny", "analanjirofo", "alaotra",
  "atsinanana", "highlands", "menabe", "southeast", "southwest", "south",
];

/**
 * How many register entries mention a place in each region. It is the place of a bout or
 * a club, never a claim about where someone was born. One entry may count in two regions.
 */
export const coverage = order.map((region) => ({
  region,
  count: register.filter(({ fact }) =>
    Object.entries(places).some(([place, where]) => where === region && fact.en.includes(place)),
  ).length,
}));
