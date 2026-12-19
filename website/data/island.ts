/**
 * Illustrative island outline and place markers for the map.
 *
 * Hand-placed approximate longitude/latitude points: good enough to recognise
 * the island and find a town, NOT survey data and NOT administrative borders.
 */
type LonLat = [lon: number, lat: number];

const OUTLINE: LonLat[] = [
  [49.27, -11.95], [49.55, -12.35], [49.85, -12.85], [50.0, -13.36], [50.17, -14.27],
  [50.28, -14.9], [50.48, -15.4], [50.2, -15.98], [49.95, -15.65], [49.75, -15.42],
  [49.65, -15.75], [49.77, -16.17], [49.82, -16.8], [49.5, -17.25], [49.42, -18.15],
  [49.1, -18.9], [48.8, -19.9], [48.35, -21.2], [48.0, -22.15], [47.83, -22.8],
  [47.5, -23.75], [47.15, -24.65], [46.99, -25.03], [46.4, -25.17], [45.65, -25.52],
  [45.15, -25.6], [44.4, -25.25], [43.95, -24.8], [43.68, -24.1], [43.67, -23.35],
  [43.35, -22.8], [43.25, -22.25], [43.37, -21.75], [43.8, -21.2], [44.28, -20.28],
  [44.45, -19.7], [44.25, -19.0], [44.03, -18.3], [43.95, -17.5], [44.4, -16.75],
  [44.45, -16.18], [45.2, -15.95], [45.7, -15.8], [46.32, -15.72], [47.0, -15.4],
  [47.3, -14.95], [47.75, -14.65], [47.75, -14.3], [47.98, -13.9], [48.3, -13.75],
  [48.45, -13.5], [48.8, -13.25], [48.85, -12.8], [49.05, -12.4], [49.2, -12.15],
];

const SCALE = 60;
const LON0 = 42.9;
const LAT0 = -11.6;
/** Shrink longitude so the island is not stretched at its mid latitude. */
const LON_FACTOR = Math.cos((19 * Math.PI) / 180);

export const MAP_WIDTH = 450;
export const MAP_HEIGHT = 860;

export function project([lon, lat]: LonLat): { x: number; y: number } {
  return {
    x: Math.round((lon - LON0) * LON_FACTOR * SCALE * 10) / 10,
    y: Math.round((LAT0 - lat) * SCALE * 10) / 10,
  };
}

export const islandPath =
  OUTLINE.map((p, i) => {
    const { x, y } = project(p);
    return `${i === 0 ? "M" : "L"}${x} ${y}`;
  }).join(" ") + " Z";

/** One marker per narrative group (region slug → a representative place). */
export const regionMarkers: {
  slug: string;
  place: string;
  side: "left" | "right";
  at: { x: number; y: number };
}[] = [
  { slug: "extreme-north", place: "Antsiranana", side: "left", at: project([49.29, -12.28]) },
  { slug: "north-west", place: "Nosy Be", side: "left", at: project([48.27, -13.33]) },
  { slug: "north-east", place: "Sambava", side: "left", at: project([50.15, -14.27]) },
  { slug: "west", place: "Mahajanga", side: "left", at: project([46.32, -15.75]) },
  { slug: "east", place: "Toamasina", side: "left", at: project([49.38, -18.15]) },
  { slug: "highlands", place: "Antananarivo", side: "left", at: project([47.51, -18.88]) },
  { slug: "south-west", place: "Toliara", side: "right", at: project([43.7, -23.35]) },
  { slug: "south-east", place: "Taolagnaro", side: "right", at: project([46.96, -25.0]) },
  { slug: "extreme-south", place: "Ambovombe", side: "left", at: project([46.08, -25.17]) },
];
