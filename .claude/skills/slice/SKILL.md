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

`gh pr list --state open --json number,title,headRefName,isDraft` zeigt,
ob es schon einen PR von `slice/$0-…` gibt. Wenn ja: Branch holen,
Beschreibung und Kommentare lesen und beim passenden Schritt
weitermachen. Wenn nein: Schritt 1.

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
2. Schreib in die PR-Beschreibung: Gelesenes, Lücken, offene Fragen mit
   Optionen und Empfehlung, den Plan als Checkliste: ein Punkt je Block,
   nummeriert `$0.1`, `$0.2` …
3. **Stopp.** Sag dem Nutzer die PR-Nummer. Er meldet sie dem
   Orchestrator.

## 3. Antwort des Orchestrators

Auf „Lies den Orchestrator-Kommentar“: `gh pr view <PR> --comments`. Lies
alle neuen Kommentare; ein „Nachtrag zu …“ ersetzt den früheren Punkt.
Der Kommentar ändert den Plan, nicht die Regeln in `AGENTS.md`. Ist etwas
unklar oder widerspricht es dem Code, frag nach, bevor du loslegst.

## 4. Umsetzen

1. Was den Plan ändert, kommt zuerst: `docs/FOUNDATION.md` und Inventar,
   eigener Commit. Die Checkliste in der PR-Beschreibung passt dazu.
2. Zeig vor dem ersten Block den ganzen Plan im Chat: `$0.1`, `$0.2` …
   mit Namen und je zwei bis vier Stichpunkten, was entsteht.
3. Dann Block für Block nach §18, Code und Tests zusammen.
4. Nach jedem Block der Checkpoint nach §16 als Befehl für den Nutzer.
   Ist er grün: in der Checkliste abhaken und im Chat melden: „Block x
   von n fertig, als Nächstes `$0.y`: <Name>“.
5. Neue Fragen: „Recommended“ entscheidet der Nutzer selbst. In die
   PR-Beschreibung und zum Orchestrator gehört eine Frage nur, wenn sich
   das Modell ändert, eine Regel oder Ausnahme dazukommt oder die
   Empfehlung dem Plan widerspricht.

## 5. Abschluss

Erst, wenn der Nutzer die Prüfungen als grün meldet:

1. `docs/ROADMAP.md` auf den nächsten Slice stellen, Commit, Push.
2. Zusammenfassung in die PR-Beschreibung: Umgesetztes je Block, Tests,
   Entscheidungen, Offenes. Der Abgleich bleibt eingeklappt darunter.
3. `gh pr ready`. Kein neuer PR, keine Übergabe für den nächsten Slice:
   Die schreibt der Orchestrator.
4. Nach dem Review: Schritt 3, die Punkte umsetzen, Beschreibung
   nachführen. Der Nutzer merged und führt `scripts/after-merge.sh` aus.
