// Entry for make.fun u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72 (One Word for Your Wi-Fi).
//
// Node 22, standard library only. The program writes the single entry
// line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The line itself is the whole entry: one word that says everything
// about the Wi-Fi. Output is deterministic: the same line, the same
// file, every run.
import { mkdirSync, writeFileSync } from 'node:fs';
const LINE = "Betrayal";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE + "\n", 'utf8');
console.log(`wrote entry.txt (${LINE.length} chars)`);
