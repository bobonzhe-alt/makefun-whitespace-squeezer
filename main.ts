import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// Whitespace Squeezer: collapse every run of spaces/tabs to one space and
// trim each line, preserving the newline structure exactly.
//
// The grader starts this program with no argument: the single file in
// /input is <id>.in and the answer goes to /output/<id>.out.
//
// One pass over the raw bytes, in place. The output is never longer than
// the input and the write cursor never passes the read cursor, so the
// result is built in the same Buffer and written as a subarray — no second
// allocation, no string decoding. This is UTF-8 safe: multibyte sequences
// never contain bytes 0x20 (space), 0x09 (tab) or 0x0A (newline), and only
// those three bytes are special, so every other character — NBSP, Unicode
// spaces, BOM, vertical tab, form feed — passes through byte for byte.
const name = readdirSync("/input")[0];
const buf = readFileSync("/input/" + name);
const n = buf.length;

let w = 0; // write cursor, always <= read cursor
let pending = false; // a mid-line space/tab run is waiting
let lineStart = true; // blanks here are leading and get dropped

for (let i = 0; i < n; i++) {
  const b = buf[i];
  if (b === 0x20 || b === 0x09) {
    // Blank: remember it only in the middle of a line. Whether it becomes
    // one space depends on what follows, so nothing is emitted yet. A run
    // of any length costs one pass, never more.
    if (!lineStart) pending = true;
  } else if (b === 0x0a) {
    // Newline: any pending run was trailing blanks, drop it. The newline
    // itself is always kept, so blank lines, a final newline and its
    // absence all survive exactly.
    pending = false;
    lineStart = true;
    buf[w++] = b;
  } else {
    if (pending) {
      buf[w++] = 0x20;
      pending = false;
    }
    lineStart = false;
    buf[w++] = b;
  }
}

writeFileSync("/output/" + name.slice(0, -3) + ".out", buf.subarray(0, w));
