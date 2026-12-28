import release from "./release.json";
import airdramon from "./assets/shots/airdramon.webp";
import battle from "./assets/shots/battle.webp";
import canyon from "./assets/shots/canyon.webp";
import chart from "./assets/shots/chart.webp";
import city from "./assets/shots/city.webp";
import desktop from "./assets/shots/desktop.webp";
import digivolve from "./assets/shots/digivolve.webp";
import hungry from "./assets/shots/hungry.webp";
import inventory from "./assets/shots/inventory.webp";
import jijimon from "./assets/shots/jijimon.webp";
import map from "./assets/shots/map.webp";
import skills from "./assets/shots/skills.webp";
import stats from "./assets/shots/stats.webp";
import yum from "./assets/shots/yum.webp";

export const KOFI_URL = "https://ko-fi.com/digipet";
export const TRAILER_URL = "./media/digipet-trailer.mp4";

export const RELEASE = {
  ...release,
  url: `https://github.com/gabrimartinss/digipet-site/releases/download/v${release.version}/${release.file}`,
  size: `${Math.round(release.bytes / 1_000_000)} MB`,
};

export type ShotData = { src: string; alt: string; width: number; height: number };

const shot = (src: string, width: number, height: number, alt: string): ShotData => ({ src, width, height, alt });

export const SHOTS = {
  desktop: shot(desktop, 1600, 900, "Agumon standing on the taskbar of a desktop, next to an open spreadsheet"),
  hungry: shot(hungry, 700, 700, "Andromon asking for food with a meat icon over its head"),
  yum: shot(yum, 700, 700, "Andromon saying Yum yum after a meal"),
  digivolve: shot(digivolve, 1200, 800, "Agumon glowing green inside a column of data while it digivolves"),
  stats: shot(stats, 1122, 776, "Stats screen of a MetalGreymon with HP, MP, ATK, DEF, SPD and BRN bars"),
  chart: shot(chart, 1500, 791, "Digimon Chart page showing what Gabumon evolves from and into"),
  map: shot(map, 1278, 936, "World map of the island with File City in the middle and areas still hidden"),
  city: shot(city, 1504, 920, "File City in pixel art, with the garden, arena, gym, item shop, restaurant and mine"),
  battle: shot(battle, 1340, 780, "Battle panel with three moves and the Concentrate, Defend and All out orders"),
  canyon: shot(canyon, 1488, 836, "MetalGreymon hitting SandYanmamon with Megaton Punch in a red canyon"),
  airdramon: shot(airdramon, 1470, 826, "Airdramon and Gigadramon trading blows over snowy mountains"),
  skills: shot(skills, 1332, 908, "Skills screen with three equipped moves and a grid of moves by element"),
  inventory: shot(inventory, 1168, 800, "Inventory with meat, recovery disks and battle items"),
  jijimon: shot(jijimon, 1400, 734, "Conversation with Jijimon in File City"),
} satisfies Record<string, ShotData>;

export const DISCLAIMER = [
  "This is a non-profit fan project.",
  "The game is free and always will be. Donations are optional and unlock nothing.",
  "All rights belong to their respective owners.",
];
