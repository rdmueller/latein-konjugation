---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 2 }
---

# Plan: latein-konjugation, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-11-30. Explore, Plan, Code, Commit.*

## Goal

Lernende bauen lateinische Verbformen im Aktiv mit einem Konjugationsbaukasten aus drei Steinarten (Stamm,
Tempuszeichen, Personalendung) und ordnen sie auf einer Zeitleiste ein. Sie lernen, Formen im Präsens, Imperfekt und
Perfekt zu bilden, zu bestimmen und in einer Erzählung zu deuten (erste Version: Kapitel 1 und 2, Stufe 5-6).

## Key decisions

- Archetyp `explainer`: vom Creator vorgegeben; Lernende brauchen Erklärung und wachsendes Bild vor dem Üben.
- Einheiten-App (`subject: latein`, kein `strand`): Karte hat `explainerFocus: competency`, Bausteine aus `formenlehre`
  und `satzlehre` (Auftrag #531).
- Erste Version = Kapitel 1 und 2 (Stufe 5-6); Kapitel 3-5 später als `increment/<stufe>` nach Go des Creators.
- Sprache: nur Deutsch, lateinische Beispiele mit Makrons (guess: Auftrag nennt keine zweite Sprache).
- Keine Audio-Aufgaben: für Latein gibt es keine Stimmen; Aussprache als Lesehinweis im Text.
- Steinarten als Daten (`kind` mit Farbe und Form), damit #535 (Passiv-Endung) und #536 (grüner Modus-Stein)
  anbauen können (guess, aus Auftrag abgeleitet).
- Bindevokal-Stein (Creator: ja): grau und klein, „Bindevokal“ (reg-i-t, reg-u-nt, audi-u-nt, capi-u-nt); wird nicht
  als vierte Hauptsteinart abgefragt.
- Perfekt (Creator): Perfektstamm als eigener Stamm-Stein (gleiche Form wie der Stamm, andere Schattierung:
  vocāv-, monu-, audīv-), darin v/u als Perfektkennzeichen markiert; dazu die Perfekt-Personalendungen als eigener
  Endungssatz. Infinitiv Perfekt = Perfektstamm + -isse. Grund: Kapitel 3 bringt Perfekte ohne Kennzeichen (vēnī).
  Imperfekt bleibt Stamm + Tempuszeichen -ba- + Endung.
- Imperativ (Creator): vocā/vocāte, monē/monēte, rege/regite, audī/audīte, cape/capite.
- esse/posse (Creator): Präsens auf der Seite `esse-und-posse` (Kap. 1); eram/poteram auf der Imperfekt-Seite,
  fuī/potuī auf der Perfekt-Seite; diese beiden Seiten nennen `esse-und-posse` zusätzlich in `competencies`.
- Geschichte (Creator: ok, Figuren als erfunden kennzeichnen): zwei erfundene Kinder in Rom, Tullia (11) und ihr Bruder Lucius (9), dazu ihr Großvater (avus), der in
  Kapitel 2 eine Seefahrt erzählt (guess).
- Komponente `Baukasten` (Creator: ja, klein und gut getestet, genau zwei Modi bauen/zerlegen): kein eingebauter
  Block zeigt farbige Steine mit Rückmeldung pro Stein.
- Kein `scope`: die App hat keine `open-task` und folgt keinem Material des Creators (structure.md).
- Bilder-Skript `scripts/baukasten.ts` (TypeScript, läuft mit Node) liest `src/data/steine.yaml` mit dem Paket `yaml` (devDependency).
- Längen je Lemma vor dem Schreiben in Wiktionary prüfen und im Content-Guide als Liste festhalten (Creator).

## Notes

### Fach und Bausteine

- Fach `latein` (Karte `map/latein.yaml`, Stand des Klons 2026-11-30, `explainerFocus: competency`). Kein Strang:
  Einheiten-App über `formenlehre` und `satzlehre`.
- Stufe 5-6 = 1. und 2. Lernjahr (Latein als 2. Fremdsprache; Teil 1 des Lehrgangs).
- **Kapitel 1 „Wer tut was? Das Präsens“** (formenlehre):
  0. Wiederholung „Das brauchst du hier“: `recap: [latein/wortarten]` (Voraussetzung von `personalendungen`; geübt in
     der App latein-wortbaum, https://rdmueller.github.io/latein-wortbaum/).
  1. `personalendungen` – „Ich kann an der Personalendung eines Verbs erkennen, wer handelt, und Person und Numerus
     bestimmen.“ (requires wortarten)
  2. `esse-und-posse` – „Ich kann die Formen von esse und posse im Präsens, Imperfekt und Perfekt bilden und
     übersetzen.“ (requires personalendungen) – hier Präsens.
  3. `praesens-a-e-konjugation` – „Ich kann Verben der a- und e-Konjugation im Präsens bilden und bestimmen.“
  4. `praesens-konsonantische-und-i-konjugation` – „… auch die gemischte wie capere.“ (requires 3)
  5. `infinitiv-praesens` – „… zusammen mit Verben wie posse oder debere übersetzen.“ (requires 4, 2)
  6. `imperativ` – „Ich kann den Imperativ im Singular und Plural bilden und erkennen, zum Beispiel voca und vocate.“
     (requires 4)
- **Kapitel 2 „Erzählen in der Vergangenheit“**:
  1. `imperfekt` (formenlehre) – „… an seinem Kennzeichen -ba- erkennen und bilden.“ (requires 4) + eram, poteram.
  2. `perfekt-v-und-u` (formenlehre) – „… und kenne die Personalendungen des Perfekts.“ (requires 4) + fuī, potuī.
  3. `infinitiv-perfekt` (formenlehre) – „… wie vocavisse bilden und erkennen.“ (requires 5, Kap. 2 S. 2)
  4. `imperfekt-und-perfekt-gebrauch` (satzlehre) – „… warum in einer Erzählung Imperfekt (Hintergrund) und Perfekt
     (Handlung im Vordergrund) stehen.“ (requires Kap. 2 S. 1 und 2)
- Reihenfolge geprüft: jede `requires`-Kante zeigt auf eine frühere Seite oder auf die Wiederholung. Kein `ahead`.

### Didaktik

- Konjugationsbaukasten: Stamm (blau, Rechteck), Tempuszeichen (orange, Sechseck), Personalendung (lila, Stein mit
  Kerbe links), Bindevokal (grau, schmal). Jede Steinart hat Farbe **und** Form (nicht nur Farbe). Kapitel 1: Stamm +
  Endung (+ Bindevokal); Kapitel 2: Tempuszeichen kommt dazu (ba, v/u), Perfekt-Endungen als eigene Reihe.
- Zeitleiste: Vergangenheit – Gegenwart – Zukunft. Kap. 1 nur Präsens; Kap. 2 Imperfekt als Band (Hintergrund,
  dauert an) und Perfekt als Punkte (einmalige Handlung) über der Vergangenheit. Später Plusquamperfekt, Futur.
- Konjugationsklassen am Infinitiv und an der 1. Sg.: vocāre/vocō, monēre/moneō, regere/regō, audīre/audiō,
  capere/capiō (gemischt als eigene Gruppe: Infinitiv wie regere, 1. Sg. und 3. Pl. wie audīre).
- Wortschatz: Es gibt keinen lateinischen Grundwortschatz bei lernapps (`/apps/map/latein/grundwortschatz/` = 404).
  Ich wähle häufige Verben des Anfangsunterrichts, jedes mit Bedeutung im `vocabulary`-Block, Längen geprüft in
  Wiktionary. Kapitel 2 Perfekt nur Verben mit vī/uī-Perfekt (z. B. vocāre, amāre, laudāre, clāmāre, labōrāre,
  monēre, habēre, tacēre, timēre, terrēre, audīre, dormīre, pūnīre, petere/petīvī, colere/coluī, cupere/cupīvī,
  rapere/rapuī).

### Wie Lernende üben

- Erkennen/bestimmen: Zuordnen (Form ↔ Person/Zahl/Zeit), Auswahl einer Form (`language-task` mode `choice`).
- Bilden: `language-task` mode `table` (Konjugationstabelle, Singular/Plural getrennt) und `write` mit `cue`
  („vocāre · 2. Pl. · Imperfekt“), `accents: ok`, `mistakes` für typische Fehler.
- Bauen/Zerlegen: Komponente `Baukasten` (Stein pro Platz wählen; Rückmeldung nennt den falschen Stein und die Regel).
- Übersetzen: kurze Sätze Latein → Deutsch (`direction: to-source`), Deutsch → Latein nur bei einzelnen Formen.
- Deuten (Tempusgebrauch): kurze Erzählung, Verben markieren als Hintergrund/Vordergrund (`matching` bzw. Auswahl),
  „Warum?“ als Auswahl der richtigen Erklärung.
- Ordnen: Zeiten auf der Zeitleiste ordnen (`ordering`).

### Seiten und Voraussetzungen

| Kapitel/Seite | Baustein | Voraussetzungen, die die App nicht übt |
|---|---|---|
| `praesens/wiederholung` | recap `latein/wortarten` | – (ist selbst die Wiederholung, Link auf latein-wortbaum) |
| `praesens/personalendungen` | personalendungen | Wortarten (Wiederholungsseite); deutsche Personalpronomen (Deutschunterricht) |
| `praesens/esse-und-posse` | esse-und-posse | – |
| `praesens/a-und-e-konjugation` | praesens-a-e-konjugation | – |
| `praesens/konsonantische-und-i-konjugation` | praesens-konsonantische-und-i-konjugation | – |
| `praesens/infinitiv` | infinitiv-praesens | deutscher Infinitiv (Deutschunterricht) |
| `praesens/imperativ` | imperativ | – |
| `vergangenheit/imperfekt` | imperfekt | deutsches Präteritum (Deutschunterricht) |
| `vergangenheit/perfekt` | perfekt-v-und-u | – |
| `vergangenheit/infinitiv-perfekt` | infinitiv-perfekt | – |
| `vergangenheit/erzaehlen` | imperfekt-und-perfekt-gebrauch | – |

Kapitel 2 braucht nur Bausteine aus Kapitel 1: keine eigene Wiederholung.

### Wie Lernende hinkommen und welche Fehlvorstellung die Rückmeldung fängt

- personalendungen: Sie vergleichen sechs Formen eines Verbs, finden selbst, was gleich bleibt (Stamm) und was wechselt
  (Endung), und legen die Endungssteine. Fehler: -t und -nt bzw. -mus und -tis verwechselt; „Endung = Person, also
  braucht man ein Pronomen“ (Rückmeldung: Latein braucht kein ego/tū, die Endung sagt es).
- esse-und-posse: Sie sehen sum/es/est neben den Endungen und entdecken, dass die Endungen dieselben sind, nur der
  Stamm springt (s-/es-); possum = pot + sum, pot- wird vor s zu pos- (nur genannt, Lautgesetz-Verweis). Fehler:
  potsum, possunt/potestis vertauscht, „posse heißt müssen“.
- praesens-a-e-konjugation: Sie lesen den Stamm am Infinitiv ab (vocā-re, monē-re), hängen Endungen an und sehen,
  wo der Stammvokal bleibt (moneō) und wo er verschwindet (vocō). Fehler: vocaō, monō; e-Konjugation mit
  konsonantischer verwechselt (monēre vs. regere am Längenzeichen).
- praesens-konsonantische-und-i-konjugation: Sie merken, dass reg- + t nicht sprechbar ist: der Bindevokal (i, in der
  3. Pl. u) kommt dazu; audī- hat ein langes ī, audiunt ein u; capere sieht im Infinitiv aus wie regere, in capiō und
  capiunt wie audīre. Fehler: regt/regnt, regunt richtig aber audint, capunt.
- infinitiv-praesens: Sie finden den Infinitiv als „Grundform“ im Wörterbuch und als Ergänzung zu possum/dēbeō
  (Possum vocāre). Fehler: Infinitiv konjugiert (possum vocō), regēre statt regere.
- imperativ: Sie sehen, dass der Befehl der nackte Stamm ist (vocā!) und im Plural -te dazukommt; bei der
  konsonantischen Konjugation tritt -e/-ite an (rege, regite). Sonderformen dīc, dūc, fac, fer genannt, nicht
  abgefragt. Fehler: regē, regte; Imperativ mit 2. Pl. Präsens verwechselt (vocātis vs. vocāte).
- imperfekt: Das Tempuszeichen -ba- (in der kons./i-/gemischten Konjugation -ēba-) kommt zwischen Stamm und Endung;
  1. Sg. auf -m. Dazu eram, poteram. Fehler: vocabō (Futur, später) – nur als „nicht -bō“; regbam, audibam.
- perfekt-v-und-u: der Perfektstamm (vocāv-, monu-) mit v oder u als Perfektkennzeichen, danach eigene Perfekt-Endungen (-ī, -istī, -it,
  -imus, -istis, -ērunt). Dazu fuī, potuī. Fehler: Präsens-Endungen am Perfektstamm (vocāvō), vocāvērunt kurz,
  -it als Präsens gelesen (hier eindeutig: vocāvit hat das v).
- infinitiv-perfekt: Perfektstamm + -isse (vocāvisse, monuisse); Bedeutung „gerufen haben“. Fehler: vocāre und
  vocāvisse gleich übersetzt.
- imperfekt-und-perfekt-gebrauch: In der Erzählung des Großvaters markieren sie, was als Zustand, Hintergrund oder
  Wiederholung andauert (Imperfekt) und was als einzelne Handlung die Geschichte voranbringt (Perfekt). Fehler:
  „Imperfekt = deutsches Präteritum, Perfekt = deutsches Perfekt“ (Rückmeldung: im Deutschen erzählt man beides
  meist im Präteritum; die Zeit sagt im Lateinischen, welche Rolle die Handlung spielt).

### Umfang

- Drin (erste Version): Personalendungen, esse und posse (Präsens, Imperfekt, Perfekt), Präsens aller
  Konjugationsklassen samt gemischter, Infinitiv Präsens, Imperativ I, Imperfekt, v- und u-Perfekt, Infinitiv Perfekt,
  Imperfekt und Perfekt in der Erzählung. Nur Aktiv, nur Indikativ (plus Imperativ, Infinitiv).
- Später (Kapitel 3-5): weitere Perfektbildungen, Stammformen, Plusquamperfekt, historisches Präsens, ferre, ire,
  velle/nōlle/mālle, Futur I und II, defektive Verben.
- Nicht drin: Passiv und Deponentien (#535), Konjunktiv (#536), Partizipien und nd-Formen (#534); Lautgesetze werden
  nicht erklärt (#528).
- Datenumfang: fünf Konjugationsgruppen (a, e, konsonantisch, i, gemischt) mit je zwei bis vier Übungsverben, dazu esse
  und posse; im Perfekt nur Verben mit vī- oder uī-Perfekt. Kein vollständiger Wortschatz eines Lernjahrs.
- Sprache: deutsche Erklärungen, lateinische Beispiele mit Makrons; keine Audioaufgaben (keine Stimmen für Latein).

### Gesamtprüfung (Lernenden-Check Kl. 6 und Fachprüfung Latein), behoben

- Rückmeldungen und Zerlege-Regeln nannten die Zielform oder das abgefragte Verb: jetzt Regel mit fremdem Beispiel.
- Imperativ der gemischten Konjugation fehlte in der Regel (cap-e, cap-i-te); Stamm capi- mit „i fällt vor e weg“
  auf allen Seiten gleich erklärt.
- Zerlegen-Zeile bei 360 px abgeschnitten: jetzt jeder Buchstabe ein Knopf, Trennstrich als Balken rechts davon,
  eine Zeile auch bei nāvigāvērunt; Hinweistext „Tippe auf den letzten Buchstaben eines Steins“.
- Einstiege, die die Antwort schon nannten (Imperfekt, Infinitiv Perfekt), umgeschrieben; Übersetzung wiederholte
  den Erzählsatz (ersetzt); Mehrfachauswahl auf „Erzählen“ fragte dieselben Verben wie der Einstieg (ersetzt).
- Markdown-Liste durch „1. Person“ am Zeilenanfang; mehrdeutige Einstiegsfrage (-e) auf a-/e-Seite; posse-Baustein
  pot-/pos- als „Stamm“ (Aufgabe durch dēbēre ersetzt); Begriffe vereinheitlicht (Bindevokal, Perfekt-Endungen als
  Personalendungen des Perfekts, clāmāre = rufen); Varianten ergänzt (fröhlich, Matrose, rennt, Grossvater,
  „wir sind oft gesegelt“); Sonderimperative mit Herkunft, es! erklärt.
- Offen, Runtime: Tabellen-Lücken zeigen nach falscher Antwort „[possum]: nicht richtig“ (Lösung in Klammern),
  „Lösung“-Knopf steht bei Komponenten über der Rückmeldung, Dropdowns ~30 px hoch und alphabetisch, alte Rückmeldung
  bleibt bis zum nächsten „Prüfen“, „Loslegen“ überspringt die Wiederholungsseite, Wiederholungs-Link zeigt die Id
  „latein/wortarten“, letzte Seite ohne „Weiter“, Zuordnen-Rückmeldung allgemein.
- Bewusst gelassen: generierte Aufgabe „gruppe-erkennen“ zieht auch Verben ohne Wörterliste; die Bedeutung steht in
  der Aufgabe.

### Quellen

- Lernlandkarte Latein (lernapps/apps, `map/latein.yaml`), gelesen 2026-11-30.
- Wiktionary (de/en) für jedes Lemma: Längen, Stammformen. Noch nicht geprüft: wird pro Wort beim Schreiben geprüft.
- Kein Lehrwerk, keine Lehrwerksabbildungen; Bilder selbst als SVG.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] (skipped: Skills des Archetyps explainer sind schon installiert und seine Aufgaben stehen im Plan (init mit explainer)) Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Creator-Antworten #531 – Plan freigegeben mit einer Änderung am Modell: Komponente Baukasten ja (klein, gut getestet, zwei Modi); Bindevokal-Stein ja; statt v/u als Tempuszeichen: Perfektstamm als eigener Stamm-Stein mit v/u als Perfektkennzeichen und Perfekt-Personalendungen als eigener Endungssatz; esse-und-posse auch der Imperfekt- und Perfekt-Seite zuordnen; Längen je Lemma vorher in Wiktionary prüfen; Geschichte ok, Figuren als erfunden kennzeichnen.

### Answers

<!-- Quelle: Bauauftrag des Creators (Orchestrator-Session) zu lernapps/apps#531. -->

- Goal: „Ich weiß, dass eine lateinische Verbform aus Stamm, Tempuszeichen und Personalendung gebaut ist, und kann
  Formen im Aktiv in allen Zeiten des Indikativs bilden, bestimmen und in einer Erzählung deuten.“
- Learners: „Latein ist die 2. Fremdsprache am Gymnasium; eine Stufe ist ein Drittel des Lehrgangs (5-6 = 1. und 2.
  Lernjahr). Reflexionssprache, keine Kommunikationssituationen.“ Stufen 5-6, 7-8, 9-10.
- Model and focus: „Ein Konjugationsbaukasten mit drei Steinarten: Stamm, Tempuszeichen, Personalendung (je eigene
  Farbe und Form). Eine Zeitleiste … Baukasten und Zeitleiste wachsen von Kapitel zu Kapitel.“
- Hurdles: „Imperfekt vs. Perfekt: Funktion an einer kurzen Erzählung zeigen …, Übersetzung ins deutsche Präteritum
  bzw. Perfekt nicht als Regel verkaufen.“ „gemischte Konjugation ehrlich als eigene Gruppe“. Weitere typische Fehler
  (guess): -t/-nt verwechselt, Bindevokal vergessen (regt), Imperfekt -ba- mit Futur verwechselt (kommt später),
  Länge vocās/vocăs, rege statt regē beim Imperativ.
- Content: „Was du aus Issue, Karte und diesen Regeln ableiten kannst, entscheidest du selbst“ – ich schreibe den
  Inhalt aus Karte und Wiktionary.
- Amount: „Erste Version = Kapitel 1 und 2 (beide 5-6).“ Kapitel 3-5 als spätere Inkremente.
- Languages: Deutsch (guess; Auftrag nennt keine zweite Sprache). Lateinische Wörter mit Makrons.
- Look and feel: fixed by the archetype.
- Terms: „Konjugationsbaukasten“, „Stamm“, „Tempuszeichen“, „Personalendung“, „Zeitleiste“; Fachwörter deutsch mit
  lateinischem Namen: Person, Zahl (Numerus), Zeit (Tempus), Befehlsform (Imperativ), Grundform (Infinitiv).
- Finding the app: Latein Konjugation, Verbformen, Präsens, Imperfekt, Perfekt, Personalendungen, esse posse
  (guess).

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Creator-Antworten #531 – Plan freigegeben mit einer Änderung am Modell (Perfektstamm als eigener Stamm-Stein mit v/u als Perfektkennzeichen, Perfekt-Endungen als eigener Satz). Nächster Halt: Musterseite personalendungen + Baukasten (b).

### Content method

#### Bilder und Modelle

- **Baukasten-Bild** (statische SVGs, erzeugt von `scripts/baukasten.mjs` aus `src/data/steine.yaml` und einer
  Liste von Formen): eine Verbform als Reihe von Steinen. Steinarten in `steine.yaml` als Datensätze `{ id, name,
  farbe, form }`: `stamm` (blau, Rechteck), `perfektstamm` (Rechteck, dunkleres Blau mit Streifen, v/u darin
  unterstrichen als Perfektkennzeichen), `bindevokal` (grau, schmaler Keil), `tempus` (orange, Sechseck), `endung`
  (lila, Stein mit Kerbe; Präsens- und Perfekt-Endungen als zwei Sätze). #535 ergänzt `passiv-endung`, #536 `modus` (grün), ohne das Skript zu ändern. Lernhandlung:
  Lernende sehen, welcher Teil die Person, welcher die Zeit trägt, und legen ihn danach selbst. Unter jedem Bild sagt
  die Legende jede Farbe und Form; Schrift ≥ 24 bei 640 px, Ecke unten rechts frei.
- **Zeitleiste** (statische SVG pro Kapitelstand): Pfeil Vergangenheit → Gegenwart → Zukunft. Kap. 1: ein Punkt
  „Präsens – jetzt“. Kap. 2: über der Vergangenheit ein langes Band „Imperfekt: dauert an, Hintergrund“ und darauf
  Punkte „Perfekt: passiert einmal, Handlung“. Lernhandlung: Lernende ordnen Zeiten ein und erkennen in der Erzählung
  Band (Hintergrund) und Punkt (Handlung).
- **Szenen** (SVG, Vorlage `story-characters.svg`): Tullia (11, dunkle Locken, gelbe Tunika), Lucius (9, kurze braune
  Haare, grüne Tunika), der Großvater (graue Haare, Bart). Eine Szene pro Kapitelanfang, sonst sparsam; kein Bild löst
  eine Übung.

#### Komponente `Baukasten` (Übung)

- Lernende sehen einen Auftrag („Baue: vocāre · 1. Pl. · Imperfekt“) und Plätze für Steine; pro Platz wählen sie aus
  einer Reihe farbiger Steine (Radio-Gruppe, Pfeiltasten, 44 px). Die fertige Form steht als Text darunter
  (`aria-live`: „Deine Form: vocābāmus“), ohne zu sagen, ob sie stimmt.
- Zweiter Modus „Zerlegen“: eine Form ist gegeben, Lernende setzen Trennstriche zwischen Buchstaben (Buttons) und
  bestimmen dann die Endung (Person/Zahl).
- `check`: richtig, wenn jeder Platz den richtigen Stein hat bzw. die Trennstellen stimmen. `reason` nennt den ersten
  falschen Stein und die Regel aus den Props („-nt steht für die 3. Person Plural“). Kann nicht: freie Formen prüfen,
  die die Aufgaben nicht vorsehen.
- Warum kein Block: `language-task` prüft nur den ganzen Text; es zeigt keine farbigen Teile und kann nicht sagen,
  welcher Teil falsch ist (`prefer-built-in-block`).
- Steinarten kommen aus `steine.yaml` (`{ data: steine }`): neue Arten brauchen keine Codeänderung.

#### Muster (pro Baustein)

| Muster | Art | Form | Beispiel | Daten |
|---|---|---|---|---|
| Endung bestimmen | erkennen | `matching` Form → Person/Zahl (rechts ≤ 35 Z.) | vocant → 3. Person Plural | inline |
| Form wählen | erkennen | `language-task` `choice` in einem Satz | „Tullia et Lūcius [clāmant].“ | inline |
| Tabelle füllen | bilden | `language-task` `table`, Singular und Plural getrennt, `form: { accents: ok }` | monēre: [monēs] | inline |
| Form bauen | bilden | `Baukasten` Modus bauen, oder `write` mit `cue` | „audīre · 3. Pl. · Präsens“ → audiunt | `steine` |
| Form zerlegen | bestimmen | `Baukasten` Modus zerlegen | regēbant → reg-ēba-nt | `steine` |
| Konjugationsklasse | zuordnen | `matching` Infinitiv/1. Sg. → Klasse; `generated` mit `choice` aus `verben.yaml` | capere, capiō → gemischt | `verben` |
| Wahr/falsch | beurteilen | `true-false` mit `hint` | „posse heißt müssen.“ | inline |
| Übersetzen | verstehen | `language-task` `to-source`, Satz → Deutsch, `punctuation: ok` | „Lūcius dormit.“ | inline |
| Zeiten ordnen | ordnen | `ordering` auf der Zeitleiste | Perfekt/Präsens | inline |
| Rolle in der Erzählung | deuten | `matching` Verb → Hintergrund/Handlung; `single-choice` „Warum Imperfekt?“ | erat → Hintergrund | inline |

- Schreibaufgaben verlangen keine Makrons (`form: { accents: ok }`), der Aufgabentext sagt das.
- Jede falsche Antwort nennt die Regel (`info`, `mistakes`, `hint`). Richtige Option an wechselnden Stellen.
- `verben.yaml`: ein Datensatz pro Übungsverb (`inf`, `de`, `klasse`, `praesensstamm`, `perfektstamm` nur bei
  vī/uī-Perfekt, Formen). Jedes Lemma mit Längen aus Wiktionary.

#### Seiten: Einstieg, Wechsel, Belohnung, Geschichte

| Seite | Einstieg | Wechsel | Belohnung | Geschichte |
|---|---|---|---|---|
| wiederholung | Wortarten in einem Satz zuordnen (1 Übung) | lesen – zuordnen | weiß, was ein Verb ist | Tullia und Lucius stellen sich vor |
| personalendungen | sechs Formen von clāmāre: was bleibt, was wechselt? | Bild – zuordnen – Baukasten – Tabelle | erste Steine im Baukasten: sechs Endungen | Lucius ruft durchs Haus, wer was tut |
| esse-und-posse | „Ich bin“ = sum? Was ist gleich wie bei den Endungen? | Tabelle – wählen – wahr/falsch – übersetzen | esse und posse vollständig | Tullia kann etwas, Lucius noch nicht |
| a-und-e-konjugation | Stamm am Infinitiv finden (vocā-re) | Bild – Baukasten – Tabelle – Satz | zwei Konjugationsklassen im Baukasten | Hausarbeit am Morgen |
| konsonantische-und-i | „reg + t“ – warum geht das nicht? | Bild – zerlegen – Klasse zuordnen – Tabelle | alle fünf Gruppen bekannt | Markt: Lucius sucht, Tullia hört |
| infinitiv | Wörterbuch-Eintrag lesen | zuordnen – wählen – übersetzen | „Ich kann …“-Sätze bauen | Was die Kinder schon können |
| imperativ | Großvater ruft: „Venī!“ – Befehl erkennen | wählen – Tabelle – bauen | Befehle geben | Spiel im Hof: Befehle |
| imperfekt | Zeitleiste: Großvater beginnt „Ōlim …“ | Bild – zerlegen – Tabelle – bauen | Tempusstein -ba- im Baukasten | Großvater erzählt: früher am Meer |
| perfekt | v/u im Wort entdecken (vocāvit) | Bild – Endungen zuordnen – bauen – übersetzen | Perfekt-Endungen und v/u-Stein | Der Sturm bricht los |
| infinitiv-perfekt | „gerufen haben“ ↔ vocāvisse | zuordnen – wählen – Satz | Grundformen beider Zeiten | Die Kinder fassen zusammen |
| erzaehlen | Erzählung lesen, Band und Punkte auf der Zeitleiste | lesen – zuordnen – Erklärung wählen | ganze Erzählung gedeutet; Rückblick auf Kapitel 2 | Ende der Seefahrt |

- Kapitel enden mit einem Rückblick (letzte Seite fasst den gewachsenen Baukasten zusammen).
- Spätere Kapitel: neue Steine nur über `steine.yaml`, neue Zeit auf der Zeitleiste ergänzen, Verben in `verben.yaml`.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Daten und Bilder: src/data/steine.yaml, src/data/verben.yaml (Längen aus Wiktionary), scripts/baukasten.mjs erzeugt Baukasten- und Zeitleisten-SVGs; zeigt: Steine mit Legende bei 640 px
- [x] Komponente Baukasten (bauen, zerlegen) mit Logikmodul und Tests; zeigt: Form aus Steinen bauen bzw. zerlegen, Rückmeldung pro Stein, Tastatur, aria-live, 360 px
- [x] Musterseite praesens/personalendungen mit Wiederholungsseite praesens/wiederholung; zeigt: Einstieg, Baukasten-Bild, Wörter, mind. 4 Übungen leicht bis schwer
<!-- tasks: pattern (3 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Musterseite personalendungen + Baukasten: Ja, freigegeben – die übrigen 10 Seiten nach diesem Muster (einstieg/baukasten/woerter/uebung, je eine Bauen- oder Zerlegen-Aufgabe, ≥ 4 gemischte Übungen). Zerlegen-Regel je Konjugation anpassen; Perfekt: eine Darstellung durchhalten.
- [x] Seite praesens/esse-und-posse; zeigt: sum/possum mit denselben Endungen
- [x] Seite praesens/a-und-e-konjugation; zeigt: Stamm am Infinitiv, vocō/moneō
- [x] Seite praesens/konsonantische-und-i-konjugation; zeigt: Bindevokal, i-Konjugation, gemischte als eigene Gruppe
- [x] Seite praesens/infinitiv; zeigt: Grundform und Infinitiv mit posse/dēbēre
- [x] Seite praesens/imperativ; zeigt: Befehlsform Singular und Plural, Kapitelrückblick
- [x] Seite vergangenheit/imperfekt; zeigt: Tempuszeichen -ba-, eram/poteram, Zeitleiste mit Band
- [x] Seite vergangenheit/perfekt; zeigt: Perfektstamm mit v/u, Perfekt-Endungen, fuī/potuī
- [x] Seite vergangenheit/infinitiv-perfekt; zeigt: Perfektstamm + -isse
- [x] Seite vergangenheit/erzaehlen; zeigt: Erzählung des Großvaters, Hintergrund und Handlung, Kapitelrückblick
- [x] src/data/verben.yaml mit dem ersten generated-Exercise anlegen (Datensätze aus der Wortliste des Content-Guides)
<!-- tasks: pages (10 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] (skipped: Repo, gh-pages und Pages hat der Creator eingerichtet; work liegt auf main auf, Default-Branch main (Pages-API über den Proxy nicht lesbar)) Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: PR #1 ist gemerged (main = 3398f87, Merge-Commit; Deploy läuft gerade).
- [x] (skipped: Merge hat der Mensch gemacht (PR #1, Merge-Commit 3398f87); Pages-Lauf auf main: app, deploy success) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] Commit this plan on `main` and push it: the listing check and the review read it there.
- [x] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
      Creator: Der Eintrag mit commit: 3398f87… liegt im Fork, Listing-Prüfung bestanden; den Listing-PR stellt der Mensch.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Der Konjugationsbaukasten: Verbformen im Aktiv"
subject: latein
grades: [6, 7, 8]
summary: >-
  Du baust lateinische Verbformen aus Steinen: Stamm, Bindevokal, Tempuszeichen und Personalendung. Du bildest und
  bestimmst Formen im Präsens, Imperfekt und Perfekt, auch von esse und posse, Grundform und Befehlsform. Am Ende
  deutest du in der Erzählung des Großvaters, warum Imperfekt und Perfekt stehen.
url: https://rdmueller.github.io/latein-konjugation/
keywords:
  - Konjugation
  - Verbformen
  - Personalendungen
  - Präsens
  - Imperfekt
  - Perfekt
  - esse und posse
  - Imperativ
  - Infinitiv
creator: { name: "Ralf D. Müller", url: "https://github.com/rdmueller" }
source: https://github.com/rdmueller/latein-konjugation
commit: 3398f87c6e794fba29bb3ae9b6f18f8701c1225d
fitness: { account: false, install: false, storage: device, thirdParty: none, checked: false }
```

`commit` = Merge-Commit auf `main` (3398f87), veröffentlicht unter https://rdmueller.github.io/latein-konjugation/. Kein `strand`: Einheiten-App, die Seiten kommen
aus `lernapps-pages.json`.

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit; Checkpoints Recherche+Plan (gemeinsam), Musterseite und Veröffentlichen bestanden; veröffentlicht
(Merge durch den Menschen). Listing-PR in lernapps/apps nicht selbst (Auftrag), Eintrag an den Creator übergeben.

### Creator turns after the plan

3: (1) Freigabe der Musterseite mit Hinweisen zu Zerlegen-Regeln je Konjugation und Perfekt-Darstellung; (2) Abnahme
des Veröffentlichen-Checkpoints, keine Pushes bis zum Merge; (3) Merge gemeldet, Deploy prüfen, Retro, main-SHA.
Davor (vor der Plan-Bestätigung) eine Korrektur zum Imperativ (rege/regite).

### Where I had to guess

- Sprache nur Deutsch; Geschichte Tullia (11), Lucius (9), Großvater in Rom; Suchbegriffe – (guess), vom Creator
  bestätigt.
- Bindevokal als eigener grauer Stein; v/u als Tempuszeichen – der Creator änderte das zu „Perfektstamm-Stein“.
- Kein lateinischer Grundwortschatz bei lernapps (404): Übungsverben selbst gewählt, Längen in Wiktionary geprüft.
- Zusätzliche Steinart `infinitiv` (-re, -se, -isse) und Form `spitze`, im Auftrag nicht genannt.
- Kein `scope` (keine open-task). Bilder-Skript als TypeScript mit devDependencies `yaml` und `@types/node`.
- Zerlegen per Buchstaben-Knopf statt Knopf zwischen Buchstaben (360 px), nach dem Lernenden-Check.
- Runtime-Grenzen (Tabellen-Rückmeldung zeigt Lösung, Lösung-Knopf über Rückmeldung, Dropdown-Höhe, Sortierung,
  Recap-Link-Text, letzte Seite ohne Weiter) nicht umgangen, als „Funde an Tooling“ gemeldet.
- Pages-API über den Proxy nicht lesbar: Pages-Einrichtung des Creators übernommen, nicht selbst geprüft.
