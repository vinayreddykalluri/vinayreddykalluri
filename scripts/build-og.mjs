// Renders the Open Graph card to PNG at build time.
//
// The card was previously an SVG. X, LinkedIn, Facebook, Slack and iMessage all
// decline to render SVG preview images, so every shared link showed a card with
// no image at all. Sharp rasterises the same artwork to a 1200x630 PNG, which
// every platform accepts.

import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = resolve(root, "public/og");

const W = 1200;
const H = 630;

// Palette lifted from the cobalt field in globals.css.
const FIELD = "#1b3bd1";
const DIM = "#d3dbff";
const SIGNAL = "#ffd43b";
const FONT = "Helvetica, Arial, sans-serif";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const stats = [
  ["8+", "years"],
  ["1M+", "events per day"],
  ["99.9%", "data consistency"],
  ["−75%", "migration time"],
];

const text = (x, y, size, fill, content, weight = 400) =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}">${esc(content)}</text>`;

// Partitions with records queued in them, the same motif as the homepage.
const lanes = [5, 8, 3, 6]
  .map((depth, lane) => {
    const y = 330 + lane * 34;
    const records = Array.from(
      { length: depth },
      (_, i) =>
        `<rect x="${1096 - i * 28}" y="${y + 6}" width="14" height="14" rx="3" fill="${lane === 1 && i === 2 ? SIGNAL : "#fff"}"/>`,
    ).join("");
    return `<rect x="660" y="${y}" width="468" height="26" rx="6" fill="#fff" opacity="0.14"/>${records}`;
  })
  .join("\n  ");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${FIELD}"/>
  ${text(72, 150, 84, "#fff", "Vinay Reddy Kalluri", 700)}
  ${text(72, 212, 34, DIM, "Lead Software Engineer, Atlanta")}
  ${text(72, 356, 38, "#fff", "Backend systems that stay", 700)}
  ${text(72, 404, 38, "#fff", "stable when scale gets messy.", 700)}
  ${text(72, 452, 26, DIM, "Java, Spring Boot, Apache Kafka, AWS")}
  ${lanes}
  ${stats
    .map(
      ([value, label], i) =>
        text(72 + i * 268, 556, 46, "#fff", value, 700) + text(72 + i * 268, 590, 24, DIM, label),
    )
    .join("\n  ")}
</svg>`;

await mkdir(OUT_DIR, { recursive: true });
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(resolve(OUT_DIR, "cover.png"));

console.log(`[og] cover.png written (${W}x${H})`);
