import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `One Pound Banana Cake — moist, golden, deeply banana.

1 lb (454 g) plain flour, 1 lb (454 g) butter, 1 lb (454 g) sugar, 1 lb (454 g) eggs, 1 lb (454 g) very ripe bananas, mashed; 2 tsp baking powder, 1 tsp vanilla.

1. Heat oven to 170°C (325°F). Butter and line a 9×5-inch loaf pan.
2. Beat butter and sugar 4 min until pale. Beat in eggs one at a time, then vanilla and bananas.
3. Fold in flour and baking powder until just combined; a few streaks are fine.
4. Bake 60–70 min until deep golden; a skewer comes out clean and the top springs back. Cool 15 min, then turn out.

Variations: (1) Chocolate-walnut: fold in 150 g chocolate chips and 100 g toasted walnuts. (2) Cinnamon streusel: rub 60 g brown sugar, 30 g flour, 1 tsp cinnamon, 30 g butter; scatter on top.

Tips: Use black-spotted, soft bananas; underripe fruit tastes of nothing. Don't overmix once flour is in — it toughens the crumb and the cake rises unevenly. Rest 20 min before slicing so it sets and stays moist.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(target, RECIPE, "utf8");

// Read back and verify: the file on disk must be byte-identical to the recipe.
const written = readFileSync(target, "utf8");
if (written !== RECIPE) {
  console.error(`entry.txt mismatch: wrote ${RECIPE.length} chars, read back ${written.length} chars`);
  process.exit(1);
}
