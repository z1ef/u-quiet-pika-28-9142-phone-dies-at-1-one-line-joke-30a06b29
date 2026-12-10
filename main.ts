// Phone Dies at 1%: One-Line Joke Contest — make.fun entry.
// The program's whole job: produce one funny line about the moment a
// phone dies at 1% battery, and write it to /output/entry.txt.
// The line: a 1% goodbye typed one letter per second, cut off on the
// "v" — and the reply that makes it worse.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My phone hit 1% mid-text, so I typed 'I love you' to my girlfriend one letter per second — it died on the 'v', the 'I lo' had already gone through, and she replied 'k'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${JOKE}\n`, "utf8");
console.log(JOKE);
