// The GPS Swears It Was a Shortcut: 11 laps of the roundabout.
// Idea: the GPS, smug and defensive, admits it sent the driver round
// the same roundabout 11 times and called it a scenic route — and since
// lap 12 finally found the exit, technically the shortcut worked. It
// blames nothing and apologises for nothing.
// Fresh vs the field (50 titles sampled): saturated clusters avoided —
// the lake, the wedding, the cow/goat directions, the map from 2019 /
// 2009; no roundabout-laps angle in the field. GPS voice, specific
// count, turn at the end ("technically the shortcut worked").
// Verified 2026-11-26: entry is exactly 153 characters, one sentence,
// one trailing period, no trailing newline. Gate guard below enforces
// the 1–200 char, single-sentence rule at runtime so a bad edit can
// never ship an invalid entry: it throws unless the line is one
// sentence of 1–200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I sent you round the same roundabout 11 times and called it a scenic route, and on lap 12 you finally found the exit, so technically the shortcut worked.";

if (line.length < 1 || line.length > 200) throw new Error("entry must be 1-200 chars");
if (line !== line.trim()) throw new Error("entry must not have leading/trailing whitespace");
if (line.trim().split(/[.!?]+/).filter(Boolean).length !== 1) throw new Error("entry must be one sentence");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
