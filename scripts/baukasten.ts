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
  form: "rechteck" | "streifen" | "keil" | "sechseck" | "kerbe" | "spitze";
}

/** One stone of a form: its kind and its letters. `_v_` underlines v (the Perfektkennzeichen). Kind "_": a gap between two forms of a row. */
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
    case "spitze":
      return `<polygon points="${x},${y} ${x + w - 12},${y} ${x + w},${y + h / 2} ${x + w - 12},${y + h} ${x},${y + h}"`;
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
function legend(ids: string[], y: number, breite = BREITE): { svg: string; height: number } {
  let x = 16;
  let row = y;
  let svg = "";
  for (const id of ids) {
    const name = art(id).name;
    const need = 40 + 10 + name.length * TEXT * 0.55 + 24;
    if (x + need > breite - 16) {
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
  const used = [...new Set(b.zeilen.flatMap((z) => z.teile.map(([id]) => id)))]
    .filter((id) => id !== "_")
    .sort((p, q) => arten.findIndex((a) => a.id === p) - arten.findIndex((a) => a.id === q));
  const stoneWidth = (t: Teil) => (t[0] === "_" ? 28 : (t[0] === "bindevokal" ? width(t[1]) - 8 : width(t[1])) + 4);
  const breite = Math.ceil(
    Math.max(
      BREITE,
      (TEXT + 2) * 0.56 * b.titel.length + 32,
      ...b.zeilen.map((z) => z.teile.reduce((sum, t) => sum + stoneWidth(t), 0) + 32),
      ...b.zeilen.map((z) => TEXT * 0.52 * z.text.length + 32),
    ),
  );
  let y = 16;
  let body = `<text x="16" y="${y + 26}" font-family="${SANS}" font-size="${TEXT + 2}" font-weight="700" fill="#1a1a1a">${esc(b.titel)}</text>`;
  y += 48;
  const l = legend(used, y, breite);
  body += l.svg;
  y += l.height + 12;
  for (const z of b.zeilen) {
    let x = 16;
    for (const t of z.teile) {
      if (t[0] === "_") {
        x += 28;
        continue;
      }
      body += stone(t, x, y);
      x += (t[0] === "bindevokal" ? width(t[1]) - 8 : width(t[1])) + 4;
    }
    if (z.teile.length > 0) y += HOEHE + 6;
    body += `<text x="16" y="${y + 24}" font-family="${SANS}" font-size="${TEXT}" fill="#1a1a1a">${esc(z.text)}</text>`;
    y += 44;
  }
  // the bottom right corner stays free for the licence badge
  const height = y + 64;
  return svg(height, body, breite);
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
  {
    datei: "baukasten-esse.svg",
    titel: "esse (sein) – Singular und Plural",
    zeilen: [
      {
        teile: [
          ["stamm", "su"],
          ["endung", "m"],
          ["_", ""],
          ["stamm", "su"],
          ["endung", "mus"],
        ],
        text: "ich bin – wir sind",
      },
      {
        teile: [
          ["stamm", "es"],
          ["_", ""],
          ["stamm", "es"],
          ["endung", "tis"],
        ],
        text: "du bist – ihr seid",
      },
      {
        teile: [
          ["stamm", "es"],
          ["endung", "t"],
          ["_", ""],
          ["stamm", "su"],
          ["endung", "nt"],
        ],
        text: "er, sie, es ist – sie sind",
      },
    ],
  },
  {
    datei: "baukasten-a-e.svg",
    titel: "Stamm aus der Grundform",
    zeilen: [
      {
        teile: [
          ["stamm", "amā"],
          ["infinitiv", "re"],
          ["_", ""],
          ["stamm", "am"],
          ["endung", "ō"],
        ],
        text: "a-Konjugation: lieben – ich liebe",
      },
      {
        teile: [
          ["stamm", "monē"],
          ["infinitiv", "re"],
          ["_", ""],
          ["stamm", "mone"],
          ["endung", "ō"],
        ],
        text: "e-Konjugation: mahnen – ich mahne",
      },
    ],
  },
  {
    datei: "baukasten-kons-i.svg",
    titel: "Stamm, Bindevokal, Endung",
    zeilen: [
      {
        teile: [
          ["stamm", "reg"],
          ["bindevokal", "i"],
          ["endung", "t"],
          ["_", ""],
          ["stamm", "reg"],
          ["bindevokal", "u"],
          ["endung", "nt"],
        ],
        text: "konsonantisch: er lenkt – sie lenken",
      },
      {
        teile: [
          ["stamm", "audi"],
          ["endung", "t"],
          ["_", ""],
          ["stamm", "audi"],
          ["bindevokal", "u"],
          ["endung", "nt"],
        ],
        text: "i-Konjugation: er hört – sie hören",
      },
      {
        teile: [
          ["stamm", "capi"],
          ["endung", "t"],
          ["_", ""],
          ["stamm", "capi"],
          ["bindevokal", "u"],
          ["endung", "nt"],
        ],
        text: "gemischt: er fängt – sie fangen",
      },
    ],
  },
  {
    datei: "baukasten-infinitiv.svg",
    titel: "Die Grundform (Infinitiv)",
    zeilen: [
      {
        teile: [
          ["stamm", "vocā"],
          ["infinitiv", "re"],
          ["_", ""],
          ["stamm", "monē"],
          ["infinitiv", "re"],
        ],
        text: "a- und e-Konjugation",
      },
      {
        teile: [
          ["stamm", "reg"],
          ["bindevokal", "e"],
          ["infinitiv", "re"],
          ["_", ""],
          ["stamm", "audī"],
          ["infinitiv", "re"],
        ],
        text: "konsonantisch und i-Konjugation",
      },
      {
        teile: [
          ["stamm", "cap"],
          ["bindevokal", "e"],
          ["infinitiv", "re"],
          ["_", ""],
          ["stamm", "es"],
          ["infinitiv", "se"],
        ],
        text: "gemischt und esse",
      },
    ],
  },
  {
    datei: "baukasten-imperativ.svg",
    titel: "Die Befehlsform (Imperativ)",
    zeilen: [
      {
        teile: [
          ["stamm", "amā"],
          ["_", ""],
          ["stamm", "amā"],
          ["endung", "te"],
        ],
        text: "Liebe! – Liebt!",
      },
      {
        teile: [
          ["stamm", "monē"],
          ["_", ""],
          ["stamm", "monē"],
          ["endung", "te"],
        ],
        text: "Mahne! – Mahnt!",
      },
      {
        teile: [
          ["stamm", "reg"],
          ["bindevokal", "e"],
          ["_", ""],
          ["stamm", "reg"],
          ["bindevokal", "i"],
          ["endung", "te"],
        ],
        text: "Lenke! – Lenkt!",
      },
      {
        teile: [
          ["stamm", "audī"],
          ["_", ""],
          ["stamm", "audī"],
          ["endung", "te"],
        ],
        text: "Höre! – Hört!",
      },
    ],
  },
  {
    datei: "baukasten-imperfekt.svg",
    titel: "Das Tempuszeichen des Imperfekts",
    zeilen: [
      {
        teile: [
          ["stamm", "clāmā"],
          ["tempus", "ba"],
          ["endung", "m"],
          ["_", ""],
          ["stamm", "clāmā"],
          ["tempus", "bā"],
          ["endung", "mus"],
        ],
        text: "ich rief – wir riefen",
      },
      {
        teile: [
          ["stamm", "reg"],
          ["tempus", "ēba"],
          ["endung", "t"],
          ["_", ""],
          ["stamm", "reg"],
          ["tempus", "ēba"],
          ["endung", "nt"],
        ],
        text: "er lenkte – sie lenkten",
      },
      {
        teile: [
          ["stamm", "audi"],
          ["tempus", "ēba"],
          ["endung", "t"],
          ["_", ""],
          ["stamm", "capi"],
          ["tempus", "ēba"],
          ["endung", "t"],
        ],
        text: "er hörte – er fing",
      },
    ],
  },
  {
    datei: "baukasten-perfekt.svg",
    titel: "Perfektstamm und Perfekt-Endung",
    zeilen: [
      {
        teile: [
          ["perfektstamm", "clāmā_v_"],
          ["endung", "ī"],
          ["_", ""],
          ["perfektstamm", "clāmā_v_"],
          ["endung", "imus"],
        ],
        text: "ich habe gerufen – wir haben gerufen",
      },
      {
        teile: [
          ["perfektstamm", "mon_u_"],
          ["endung", "it"],
          ["_", ""],
          ["perfektstamm", "mon_u_"],
          ["endung", "ērunt"],
        ],
        text: "er hat gemahnt – sie haben gemahnt",
      },
      {
        teile: [
          ["perfektstamm", "audī_v_"],
          ["endung", "istī"],
          ["_", ""],
          ["perfektstamm", "audī_v_"],
          ["endung", "istis"],
        ],
        text: "du hast gehört – ihr habt gehört",
      },
    ],
  },
  {
    datei: "baukasten-infinitiv-perfekt.svg",
    titel: "Der Infinitiv Perfekt",
    zeilen: [
      {
        teile: [
          ["perfektstamm", "clāmā_v_"],
          ["infinitiv", "isse"],
          ["_", ""],
          ["perfektstamm", "mon_u_"],
          ["infinitiv", "isse"],
        ],
        text: "gerufen haben – gemahnt haben",
      },
      {
        teile: [
          ["perfektstamm", "audī_v_"],
          ["infinitiv", "isse"],
          ["_", ""],
          ["perfektstamm", "fu"],
          ["infinitiv", "isse"],
        ],
        text: "gehört haben – gewesen sein",
      },
    ],
  },
  {
    datei: "baukasten-perfektbildungen.svg",
    titel: "Stamm des Präsens und Perfektstamm",
    zeilen: [
      {
        teile: [
          ["stamm", "dūc"],
          ["endung", "ō"],
          ["_", ""],
          ["perfektstamm", "dū_x_"],
          ["endung", "ī"],
        ],
        text: "s-Perfekt: ich führe – ich habe geführt",
      },
      {
        teile: [
          ["stamm", "veni"],
          ["endung", "ō"],
          ["_", ""],
          ["perfektstamm", "v_ē_n"],
          ["endung", "ī"],
        ],
        text: "Dehnungsperfekt: ich komme – ich bin gekommen",
      },
      {
        teile: [
          ["stamm", "curr"],
          ["endung", "ō"],
          ["_", ""],
          ["perfektstamm", "_cu_curr"],
          ["endung", "ī"],
        ],
        text: "Reduplikationsperfekt: ich laufe – ich bin gelaufen",
      },
      {
        teile: [
          ["stamm", "dēfend"],
          ["endung", "ō"],
          ["_", ""],
          ["perfektstamm", "dēfend"],
          ["endung", "ī"],
        ],
        text: "ohne Stammveränderung: ich verteidige – ich habe verteidigt",
      },
    ],
  },
  {
    datei: "baukasten-stammformen.svg",
    titel: "Die Stammformen von dūcere",
    zeilen: [
      {
        teile: [
          ["stamm", "dūc"],
          ["endung", "ō"],
        ],
        text: "1. Präsens: dūcō – ich führe",
      },
      {
        teile: [
          ["stamm", "dūc"],
          ["bindevokal", "e"],
          ["infinitiv", "re"],
        ],
        text: "2. Infinitiv: dūcere – führen",
      },
      {
        teile: [
          ["perfektstamm", "dū_x_"],
          ["endung", "ī"],
        ],
        text: "3. Perfekt: dūxī – ich habe geführt",
      },
      { teile: [], text: "4. ductum – brauchst du später" },
    ],
  },
  {
    datei: "baukasten-plusquamperfekt.svg",
    titel: "Perfektstamm, -era-, Endung",
    zeilen: [
      {
        teile: [
          ["perfektstamm", "clāmā_v_"],
          ["tempus", "era"],
          ["endung", "m"],
          ["_", ""],
          ["perfektstamm", "clāmā_v_"],
          ["tempus", "erā"],
          ["endung", "mus"],
        ],
        text: "ich hatte gerufen – wir hatten gerufen",
      },
      {
        teile: [
          ["perfektstamm", "v_ē_n"],
          ["tempus", "era"],
          ["endung", "t"],
          ["_", ""],
          ["perfektstamm", "v_ē_n"],
          ["tempus", "era"],
          ["endung", "nt"],
        ],
        text: "er war gekommen – sie waren gekommen",
      },
      {
        teile: [
          ["perfektstamm", "fu"],
          ["tempus", "era"],
          ["endung", "t"],
          ["_", ""],
          ["perfektstamm", "pot_u_"],
          ["tempus", "era"],
          ["endung", "t"],
        ],
        text: "er war gewesen – er hatte gekonnt",
      },
    ],
  },
  {
    datei: "baukasten-ferre.svg",
    titel: "ferre (tragen)",
    zeilen: [
      {
        teile: [
          ["stamm", "fer"],
          ["endung", "s"],
          ["_", ""],
          ["stamm", "fer"],
          ["endung", "t"],
        ],
        text: "du trägst – er, sie, es trägt",
      },
      {
        teile: [
          ["stamm", "fer"],
          ["bindevokal", "i"],
          ["endung", "mus"],
          ["_", ""],
          ["stamm", "fer"],
          ["bindevokal", "u"],
          ["endung", "nt"],
        ],
        text: "wir tragen – sie tragen",
      },
      {
        teile: [
          ["stamm", "fer"],
          ["infinitiv", "re"],
          ["_", ""],
          ["perfektstamm", "tul"],
          ["endung", "ī"],
        ],
        text: "tragen – ich habe getragen",
      },
    ],
  },
  {
    datei: "baukasten-ire.svg",
    titel: "īre (gehen)",
    zeilen: [
      {
        teile: [
          ["stamm", "e"],
          ["endung", "ō"],
          ["_", ""],
          ["stamm", "ī"],
          ["endung", "s"],
        ],
        text: "ich gehe – du gehst",
      },
      {
        teile: [
          ["stamm", "e"],
          ["bindevokal", "u"],
          ["endung", "nt"],
          ["_", ""],
          ["stamm", "ī"],
          ["tempus", "ba"],
          ["endung", "m"],
        ],
        text: "sie gehen – ich ging",
      },
      {
        teile: [
          ["perfektstamm", "i"],
          ["endung", "ī"],
          ["_", ""],
          ["stamm", "ī"],
          ["infinitiv", "re"],
        ],
        text: "ich bin gegangen – gehen",
      },
    ],
  },
  {
    datei: "baukasten-velle.svg",
    titel: "velle, nōlle, mālle",
    zeilen: [
      {
        teile: [
          ["stamm", "vol"],
          ["endung", "ō"],
          ["_", ""],
          ["stamm", "vul"],
          ["endung", "t"],
        ],
        text: "ich will – er, sie, es will",
      },
      {
        teile: [
          ["stamm", "nōl"],
          ["endung", "ō"],
          ["_", ""],
          ["stamm", "māl"],
          ["endung", "ō"],
        ],
        text: "ich will nicht – ich will lieber",
      },
      {
        teile: [
          ["stamm", "vol"],
          ["tempus", "ēba"],
          ["endung", "m"],
          ["_", ""],
          ["stamm", "vel"],
          ["infinitiv", "le"],
        ],
        text: "ich wollte – wollen",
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
  return svg(310, body, 640);
}

/** The Zeitleiste of chapter 2: a band for the Imperfekt (background), points for the Perfekt (events). */
function zeitleisteVergangenheit(mitPerfekt: boolean): string {
  const y = 230;
  const t = (x: number, yy: number, text: string, anchor = "start", weight = "400") =>
    `<text x="${x}" y="${yy}" font-family="${SANS}" font-size="${TEXT}" font-weight="${weight}" text-anchor="${anchor}" fill="#1a1a1a">${esc(text)}</text>`;
  const points = (mitPerfekt ? [90, 190, 290] : [])
    .map((x) => `<circle cx="${x}" cy="135" r="13" fill="#1a1a1a"/>`)
    .join("");
  const body =
    t(16, 42, mitPerfekt ? "Erzählen in der Vergangenheit" : "Die Zeitleiste", "start", "700") +
    `<rect x="24" y="118" width="330" height="34" rx="10" fill="#c9d6ea" stroke="#1a1a1a" stroke-width="1.5"/>` +
    t(24, 100, mitPerfekt ? "Imperfekt: Hintergrund (Band)" : "Imperfekt (Vergangenheit)") +
    points +
    (mitPerfekt ? t(24, 190, "Perfekt: Handlung (Punkte)") : "") +
    `<line x1="24" y1="${y}" x2="596" y2="${y}" stroke="#1a1a1a" stroke-width="4"/>` +
    `<polygon points="616,${y} 594,${y - 12} 594,${y + 12}" fill="#1a1a1a"/>` +
    t(24, y + 44, "Vergangenheit") +
    `<circle cx="470" cy="${y}" r="13" fill="#ffffff" stroke="#1a1a1a" stroke-width="4"/>` +
    t(470, y - 28, "Präsens", "middle") +
    t(470, y + 44, "jetzt", "middle");
  return svg(390, body, 640);
}

/** The Zeitleiste of chapter 3: Plusquamperfekt before the Perfekt, or the historic present inside the past. */
function zeitleisteKapitel3(variante: "vorvergangenheit" | "historisch"): string {
  const y = 230;
  const t = (x: number, yy: number, text: string, anchor = "start", weight = "400") =>
    `<text x="${x}" y="${yy}" font-family="${SANS}" font-size="${TEXT}" font-weight="${weight}" text-anchor="${anchor}" fill="#1a1a1a">${esc(text)}</text>`;
  const arrow =
    `<line x1="24" y1="${y}" x2="596" y2="${y}" stroke="#1a1a1a" stroke-width="4"/>` +
    `<polygon points="616,${y} 594,${y - 12} 594,${y + 12}" fill="#1a1a1a"/>` +
    t(24, y + 44, "Vergangenheit") +
    `<circle cx="470" cy="${y}" r="13" fill="#ffffff" stroke="#1a1a1a" stroke-width="4"/>` +
    t(470, y + 44, "jetzt", "middle");
  if (variante === "vorvergangenheit") {
    const body =
      t(16, 42, "Vorvergangenheit", "start", "700") +
      `<rect x="160" y="118" width="300" height="34" rx="10" fill="#c9d6ea" stroke="#1a1a1a" stroke-width="1.5"/>` +
      t(160, 100, "Imperfekt (Band) und Perfekt (Punkte)") +
      [240, 340, 420].map((x) => `<circle cx="${x}" cy="135" r="13" fill="#1a1a1a"/>`).join("") +
      `<rect x="72" y="123" width="24" height="24" fill="${art("tempus").farbe}" stroke="#1a1a1a" stroke-width="1.5"/>` +
      t(24, 190, "Plusquamperfekt: noch früher (Quadrat)") +
      arrow;
    return svg(390, body, 640);
  }
  const body =
    t(16, 42, "Historisches Präsens", "start", "700") +
    `<rect x="60" y="118" width="380" height="34" rx="10" fill="#c9d6ea" stroke="#1a1a1a" stroke-width="1.5"/>` +
    t(60, 100, "Erzählung in der Vergangenheit") +
    [110, 170].map((x) => `<circle cx="${x}" cy="135" r="13" fill="#1a1a1a"/>`).join("") +
    [290, 360]
      .map((x) => `<circle cx="${x}" cy="135" r="13" fill="#ffffff" stroke="#1a1a1a" stroke-width="4"/>`)
      .join("") +
    t(24, 190, "Präsens mitten in der Vergangenheit (Ringe)") +
    arrow;
  return svg(390, body, 640);
}

writeFileSync(new URL("src/images/zeitleiste-vorvergangenheit.svg", root), zeitleisteKapitel3("vorvergangenheit"));
writeFileSync(new URL("src/images/zeitleiste-historisch.svg", root), zeitleisteKapitel3("historisch"));
writeFileSync(new URL("src/images/zeitleiste-praesens.svg", root), zeitleistePraesens());
writeFileSync(new URL("src/images/zeitleiste-imperfekt.svg", root), zeitleisteVergangenheit(false));
writeFileSync(new URL("src/images/zeitleiste-vergangenheit.svg", root), zeitleisteVergangenheit(true));
for (const b of bilder) writeFileSync(new URL(`src/images/${b.datei}`, root), bild(b));
console.log(`${bilder.length + 5} Bilder geschrieben.`);
