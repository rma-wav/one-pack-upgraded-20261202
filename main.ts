// One Pack, One Seriously Upgraded Bowl — make.fun
// Writes a single complete upgraded instant-noodle recipe for ONE pack
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: same text on every run. Node 22, stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `PEANUT-LIME CRUNCH BOWL — one pack of instant noodles, upgraded.

Broth boost: 1 tbsp peanut butter, 1 tsp chilli crisp, 1 tsp lime juice, 1/2 tsp sugar + pack seasoning. Protein: 1 large egg. Veg: 40 g frozen peas, 2 spring onions, sliced. Toppings: crisp noodle nest (small handful dry noodles), 1 tbsp fried shallots, 1/2 tsp sesame seeds.

1. Heat 1 tbsp oil, medium-high. Fry the dry noodles 30 sec until puffed; set aside.
2. Same pan: 500 ml water, rolling boil. Add egg; boil 6 1/2 min, cool, peel, halve.
3. Same water: cook noodles 2 min, peas in for last 30 sec.
4. Drain, keep 120 ml water. Off heat, whisk in seasoning, peanut butter, chilli crisp, lime, sugar; toss noodles 20 sec.
5. Top with egg, spring onions, shallots, sesame, nest. Eat at once.

Variations: tahini + lemon for peanut butter + lime; or 50 g canned sweetcorn with the peas.

Tips: keep only 120 ml water for a rich broth; dress off the heat so the peanut butter stays silky; add the nest last so it stays crisp.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
