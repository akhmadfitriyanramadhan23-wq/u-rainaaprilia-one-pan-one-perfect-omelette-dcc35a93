// One Pan, One Perfect Omelette — u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93
// Writes one complete omelette recipe to /output/entry.txt. Node 22 stdlib
// only, no network, no environment reads, fully deterministic: every run
// writes the same bytes. Gate: 1-1000 UTF-8 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

// One complete recipe: exact amounts, steps with times and heat, two
// variations, three tips. Brown butter + Gruyere + chives: the nutty fat
// and the sharp cheese make it delicious; cold butter cubes in the eggs
// and pulling the pan off while the top still shines keep it fluffy,
// golden and never rubbery.
const RECIPE = `Brown-Butter Omelette, 6 Minutes
Serves 1 · 20 cm pan

You need: 3 eggs, 15 g cold butter, 30 g Gruyere, 1 tbsp chives, 1 tsp creme fraiche, 1/4 tsp salt, a pinch of pepper.

1. Whisk eggs, creme fraiche, salt, pepper 20 seconds until pale gold; cube 5 g butter in.
2. Melt 10 g butter over medium heat, 1 minute, until nutty and light brown.
3. Pour in the eggs; stir 30 seconds until soft curds form.
4. Stop stirring; sprinkle Gruyere and chives on top. Cook 45 seconds on medium-low until set.
5. Tilt the pan, fold in three, slide onto a warm plate seam down; rest 30 seconds.

Variations: Smoked salmon and dill: swap Gruyere for 40 g salmon and chives for dill, added off the heat. Mushroom and thyme: fry 60 g mushrooms in the butter 2 minutes.

Tips: Cold butter cubes melt slowly and keep the curd soft. Pull the pan off while the top still shines — carryover heat finishes it, so it never turns rubbery. Salt before whisking, not after folding, or the curd weeps.`;

const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`entry must be 1-1000 non-blank characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
