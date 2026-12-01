---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Der Konjugationsbaukasten: Verbformen im Aktiv“ (Auftrag lernapps/apps#531). Unit app of the subject
`latein` (`subject: latein` in `src/app.yaml`, no strand): pages practise competencies of the strands `formenlehre`
and `satzlehre`. German explanations, Latin examples with macrons. First version: chapters 1 and 2 (grade band 5-6).

## Curriculum

- Latin as second foreign language at the Gymnasium. Grade band of the map = a third of the course: 5-6 = 1st and 2nd
  year of Latin (e.g. classes 6-7 or 7-8), 7-8 = 2nd/3rd year, 9-10 = end of Sek I.
- Orientation is the learning map `map/latein.yaml` of lernapps/apps (sources there: Lehrpläne HE, BY, NW; KMK
  Latinum agreement). No Lehrplan of its own, no textbook. Reflection language German; no communication situations.
- No audio: there are no voices for Latin. Pronunciation (restituted: c/ch = k, ae = „ai“, v = w) is a reading hint in
  a `text` block, never in a `vocabulary` note.

## Competencies

Chapter 1 `praesens` – „Wer tut was? Das Präsens“ (5-6):

| File | `competencies` / `recap` | „Ich kann …“ (map) |
|---|---|---|
| `src/praesens/wiederholung.yaml` | `recap: [latein/wortarten]` | die Wortarten Substantiv, Adjektiv, Verb, Pronomen, Adverb, Präposition und Konjunktion unterscheiden (practised in the app latein-wortbaum) |
| `src/praesens/personalendungen.yaml` | `personalendungen` | an der Personalendung eines Verbs erkennen, wer handelt, und Person und Numerus bestimmen |
| `src/praesens/esse-und-posse.yaml` | `esse-und-posse` | die Formen von esse und posse im Präsens, Imperfekt und Perfekt bilden und übersetzen (here: Präsens) |
| `src/praesens/a-und-e-konjugation.yaml` | `praesens-a-e-konjugation` | Verben der a- und e-Konjugation im Präsens bilden und bestimmen |
| `src/praesens/konsonantische-und-i-konjugation.yaml` | `praesens-konsonantische-und-i-konjugation` | … der konsonantischen und der i-Konjugation …, auch die gemischte wie capere |
| `src/praesens/infinitiv.yaml` | `infinitiv-praesens` | den Infinitiv Präsens Aktiv bilden und erkennen und mit posse oder debere übersetzen |
| `src/praesens/imperativ.yaml` | `imperativ` | den Imperativ im Singular und Plural bilden und erkennen |

Chapter 2 `vergangenheit` – „Erzählen in der Vergangenheit“ (5-6):

| File | `competencies` | „Ich kann …“ (map) |
|---|---|---|
| `src/vergangenheit/imperfekt.yaml` | `imperfekt`, `esse-und-posse` | das Imperfekt Aktiv an seinem Kennzeichen -ba- erkennen und bilden (+ eram, poteram) |
| `src/vergangenheit/perfekt.yaml` | `perfekt-v-und-u`, `esse-und-posse` | das Perfekt mit v- und u-Kennzeichen erkennen und bilden, Perfekt-Endungen (+ fuī, potuī) |
| `src/vergangenheit/infinitiv-perfekt.yaml` | `infinitiv-perfekt` | den Infinitiv Perfekt Aktiv wie vocāvisse bilden und erkennen |
| `src/vergangenheit/erzaehlen.yaml` | `imperfekt-und-perfekt-gebrauch` | erklären, warum in einer Erzählung Imperfekt (Hintergrund) und Perfekt (Handlung im Vordergrund) stehen |

`esse-und-posse` stands on three pages on purpose (creator's decision): Präsens in chapter 1, eram/poteram and
fuī/potuī where the tense is introduced.

Chapter 3 `stammformen` – „Stammformen und Vorvergangenheit“ (7-8, increment 2):

| File | `competencies` | „Ich kann …“ (map) |
|---|---|---|
| `src/stammformen/perfekt-weitere-bildungen.yaml` | `perfekt-weitere-bildungen` | das s-, Dehnungs-, Reduplikations- und Perfekt ohne Stammveränderung erkennen |
| `src/stammformen/stammformen.yaml` | `stammformen` | die Stammformen eines Verbs nennen und aus einer Verbform die Grundform erschließen |
| `src/stammformen/plusquamperfekt.yaml` | `plusquamperfekt` | das Plusquamperfekt Aktiv bilden und erkennen und als Vorvergangenheit erklären |
| `src/stammformen/historisches-praesens.yaml` | `historisches-praesens` | das historische Präsens erkennen und entscheiden, ob Präsens oder Präteritum |

Chapter 4 `eigener-kopf` – „Verben mit eigenem Kopf“ (7-8, increment 2):

| File | `competencies` / `recap` | „Ich kann …“ (map) |
|---|---|---|
| `src/eigener-kopf/wiederholung.yaml` | `recap: [latein/lautgesetze]` | Lautveränderungen wie die Assimilation (ad-ferre → afferre) … erkennen (latein-wortbaum) |
| `src/eigener-kopf/ferre.yaml` | `ferre` | die Formen von ferre und seinen Komposita wie auferre erkennen |
| `src/eigener-kopf/ire.yaml` | `ire` | die Formen von ire und seinen Komposita wie redire bilden und erkennen |
| `src/eigener-kopf/velle-nolle-malle.yaml` | `velle-nolle-malle` | die Formen von velle, nolle und malle erkennen und übersetzen |

Later increment (not built): chapter 5 `zukunft` (9-10: futur-i, futur-ii, defektive-verben).

Decisions of increment 2 (creator): the Perfektstamm stone carries every perfect formation without a tense sign; its
feature is underlined in figures (dū<x>-, v<ē>n-, <cu>curr-, dēfend- without). Plusquamperfekt = Perfektstamm | -era- |
Endung. Stammformen are named with four forms; the 4th is marked „brauchst du später“, never practised or explained.
Historic present: „meist Präteritum, Präsens möglich, wo der deutsche Text es trägt“. īre without Futur; velle/nōlle/
mālle with all Präsens and Imperfekt forms, Perfekt only named. Recap pages bring no setting (`recap-no-setting`).

Out of scope: Passiv and Deponentien (#535), Konjunktiv (#536), Partizipien and nd-Formen (#534); sound laws are not
explained (#528), only pointed to (pot- + s → poss-).

## Content structure

A content page has these sections, ids fixed, titles fitting the page:

1. `einstieg` – the scene in one or two sentences, the page goal („Nach dieser Seite kannst du …“, link to the page
   before), and a first easy exercise before any rule.
2. `baukasten` – the explanation with the growing Baukasten figure (and on chapter 2 the Zeitleiste); a table of forms
   (at most 2 columns: Singular and Plural in separate tables); a `note` „Merke“ for the typical misreading.
3. `woerter` – a `vocabulary` block „Wörter für die Übungen“: every Latin word the exercises use, with meaning, before
   any exercise asks it. Pronunciation hints as a `text` before it.
4. `uebung` – at least 4 exercises, easy → hard, mixed kinds (see patterns), the last applying it in the story.
5. Last line of the page (text in `uebung`): what comes next.

Chapter-end pages add a section `rueckblick` (imperativ: Zeitleiste Präsens and the Baukasten so far; erzaehlen:
the grown Baukasten). The page `erzaehlen` has a section `geschichte` before `uebung`: the grandfather's story as a
2-column table Latein | Deutsch, marked `# reading-text`.

A recap page (`wiederholung`) is short, names its competency with the map's „Ich kann …“ sentence, and has at most
one exercise. Chapter pages end with a look back on the last page (`imperativ`, `erzaehlen`): the Baukasten as it
stands now.

Story chapters 3–4 (grade band 7-8: short dialogues instead of drawn scenes): the grandfather's notebook and the storm
again (perfect formations, Vorvergangenheit), a story from his childhood at the harbour with pirates (historic present,
told about sixty years ago), then the children carry water to the Forum and argue who wants to go (ferre, īre, velle).

Story (invented, marked as invented on the first page): Tullia (11, dark curls, yellow tunic) and her brother Lucius
(9, short brown hair, green tunic) live in Rome with their grandfather (grey hair, beard; Latin `avus`). Chapter 1:
their day at home, in the courtyard and at the market (Präsens). Chapter 2: the grandfather tells of a voyage in a
storm (Imperfekt background, Perfekt events). In German text the names are German (Tullia, Lucius, der Großvater);
in Latin sentences Tullia, Lūcius, avus.

Length: ≤ 350 words to read and ≤ 350 in tasks and feedback per page; explanations after matching/ordering short.

## Terminology

- Address: „du“.
- Fachwörter at first use German with Latin name in brackets: Person, Zahl (Numerus), Zeit (Tempus), Befehlsform
  (Imperativ), Grundform (Infinitiv); Singular (Einzahl), Plural (Mehrzahl).
- The Baukasten words, used everywhere: **Konjugationsbaukasten**, **Stein**, **Stamm**, **Perfektstamm** (with
  **Perfektkennzeichen** v or u), **Bindevokal**, **Tempuszeichen** (-ba-, -ēba-), **Personalendung** (Präsens set
  -ō/-m, -s, -t, -mus, -tis, -nt; Perfekt set -ī, -istī, -it, -imus, -istis, -ērunt), **Zeitleiste**.
- Konjugationsklassen: a-Konjugation (vocāre, vocō), e-Konjugation (monēre, moneō), konsonantische Konjugation
  (regere, regō), i-Konjugation (audīre, audiō), gemischte Konjugation (capere, capiō) – the mixed one is its own group.
- Imperfekt/Perfekt: say „Hintergrund, Zustand, Wiederholung“ vs. „einmalige Handlung, bringt die Geschichte voran“.
  Never teach „Imperfekt = deutsches Präteritum, Perfekt = deutsches Perfekt“ as a rule; German translations use the
  Präteritum for both in a story.
- Notation: a stone in text is written with a hyphen: `-ba-`, `-nt`; a form split into stones with „|“ in tables and
  in the Baukasten: `vocā|ba|mus`.
- Macrons on every Latin word in explanations, tables, options and vocabulary. Writing tasks accept answers without
  macrons (`form: { accents: ok }`) and the task text says „Längenzeichen musst du nicht schreiben.“

## Exercise patterns

| Pattern | Competency kind | Form | Example |
|---|---|---|---|
| Endung bestimmen | recognise | `matching` form → „3. Person Plural“ (right side ≤ 35 chars) | `personalendungen`, `endungen-zuordnen` |
| Form wählen | recognise in a sentence | `language-task` `mode: choice`, one gap, `distractors` | „Tullia et Lūcius [clāmant].“ |
| Tabelle füllen | build | `language-task` `mode: table`, Singular and Plural as two tasks or rows, `form: { accents: ok }` | `[monēs]` |
| Form bauen | build | component `Baukasten` mode `bauen` (stones per slot), or `language-task` `write` with `cue` | `cue: "audīre · 3. Person Plural"` → audiunt |
| Form zerlegen | determine | component `Baukasten` mode `zerlegen` | regēbant → reg + ēba + nt |
| Klasse erkennen | assign | `matching` Infinitiv + 1. Sg. → Konjugation; `generated` `gruppe-erkennen` (choice) from `src/data/verben.yaml` | capere, capiō → gemischte |
| Stimmt das? | judge | `true-false` with `hint` | „possum heißt ich muss.“ |
| Übersetzen | understand | `language-task` `direction: to-source`, `form: { punctuation: ok, case: ok }`, variants `(a|b)` | „Lūcius dormit.“ → Lucius schläft. |
| Zeiten ordnen | order | `ordering` | Zeitleiste |
| Rolle in der Erzählung | interpret | `matching` verb → „Hintergrund“/„Handlung“; `single-choice` reason | `erzaehlen` |

Rules for every exercise:

- No Markdown (asterisks) in exercise fields. Exercise words differ from the words of the explanation.
- The runtime does not shuffle options: the right option stands at changing positions.
- Every wrong answer names the rule (`info`, 1–3 `mistakes` per item, `hint`). `true-false` always has a `hint`.
- Only unambiguous forms; where a form is ambiguous, all readings count (e.g. `-it` of a verb whose Präsens and Perfekt
  stem look alike is avoided).
- Chapter 2 perfect: only verbs with vī/uī perfect (list below).
- `language-task` `mode: choice`: a mistake's `answer` is the word of the gap, not the whole sentence. The runtime sorts
  the options alphabetically.
- Zerlegen rules name the class: a-Konj. „Der Stamm reicht bis zum a (vocā-re → vocā-)“, e-Konj. „bis zum e“, kons.
  „Stamm auf Konsonant, dann Bindevokal i (vor -nt u)“, i-Konj. „bis zum i, vor -nt Bindevokal u“, gemischt „bis zum
  i (cupi-s), Bindevokal nur vor -nt“. Perfekt: one way throughout: Perfektstamm with v/u as one stone + Perfekt-Endung
  (nāvigāv|ērunt, timu|istī).
- Each Baukasten block passes `steine: { data: steine }`, `deineForm`, `trennen`, `zuViele` and `aufgaben`; texts
  with a hyphen before an ending use U+2011 (non-breaking hyphen) so feedback never breaks after the hyphen.
- Tables of forms: 2 columns (Singular | Plural, or two verbs side by side).

Component `Baukasten` (`src/components/Baukasten.vue`, logic `Baukasten.ts`):

- Props: `steine` (`{ data: steine }`, the stone kinds), `aufgaben` (list of tasks: `modus` `bauen` or `zerlegen`,
  `auftrag`, `form`, `teile` = the right stones as `{ art, text }`, for `bauen` also `wahl` = choices per slot,
  `regeln` = per stone kind the rule text for a wrong choice), and `seed`, `checked`, `lang`.
- `bauen`: per slot a radio group of stones (arrow keys); live text „Deine Form: …“ (`aria-live="polite"`) without a
  verdict. `zerlegen`: toggle buttons between letters set cuts; live text shows the parts.
- `check`: every slot right / the cuts right. `reason`: the rule of the first wrong slot. It never shows the solution
  before „Prüfen“; the explainer adds „Prüfen“, feedback and „Lösung zeigen“.
- Exactly these two modes; no more features (creator).

## Figures

- `src/data/steine.yaml`: stone kinds `{ id, name, farbe, schrift, form }`. Kinds now: `stamm` (blue rectangle),
  `perfektstamm` (rectangle, darker blue with stripes; v/u underlined as Perfektkennzeichen), `bindevokal` (grey,
  small wedge), `tempus` (orange hexagon), `endung` (purple, with a notch on the left). #535 adds `passiv-endung`,
  #536 a green `modus` stone: a new record, no code change. Also `infinitiv` (magenta, arrow point: -re, -se, -isse).
  Shapes the script and the component know: rechteck, streifen, keil, sechseck, kerbe, spitze; a new shape needs a
  case in `scripts/baukasten.ts` (`shape`) and a class `.baukasten-form-<form>` in `Baukasten.vue`. Every kind has colour **and** shape, and the figure's
  legend names both.
- `scripts/baukasten.mjs` writes the figures `src/images/baukasten-*.svg` and `src/images/zeitleiste-*.svg` from
  `steine.yaml` and its own list of forms. Run `node scripts/baukasten.mjs` after a change; commit the SVGs.
- Figures in the app: baukasten-endungen-singular/-plural (personalendungen), baukasten-esse, baukasten-a-e,
  baukasten-kons-i, baukasten-infinitiv, baukasten-imperativ, zeitleiste-praesens (imperativ, Rückblick),
  baukasten-imperfekt + zeitleiste-imperfekt (imperfekt), baukasten-perfekt, baukasten-infinitiv-perfekt,
  zeitleiste-vergangenheit (erzaehlen); baukasten-perfektbildungen, baukasten-stammformen (a row without stones is
  text only: the 4th form), baukasten-plusquamperfekt + zeitleiste-vorvergangenheit (orange square before the band),
  zeitleiste-historisch (rings = present inside the past), baukasten-ferre, baukasten-ire, baukasten-velle. A row may
  hold two forms (kind `_` = gap). `_x_` in a stone's text underlines x (the feature of a perfect stem).
- SVG rules: drawn at least 440 wide (wider when a row needs it) and shown 640 px wide, font size ≥ 24 (names 30), white text on stones with contrast ≥ 4.5:1, bottom right corner
  (licence badge) left empty; `alt` says what is shown, `caption` what to look at; no figure answers an exercise of
  the same page.
- Zeitleiste: arrow Vergangenheit → jetzt → Zukunft. `zeitleiste-praesens.svg`: Präsens point at „jetzt“.
  `zeitleiste-vergangenheit.svg`: band „Imperfekt: Hintergrund“ over the past, points „Perfekt: Handlung“ on it.
- Scenes `src/images/szene-*.svg`: own drawings of the invented characters, few.
- All images: `source: eigene Zeichnung`, `licence: CC-BY-4.0`.

## Sources

- Learning map `map/latein.yaml` (lernapps/apps), read 2026-11-30: competencies, ids, requires.
- Lengths and principal parts: en.wiktionary.org, headword template `la-verb` of each lemma (checked 2026-11-30):

| Lemma | Inf. | Bedeutung | Klasse | Perfekt |
|---|---|---|---|---|
| vocō | vocāre | rufen, herbeirufen | a | vocāvī |
| clāmō | clāmāre | (laut) rufen, schreien | a | clāmāvī |
| amō | amāre | lieben | a | amāvī |
| laudō | laudāre | loben | a | laudāvī |
| labōrō | labōrāre | arbeiten | a | labōrāvī |
| narrō | narrāre | erzählen | a | narrāvī |
| spectō | spectāre | anschauen | a | spectāvī |
| exspectō | exspectāre | erwarten, warten | a | exspectāvī |
| ambulō | ambulāre | spazieren gehen | a | ambulāvī |
| cantō | cantāre | singen | a | cantāvī |
| intrō | intrāre | eintreten | a | intrāvī |
| salūtō | salūtāre | grüßen | a | salūtāvī |
| portō | portāre | tragen | a | portāvī |
| parō | parāre | vorbereiten | a | parāvī |
| nāvigō | nāvigāre | segeln | a | nāvigāvī |
| pugnō | pugnāre | kämpfen | a | pugnāvī |
| rogō | rogāre | fragen | a | rogāvī |
| servō | servāre | retten | a | servāvī |
| moneō | monēre | mahnen | e | monuī |
| habeō | habēre | haben | e | habuī |
| taceō | tacēre | schweigen | e | tacuī |
| timeō | timēre | fürchten | e | timuī |
| terreō | terrēre | erschrecken | e | terruī |
| dēbeō | dēbēre | müssen | e | dēbuī |
| doceō | docēre | lehren | e | docuī |
| appāreō | appārēre | erscheinen, auftauchen | e | appāruī |
| videō | vidēre | sehen | e | (vīdī, not in ch. 2) |
| rīdeō | rīdēre | lachen | e | (rīsī, not in ch. 2) |
| respondeō | respondēre | antworten | e | (respondī, not in ch. 2) |
| maneō | manēre | bleiben | e | (mānsī, not in ch. 2) |
| audiō | audīre | hören | i | audīvī |
| dormiō | dormīre | schlafen | i | dormīvī |
| pūniō | pūnīre | bestrafen | i | pūnīvī |
| sciō | scīre | wissen | i | scīvī (Imperativ scī/scīte) |
| veniō | venīre | kommen | i | (vēnī, not in ch. 2) |
| regō | regere | lenken | kons. | (rēxī, not in ch. 2) |
| petō | petere | erstreben, aufsuchen | kons. | petīvī |
| quaerō | quaerere | suchen | kons. | quaesīvī |
| colō | colere | pflegen, bebauen | kons. | coluī |
| mittō | mittere | schicken | kons. | (mīsī, not in ch. 2) |
| agō | agere | tun, treiben | kons. | (ēgī, not in ch. 2) |
| legō | legere | lesen | kons. | (lēgī, not in ch. 2) |
| currō | currere | laufen | kons. | (cucurrī, not in ch. 2) |
| scrībō | scrībere | schreiben | kons. | (scrīpsī, not in ch. 2) |
| lūdō | lūdere | spielen | kons. | (lūsī, not in ch. 2) |
| dīcō | dīcere | sagen | kons. | (dīxī; Imperativ dīc) |
| dūcō | dūcere | führen | kons. | (dūxī; Imperativ dūc) |
| capiō | capere | fangen, nehmen | gemischt | (cēpī, not in ch. 2) |
| cupiō | cupere | wünschen | gemischt | cupīvī |
| rapiō | rapere | rauben | gemischt | rapuī |
| fugiō | fugere | fliehen | gemischt | (fūgī, not in ch. 2) |
| faciō | facere | machen | gemischt | (fēcī; Imperativ fac) |
| sum | esse | sein | – | fuī |
| possum | posse | können | – | potuī |
| ferō | ferre | tragen | – | (only Imperativ fer named) |

- `platz` on a stone of a "bauen" task: neutral slot name, its stones show no kind (used where the kind would give the answer: Stamm vs. Perfektstamm).
- Mistakes of tasks with `accents: ok` are written without macrons (the runtime matches them literally; learners type without).
- Zerlegen: each letter but the last is a button; pressed, a cut stands after it (bar on its right). Props `hinweis`
  (how to cut) and `trennen` ({b} letter, {n} position).
- Increment 2, checked in Wiktionary (`la-verb`) or by the creator: scrībō scrīpsī scrīptum, mittō mīsī missum, maneō
  mānsī mānsum, rīdeō rīsī, legō lēgī lēctum, videō vīdī vīsum, agō ēgī āctum, faciō fēcī, dō dare dedī datum, stō
  stāre stetī, respondeō respondī respōnsum, ascendō ascendī, capiō cēpī captum, dēfendō dēfendī dēfēnsum, currō
  cucurrī cursum, dūcō dūxī ductum, veniō vēnī ventum, parō, habitō, spectō, lūdō lūsī lūsum; ferō ferre tulī lātum,
  afferō attulī allātum, auferō abstulī ablātum, īnferō intulī illātum; eō īre iī itum (iit, iērunt), redeō, exeō,
  abeō, adeō; volō velle voluī, nōlō nōlle nōluī, mālō mālle māluī; puer, portus (in portū), ūnō diē, amīcus, pīrāta
  (m), adsum adesse adfuī, arma (n Pl.), cibus, aqua, quis, quid, domī, domum, forum, nunc.
- Further words, checked in Wiktionary (la-noun/la-adv/la-adj): avus (m), et, ubi, hodiē, nōn, laetus, quid, iam, nauta
  (m), ōlim, cotīdiē, saepe, subitō, mare (n), tranquillus, tempestās (f), appāreō/appārēre/appāruī, statim, tandem,
  nāvis (f, nāvem), posteā, sed, dē; servō/servāre/servāvī (retten), nāvigō/nāvigāre/nāvigāvī (segeln). Add new words
  here when a page first uses them.
- `src/data/verben.yaml`: records `{ inf, sg1, bedeutung, klasse, grund }` (never a field `de`: the build reads it as a
  language).
- No textbook texts or pictures; the creator's material (none) would stay local.

## Adding a chapter or round

1. Read the map's competencies for the chapter (ids, „Ich kann …“, `requires`); check that each `requires` stands on
   an earlier page or in a recap page.
2. Add new stone kinds or endings as records in `src/data/steine.yaml`; extend `scripts/baukasten.mjs`'s list of
   forms and the Zeitleiste (Plusquamperfekt before Perfekt, Futur after jetzt); run it.
3. Check each new lemma in Wiktionary and add it to the table above (chapter 3 brings the other perfect formations,
   so verbs like veniō/vēnī become usable).
4. Create `src/<chapter>/chapter.yaml` and one page per competency with the sections of „Content structure“, add the
   chapter to `chapters` in `src/app.yaml`.
5. Exercises from the patterns above, at least 4 per page, mixed kinds, a `Baukasten` task where forms are built.
   1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
6. `npx vp build`, `npx vp check --fix`, `npx --no -- lernapps check`; then commit with Conventional Commits.

## Rules for every page (since increment 7-8)

- Check subject–verb agreement (Kongruenz) in every Latin sentence.
- No single trick that solves all exercises of a page; exercises are not solvable by comparing letters or sounds alone.
- An ambiguous form is never „heißt nicht X, sondern Y“: name every reading (dēfendit: Präsens oder Perfekt).
  „Präsens = Perfekt“ only for verbs of the consonantal conjugation without stem change (dēfendit, ascendit,
  ostendit); never respondēre (respondet / respondit) – error found in the increment-2 review.
- Every page is understandable without its recap page.
- Never „jeder/alle“ where exceptions exist („meist“).
- Check every fact of the story before each sentence (who, where, what happened before).

## Rules learned from mistakes

- A mistake of a `choice` task is the gap's word; a whole sentence never matches (learner check of the pattern page).
- A record field named like a language (`de`) turns the record into a language map: use `bedeutung`.
- A text with „: “ inside a YAML plain scalar breaks the file: quote it or use `>-`.
- The selected stone is marked with „●“, not „✓“: a tick next to a wrong answer read as „right“ (learner check).
- Lateinische Wörterbücher führen Verben unter der 1. Person Singular; say „In Wörterlisten: vocāre, vocō“ (Fachprüfung).
- Don't offer stones that build wrong lengths (laudā + ō); keep choices to endings that fit the stem (Fachprüfung).
