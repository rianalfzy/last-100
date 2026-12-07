// Deterministic concrete plan for spending a last $100.
// No network, randomness, clock, or input is used; the line never changes.
// The program only creates /output and writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'd spend $40 on rice, eggs and cooking oil, $35 keeping my phone and electricity on, and $25 on bus fare to job interviews — dignity is easier to rebuild on a full stomach with the lights still on.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
