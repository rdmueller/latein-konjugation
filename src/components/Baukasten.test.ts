import { expect, test } from "vite-plus/test";
import {
  check,
  describe,
  firstWrong,
  generate,
  mistakes,
  parts,
  reason,
  solution,
  unanswered,
  wrong,
  type Props,
} from "./Baukasten.ts";

const steine = [
  { id: "stamm", name: "Stamm", farbe: "#1f5fa8", schrift: "#ffffff", form: "rechteck" },
  { id: "bindevokal", name: "Bindevokal", farbe: "#5f6368", schrift: "#ffffff", form: "keil" },
  { id: "tempus", name: "Tempuszeichen", farbe: "#f2a33a", schrift: "#1a1a1a", form: "sechseck" },
  { id: "endung", name: "Personalendung", farbe: "#6b3fa0", schrift: "#ffffff", form: "kerbe" },
];

const props: Props = {
  steine,
  aufgaben: [
    {
      modus: "bauen",
      auftrag: "Baue: laudāre · 1. Person Plural",
      teile: [
        { art: "stamm", text: "laudā" },
        { art: "endung", text: "mus" },
      ],
      wahl: [["laudā"], ["tis", "mus", "nt"]],
      regeln: ["Der Stamm ist laudā-.", "-mus steht für wir: 1. Person Plural."],
    },
    {
      modus: "zerlegen",
      auftrag: "Zerlege: regunt",
      teile: [
        { art: "stamm", text: "reg" },
        { art: "bindevokal", text: "u" },
        { art: "endung", text: "nt" },
      ],
      regeln: ["Der Stamm von regere ist reg-.", "Vor -nt steht der Bindevokal u.", "-nt ist die Endung."],
    },
  ],
};

test("UC personalendungen: tasks come in turn; the solution passes, the wrong answer fails", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(task).toBe(props.aufgaben[(seed - 1) % 2]);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    for (const answer of mistakes(task)) if (answer) expect(check(task, answer)).toBe(false);
  }
  expect(generate(0, props)).toBe(props.aufgaben[1]);
  expect(generate(-3, props)).toBe(props.aufgaben[0]);
});

test("bauen: a wrong ending gets the rule of the ending slot", () => {
  const task = generate(1, props);
  expect(check(task, ["laudā", "mus"])).toBe(true);
  expect(check(task, ["lauda", "mus"])).toBe(false);
  expect(reason(task, ["laudā", "nt"])).toBe("-mus steht für wir: 1. Person Plural.");
  expect(reason(task, ["laudā", "mus"])).toBeUndefined();
  expect(wrong(task)).toEqual(["laudā", "tis"]);
});

test("zerlegen: cuts make the parts; too few cuts get the rule of the first wrong part", () => {
  const task = generate(2, props);
  expect(parts("regunt", [2, 3])).toEqual(["reg", "u", "nt"]);
  expect(parts("regunt", [])).toEqual(["regunt"]);
  expect(parts("regunt", [5])).toEqual(["regunt"]);
  expect(check(task, parts("regunt", [2, 3]))).toBe(true);
  expect(check(task, parts("regunt", [3]))).toBe(false);
  expect(reason(task, parts("regunt", [3]))).toBe("Der Stamm von regere ist reg-.");
  expect(reason(task, parts("regunt", [2]))).toBe("Vor -nt steht der Bindevokal u.");
  expect(firstWrong(task, ["reg", "u"])).toBe(2);
});

test("macrons: letters with macrons count as one letter, precomposed or not", () => {
  expect(parts("vocābat", [3, 5])).toEqual(["vocā", "ba", "t"]);
  const task = generate(1, props);
  expect(check(task, ["laudā", "mus"])).toBe(true);
});

test("describe states task and solution; unanswered has a text", () => {
  expect(describe(generate(2, props), props, "de")).toEqual({
    task: "Zerlege: regunt Setze Trennstriche zwischen die Steine von „regunt“.",
    solution: "reg | u | nt (Stamm, Bindevokal, Personalendung)",
  });
  expect(describe(generate(1, props), props, "de").task).toBe(
    "Baue: laudāre · 1. Person Plural Wähle je einen Stein. Stamm: laudā; Personalendung: tis, mus, nt.",
  );
  expect(unanswered(props, "de").length).toBeGreaterThan(0);
});

test("zerlegen: more parts than stones get the message zuViele", () => {
  const task = generate(2, props);
  const withText = { ...props, zuViele: "Diese Form hat nur {n} Steine." };
  expect(reason(task, ["re", "g", "u", "nt"], withText)).toBe("Diese Form hat nur 3 Steine.");
  expect(reason(task, ["re", "g", "u", "nt"], props)).toBe("Der Stamm von regere ist reg-.");
});
