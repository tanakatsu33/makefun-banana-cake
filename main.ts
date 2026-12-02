import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Recipe content: one array entry per output line (title, ingredients, method, variations, tips).
const lines: string[] = [
  "One Pound, One Perfect Banana Cake",
  "The five, at one weight: flour 1 lb (454 g), soft butter 1 lb (454 g), sugar 1 lb (454 g), eggs 1 lb (454 g, 9 large), very ripe bananas 1 lb (454 g peeled, about 5). Plus baking soda 2 tsp (10 g), salt 1 tsp (6 g), vanilla 2 tsp (10 g).",
  "Oven: 325°F (165°C). Grease and line a 10 in (25 cm) tube pan. Cream butter and sugar 5 min until pale. Beat in eggs one by one, then vanilla and mashed banana - it should smell like a banana split. Fold in flour, soda, salt until just combined. Bake 70-80 min until golden and a skewer comes out clean. Rest 15 min, then turn out.",
  "Variations: 1) Brown half the butter; add walnuts 4 oz (113 g). 2) Swirl in melted dark chocolate 3 oz (85 g).",
  "Tips: 1) Moist crumb: bananas blacker than you dare, room-temperature ingredients, stop mixing once flour vanishes. 2) Even rise: weigh eggs to a true pound; keep the oven shut 60 min. 3) Banana flavour: mash, never blend - fruit stays in sweet pockets, and salt makes it sing.",
];

// Guard: the recipe must have content, and no line may be blank.
if (lines.length === 0 || lines.some((line) => line.trim() === "")) {
  throw new Error("Recipe text is empty or contains a blank line.");
}

// Assemble the entry: lines joined by newlines, plus one trailing newline.
const text: string = lines.join("\n") + "\n";
const MAX_CHARS = 1000;

// Guard: the full entry, including the final newline, must fit the character limit.
if (text.length > MAX_CHARS) {
  throw new Error(`Recipe is ${text.length} characters; limit is ${MAX_CHARS}.`);
}

// Output location: MAKEFUN_OUTPUT_DIR if set, otherwise /output; create it if missing.
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Write the entry as UTF-8 to entry.txt in the output folder.
const outFile: string = join(outDir, "entry.txt");
writeFileSync(outFile, text, "utf8");

console.log(`Wrote ${text.length} characters to ${outFile}`);
