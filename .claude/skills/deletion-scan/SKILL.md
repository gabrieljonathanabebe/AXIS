---
name: deletion-scan
description: Lösch-Scan für Cevyn. Sucht toten Code, doppelte Wege und Funktionen, die fürs Alpha nicht nötig sind, und legt eine Liste zur Freigabe vor. Nur auf ausdrücklichen Aufruf (/deletion-scan), z. B. zwischen zwei Schritten oder am Ende eines Teils des Refactorings.
disable-model-invocation: true
---

# Lösch-Scan

Ziel: so viel Code wie möglich löschen, ohne etwas zu verlieren, das für
den aktuellen Stand wichtig ist. Was weg ist, muss niemand mehr umbauen
oder vereinheitlichen. Löschen kommt vor Umbauen.

Der Scan selbst ändert keine Datei. Er legt eine Liste vor; gelöscht
wird erst nach Freigabe durch den Nutzer.

## 1. Kontext lesen

- `AGENTS.md`, `docs/ROADMAP.md` (aktueller Slice, Teil und Fundliste;
  Abschnitt 3 für das, was später kommt) und den Plan des laufenden
  Teils, falls es einen gibt.
- Daraus eine Liste „wird ohnehin umgebaut“ bilden: Was der laufende
  Plan in seinen nächsten Schritten umbaut, verschiebt oder ersetzt,
  wird im Scan **nur notiert, nicht gelöscht**. Sonst kollidiert der
  Scan mit dem Plan.

## 2. Werkzeuge laufen lassen

Aus dem Repo-Root:

```bash
cd "$(git rev-parse --show-toplevel)/frontend"
npm run check:unused     # knip: ungenutzte Dateien, Exporte, Typen, Abhängigkeiten
npm run check:copies     # jscpd: Kopien in Frontend und Backend
cd "$(git rev-parse --show-toplevel)"
python3 -I .claude/skills/deletion-scan/scripts/unused_css_classes.py
```

Das Skript listet CSS-Klassen, die kein TS/TSX nennt. Klassen fremder
Bibliotheken (z. B. `react-colorful__…`) sind keine Kandidaten. Klassen
unter „unsure“ entstehen vermutlich zur Laufzeit (z. B. `is-${side}`);
vor einem Vorschlag im Code prüfen.

Werkzeuge finden nur Ebene A. Ebene B und C kommen aus dem Lesen des
Codes und der Roadmap.

## 3. Kandidaten sammeln

**A. Toter Code** (sicher, kein Verhalten ändert sich):
- ungenutzte Dateien, Exporte, Typen und Abhängigkeiten (knip)
- ungenutzte CSS-Klassen und Tokens
- Kopien (jscpd): auf eine Stelle zusammenführen, wenn es dieselbe
  Sache ist; zufällig ähnlicher Code bleibt
- Altlasten von Umbauten: Wege nur für alte Specs, Übersetzungen alter
  Namen, Kompatibilität. Vor der Persistenz gibt es keine gespeicherten
  Dashboards, also braucht es keine Migration.
- Tests, die nur gelöschten Code prüfen

**B. Doppelte Wege** (fast immer löschen, Verhalten bleibt erreichbar):
- zwei Wege zum selben Ziel (z. B. Ziehen und Klicken für dasselbe);
  einer bleibt
- Sonderwege für einen einzigen Fall, die eine Basis schon kann
- Einstellungen, die dasselbe auf zwei Arten regeln
- Props oder Felder, die jeder Aufrufer gleich setzt

**C. Funktionen, die fürs Alpha nicht nötig sind** (Entscheidung des
Nutzers, Verhalten ändert sich). Je Kandidat drei Prüffragen:
1. Braucht ein Alpha-Nutzer das, um ein gutes Dashboard zu bauen?
2. Wird es später ohnehin neu gebaut (z. B. Build Panel, Design-Slice
   in der Roadmap)? Dann lieber jetzt weg und später sauber neu.
3. Was kostet es: Zeilen, Sonderfälle, Felder in der Spec, Optionen im
   Panel, Actions für Ask Cevyn?

Radikal vorschlagen: Im Zweifel steht ein Kandidat auf der Liste, die
Entscheidung trifft der Nutzer.

## 4. Liste vorlegen

Je Ebene eine Tabelle, sortiert nach Zeilen (größte zuerst):

| Kandidat | Dateien | Zeilen | Wer nutzt es | Warum weg | Vorschlag |
| -------- | ------- | ------ | ------------ | --------- | --------- |

- „Zeilen“: Zeilen, die beim Löschen wegfallen, ungefähr
  (`wc -l` je Datei bzw. Bereich).
- „Vorschlag“: `löschen`, `behalten` oder `löschen + Issue` (kommt
  später wieder).
- Darunter: Summe der Zeilen je Ebene, die Liste „wird ohnehin
  umgebaut“ (nur notiert) und offene Fragen.

Dann auf die Entscheidung des Nutzers warten, am besten je Zeile.

## 5. Nach der Freigabe löschen

- Reihenfolge: A, dann B, dann C; **je Ebene ein Commit**, damit jeder
  Diff für sich prüfbar ist. Commit-Messages auf Englisch, z. B.
  `chore: delete unused exports and styles` oder
  `refactor: remove drag from the object picker`.
- Mitpflegen im selben Commit: Tests, `docs/COMPONENTS.md` (Register),
  Erwähnungen in `docs/`, Defaults, Style-Rezepte, Actions und Beispiele
  für Ask Cevyn (Frontend und `backend/app/ai/`).
- **Löschen heißt nicht vergessen:** Für jeden Kandidaten mit
  `löschen + Issue` ein Issue mit Label `idea` (kurzer Titel, ein Satz
  zum Warum und zum alten Stand, z. B. Commit), Regeln in
  `docs/DEVELOPMENT.md`, „Issues und Labels“.
- Prüfen: `scripts/check.sh`; ändert sich die Oberfläche (Ebene B und
  C), vorher `scripts/check.sh --smoke-light` und Differenzbilder
  zeigen, bei Farben `--smoke`.
- Am Ende vorher und nachher berichten: Zeilen TypeScript im Frontend
  (ohne Tests und `shared/api/schema.ts`), Zahl der knip-Funde, Zahl der
  Kopien.
