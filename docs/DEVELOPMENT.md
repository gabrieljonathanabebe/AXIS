# Cevyn – Development Guidelines

## 1. Ziel

Wie an Cevyn gearbeitet wird; die harten Regeln stehen in `AGENTS.md`.

## 2. Zeilenlänge

Code höchstens 80 Zeichen (Prettier), Python 79 (Ruff); die Werkzeuge
setzen das, Lesbarkeit geht vor mechanischem Umbruch.

## 3. Sprache

Docs Deutsch; Code, Bezeichner, Kommentare und Commits Englisch.
Etablierte Fachbegriffe bleiben auch in den Docs Englisch; welcher
Begriff was heißt, sagt das Glossar (§21, Begriffe).

## 4–7. Scope, Erlaubnis, erst lesen, Wiederverwenden

Stehen als harte Regeln in `AGENTS.md`.

## 8–9. Stack und lokal starten

Stack: `AGENTS.md`. Lokale Konfiguration steht in `backend/.env` (nicht
im Repo) und wird beim Start geladen; Änderungen brauchen einen Neustart
des Backends.

```bash
ANTHROPIC_API_KEY=sk-ant-...
CEVYN_AI_STUB=1   # 1: Ask Cevyn without Claude (stub), 0: real call
```

```bash
cd "$(git rev-parse --show-toplevel)/backend"
uv run uvicorn app.main:app --reload --port 8000
cd "$(git rev-parse --show-toplevel)/frontend"
npm run dev                     # http://localhost:5173
cd "$(git rev-parse --show-toplevel)"
```

## 10–11. Typen und CSS

Stehen als Regeln in §21 (C1, C11, M3, S5).

## 12. Icons

Lucide React. Eigene Icons für Visualisierungen orientieren sich an
Lucide und kommen über `createLucideIcon()` dazu.

## 13. Prüfungen

```bash
scripts/check.sh                # format, lint, structure, build, tests, doc sizes
scripts/check.sh --smoke-light  # plus smoke test, light theme only
scripts/check.sh --smoke        # plus smoke test, both themes
```

- Das Skript hält beim ersten Fehler an (auch beim Smoke-Test) und lässt
  das Terminal im Ordner, aus dem es kam. `npm run format` formatiert
  auch `docs/`, `AGENTS.md` und `README.md`.
- **API-Typen:** `frontend/src/shared/api/schema.ts` entsteht aus dem
  OpenAPI-Schema des Backends (`npm run api:types` in `frontend/`). Das
  Skript erzeugt sie neu und bricht ab, wenn sie sich ändern; dann die
  Datei prüfen und mitcommitten.
- **Tests:** Frontend mit Vitest, als `*.test.ts` neben der getesteten
  Datei, für reine Funktionen ohne React und ECharts. Backend mit pytest
  in `backend/tests/`, gespiegelt zu `app/`; Fixtures in
  `tests/conftest.py` (kleines Sales-Dataset, `TestClient` mit
  Demo-Dataset).
- **Smoke-Test:** Playwright (Chromium) öffnet die App mit den
  Demo-Daten und vergleicht jeden Zustand pixelgenau mit einem
  Referenzbild: Charttypen, Card, Format-Panels, offene Popover, Hover
  und Drag. Tests in `frontend/smoke/`, Bilder in
  `frontend/smoke/__screenshots__/<plattform>/` (heute nur macOS).
  Ein roter Test läuft einmal neu (grün danach: „flaky“);
  `npx playwright show-report` zeigt die Unterschiede.
- **Referenzbilder** nur bewusst erneuern
  (`npm run smoke -- --update-snapshots`), ansehen, dann einmal normal
  laufen lassen. Während des Umbaus werden die alten Bilder nie erneuert
  (`FOUNDATION.md` 16.1).
- Fremde Fehler nennen, nicht als eigene ausgeben. Wer was prüft:

| Prüfung                       | Wer    | Wann                                                                    |
| ----------------------------- | ------ | ----------------------------------------------------------------------- |
| Typen und die passenden Tests | Agent  | nach jedem Block                                                        |
| `scripts/check.sh`            | Nutzer | vor jedem Commit an Code                                                |
| Klickliste im Browser         | Nutzer | nach jedem Block, der etwas Sichtbares ändert                           |
| `scripts/check.sh --smoke`    | Nutzer | einmal, bevor der PR auf ready geht; im Umbau sieht er nur die alte App |
| eigener Versuch im Browser    | Agent  | nur bei einem Risiko, das im Plan steht, z. B. verschachtelte Popover   |

## 14–15. Fertig heißt

1. Die verlangte Funktion ist umgesetzt, Randfälle sind bedacht.
2. Tests für die neue Logik sind da; `scripts/check.sh` ist grün.
3. Was sichtbar ist, ist im Browser geprüft (Klickliste des Slices).
4. Betroffene Docs sind nachgeführt; welche wann, sagt die Karte in
   `AGENTS.md`.
5. Ein Checkpoint ist vorgeschlagen (§16).

## 16. Git: Branch, Checkpoint, PR

Gearbeitet wird je Slice auf einem eigenen Branch; `main` ändert sich nur
durch einen Merge. Den Ablauf vom Start-Commit bis zum fertigen PR führt
der Skill `/slice <n>` (`.claude/skills/slice/`): Er legt Branch und
Draft-PR an und committet Docs.

Nach einer abgeschlossenen Einheit (Feature, Fix, Block eines Slices)
schlägt der Agent einen Checkpoint vor, nie mitten in einer
unvollständigen Änderung. Code committet und pusht der Nutzer.

```bash
cd "$(git rev-parse --show-toplevel)"
scripts/check.sh && git status --short
git add <files>
git diff --cached --check
git diff --cached --stat
git commit -m "<type>: <description>"
git push -u origin slice/<n>-<name>
```

- Konkrete Pfade, keine generierten oder fremden Dateien.
- Prefixe: `feat:`, `fix:`, `refactor:`, `docs:`, `style:`, `chore:`.

Am Ende des Slices prüft der Orchestrator den PR, der Nutzer merged mit
„Create a merge commit“. GitHub löscht den Branch, lokal räumt ein Skript
auf (`main` holen, gemergte Branches löschen):

```bash
scripts/after-merge.sh
```

## 17. Kommunikation

- Kleines direkt und knapp; Größeres: Bestand lesen, kurzer Plan, dann
  umsetzen auf Auftrag. Neues mit Begründung und Beispiel erklären.
- Terminal-Befehle beginnen und enden im Repo-Root. Braucht ein Befehl
  einen Unterordner, beginnt der Block mit
  `cd "$(git rev-parse --show-toplevel)/frontend"` (bzw. `/backend`) und
  endet mit `cd "$(git rev-parse --show-toplevel)"`. Git läuft immer im
  Root.

## 18. Slices und Übergaben

Ein Slice ist ein Chat, ein Branch und ein PR. Er läuft in wenigen
Blöcken; ein Block deckt einen zusammenhängenden Teil ab und endet mit
einem prüfbaren Zwischenstand. Wird er zu groß, endet der PR nach einem
Block, und der Rest wird Teil 2: neuer Chat, neuer Branch, neuer PR.

**Am Anfang entscheiden, dann vertiefen:**

- nur die Abschnitte lesen, die der Slice braucht (während des Umbaus:
  `FOUNDATION.md` 16.3), keine ganzen Dateien;
- sofort ein kurzer Plan und die offenen Entscheidungen als Fragen über
  die Fragen-Ansicht des Agents (Claude Code: `AskUserQuestion`):
  Empfehlung als erste Option mit „(Recommended)“, höchstens vier Fragen
  je Runde; sichtbare Optionen bekommen eine kleine ASCII-Skizze;
- Details und Library-Quellcode erst im Block, der sie braucht;
  Denkstufe extra high nur für die Entscheidungen am Anfang.

**Der Nutzer tippt den Code** (`AGENTS.md`, Regel 2):

- je Änderung ein eigener Codeblock, auch einzeilige (Imports, Props);
  kein Code in Fließtext;
- darüber Datei und Einfügestelle als Link relativ zum Repo-Root, bei
  bestehenden Dateien mit Zeilenanker, z. B.
  `[resolveChartData.ts:42](frontend/src/charts/data/resolveChartData.ts#L42)`;
  ein ersetzter Bereich mit Anker über den ganzen Bereich (`#L42-L58`);
- neue Dateien als „Neue Datei `frontend/src/charts/data/order.ts`“;
- Zeilennummern aus dem aktuellen Stand, von oben nach unten, jede schon
  um die Änderungen darüber verschoben;
- bei Ersetzungen den ganzen neuen Abschnitt; übernimmt eine Datei viel
  aus `legacy/`, zuerst einen Kopier-Befehl, dann nur die Änderungen;
- unter jedem Codeblock im Chat eine kurze, einfache Erklärung auf
  Deutsch: was er tut und warum so, gern mit Beispiel, keine Syntax;
  nach jedem Block den gespeicherten Stand prüfen;
- ändert ein Schritt etwas Sichtbares, eine Tabelle: was sich ändert |
  vorher | jetzt.

**Am Ende:** Prüfungen, `ROADMAP.md` nachführen, Zusammenfassung in die
PR-Beschreibung. Die Übergabe für den nächsten Slice schreibt der
Orchestrator (`ORCHESTRATION.md` §3); er startet in einem neuen Chat.

## 19. Code-Struktur

- **Aufbau einer Datei:** von oben nach unten wie ein Bauplan; was etwas
  nutzt, steht darunter. Beispiel `charts/chartDefinition.ts`: Typen von
  `Chart`, Standardwerte, zuletzt der Bauplan, der alles darüber nutzt.
  Lange Module gliedern kurze Marker (`// ===== TYPES =====…`), nur wo
  sie helfen.
- **Importe im Frontend:** über Ordnergrenzen mit `@/` (zeigt auf
  `src/`), im selben Ordner `./`, nie `../`. Die Reihenfolge setzt
  `npm run format` (externe Pakete, `@/`, `./`, `import type` zuletzt).
- **Importe im Backend:** eigene Module als Modul importieren und mit
  Punkt aufrufen (`store.register_dataset(...)`), Models direkt, externe
  Libraries nach Konvention (`import polars as pl`); Reihenfolge per Ruff
  (Regel `I`).
- **TypeScript:** jede Funktion mit JSDoc statt `//`, auch Hooks,
  Komponenten und Handler. Kleine Funktionen ein Satz; wichtige mit
  Zusammenfassung, `@param` und `@returns`. Felder eines Typs bekommen
  keinen eigenen JSDoc; `//` in einer Funktion nur ausnahmsweise.

  ```ts
  /**
   * Finds the first free place for a new visual in the grid.
   * @param visuals Visuals already on the page.
   * @param size Size of the new visual.
   * @returns The top-left free place that fits.
   */
  function findFreePlace(visuals: Visual[], size: Size): Place {
  ```

- **Python:** jede Funktion mit Docstring: ein Satz, dann `Args:`,
  `Returns:` (bzw. `Yields:`), `Raises:` nur bei bewusst ausgelösten
  Fehlern; ohne Leerzeilen und ohne Bindestriche (Pylance). Einfache
  Funktionen nur ein bis zwei Sätze.

- **Pydantic:** einzeiliger Klassen-Docstring, dann eine Leerzeile;
  `models.py` nach Endpoint gegliedert. Die Docstrings der Aktionen in
  `app/ai/models.py` liest Claude im Tool von Ask Cevyn: nur bewusst als
  Prompt-Änderung anpassen.
- **Objekte ohne feste Reihenfolge** (Optionen, ECharts-Builder)
  alphabetisch; Spreads dort, wo das Überschreiben stimmt.

## 20. Issues und Labels

Punkte außerhalb des aktuellen Slices stehen als GitHub Issues im Repo;
die Reihenfolge der Slices steht in `ROADMAP.md`. Jedes Issue hat genau
ein Typ-Label, optional einen Bereich und genau eine Priorität (außer
`idea`).

| Label                                                          | Bedeutung                       |
| -------------------------------------------------------------- | ------------------------------- |
| `bug`                                                          | funktioniert nicht wie erwartet |
| `feature`                                                      | neue Funktion, entschieden      |
| `design`                                                       | Optik und UX-Feinschliff        |
| `tech-debt`                                                    | Aufräumen, Refactoring, Tests   |
| `idea`                                                         | noch nicht entschieden          |
| `prio:high`, `prio:medium`, `prio:low`                         | Priorität im Milestone          |
| `area:*`: charts, canvas, format, datasets, ask-cevyn, backend | Bereich im Produkt              |

- Prioritäten gelten im Milestone (`Alpha`, `MVP`; ohne: Backlog):
  `high` muss ins Release (bei Bugs: ein Workflow bricht, Daten falsch,
  ein Tester merkt es sofort), `medium` wenn Zeit ist, `low` kann warten.
- Kurzer Titel (bis etwa 70 Zeichen), zwei bis vier Zeilen; Bugs mit
  **Wo**, **Was passiert**, **Erwartet**. Slices mit Namen nennen, nicht
  mit Nummer.
- `prio:high`-Bugs vor dem nächsten Slice; Großes wird ein Slice in der
  Roadmap.
- **Beim Abgleich** schlägt der Agent offene Issues vor, deren Stelle der
  Slice ohnehin ändert, keine Ideen und nichts Großes. Er nennt auch, was
  der Umbau schon erledigt hat.

## 21. Struktur- und Code-Regeln

Gilt für neuen Code; der Bestand wird nicht angepasst, sondern im Umbau
ersetzt (`FOUNDATION.md` 16). Jede Regel hat eine Prüfung (P1).

### Prinzipien

| Nr. | Regel                                                                                                                                                                                                                                       | Prüfung                                                       |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| S1  | **Besitz bestimmt den Ort:** Was nur ein Teil nutzt, liegt bei ihm; nutzt es ein zweiter, wandert es zum nächsten gemeinsamen Ordner. Höchstens drei Ebenen unter einem Bereich.                                                            | Review                                                        |
| S2  | **`shared` kennt keinen Bereich.** In `shared/ui` liegt nur, was mindestens zwei Bereiche nutzen oder Material der Controls ist.                                                                                                            | Grenzen, Review                                               |
| S3  | **Abhängigkeiten in eine Richtung:** Ein Ordner importiert nur, was unter ihm steht; kein Kreis zur Laufzeit.                                                                                                                               | Grenzen, madge, import-linter                                 |
| S4  | **Was sich zusammen ändert, liegt zusammen:** Komponente, CSS und Test nebeneinander; die Grammatik bei ihrer Komponente, eine Form bei ihrem Typ. `shared/ui/theme/` hält nur Tokens, Themes und Basis. Backend: `tests/` spiegelt `app/`. | Review                                                        |
| S5  | **Kein `types.ts`:** Ein Typ liegt in der Datei, die ihn festlegt.                                                                                                                                                                          | Probe                                                         |
| S6  | **Was zwei Arten gleich tun, liegt einmal darunter** (`visuals/`, `queries/`, `shared/`); die Art liefert nur, was bei ihr anders ist. Eine Art ist innen gebaut wie ihr Modell (`data/`, `appearance/`).                                   | jscpd, Review                                                 |
| C1  | **Eine Quelle je Wissen:** Jede Regel, jeder Standard, jede Tatsache steht an genau einer Stelle (Typ, Konstante, Registry); andere lesen sie.                                                                                              | jscpd, Review                                                 |
| C2  | **Ein Begriff pro Sache:** Dasselbe heißt überall gleich, in Frontend und Backend, in Typen, Funktionen und Texten (Begriffe unten).                                                                                                        | Begriffe, Review                                              |
| C3  | **Explizit statt implizit:** Eine Bedeutung wird ausdrücklich übergeben, nicht aus einer Nebenwirkung erschlossen.                                                                                                                          | Review: Stimmt das noch, wenn jemand anderes das Visual baut? |
| C4  | **Logik in Funktionen, Oberflächen dünn:** Komponenten und Router verdrahten; Berechnungen stecken in reinen Funktionen, die ohne UI und Server testbar sind.                                                                               | Vitest, pytest                                                |
| C5  | **Die Rolle steht im Namen** (Namen unten).                                                                                                                                                                                                 | Review                                                        |
| C6  | **Bestehendes erweitern statt Sonderfall bauen** (`AGENTS.md`, Regel 3).                                                                                                                                                                    | Review                                                        |
| C7  | **Zusammenführen nur bei gleichem Wissen:** Zwei Stellen, die gleich aussehen, aber aus verschiedenen Gründen geändert werden, bleiben getrennt; zusammengeführt wird ab dem zweiten echten Gebrauch.                                       | Review                                                        |
| C8  | **Defaults so früh wie möglich:** Ein Prop, der an jeder Aufrufstelle gleich wäre, setzt die Komponente selbst; Aufrufe übergeben nur, was sich unterscheidet.                                                                              | Review                                                        |
| C9  | **Keine Hülle ohne eigene Bedeutung:** Eine Variante setzt nur feste Props und ruft ihre Basis (`IconButton` → `Button`). Ein zweiter Name für dasselbe und eine Komponente, die nur weiterreicht, entfallen.                               | knip, Review                                                  |
| C10 | **Context für Umgebung, Props für Änderungen:** Was nur gelesen wird, kommt aus einem Context; Änderungen laufen über Props. Den Editor-Context liest nur `editor/`.                                                                        | Review                                                        |
| C11 | **CSS gehört seiner Komponente:** Sie stylt nur ihre eigenen Klassen. Ein Aufrufer ändert das Aussehen nur über Props oder CSS-Variablen des Bausteins, nie über Selektoren in fremde Klassen.                                              | Review                                                        |
| P1  | **Jede Regel hat eine Prüfung:** Was ein Werkzeug prüfen kann, läuft in `scripts/check.sh` und scheitert dort (eine CI gibt es noch nicht).                                                                                                 | `check.sh`                                                    |

### Modell

Was gespeichert wird und wie (Prüfung: Review, Form-Tests).

| Nr. | Regel                                                                                                                                                                                                                                                               |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M1  | Gespeichert wird, was jemand gesetzt hat; was gilt, berechnet `resolve…` beim Zeichnen und speichert es nie. Ein Typwechsel schreibt nichts um.                                                                                                                     |
| M2  | `null` heißt Auto (aus Typ oder Stil abgeleitet), nie `'auto'`; wo nichts abzuleiten ist, heißt `null` „nicht gesetzt“, nie beides an einem Feld; `visible` statt Breite 0.                                                                                         |
| M3  | Feste Bausteine: kein `Pick`, `Omit`, `Partial` in gespeicherten Typen. Braucht eine Stelle nur einen Teil, ist der Baustein zu groß und wird geteilt.                                                                                                              |
| M4  | Komposition nur nach unten: Ein Baustein nutzt nur kleinere, nie im Kreis, immer ganz; jeder behält seine eine Bearbeitung.                                                                                                                                         |
| M5  | `kind` und `type`: andere Struktur von `data` oder `appearance` → eigenes `kind`; gleiche Struktur, im Typ-Wechsler tauschbar → `type`; Zusatz zum Ein- und Ausschalten → Section. Jede Art hat mindestens einen `type`, benannt nach seiner Form, nie `'default'`. |
| M6  | Kein Code fragt nach einem Namen (`kind`, Charttyp), nur nach Eigenschaften und dem Bauplan; nach `kind` fragen nur die Registry und die Art selbst.                                                                                                                |
| M7  | Gleiche die Form an, nie den Inhalt: Arten teilen Form, Bauplan-Rollen, Bausteine und Regeln, nicht den Inhalt von `data` und `appearance` (Prüfstein C7).                                                                                                          |
| M8  | Eine Rolle oder Datei gibt es nur, wenn die Art sie braucht; gleich sind Namen und Reihenfolge, nicht die Anzahl.                                                                                                                                                   |
| M9  | Einordnen vs. beschreiben: Was Verhalten steuert, gehört an die Entität, was nur angezeigt wird, in ein Unterobjekt (`statistics`).                                                                                                                                 |

### Schichten

Ein Ordner importiert nur, was unter ihm steht. Von unten nach oben:

```text
shared (root, api, blocks, format) → shared/ui → style, datasets
→ queries → visuals/definition → charts, cards → visuals
→ dashboard → ai → editor → app → main.tsx
```

1. `shared/blocks` → `shared/ui` nur mit `import type` (die Grammatik
   der Formen).
2. Eine Art importiert keine andere; aus `visuals/` nur
   `visuals/definition/`, nie die Registry.
3. Über `visuals/` importiert niemand eine Art; alle fragen die Registry.

Backend: die Verträge von `import-linter` in `backend/pyproject.toml`.

### Namen

```text
Rollenwörter   View · Content · Grid, Item · Handles · Toolbar · Menu ·
               Overlay · Format · Setup · Panel, Section, Group, Row,
               Control · Slot · Definition · resolve…
Funktionen     use… Hook · create… erzeugt Neues (Backend build_…) ·
               get… leitet ab · is…, has… ja/nein · format… Text für
               Menschen · parse… liest Eingaben · resolve… was gerade gilt
Formen         Grammatik …Form (GroupForm) · Beschreibung …_SECTION_FORM,
               …_GROUP_FORM, …_CONTROL_FORM, …_GROUP_ENTRIES · Fabrik
               create…Form (createAxisSectionForm) · Komponente ohne Suffix
Präfixe        Visual… alle Visuals · Chart…, Card… eine Art ·
               Dashboard… das Dokument; ein Visual heißt nie Dashboard… ·
               Any… die Form, die jede Art erfüllt (AnyVisual)
Dateien        Dateiname = Komponentenname
nicht mehr     Frame, Wrapper, Box, Instance, Manager, Helper, Element;
               Editor nur für editor/; Item nur im Raster
```

### Begriffe

| Begriff                    | Bedeutung                                                                                                                 | nicht                 |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| Visual                     | was auf der Page liegt: `Chart` oder `Card` (`Visual`)                                                                    | Objekt, Widget, Item  |
| Art (`kind`)               | Ebene 1 eines Visuals: `chart`, `card`                                                                                    | Typ                   |
| Typ (`type`)               | Ebene 2: Variante einer Art, im Typ-Wechsler tauschbar (`bar`, `line`)                                                    | Art, `default`        |
| Bauplan (`…Definition`)    | was eine Art oder ein Typ festlegt (`chartDefinition`, `ChartTypeDefinition`)                                             | Config, Spec          |
| Registry                   | alle Baupläne; allgemeiner Code fragt sie                                                                                 | –                     |
| Dashboard                  | das Dokument: Page, Visuals, Stil (`Dashboard`)                                                                           | Report, Board         |
| Page                       | das Blatt des Dashboards, das Betrachter sehen (`DashboardPage`)                                                          | Canvas                |
| Canvas                     | Arbeitsfläche des Editors, auf der die Page bearbeitet wird                                                               | Board, Stage          |
| Workspace                  | Bereich der Navigationsleiste: Dashboards, Datasets (`app/workspaces/`)                                                   | Editor                |
| Editor                     | das Bearbeiten eines Dashboards (`editor/`); sonst heißt nichts so                                                        | Workspace             |
| aktiv                      | wird gerade bearbeitet (`activeVisual`)                                                                                   | selected              |
| Datenauswahl (`selection`) | ausgewählte Datenpunkte                                                                                                   | Auswahl eines Visuals |
| Setup                      | Tab für die Daten eines Visuals (`VisualSetup`)                                                                           | Build                 |
| Format                     | Tab für die Optik (`VisualFormat`); `appearance` = die gespeicherten Werte                                                | Style                 |
| Section                    | klappbarer Teil eines Tabs: `container`, `title` und je ein Schlüssel von `appearance`; beim Dashboard `style`, `page`    | Element               |
| Group                      | ein Baustein in einer Section, mit Kopf (Titel, Auge, ＋)                                                                 | Widget, Untergruppe   |
| Row                        | eine Zeile: ein Feld breit oder zwei als Paar                                                                             | –                     |
| Control                    | ein Feld, das einen Wert bearbeitet; welches, sagt `kind` (`NumberControl`)                                               | Field, Input          |
| Form                       | Beschreibung einer Ebene, aus der ihre Komponente zeichnet (`STROKE_GROUP_FORM`); ihr Typ ist die Grammatik (`GroupForm`) | Config, Schema        |
| Primitive                  | kleinster bedienbarer Baustein, nur was man klickt oder tippt (`Button`, `Input`, `Popover`)                              | Atom                  |
| Input                      | natives Eingabefeld, live (Suche) oder übernehmend (Enter übernimmt, Escape bricht ab)                                    | Field, Control        |
| Popover                    | Rahmen über anderem Inhalt: `menu` unter dem Auslöser, `details` neben dem Panel                                          | Editor, Dialog        |
| Display                    | zeigt oder rahmt nur, nicht bedienbar (`EmptyState`)                                                                      | Primitive             |
| Baustein                   | Werttyp in `shared/blocks/` mit eigener Form oder an mehreren Stellen (`Stroke`, `TextStyle`)                             | Style, Token          |
| Field                      | Spalte eines Datensatzes (`DataField`); nur in dieser Bedeutung                                                           | Column, Control       |
| Feld-Slot                  | Platz für ein Feld in den Daten eines Visuals (`FieldSlot`)                                                               | Well, Channel         |
| Aggregation                | wie die Werte eines Felds zusammengefasst werden (`sum`, `count`)                                                         | Value Function        |
| grain                      | Zeitraster (Tag, Woche, Monat, Quartal, Jahr)                                                                             | granularity           |
| direction                  | Sortierrichtung `asc` oder `desc`                                                                                         | order                 |
| QueryFilter                | Filter einer Abfrage: `ValuesFilter`, `RangeFilter`, `DateRangeFilter`                                                    | ChartFilter           |
| Data Labels                | Werte an den Marks (`marks.labels`, `DataLabels`)                                                                         | Labels                |
| Achsen-Labels              | Ticks einer Achse oder der Farbskala mit Text (`AxisLabels`)                                                              | Labels                |
| Stil                       | das eine Rezept des Dashboards (`StyleRecipe`), aufgelöst `ResolvedStyle`                                                 | Theme, Preset         |
| Theme                      | hell oder dunkel der App                                                                                                  | Stil                  |
| Auto, eigen                | Auto = `null`, aus Typ oder Stil abgeleitet; eigen = gesetzt                                                              | `'auto'`              |
| Fläche (`Surface`)         | Scheibe unter Inhalt: Form, Material, Rand, Schatten                                                                      | Box                   |
| Material                   | woraus eine Fläche besteht: Fill, Blur, Grain                                                                             | –                     |
| Preset                     | benannte Werte (`MaterialPreset`)                                                                                         | Template              |
| Tile                       | Kachel im Profil eines Datensatzes                                                                                        | Card, Widget          |
| Option                     | `OptionItem` = Daten (Wert, Text, Icon), `OptionLabel` = ihre Anzeige                                                     | Choice                |

### Prüfungen

| Werkzeug                             | sichert                              | Befehl                 |
| ------------------------------------ | ------------------------------------ | ---------------------- |
| ESLint                               | Lint                                 | `npm run lint`         |
| Vitest                               | C4, Form-Tests                       | `npm run test`         |
| pytest                               | C4 im Backend                        | `uv run pytest`        |
| `openapi-typescript`                 | API-Typen erzeugt, nie von Hand (C1) | `npm run api:types`    |
| `eslint-plugin-boundaries`           | S2, S3, Schichten                    | `npm run lint`         |
| `consistent-type-imports`            | reine Typ-Importe als `import type`  | `npm run lint`         |
| `madge --circular`, ohne Typ-Importe | S3                                   | `npm run check:cycles` |
| `jscpd`, Schwelle 0                  | C1, S6                               | `npm run check:copies` |
| `knip`                               | C1, C9                               | `npm run check:unused` |
| Probe (ESLint)                       | S5, M6, Namen der Formen             | `npm run lint`         |
| `import-linter`                      | S2, S3 im Backend                    | `uv run lint-imports`  |
| Doc-Größen                           | Budget je Doc (`AGENTS.md`)          | `scripts/check.sh`     |

Alle scheitern in `scripts/check.sh` (`FOUNDATION.md` 13.1). Ausgenommen
sind `frontend/src/legacy/` von den Strukturprüfungen (bis Slice 17),
`ARCHITECTURE.md` und `DESIGN_SYSTEM.md` von den Doc-Größen (bis Slice 20).
