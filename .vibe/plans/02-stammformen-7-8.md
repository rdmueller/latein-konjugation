---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
---

# Increment: stammformen-7-8

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-11-30. Explore, Plan, Code, Commit.*

## Goal

Lernende erkennen alle Perfektbildungen, nennen Stammformen und erschließen aus einer Form die Grundform, bilden das
Plusquamperfekt und deuten das historische Präsens; dazu bilden und erkennen sie die Formen von ferre, īre und
velle/nōlle/mālle (Stufe 7-8, Kapitel 3 und 4).

## Key decisions

- Archetyp, Content-Guide, Baukasten und Zeitleiste der ersten Version gelten weiter; Kapitel 1–2 bleiben inhaltlich
  unverändert (Creator).
- Perfektstamm-Stein trägt alle Perfektbildungen, ohne eigenes Tempuszeichen; das Merkmal wird unterstrichen:
  s-Perfekt dū_x_- (= dūc-s-), scrīp_s_-; Dehnung v_ē_n-, l_ē_g-; Reduplikation _de_d-, _cu_curr-; Stammperfekt
  dēfend- ohne Merkmal (Creator; Unterstreichung als guess).
- Plusquamperfekt = Perfektstamm + Tempuszeichen -era- (orange) + Endung, 1. Sg. -m (Creator).
- Zeitleiste: Plusquamperfekt als Punkt vor dem Perfekt („Vorvergangenheit“), historisches Präsens als Präsens-Punkt
  in der Vergangenheit (guess für die Darstellung).
- Stammformen mit vier Formen (ferō, ferre, tulī, lātum); die 4. Stammform wird genannt und als „für später (Passiv,
  Partizip)“ gekennzeichnet, nicht geübt (guess; Partizipien sind #534).
- Kapitel 4 beginnt mit „Das brauchst du hier“: `recap: [latein/lautgesetze]` (ferre verlangt lautgesetze; geübt in
  latein-wortbaum); jede Seite bleibt auch ohne die Wiederholung verständlich (Regel des Creators).
- īre: Präsens, Imperfekt, Perfekt, Infinitiv, Imperativ und Komposita (redīre, adīre, exīre, abīre, inīre); kein
  Futur (Kapitel 5) (guess).
- velle/nōlle/mālle: alle Präsens- und Imperfektformen, Infinitiv; Perfekt voluī/nōluī/māluī nur genannt (Creator:
  Präsens und Imperfekt; Perfekt als guess).
- Geschichte: Stufe 7-8 → Dialog/Nachrichten statt Bildszenen; dieselbe Familie (Tullia, Lucius, Großvater) (guess).
- Sprache weiter nur Deutsch; kein `scope` (keine open-task).

## Notes

### Bausteine (map/latein.yaml, Klon vom 2026-11-30)

**Kapitel 3 `stammformen` – „Stammformen und Vorvergangenheit“ (7-8)**
1. `perfekt-weitere-bildungen` – „Ich kann das s-Perfekt, das Dehnungsperfekt, das Reduplikationsperfekt und das
   Perfekt ohne Stammveränderung erkennen.“ (requires perfekt-v-und-u ✓ Kap. 2)
2. `stammformen` – „Ich kann die Stammformen eines Verbs nennen und aus einer Verbform die Grundform erschließen.“
   (requires 1)
3. `plusquamperfekt` – „… bilden und erkennen und seine Bedeutung als Vorvergangenheit erklären.“ (requires
   perfekt-v-und-u ✓)
4. `historisches-praesens` – „… in einer Erzählung erkennen und entscheiden, ob ich es mit Präsens oder Präteritum
   übersetze.“ (requires imperfekt-und-perfekt-gebrauch ✓ Kap. 2)

**Kapitel 4 `eigener-kopf` – „Verben mit eigenem Kopf“ (7-8)**
0. Wiederholung „Das brauchst du hier“: `recap: [latein/lautgesetze]` (Voraussetzung von ferre, nicht in der App;
   „Ich kann Lautveränderungen wie die Assimilation (ad-ferre wird zu afferre) … erkennen.“; Link latein-wortbaum).
1. `ferre` – „Ich kann die Formen von ferre und seinen Komposita wie auferre erkennen.“ (requires stammformen ✓,
   lautgesetze → recap)
2. `ire` – „Ich kann die Formen von ire und seinen Komposita wie redire bilden und erkennen.“ (requires
   perfekt-v-und-u ✓)
3. `velle-nolle-malle` – „Ich kann die Formen von velle, nolle und malle erkennen und übersetzen.“ (requires
   infinitiv-praesens ✓)

### Didaktik je Baustein

- perfekt-weitere-bildungen: Lernende vergleichen Präsens- und Perfektstamm (dūcō – dūxī, veniō – vēnī, dō – dedī,
  dēfendō – dēfendī) und finden das Merkmal selbst; Baukasten: Perfektstamm-Stein mit unterstrichenem Merkmal + bekannte
  Perfekt-Endung. Fehler: Dehnungsperfekt mit Präsens verwechselt (venit/vēnit – Länge!), Stammperfekt (dēfendit
  Präsens/Perfekt mehrdeutig → beide Lesarten nennen).
- stammformen: Lernwortschatz-Form (dūcō, dūcere, dūxī, ductum); „Rückwärts“: aus einer Form (dūxērunt) Perfektstamm
  → Stammformen → Grundform im Wörterbuch. Fehler: Perfektstamm als Präsensstamm genommen (*dūxere).
- plusquamperfekt: Perfektstamm + -era- + Endung (vocāv|era|m, vēn|erā|s, fu|era|t); Zeitleiste: was vor einer
  vergangenen Handlung schon geschehen war. Fehler: mit Imperfekt von esse verwechselt (erat vs. vēnerat).
- historisches-praesens: in einer Erzählung (Großvater) springt der Text ins Präsens, wenn es spannend wird; deutsche
  Übersetzung meist Präteritum, Präsens möglich, wenn der deutsche Text es trägt. Fehler: Präsens als „jetzt“ gelesen.
- ferre: Formen ohne Bindevokal (fers, fert, fertis, ferre, fer!, ferte!), sonst wie regere (ferimus, ferunt, ferēbam);
  Stammformen ferō, ferre, tulī, lātum; Komposita mit Lautgesetz-Verweis (afferre, auferre – abstulī, īnferre, referre).
- ire: Stamm i-/e- (eō, īs, it, īmus, ītis, eunt; ībam; iī/īvī; īre; ī!, īte!), Komposita redīre, adīre, exīre,
  abīre, inīre. Fehler: eunt/īmus verwechselt, Komposita nicht erkannt.
- velle/nōlle/mālle: volō, vīs, vult, volumus, vultis, volunt; nōlō, nōn vīs, nōn vult, nōlumus, nōn vultis, nōlunt;
  mālō, māvīs, māvult, mālumus, māvultis, mālunt; Imperfekt volēbam, nōlēbam, mālēbam; mit Infinitiv. Fehler: vīs
  (du willst) mit vīs (Kraft, kommt nicht vor) – nicht abfragen; vult/volunt.

### Umfang

- Drin: alle Perfektbildungen (erkennen; bilden nur mit gegebenem Perfektstamm), Stammformen, Plusquamperfekt,
  historisches Präsens, ferre (+ 4 Komposita), īre (+ 5 Komposita), velle/nōlle/mālle (Präsens, Imperfekt, Infinitiv).
- Nicht drin: Futur I/II und defektive Verben (Kapitel 5, Stufe 9-10), Passiv/PPP (4. Stammform nur genannt),
  Konjunktiv, Lautgesetze (nur Verweis).

### Quellen

- Lernlandkarte Latein (lernapps/apps `map/latein.yaml`, gelesen 2026-11-30).
- en.wiktionary.org `la-verb` geprüft: fugiō fūgī, agō ēgī āctum, emō ēmī, scrībō scrīpsī scrīptum, mittō mīsī missum,
  dīcō dīxī, gerō gessī gestum, regō rēxī rēctum, stō stetī statum, discō didicī, cadō cecidī cāsum, dēfendō dēfendī
  dēfēnsum, ascendō ascendī ascēnsum, vertō vertī versum, statuō statuī statūtum, metuō metuī, tollō sustulī sublātum,
  auferō (abs-tulī, ab-lātum), afferō (at-tulī, al-lātum), cōnferō (con-tulī, col-lātum), īnferō, offerō, redeō,
  adeō, exeō, abeō, ineō, trānseō, volō, nōlō, mālō (irreg). Aus der ersten Version: veniō vēnī ventum, legō lēgī
  lēctum, videō vīdī vīsum, capiō cēpī captum, currō cucurrī cursum, maneō mānsī, rīdeō rīsī, respondeō respondī
  respōnsum, dūcō (irreg, dūxī).
- **Noch zu prüfen** (Seite oder API nicht lesbar): eō/iī/itum-Tabelle, referō (rettulī), tangō (tetigī), dō (dedī,
  datum) – wird beim Schreiben je Lemma geprüft.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: Keine neue Art von Inhalt: Seitenaufbau, Baukasten-Komponente und Muster der ersten Version reichen; neu ist nur das unterstrichene Merkmal im Perfektstamm-Bild) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Creator-Antworten #531 Inkrement 7-8 – Plan freigegeben. Stammformen: vier nennen, die 4. als „brauchst du später“ markieren, nicht üben, nicht erklären. Historisches Präsens: „meist Präteritum, Präsens möglich, wo der deutsche Text es trägt“. lernapps update noch nicht ausführen.

### Answers

- „Go für das Inkrement 7-8 (#531, Kapitel 3 „Stammformen und Vorvergangenheit“: perfekt-weitere-bildungen,
  stammformen, plusquamperfekt, historisches-praesens; Kapitel 4 „Verben mit eigenem Kopf“: ferre, ire,
  velle-nolle-malle).“
- „Perfektstamm-Stein trägt jetzt auch Dehnungs-, Reduplikations-, s- und Stammperfekt (vēn-, ded-/dēd-, dūx- =
  dūc-s-, lēg-) – wie geplant ohne eigenes Tempuszeichen. Plusquamperfekt = Perfektstamm + -era- + Endung (Zeitleiste:
  Vorvergangenheit). Historisches Präsens: Funktion in der Erzählung, Übersetzung ins Präteritum. ferre (tulī,
  lātum), īre (iī/īvī; eō, īs, it …), velle/nōlle/mālle mit allen Präsens- und Imperfektformen; Lautgesetze nur
  verweisen (#528). Kapitel 1–2 nicht inhaltlich ändern, außer ein Fund betrifft alle Seiten.“
- Neue Regeln: „Kongruenz Subjekt–Prädikat in jedem Satz prüfen; kein Einheitstrick pro Seite; Aufgaben nicht per
  Buchstaben-/Klangvergleich lösbar; mehrdeutige Formen nie als „heißt nicht X, sondern Y“; jede Seite verständlich
  ohne Wiederholungsseite; nie „jeder/alle“ bei Ausnahmen; Fakten einer Geschichte vor jedem Satz prüfen.“
- Entry: „grades: [6, 7, 8, 9] … summary um Kapitel 3+4 ergänzen“.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: Keine neue Komponente oder interaktive Übung) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Creator-Antworten #531 Inkrement 7-8 – Plan freigegeben.

### Content method

- Seitenaufbau des Guides: einstieg (Szene als kurzer Dialog, Ziel, erste Aufgabe) → baukasten (Bild, 2-spaltige
  Tabellen, Merke) → woerter (vocabulary) → uebung (≥ 4 gemischte Übungen, eine Baukasten-Aufgabe) → Ausblick;
  Kapitelende mit `rueckblick`.
- Bilder aus `scripts/baukasten.ts`: neue Baukasten-Bilder (Perfektbildungen, Stammformen-Weg, Plusquamperfekt,
  ferre, īre, velle) mit dem bekannten Perfektstamm-Stein, Merkmal per `_…_` unterstrichen; Zeitleiste
  `zeitleiste-vorvergangenheit.svg` (Punkt Plusquamperfekt vor Perfekt-Punkten, hist. Präsens als Präsens-Punkt in der
  Vergangenheit). Lernhandlung: Merkmal im Stamm finden, Zeiten auf der Leiste ordnen.
- Muster des Guides: Zuordnen (Präsens ↔ Perfekt, Form ↔ Person/Zeit), Tabelle (2 Spalten), Form bilden mit cue,
  Baukasten bauen/zerlegen, Wahr/Falsch mit hint, Übersetzen, ordering (Zeitleiste), generated aus `verben.yaml`
  (neue Felder `perfekt`, `bildung` für die Perfektbildung; neue Datensätze).
- Mehrdeutige Formen (dēfendit, venit/vēnit ohne Längen) nur mit allen Lesarten; Aufgaben nicht per
  Buchstabenvergleich lösbar (z. B. Perfektbildung bestimmen mit Präsensform daneben, nicht Muster abgleichen).
- Voraussetzungen, die die App nicht übt: lautgesetze (Wiederholungsseite vor Kapitel 4 + Link in ferre).
- Keine neue Komponente.
## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: Auf Anweisung zurückgestellt: Tooling-Update gibt der Mensch frei) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Tooling-Update (lernapps update) nach Freigabe durch den Menschen, eigener Commit
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Bilder: Merkmal-Unterstreichung im Perfektstamm, Baukasten-Bilder für Kapitel 3/4, Zeitleiste mit Vorvergangenheit und historischem Präsens (ich, kein Sub-Agent)
- [x] Seite stammformen/perfekt-weitere-bildungen (Musterseite): s-, Dehnungs-, Reduplikations- und Stammperfekt erkennen (ich)
- [x] Seite stammformen/stammformen: vier Stammformen nennen, Grundform aus einer Form erschließen (ich)
- [x] Seite stammformen/plusquamperfekt: Perfektstamm + -era- + Endung, Vorvergangenheit (ich)
- [x] Seite stammformen/historisches-praesens: Erzählung mit historischem Präsens, Rückblick Kapitel 3 (ich)
- [x] Seite eigener-kopf/wiederholung: recap latein/lautgesetze (ich)
- [x] Seite eigener-kopf/ferre: Formen, Stammformen, Komposita (ich)
- [x] Seite eigener-kopf/ire: Formen und Komposita (ich)
- [x] Seite eigener-kopf/velle-nolle-malle: Präsens, Imperfekt, mit Infinitiv; Rückblick Kapitel 4 (ich)
<!-- tasks: slices (9 added): one per competency, as written in Plan -->
- [x] **Checkpoint:** the pattern page, after the first slice. A slice in a pattern the app already has: show it to
      the creator and go on. A new pattern: load skill `lernapps-learner-check`, do its learner check, fix what it
      finds, then ask the creator whether the others may follow it, and wait.
      Creator: Musterseite perfekt-weitere-bildungen: Ja, freigegeben – die übrigen 7 Seiten nach diesem Muster.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Danke – PR #3, CI und Vorschau selbst geprüft. Entry übernehme ich mit „die wichtigsten Arten, ein Perfekt zu bilden“. Merge liegt jetzt beim Menschen.
- [x] (skipped: Squash-Merge von PR #3 hat der Mensch gemacht (0b2c4ef); Pages-Lauf auf main: app, deploy success) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: Listing-PR stellt der Orchestrator/Mensch über den Fork; Entry-Änderung übergeben) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Listing-PR lernapps/apps#1100 aktualisiert, Listing-Prüfung bestanden; Merge entscheidet lernapps.net.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

### Entry change

Vom Creator übernommen (im Fork, Listing-PR stellt der Mensch):

```yaml
grades: [6, 7, 8, 9]
summary: >-
  Du baust lateinische Verbformen aus Steinen: Stamm, Bindevokal, Tempuszeichen und Personalendung. Du bildest und
  bestimmst Formen im Präsens, Imperfekt, Perfekt und Plusquamperfekt, auch von esse und posse, Grundform und
  Befehlsform, nennst Stammformen und erkennst die wichtigsten Arten, ein Perfekt zu bilden. Du deutest in Erzählungen
  Imperfekt, Perfekt und historisches Präsens und lernst die eigenwilligen Verben ferre, īre und velle, nōlle, mālle
  kennen.
commit: 0b2c4efabb6ffe6bfd41ee470fc2bc0be1369fbf
```

### Phases reached

commit; Checkpoints Recherche+Plan (gemeinsam), Musterseite und Veröffentlichen bestanden; veröffentlicht durch den
Menschen (Squash-Merge 0b2c4ef), Deploy geprüft (alle 8 neuen Seiten und 3 Selbsteinschätzungen live, 360 px).

### Creator turns after the plan

4: (1) Freigabe des Tooling-Updates durch den Menschen; (2) Musterseite freigegeben, Hinweis deutsche Namen ohne
Makron; (3) Prüfauftrag „Präsens = Perfekt“ nach dem respondit-Fund; (4) Abnahme Veröffentlichen, Entry mit „die
wichtigsten Arten“.

### Where I had to guess

- Merkmal des Perfektstamms als Unterstreichung; Zeitleisten-Darstellung (Quadrat für Plusquamperfekt, Ringe für das
  historische Präsens) – vom Creator bestätigt.
- Dialog statt Bildszenen für Stufe 7-8; Piraten-Geschichte aus der Kindheit des Großvaters; Gang zum Forum.
- īre ohne Futur, Perfekt von velle nur genannt; Tabellen-Übungen fragen das Imperfekt ab statt der gedruckten
  Präsens-Tabelle.
- Neuer optionaler Prop `platz` in der Komponente Baukasten (neutraler Platz), nach dem Lernenden-Check.
- Fehlermeldungen ohne Makron in allen Kapiteln (Runtime vergleicht sie wörtlich) – betraf auch Kapitel 1–2.
- Fehler aus der Musterseite (respondit als Präsens) erst in der Gesamtprüfung gefunden und korrigiert.
