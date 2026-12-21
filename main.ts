import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Seeks someone who finishes leftovers: 4 mustards, 1 brave yogurt, and a March container called the tenant. You would be safe too.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
