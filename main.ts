import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// A whole shared look, held in a single word.
const word = "mamihlapinatapai";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word);
chmodSync("/output/entry.txt", 0o644);
