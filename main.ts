import { mkdirSync, writeFileSync } from "node:fs";

const LETTER = `Dear Future Me,

Remember the napkin. You wrote your seed phrase on it at 2 a.m., stuffed it in your jeans, and it came out of the wash as grey pulp — twelve words, one wallet, gone. You cried over laundry, not money. So now you keep the phrase in steel, in two places, and you never rush a backup again. Be the person who learned that lesson the expensive way.

Love,
Past You`;

if (LETTER.length < 1 || LETTER.length > 500) {
  throw new Error(`Letter must be 1-500 characters, got ${LETTER.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LETTER, "utf8");
console.log(`Wrote ${LETTER.length} characters to /output/entry.txt`);
