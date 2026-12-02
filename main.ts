import { mkdirSync, writeFileSync } from "node:fs";

// One Pack, One Seriously Upgraded Bowl — miso brown-butter ramen.
// A complete upgrade of ONE pack of instant noodles: exact amounts for the
// broth boost, protein, vegetables, egg and toppings, timed steps, two
// variations and three tips, all inside the 1000-character gate.
const recipe = `Miso Brown-Butter Ramen — one pack, seriously upgraded
One pack chicken instant noodles, seasoning sachet included.
Broth: 1 tsp white miso, 20g butter, 1 tsp soy, juice of half a lime.
Protein: 80g thin-sliced pork. Veg: 4 mushrooms, sliced; 1 spring onion, sliced. Egg: 1 egg. Toppings: 1 tsp chilli crisp, 1 tsp sesame seeds.
1. Simmer the egg 6.5 min, cool, peel, halve.
2. Melt butter on medium heat until nutty, about 2 min; stir in miso.
3. Boil 500ml water; cook noodles 3 min on medium. Stir in seasoning, soy and miso butter; simmer 1 min.
4. Add mushrooms; cook 1 min more.
5. Bowl it up; top with pork (fried 2 min a side, medium-high), egg, spring onion, chilli crisp, sesame.
Variations: swap pork for 100g firm tofu, fried 3 min a side; or stir in 1 tbsp peanut butter for a satay bowl.
Tips: add miso off a rolling boil so it stays fragrant; lift noodles at 3 min — they keep cooking in the bowl; eat within 5 min or they go soggy.`;

// Gate: the entry must be UTF-8 text of 1 to 1000 characters, not only
// whitespace. Refuse to write anything outside the gate rather than
// submitting an invalid entry.
if (recipe.length < 1 || recipe.length > 1000 || recipe.trim().length === 0) {
  throw new Error(`Recipe is ${recipe.length} characters; gate is 1-1000.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe);
