// Writes the room-scent recipe to /output/entry.txt, the one text the judge reads.
// A water-based simmer only: no skin application and no flammable solvents.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `Vanilla-Coffee Simmer Pot

In a saucepan: 480 ml cold water, 1 tbsp (6 g) coarsely crushed medium-roast coffee, 1 vanilla bean split lengthwise (or 1 tsp pure extract), 1 tbsp (21 g) honey, 3 orange-peel strips (no white pith), 1 cinnamon stick (5 cm), 2 lightly crushed cardamom pods, 1 bay leaf.

Lowest heat until tiny bubbles ring the edge - a bare simmer, never a boil. Hold 40 minutes, topping up with 120 ml hot water every 10 minutes so it never cooks dry. Switch off, cool 10 minutes, strain into a jar; it keeps 3 days chilled, reheat gently to refresh.

Scent: warm roasted coffee opens, vanilla folds it into cream, cardamom and orange lift the heart, honeyed wood and a trace of bay linger - rich, never heavy.

Room scent only: never on skin, keep from pets, discard if scorched.`;

const out = "/output/entry.txt";
// The gate takes 1 to 800 characters of UTF-8 text; fail loudly here rather than
// ship an entry the sealed scorer would only mark invalid.
if (RECIPE.length < 1 || RECIPE.length > 800) {
  throw new Error(`recipe is ${RECIPE.length} characters, outside the 1-800 gate`);
}
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} characters to ${out}`);
