// One Pack, One Seriously Upgraded Bowl — main.ts
// Writes one complete upgraded instant-noodle recipe to /output/entry.txt.
// Deterministic: no network, no randomness, no clock. Node 22 stdlib only.
// Recipe budget: 993 chars of the 1000-char gate; trim the text, never the gate.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Base: 1 pack Indomie chicken noodles (85g), seasoning kept.
Broth boost, peanut-sesame silk: whisk 1 tbsp peanut butter, 1 tsp tahini, 1 tsp soy sauce, 1 tsp lime juice, 1/2 tsp chilli flakes, 1 tsp garlic oil, 1/2 tsp sugar in 3 tbsp hot broth.
Protein: 80g shredded chicken.
Vegetables: 60g spinach, 50g mushrooms, 2 spring onions.
Egg: 1 egg, 6-min jammy, halved.
Toppings: 1 tsp sesame seeds, 1 tsp fried shallots, 1 lime wedge.
Cook: 1. Boil 500ml water on high; egg in, 6 min, cool, peel, halve. 2. Same water, medium-high, noodles 2 min 30 sec. 3. Stir in seasoning, mushrooms, silk, chicken; low simmer 1 min. 4. Off heat, fold in spinach 30 sec. 5. Bowl up, top with egg, onions, sesame, shallots, lime.
Variations: 1. Tom yum: 80g prawns not chicken, 1 tsp tom yum paste. 2. Miso tofu: 100g fried tofu not chicken, 1 tsp miso.
Tips: 1. Noodles 30 sec short, they finish in hot broth. 2. Taste before salting, paste and seasoning are salty. 3. Eat at once, noodles go soggy in 5 min.
`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe must be 1-1000 chars, got ${RECIPE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
