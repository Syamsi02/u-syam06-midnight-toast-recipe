// The Midnight Toast Recipe Contest — make.fun entry.
// Writes one short toast recipe (1-600 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The twist: soy sauce on toast is unexpected, but the hiss of soy in hot
// butter over a jammy egg is pure midnight umami — one slice, four pantry
// ingredients (butter, egg, soy sauce, spring onion), one pan, five minutes.
const LINE =
  "Midnight Soy-Butter Egg Toast: Toast one thick slice of white bread until golden. Melt a knob of butter in a pan, fry one egg sunny-side up, then splash in a teaspoon of soy sauce so it hisses. Slide the egg onto the toast, scatter chopped spring onion over the top, and eat it standing over the sink.";

const text = LINE.trim();
if (text.length < 1 || text.length > 600) {
  throw new Error(`entry must be 1-600 chars, got ${text.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote ${text.length} chars to /output/entry.txt`);
