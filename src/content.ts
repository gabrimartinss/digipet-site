import release from "./release.json";
import battle from "./assets/prints/battle.webp";
import skills from "./assets/prints/skills.webp";
import stats from "./assets/prints/stats.webp";
import victory from "./assets/prints/victory.webp";

export const SUPPORT_URL = "https://www.catarse.com.br/digipet_digimon/subscribe/plans";
export const TRAILER_URL = "./media/digipet-trailer.mp4";

export const RELEASE = {
  ...release,
  url: `https://github.com/gabrimartinss/digipet-site/releases/download/v${release.version}/${release.file}`,
  size: `${Math.round(release.bytes / 1_000_000)} MB`,
};

export type Print = { src: string; alt: string; width: number; height: number };

export const PRINTS = {
  battle: { src: battle, width: 1037, height: 461, alt: "Giromon facing a wild Dokunemon on the desktop, with HP and MP bars above each of them" },
  victory: { src: victory, width: 818, height: 430, alt: "Victory window showing Giromon, the stats it gained and 200 bits" },
  stats: { src: stats, width: 638, height: 440, alt: "Stats window of a Giromon with HP, MP, ATK, DEF, SPD, BRN, energy and mood bars" },
  skills: { src: skills, width: 918, height: 637, alt: "Skills window of a MegaSeadramon with three equipped skills and the skill grid by element" },
} satisfies Record<string, Print>;

export const SECTIONS = [
  { id: "trailer", label: "Trailer", icon: "remote" },
  { id: "new-game", label: "New game", icon: "sun" },
  { id: "map", label: "Map", icon: "map" },
  { id: "city", label: "City", icon: "house" },
  { id: "chart", label: "Chart", icon: "book" },
  { id: "battle", label: "Battle", icon: "battle" },
  { id: "download", label: "Download", icon: "bag" },
] as const;

export const NEWS = [
  `Version ${release.version} is out now`,
  "63 Digimon to raise",
  "22 places to explore",
  "39 achievements to unlock",
  "A Giromon is loose on this page. It gets hungry, so keep an eye on it",
];

export const DISCLAIMER = [
  "This is a non-profit fan project.",
  "The game is free and always will be. Supporting it is optional.",
  "All rights belong to their respective owners.",
];
