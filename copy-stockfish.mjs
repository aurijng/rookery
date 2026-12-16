// Copies the single-threaded Stockfish build into /public so it can run as a Web Worker.
import fs from "node:fs";
import path from "node:path";
const src = path.resolve("node_modules/stockfish/src");
const dst = path.resolve("public/stockfish");
if (!fs.existsSync(src)) process.exit(0);
fs.mkdirSync(dst, { recursive: true });
for (const f of fs.readdirSync(src)) {
  if (/nnue-16-single/.test(f)) fs.copyFileSync(path.join(src, f), path.join(dst, f));
}
