import * as fs from "fs";

const line =
  "My performance review said I 'need more visibility,' so I now reply-all to every email at 11:47 p.m. from the office toilet.";

// Gate check: one line, under 200 characters, as the competition requires.
if (line.length >= 200 || line.includes("\n")) {
  throw new Error(`entry line fails gate: ${line.length} chars`);
}

fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
fs.chmodSync("/output/entry.txt", 0o644);
