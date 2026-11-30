// Writes the figures of the Konjugationsbaukasten and the Zeitleiste as SVG into src/images/.
// Run: node scripts/baukasten.ts  (Node ≥ 22.18 strips the types). Commit the SVGs it writes.
// The stone kinds (colour, text colour, shape, name) come from src/data/steine.yaml; the forms are listed below.
import { readFileSync, writeFileSync } from "node:fs";
import { parse } from "yaml";

interface Steinart {
  id: string;
  name: string;
  farbe: string;
  schrift: string;
  form: "rechteck" | "streifen" | "keil" | "sechseck" | "kerbe";
}

/** One stone of a form: its kind and its letters. `_v_` underlines v (the Perfektkennzeichen). */
type Teil = [art: string, text: string];

interface Zeile {
  teile: Teil[];
  /** The German beside the form, e.g. "1. Person Singular: ich rufe". */
  text: string;
}

interface Bild {
  datei: string;
  titel: string;
  zeilen: Zeile[];
}

const root = new URL("../", import.meta.url);
const arten = parse(readFileSync(new URL("src/data/steine.yaml", root), "utf8")) as Steinart[];
const art = (id: string): Steinart => {
  const found = arten.find((a) => a.id === id);
  if (!found) throw new Error(`Steinart ${id} fehlt in src/data/steine.yaml`);
  return found;
};

const BREITE = 440; // the drawing's own width; it is shown 640 px wide, so its letters are larger than their size
const ANZEIGE = 640;
const SCHRIFT = 30; // letters on stones
const TEXT = 24; // labels
const ZEICHEN = SCHRIFT * 0.6; // width of a letter in the monospace font
const HOEHE = 56;
const MONO = "DejaVu Sans Mono, Menlo, Consolas, monospace";
const SANS = "'Source Sans 3', Helvetica, Arial, sans-serif";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const plain = (s: string) => s.replace(/_/g, "");

/** The letters of a stone, with `_x_` underlined. */
function letters(text: string): string {
  return text
    .split(/(_[^_]+_)/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("_")
        ? `<tspan text-decoration="underline" font-weight="700">${esc(part.slice(1, -1))}</tspan>`
        : esc(part),
    )
    .join("");
}

const width = (text: string) => Math.max(plain(text).length * ZEICHEN + 28, 44);

/** The outline of a stone of a shape at x, y. */
function shape(form: Steinart["form"], x: number, y: number, w: number, h: number): string {
  switch (form) {
    case "rechteck":
    case "streifen":
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"`;
    case "keil":
      return `<polygon points="${x},${y} ${x + w},${y} ${x + w - 6},${y + h} ${x + 6},${y + h}"`;
    case "sechseck":
      return `<polygon points="${x + 12},${y} ${x + w - 12},${y} ${x + w},${y + h / 2} ${x + w - 12},${y + h} ${x + 12},${y + h} ${x},${y + h / 2}"`;
    case "kerbe":
      return `<path d="M${x},${y} H${x + w - 8} Q${x + w},${y} ${x + w},${y + 8} V${y + h - 8} Q${x + w},${y + h} ${x + w - 8},${y + h} H${x} L${x + 12},${y + h / 2} Z"`;
  }
}

function stone([id, text]: Teil, x: number, y: number, h = HOEHE, size = SCHRIFT): string {
  const a = art(id);
  const w = id === "bindevokal" ? width(text) - 8 : width(text);
  const stripes =
    a.form === "streifen" ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="url(#streifen)"/>` : "";
  return (
    `${shape(a.form, x, y, w, h)} fill="${a.farbe}" stroke="#1a1a1a" stroke-width="1.5"/>${stripes}` +
    `<text x="${x + w / 2}" y="${y + h / 2 + size * 0.35}" font-family="${MONO}" font-size="${size}" text-anchor="middle" fill="${a.schrift}">${letters(text)}</text>`
  );
}

const defs = `<defs><pattern id="streifen" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="10" fill="#ffffff" opacity="0.18"/></pattern></defs>`;

/** A legend row of the kinds used: a small stone and its name each, wrapping at the width. */
function legend(ids: string[], y: number): { svg: string; height: number } {
  let x = 16;
  let row = y;
  let svg = "";
  for (const id of ids) {
    const name = art(id).name;
    const need = 40 + 10 + name.length * TEXT * 0.55 + 24;
    if (x + need > BREITE - 16) {
      x = 16;
      row += 44;
    }
    svg += stone([id, ""], x, row, 32, TEXT);
    svg += `<text x="${x + 54}" y="${row + 25}" font-family="${SANS}" font-size="${TEXT}" fill="#1a1a1a">${esc(name)}</text>`;
    x += need;
  }
  return { svg, height: row - y + 44 };
}

function bild(b: Bild): string {
  const used = [...new Set(b.zeilen.flatMap((z) => z.teile.map(([id]) => id)))].sort(
    (p, q) => arten.findIndex((a) => a.id === p) - arten.findIndex((a) => a.id === q),
  );
  let y = 16;
  let body = `<text x="16" y="${y + 26}" font-family="${SANS}" font-size="${TEXT + 2}" font-weight="700" fill="#1a1a1a">${esc(b.titel)}</text>`;
  y += 48;
  const l = legend(used, y);
  body += l.svg;
  y += l.height + 12;
  for (const z of b.zeilen) {
    let x = 16;
    for (const t of z.teile) {
      body += stone(t, x, y);
      x += (t[0] === "bindevokal" ? width(t[1]) - 8 : width(t[1])) + 4;
    }
    y += HOEHE + 6;
    body += `<text x="16" y="${y + 24}" font-family="${SANS}" font-size="${TEXT}" fill="#1a1a1a">${esc(z.text)}</text>`;
    y += 44;
  }
  // the bottom right corner stays free for the licence badge
  const height = y + 40;
  return svg(height, body);
}

const svg = (height: number, body: string, breite = BREITE) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${breite} ${height}" width="${ANZEIGE}" height="${Math.round((height * ANZEIGE) / breite)}">${defs}<rect width="${breite}" height="${height}" rx="12" fill="#ffffff"/>${body}</svg>\n`;

const bilder: Bild[] = [
  {
    datei: "baukasten-endungen-singular.svg",
    titel: "clāmāre (rufen) – Singular",
    zeilen: [
      {
        teile: [
          ["stamm", "clām"],
          ["endung", "ō"],
        ],
        text: "1. Person Singular: ich rufe",
      },
      {
        teile: [
          ["stamm", "clāmā"],
          ["endung", "s"],
        ],
        text: "2. Person Singular: du rufst",
      },
      {
        teile: [
          ["stamm", "clāma"],
          ["endung", "t"],
        ],
        text: "3. Person Singular: er, sie, es ruft",
      },
    ],
  },
  {
    datei: "baukasten-endungen-plural.svg",
    titel: "clāmāre (rufen) – Plural",
    zeilen: [
      {
        teile: [
          ["stamm", "clāmā"],
          ["endung", "mus"],
        ],
        text: "1. Person Plural: wir rufen",
      },
      {
        teile: [
          ["stamm", "clāmā"],
          ["endung", "tis"],
        ],
        text: "2. Person Plural: ihr ruft",
      },
      {
        teile: [
          ["stamm", "clāma"],
          ["endung", "nt"],
        ],
        text: "3. Person Plural: sie rufen",
      },
    ],
  },
];

/** The Zeitleiste of chapter 1: the arrow of time with the Präsens at "jetzt". */
function zeitleistePraesens(): string {
  const y = 150;
  const body =
    `<text x="16" y="42" font-family="${SANS}" font-size="${TEXT + 2}" font-weight="700" fill="#1a1a1a">Die Zeitleiste</text>` +
    `<line x1="24" y1="${y}" x2="596" y2="${y}" stroke="#1a1a1a" stroke-width="4"/>` +
    `<polygon points="616,${y} 594,${y - 12} 594,${y + 12}" fill="#1a1a1a"/>` +
    `<text x="24" y="${y + 44}" font-family="${SANS}" font-size="${TEXT}" fill="#1a1a1a">Vergangenheit</text>` +
    `<text x="380" y="${y + 44}" font-family="${SANS}" font-size="${TEXT}" text-anchor="middle" fill="#1a1a1a">jetzt</text>` +
    `<text x="540" y="${y + 44}" font-family="${SANS}" font-size="${TEXT}" text-anchor="middle" fill="#1a1a1a">Zukunft</text>` +
    `<circle cx="380" cy="${y}" r="14" fill="#1a1a1a"/>` +
    `<text x="380" y="${y - 30}" font-family="${SANS}" font-size="${TEXT}" text-anchor="middle" fill="#1a1a1a">Präsens</text>`;
  return svg(250, body, 640);
}

writeFileSync(new URL("src/images/zeitleiste-praesens.svg", root), zeitleistePraesens());
for (const b of bilder) writeFileSync(new URL(`src/images/${b.datei}`, root), bild(b));
console.log(`${bilder.length + 1} Bilder geschrieben.`);
