import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Warm 100g frozen shelled edamame 3 min; fold in 145g drained tuna, 1 tbsp mayo, 1 tsp sriracha, soy, sesame seeds & diced cucumber: spicy-crunchy, ~42g protein, 5 min.";

if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (!entry.includes("protein") || !entry.includes("5 min")) {
  throw new Error("entry must state protein and the 5-minute timing");
}
for (const quantity of ["100g", "145g", "1 tbsp", "1 tsp", "3 min"]) {
  if (!entry.includes(quantity)) {
    throw new Error(`entry must include the quantity/timing: ${quantity}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
