export type Area = { name: string; kind: string; blurb: string; x: number; y: number };

const area = (name: string, kind: string, x: number, y: number, blurb: string): Area => ({
  name,
  kind,
  blurb,
  x: ((x - 25) / 676) * 100,
  y: ((y - 86) / 616) * 100,
});

const WILD = "Wild area";
const CITY = "City";
const SECRET = "Undiscovered";

export const AREAS: Area[] = [
  area("File City", CITY, 363, 356, "The town where everyone gathers. No fights here: shops, training and friends."),
  area("Native Forest", WILD, 383, 510, "Hot, wet and full of bugs and plants."),
  area("Dragon Eye Lake", WILD, 267, 536, "A deep, calm lake south of the forest. Fish swim under its clear water."),
  area("Beetle Land", WILD, 220, 611, "A warm, quiet land of tall grass on the far side of Dragon Eye Lake. Bugs buzz everywhere."),
  area("Coelamon Beach", CITY, 505, 555, "White sand and calm water. Coelamon rests here and can carry you across the sea."),
  area("Destroyed Bridge", CITY, 431, 431, "A town by a broken bridge, across the sea from Coelamon Beach."),
  area("Mangrove Region", WILD, 594, 381, "Twisted roots and slow, muddy water."),
  area("Ancient Dino Region", WILD, 607, 468, "Old bones and giant footprints. Something huge lived here."),
  area("Overdell", WILD, 509, 332, "A gloomy graveyard where the fog never lifts."),
  area("Grey Lord's Mansion", WILD, 471, 270, "A huge old house beyond Overdell. Its doors are locked tight."),
  area("Great Canyon", WILD, 621, 263, "Deep red cliffs and a long way down."),
  area("Freezing Land", WILD, 458, 189, "Endless snow and biting wind. Leomon was last seen around here."),
  area("Misty Trees", WILD, 233, 177, "Tall trees lost in a thick, cold fog. It is easy to get lost in here."),
  area("Toy Town", WILD, 165, 146, "A legendary town where the toys are said to talk."),
  area("Geko Swamp", WILD, 220, 263, "A foggy swamp full of croaking and strange lights."),
  area("Gear Savanna", WILD, 206, 344, "A wide, dry plain where old gears lie half buried in the grass."),
  area("Foot of Mt. Panorama", WILD, 233, 425, "Rocky slopes at the foot of the great mountain. The wind smells of fire and flowers."),
  area("Factorial Town", WILD, 84, 387, "A town of factories and machines across the sea, full of smoke and noise."),
  area("Sewer", WILD, 91, 282, "Dark tunnels under Factorial Town. Thick smoke pours out of the pipes."),
  area("Secret Beach Cave", WILD, 111, 480, "A hidden cave on a lonely beach. Ogremon ran here to hide."),
  area("???", SECRET, 369, 277, "Something is hidden in the heart of the island. Find the way there in the game."),
  area("???", SECRET, 567, 164, "Nobody in File City talks about this place. Find the way there in the game."),
];

export type Place = { name: string; open: boolean; blurb: string; rect: [number, number, number, number] };

const place = (name: string, open: boolean, x: number, y: number, w: number, h: number, blurb: string): Place => ({
  name,
  open,
  blurb,
  rect: [x / 10, y / 5.2, w / 10, h / 5.2],
});

export const PLACES: Place[] = [
  place("Garden", true, 10, 10, 250, 160, "Fresh Meat grows here. Tanemon takes care of it."),
  place("Item Bank", false, 278, 14, 100, 142, "Dark, quiet and very safe. Agumon keeps your items here."),
  place("Jijimon's House", true, 400, 10, 210, 174, "The elder's cozy home. There is a bed to rest in."),
  place("Pond", false, 632, 10, 140, 160, "A calm pond with cool, fresh water."),
  place("Tech Center", false, 790, 10, 196, 186, "Screens, cables and blinking lights. Centarumon upgrades the town with the island's old technology."),
  place("Toilet", true, 10, 196, 100, 114, "Clean and always open. Nobody lives here."),
  place("???", false, 262, 196, 160, 142, "An old stone passage, blocked with rubble and nailed shut. Where does it lead?"),
  place("Arena", false, 440, 196, 320, 150, "Greymon's arena. Strong Digimon from all over the island come here to fight."),
  place("Pier", false, 796, 200, 194, 98, "A wooden pier over the sea. Whamon waits here to carry you across the water."),
  place("Gym", true, 10, 326, 230, 174, "Train hard and grow strong. Pick the stat you want to work on."),
  place("Item Shop", false, 262, 344, 160, 170, "Food, disks and other goods. Gabumon runs it."),
  place("Restaurant", false, 452, 360, 180, 154, "A big kitchen with a hot oven. Meramon cooks hearty dishes that make you stronger."),
  place("Mine", false, 640, 362, 128, 142, "A tunnel dug into the rock wall. Pay Drimogemon and he digs for treasure."),
  place("Birdra Transport", false, 784, 304, 214, 162, "A hangar and a landing pad. Pay Birdramon and she flies you to any place you have opened."),
];
