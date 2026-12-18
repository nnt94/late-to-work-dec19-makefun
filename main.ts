// Entry for the make.fun bounty "One Line: The Funniest Excuse for Being
// Late to Work" (slug u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61).
// The brief: one line, at most 160 characters, judged pairwise by an AI
// judge that keeps whichever excuse lands hardest.
//
// Field scan before writing (3,000 titles sampled from a field of 5,481):
// the crowded clusters were alarm/snooze/overslept (286 titles), boss and
// meeting wordplay (187), cats (92), clock/timezone jokes (91) and traffic
// (83). A line built on any of those mechanisms starts as the five-hundredth
// version of a joke the judge has already read, so this entry avoids all
// five clusters entirely.
//
// Chosen mechanism instead: kindness repaid at disastrous scale. The setup
// is a small good deed everyone recognises, the turn is that the favour is
// returned literally and slowly, and the excuse stays polite and plausible
// in tone while the situation is absurd. A snail gives an instant visual,
// needs no explanation, and its speed is the whole joke, so no words are
// wasted explaining why the narrator is late.
//
// Revision pass: the first draft ended "...returning the favor by walking
// me to my car", which explains the joke instead of landing it. The final
// line cuts that explanation and ends on the single word "carpooled" —
// the narrator reframes the disaster as a virtuous commute choice, the
// punch word lands last, and the line drops well under the gate so it
// reads in one breath. "my driveway" replaces "the driveway" to make the
// scene personal and immediate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 160;

const line =
  "Sorry I'm late — I helped a snail cross my driveway, and it insisted on returning the favor, so technically I carpooled.";

if (line.length > MAX_CHARS) {
  throw new Error(`entry is ${line.length} characters, over the ${MAX_CHARS} gate`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be blank");
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${MAX_CHARS} characters, written to ${out})`);
