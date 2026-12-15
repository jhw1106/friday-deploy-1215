import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I deployed on Friday so the outage could enjoy the weekend too — it brought logs, paged me at brunch, and refused to leave until Monday.";

if (entry.length > 140) throw new Error(`entry is ${entry.length} characters, over the 140 cap`);

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
