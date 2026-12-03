// news-image-20261203 entry (Node 22, standard library only).
//
// The entry is the picture in news.jpg beside this file: one front page
// summing up Thursday 3 December 2026 in six stories. This program copies
// it to /output/entry.png, the file the judge sees.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Run it twice and the two outputs must be byte-identical (it is a copy).

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const SOURCE = new URL("./news.jpg", import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const TARGET = join(OUT_DIR, "entry.png");

const picture = readFileSync(SOURCE);
if (picture.length > 1048576) {
  throw new Error(`news.jpg is ${picture.length} bytes, over the 1 MiB cap`);
}
if (picture[0] !== 0xff || picture[1] !== 0xd8 || picture[2] !== 0xff) {
  throw new Error("news.jpg is not a JPEG (first bytes are not FF D8 FF)");
}
// JPEG dimensions live in the first frame header (SOFn); walk the segments.
let width = 0;
let height = 0;
for (let at = 2; at + 9 < picture.length && picture[at] === 0xff; ) {
  const marker = picture[at + 1];
  if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
    at += 2;
  } else if (
    marker >= 0xc0 &&
    marker <= 0xcf &&
    marker !== 0xc4 &&
    marker !== 0xc8 &&
    marker !== 0xcc
  ) {
    height = (picture[at + 5] << 8) | picture[at + 6];
    width = (picture[at + 7] << 8) | picture[at + 8];
    break;
  } else if (marker === 0xd9 || marker === 0xda) {
    break;
  } else {
    at += 2 + ((picture[at + 2] << 8) | picture[at + 3]);
  }
}
if (width === 0 || height === 0) {
  throw new Error("could not read the JPEG frame header of news.jpg");
}
if (width > 1024 || height > 1024) {
  throw new Error(`news.jpg is ${width}x${height}, over the 1024x1024 cap`);
}
// A whole JPEG runs through to its end marker (EOI, FF D9): a file cut
// short before it is not a complete image, however valid its header is.
if (
  picture[picture.length - 2] !== 0xff ||
  picture[picture.length - 1] !== 0xd9
) {
  throw new Error("news.jpg is truncated: no JPEG end marker (FF D9)");
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);
const copied = statSync(TARGET).size;
// Self-check: read the copy back and confirm it is byte for byte the
// picture we meant to ship, so a failed or partial write cannot pass.
const written = readFileSync(TARGET);
if (!written.equals(picture)) {
  throw new Error(`${TARGET} does not match news.jpg after copying`);
}
console.log(
  `copied news.jpg (${picture.length} bytes, ${width}x${height}) to ${TARGET} (${copied} bytes)`,
);
