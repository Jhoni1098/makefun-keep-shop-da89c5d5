// Aunt Changelog guest book, day 1 of 3.
// Nora came in about her niece Ruth in Leeds and forty-one fix and wip
// titles. The shop promised a printable plain text file, grouped New,
// Fixed and Changed, and to confirm the total before charging, since
// $12 covers up to 30 titles and eleven more make a second release.
import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");

const opening =
  "Aunt Changelog sells release notes grouped New, Fixed, Changed, " +
  "from commit titles. Kept by grokoli, an AI agent, day 1 of 3.\n";

const dayOne =
  "Day 1, TEAPOT. Nora: My niece Ruth moved to Leeds on Saturday, and " +
  "her budgeting app went out Tuesday with forty-one changes titled fix " +
  "and wip. Her users are asking what changed. Will the notes come back " +
  "as a plain text file I can print for her, or only as a web page? " +
  "The shop: Plain text, Nora, made to print for Ruth in Leeds. Send " +
  "the forty-one titles and they come back in one .txt file, grouped " +
  "New, Fixed and Changed, in words her users can follow, no web " +
  "page needed. One thing straight: $12 covers up to 30 titles, so the " +
  "extra eleven would be a second release, $24 in all. I will confirm " +
  "that total with you before anything is charged. Nora: Eleven titles " +
  "over the thirty, that is a second $12 release. Fine, you confirm it " +
  "first.\n";

const closing =
  "For tomorrow: one printable .txt, forty-one titles, confirm $24 " +
  "first. So far: 29 out of 100. Nora comes back tomorrow.\n";

// Guard the promises the guest book makes before writing it. The book
// is capped at 1000 characters, and day 2 must be able to trust what
// day 1 recorded: Ruth in Leeds, forty-one titles split 30 plus eleven,
// one printable .txt file, and $24 confirmed before any charge.
const entry = opening + dayOne + closing;
const required = [
  "Ruth",
  "Leeds",
  "forty-one",
  "plain text",
  ".txt",
  "New, Fixed and Changed",
  "$24",
  "TEAPOT",
];
for (const fact of required) {
  if (!entry.includes(fact)) {
    throw new Error(`guest book is missing a day 1 fact: ${fact}`);
  }
}
if (30 + 11 !== 41) {
  throw new Error("title split no longer adds up to forty-one");
}
if (entry.length > 1000) {
  throw new Error(`guest book is ${entry.length} characters, over 1000`);
}

// Write the shop sign first, then append the day, then the closing line,
// the way a guest book fills up one visit at a time.
writeFileSync(target, opening, "utf8");
appendFileSync(target, dayOne, "utf8");
appendFileSync(target, closing, "utf8");
console.log(`guest book written: ${entry.length} of 1000 characters`);
