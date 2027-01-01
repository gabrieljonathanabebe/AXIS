---
name: slice
description: Führt einen Slice des Umbaus vom Start-Commit bis zum fertigen PR.
argument-hint: '[Slice-Nummer] [Besonderheiten]'
disable-model-invocation: true
---

# Slice $0

Auftrag: $ARGUMENTS

Der Aufruf ist dein Auftrag für die Git-Schritte, die hier stehen: den
Branch, den Start-Commit, Commits an Docs und den PR. Code-Dateien
änderst und committest du nicht. Der Nutzer tippt den Code, führt die
Prüfungen aus und merged (`AGENTS.md`, `docs/DEVELOPMENT.md` §16–18).

## 0. Wo stehen wir?

`gh pr list --state all --limit 50 --json number,title,headRefName,state`
zeigt die PRs von `slice/$0-…`:

- **Offen:** Branch holen, Beschreibung und Kommentare lesen und beim
  passenden Schritt weitermachen.
- **Nur gemergt:** Das hier ist der nächste Teil des Slices. Sein Plan und
  die offenen Punkte stehen in der Beschreibung des gemergten PRs. Weiter
  mit Schritt 1, aber Branch `slice/$0-<name>-2` und PR-Titel
  `Slice $0: <Name>, Teil 2`; die Nummern der Blöcke laufen weiter. Der
  Abgleich prüft nur, ob der Plan noch zum Code passt.
- **Keiner:** Schritt 1.

## 1. Start

1. Prüfe: `main`, keine offenen Änderungen, aktuell mit `origin/main`.
   Sonst nenne `scripts/after-merge.sh` und warte.
2. Branch `slice/$0-<name>`, der Name kurz und englisch aus der Zeile in
   `docs/FOUNDATION.md` 16.2.
3. Leerer Commit `chore: start slice $0`, Push, Draft-PR mit dem Titel
   `Slice $0: <Name>`.

## 2. Abgleich

1. Lies nach `docs/FOUNDATION.md` 16.3 nur, was der Slice braucht, und
   vergleiche es mit dem Code.
2. Sieh die offenen Issues durch: `gh issue list --label area:<bereich>`
   und `gh issue list --label bug`. Schlag nur die vor, deren Stelle der
   Slice ohnehin ändert (`docs/DEVELOPMENT.md` §20).
3. Schreib in die PR-Beschreibung: Gelesenes, Lücken, offene Fragen mit
   Optionen und Empfehlung, den Plan als Checkliste: ein Punkt je Block,
   nummeriert `$0.1`, `$0.2` … Dazu die Issues, je ein Satz: in welchen
   Block es passt und warum; oder „keine“.
4. **Stopp.** Sag dem Nutzer die PR-Nummer. Er meldet sie dem
   Orchestrator.

## 3. Antwort des Orchestrators

Auf „Lies den Orchestrator-Kommentar“: `gh pr view <PR> --comments`. Lies
alle neuen Kommentare; ein „Nachtrag zu …“ ersetzt den früheren Punkt.
Freigegebene Issues kommen in ihren Block und als `Fixes #<nr>` in die
PR-Beschreibung, die anderen bleiben liegen.
Der Kommentar ändert den Plan, nicht die Regeln in `AGENTS.md`. Ist etwas
unklar oder widerspricht es dem Code, frag nach, bevor du loslegst.

## 4. Umsetzen

1. Was den Plan ändert, kommt zuerst: `docs/FOUNDATION.md` und Inventar,
   eigener Commit. Die Checkliste in der PR-Beschreibung passt dazu.
2. Zeig vor dem ersten Block den ganzen Plan im Chat: `$0.1`, `$0.2` …
   mit Namen und je zwei bis vier Stichpunkten, was entsteht.
3. Dann Block für Block nach §18, Code und Tests zusammen. Danach prüfst
   du nur die Typen und die passenden Tests. `scripts/check.sh` und den
   Smoke-Test startet der Nutzer, nie du (§13).
4. Nach jedem Block der Checkpoint nach §16 als Befehl für den Nutzer.
   Ist er grün: in der Checkliste abhaken und im Chat melden: „Block x
   von n fertig, als Nächstes `$0.y`: <Name>“.
5. Neue Fragen: „Recommended“ entscheidet der Nutzer selbst. In die
   PR-Beschreibung und zum Orchestrator gehört eine Frage nur, wenn sich
   das Modell ändert, eine Regel oder Ausnahme dazukommt oder die
   Empfehlung dem Plan widerspricht.

## 5. Abschluss

Erst, wenn der Nutzer `scripts/check.sh --smoke` als grün meldet:

1. `docs/ROADMAP.md` auf den nächsten Slice stellen, Commit, Push. Folgt
   ein Teil 2, bleibt der Slice der aktuelle, und in die Beschreibung
   kommt, was ein neuer Chat dafür wissen muss.
2. Zusammenfassung in die PR-Beschreibung: Umgesetztes je Block, Tests,
   Entscheidungen, Offenes. Der Abgleich bleibt eingeklappt darunter.
3. `gh pr ready`. Kein neuer PR, keine Übergabe für den nächsten Slice:
   Die schreibt der Orchestrator.
4. Nach dem Review: Schritt 3, die Punkte umsetzen, Beschreibung
   nachführen. Der Nutzer merged und führt `scripts/after-merge.sh` aus.
