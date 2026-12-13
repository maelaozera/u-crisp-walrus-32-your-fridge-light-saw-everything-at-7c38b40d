// Your Fridge Light Saw Everything at 3 A.M.
// One line, spoken by the fridge light, naming the leftover,
// the excuse mumbled in the moment, who gets blamed at breakfast,
// and a final clause that turns the excuse against him.
import { mkdirSync, writeFileSync } from "node:fs";

const opening = "I saw him at 3 a.m. eating Mom's cold meatloaf slice by hand,";
const excuse = " mumbling 'I'm sleepwalking'";
const blame = " — at breakfast he blames his wife;";
const turn = " sleepwalkers don't add hot sauce.";

const line = opening + excuse + blame + turn;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
