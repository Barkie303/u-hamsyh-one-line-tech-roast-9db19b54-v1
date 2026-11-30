// One-Line Tech Roast entry: writes a single roast line to /output/entry.txt.
// The line roasts an AI assistant that says sorry for making things up, then invents an even better apology.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My AI assistant apologised for hallucinating, then hallucinated a better apology.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
