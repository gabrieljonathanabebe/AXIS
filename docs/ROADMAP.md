# Cevyn – Roadmap

## 1. Zweck

Diese Datei beschreibt den aktuellen Entwicklungsstand und die nächsten
Prioritäten. Sie ist bewusst kompakt:

- Abschnitt 3 sagt, was als Nächstes kommt. Ein neuer Chat beginnt mit
  dem ersten offenen Slice dort.
- Abgeschlossene Slices stehen nur als eine Zeile unter „Erreicht“. Wie
  etwas umgesetzt ist, beschreiben `ARCHITECTURE.md` und
  `DESIGN_SYSTEM.md`; die Details eines Slices stehen in der
  Git-Historie.
- Punkte außerhalb der Planung, auch Bugs und bekannte technische
  Schulden, sind GitHub Issues mit Labels und Prioritäten
  (`DEVELOPMENT.md`, „Issues und Labels“).

Status: Idee · geplant · in Arbeit · implementiert · später. Nur
tatsächlich implementierte und verifizierte Funktionalität gilt als
implementiert.

## 2. Stand

Data-Bereich (Profiling, Semantic Roles), Visualize mit
Multi-Chart-Canvas, Cross-Highlighting, Cards, Ask Cevyn V1 und die
Bearbeitung am Objekt (Format-Panel statt Inspector) sind in einem
ersten vollständigen Stand. Die Appearance-Specs sind auf gemeinsame
Bausteine umgestellt (`TextStyle`, `StrokeStyle`, `NumberFormat`,
`Fill`, `Paint`, `Effect`, `Layout`, `ColorValue` als feste Farbe), das
Format-Panel rechts der Arbeitsfläche zeigt alle Gruppen eines Elements
in fester Reihenfolge und in kompakten Controls im Figma-Stil, mit
Position und Layout auch für Chart und Card. Die App ist neutral
(Akzent nur für Zustände); das Dashboard trägt seine Farben selbst und
bekommt sie aus Dashboard-Styles (Rezept plus Material, Galerie im
Dashboard-Panel, Anwenden als ein Undo-Schritt). Canvas und Container
tragen eine echte Füllung (`Fill`) mit Deckkraft. Flächen und Linien
können Verläufe tragen, Serien einen Fade in ihrer Farbe. Marks haben
Glow oder Schatten, Container eine Liste von Effekten (Schatten,
Innenschatten, Background Blur, Korn). Die Fläche eines Kastens ist ein
eigener Baustein (`Surface`); Legende und Farbskala sind HTML in
Plätzen um den Chart-Canvas. Legende und Tooltip tragen eine eigene
Fläche, die Farbskala ist aufgebaut wie eine Achse, und jeder Rand hat
ein Auge. Datumsachsen gruppieren nach einem wählbaren Zeitraster und
schreiben Daten per Vorlage; ein Klick auf einen Zeitraum wählt ihn
ganz. Kategorien lassen sich nach Wert oder Name sortieren und auf Top
oder Bottom N begrenzen. Ein provisorischer Schalter in der TopBar
wechselt zwischen hellem und dunklem Editor-Theme.

Nächstes Ziel ist ein Alpha-Release.

## 3. Alpha

Ziel: ein vollständiger, vorzeigbarer Workflow für einen kleinen Kreis
von Testern: Daten laden, verstehen, Dashboard bauen (von Hand oder mit
Ask Cevyn), gestalten, speichern und wieder öffnen.

Reihenfolge (jeder Punkt ein eigener Slice oder eine kurze Folge von
Slices; Abhängigkeiten stehen beim Punkt):

1. Effect (Glow) für Marks – implementiert
2. Marks vervollständigen – implementiert
3. Format-Popover: Gruppen statt Sections – implementiert
4. Kompakte Controls im Figma-Stil – implementiert
5. Neutrale Farben und Hintergründe – implementiert
6. Verläufe für Flächen und Linien – implementiert
7. Effekte: Schatten, Background Blur und Korn – implementiert
8. Dashboard-Styles – implementiert
9. Arbeitsfläche, Format-Panel und Objekt-Layout – implementiert
10. Kästen als HTML (3.10a) und Farbskala wie eine Achse und Flächen
    für Kästen (3.10b) – implementiert
11. Zeitraster und DateFormat – implementiert
12. Sortierung und Top N – implementiert
13. Theme-Umschalter in der TopBar (provisorisch) – implementiert
14. Refactoring: Struktur und Modelle vor der Persistenz – **in
    Arbeit**
15. Design-Richtlinien und Optik-Audit: Grundlagen, Canvas,
    Format-Panel
16. Build Panel neu ordnen und Ebenen-Baum
17. Daten für Format-Panel und Canvas
18. Table-Objekt
19. Tooltip-Felder
20. Datenansicht neu gestalten (Tabelle und Profiling)
21. Dashboard-Einstellungen
22. Ask Cevyn ausbauen
23. Unabhängigkeit vom App-Namen
24. Persistenz
25. Alpha-Infrastruktur und Vollbild

Kleine Lückenfüller zwischen den Slices: einzelne offene Zeilen der
Ist/Soll-Liste in `DESIGN_SYSTEM.md` („Style-Bausteine und Abdeckung“).

### 3.14 Refactoring: Struktur und Modelle vor der Persistenz (in Arbeit)

> **Abgelöst durch den Fundament-Plan (`docs/FOUNDATION.md`, geplant
> in PR #74); nicht mehr danach arbeiten.** Die Roadmap wird mit
> Stück 13 des Fundaments neu geschrieben. Bis dahin gilt für den Umbau
> nur der Fundament-Plan.

Die Struktur ist seit dem letzten Refactoring wieder auseinandergelaufen,
`shared/ui` liegt flach, CSS liegt zentral statt bei den Komponenten, und
einiges ist doppelt. Vor der Persistenz (3.24) ist außerdem die letzte
günstige Gelegenheit, die Modelle zu vereinfachen. Ziel sind die Regeln
in `DEVELOPMENT.md`, Abschnitt 21 „Struktur- und Code-Regeln“
(Prinzipien, Namensgrammatik mit Basiskomponenten, Glossar, Werkzeuge).

Regeln für den Slice:

- ohne Verhaltensänderung: Die App sieht danach exakt aus wie vorher und
  verhält sich so; Build, Lint, Tests und der Bildvergleich des
  Smoke-Tests belegen das. Ausnahmen sind Teil 6, Teil 11 und in Teil 5
  Escape im Modus „übernehmen“ von `Input` (neu für `NumberInput`). In
  Teil 8 und 9 ändert sich die gespeicherte Spec, das Aussehen bleibt
  gleich (Smoke ohne neue Referenzbilder); wo nicht, nur als bewusste
  Sichtänderung
- Verschieben (`git mv`) und Ändern nie im selben Commit
- keine Feature-Arbeit parallel, auch keine PRs am Frontend von außen;
  das Refactoring berührt sehr viele Dateien
- je Teil ein Chat und ein Checkpoint; innerhalb eines Teils heißen die
  Abschnitte „Schritt“; die Teile 2, 3, 4 und 10 sind mechanisch (kurz
  prüfen, eine niedrigere Reasoning-Stufe reicht), die Teile 1, 5 bis 9
  und 11 enthalten Logik (genau prüfen)
- Fundliste: Vor jedem Teil die Tabelle „Funde während des Slices“
  unten lesen. Was beim Arbeiten auffällt und nicht in den laufenden
  Teil gehört (doppelte Logik, unpassende Namen, Besitz), trägt der
  Agent dort selbst ein, statt es nebenbei zu ändern oder ein Issue
  anzulegen. Passt ein Fund klar zu einem späteren Teil, steht er
  zusätzlich dort. Abgearbeitet wird die Liste zwischen den Teilen oder
  in Teil 10
- Optik-Funde: Was beim Arbeiten optisch auffällt (Stellen, die anders
  aussehen als gleichartige, unruhige Abstände oder Ausrichtung,
  ungenutzter Platz, unklare Darstellung), trägt der Agent mit Skizze
  vorher und nachher in `docs/design-findings.md` ein, bevorzugt mit
  einer Lösung in einer Basis (`Row`, `Group`, `.control-frame`)
- Optik-Runde am Ende jedes Teils: kleine Optik-Funde werden erledigt,
  jeder Fix ein eigener Commit; größere sind Eingabe für den
  Design-Slice
- der Smoke-Test schützt vor ungewollten Schäden: Was er findet und
  nicht gewollt ist, wird zurückgebaut. Eine Abweichung, die eine
  Verbesserung ist und bleiben soll (z. B. ein Swatch, der ohne Hülle
  genau mittig sitzt), darf im Umbau-Commit stehen: Differenzbilder
  ansehen (`npx playwright show-report`), nach dem OK die Referenzbilder
  im selben Commit erneuern. Größere Sichtänderungen wie „Schrift“ und
  „Schnitt“ bleiben eigene Commits. Smoke läuft vor Commits, die die
  Oberfläche ändern, sonst reicht `scripts/check.sh`; meist nur Hell
  (`--project=light`), beide Themes bei Farben, neuen Referenzbildern
  und am Ende eines Teils

Inventur (erledigt): Scan gegen Abschnitt 21 von `DEVELOPMENT.md`. Der
Bericht liegt lokal als `refactoring-inventory.md` im Repo-Root (nicht
versioniert) und ist Eingabe für jeden Teil. Wichtigste Funde:

- das Aussehen hängt an der Importreihenfolge in `index.css`: Mehrere
  gleich spezifische Regeln gewinnen nur, weil ihre Datei später kommt
- `.control` ist die Klasse des `IconButton`
- Undo fasst schnelle Änderungen nur bei der Aggregation zusammen, nicht
  bei Sortierung und Zeitraster
- die leere Kategorie wird je Charttyp anders angezeigt und beim
  Vergleichen anders behandelt (#32)
- 16 Ringe zwischen den `types.ts`-Dateien (nur Typimporte); `cards/`
  und `table/` importieren das Query-Vokabular aus `charts/`
- Weichen nach `kind` außerhalb des Objekt-Bauplans, u. a. in
  `workspaceReducer`, `ChartGrid`, `applyDashboardStyle`,
  `useWorkspaceDnd` und `App`
- Request- und Response-Typen stehen doppelt, in Python und von Hand in
  TypeScript

Teile:

1. Sicherheitsnetz (erledigt): Playwright mit Bildvergleich (`npm run smoke`):
   Demo-Daten, jeder Charttyp und eine Card, Legende, Farbskala,
   Format-Panel mit Untergruppen, offene Popover, Drag-Überlagerung, Hell
   und Dunkel; Referenzbilder vor dem ersten Umbau, danach pixelgenauer
   Vergleich bei jedem Checkpoint. Dazu Tests, die das heutige Verhalten
   festhalten: Vitest für Undo-Zusammenfassung, Sortierung, Zeitraster,
   Typwechsel und leere Kategorie, pytest für Profil und Grenzwerte der
   Queries
2. Werkzeuge (erledigt): Pfad-Alias `@/`, `madge`, `knip`, `jscpd`,
   ESLint-Grenzen und `import-linter` als Skripte, die vorerst nur melden;
   Stand beim Einrichten: 8 Ringe, 52 Grenzverstöße, 12 Kopien, 1
   ungenutzte Datei und 45 ungenutzte Exporte im Frontend, Backend-Vertrag
   erfüllt
3. Verschieben (erledigt): CSS neben die Komponenten (#12), `index.css`
   bleibt die geordnete Importliste; Bausteine aus `shared/`, die nur
   ein Bereich nutzt, in diesen Bereich; Backend-Tests nach
   `tests/datasets`, `tests/queries` und `tests/integration`; rein
   mechanisch. Ergebnis: `CheckList` und `RangeSlider` liegen in
   `table/`, `DateFormatSelect`, `EffectControls`, `GradientControl` und
   `PaletteControl` in `charts/format/`, `StatWidget` in `datasets/`;
   das Stop-Raster steht vorab in eigener `GradientStopsControl.css`.
   In `shared` bleiben `WidgetButton` (Button-Form der Widget-Basis, geht
   in Teil 4 in `Tile` auf) und `NumberInput` (wird das generische
   Zahlen-Input). `ChartItem.css` und `EncodingDropSlots.css` bleiben bis
   Teil 8 unter `styles/canvas/`, `field.css` bis Teil 4 unter `styles/`
4. Namen und Basen (erledigt; Regeln in `DEVELOPMENT.md` Abschnitt 21,
   „Ebenen und Namensgrammatik“, Register in `docs/COMPONENTS.md`): Basen
   `Panel`, `Group` (Untergruppe per Context, einklappbar statt
   `CollapsibleSection`), `Row` (festes Raster mit Aktionsspalte, Minus
   über `remove`, Zahnrad über `details`), `Editor` (Inhalt eines
   Popovers mit Kopf und Schließen), `Tile`; der Control-Rahmen als
   Klasse `.control-frame`, Swatch mit Text als `.swatch-control`.
   `Popover` hält den Offen-Zustand selbst und hat die Variante `editor`.
   Entfallen sind `DetailsPopover`, `CollapsibleSection`, `DropdownField`,
   `FillListControls`, `GradientStopsControl`, `EffectControls` und
   `SurfaceEffectsControls`; dafür gibt es `BackgroundGroup`,
   `GradientStopRow` und für Marks und Flächen gemeinsam `EffectsGroup`,
   `EffectRow` und `EffectEditor`. Jede Gruppe rendert ihre `Group`
   selbst, das Auge eines Teils liefert `getVisibility`. Elemente,
   Groups, Rows und Tiles tragen ihre Endnamen, `shared/ui` ist nach
   Ebene geordnet (was im Register „unklar“ ist, liegt noch flach),
   CSS-Klassen folgen den Komponentennamen, überflüssige Defaults sind
   entfernt. Bewusste Sichtänderungen mit neuen Referenzbildern: Section
   → Group, festes Raster der Row (O6), Hinweis ohne Einrückung (O3).
   Strukturberichte danach: 8 Ringe, 52 Grenzverstöße, 13 Kopien, keine
   ungenutzte Datei, 43 ungenutzte Exporte und Typen
5. Ebenen (erledigt): Primitives mit den Basen `Button`, `Input` und
   `Popover` und dünnen Varianten. `Button` bekommt Arten (Text, Icon,
   Kachel, Swatch, Chip), die Fläche `ghost` statt der Überschreib-Regeln
   und `pressed`; Varianten `IconButton`, `SwatchButton` (statt
   `ColorSwatch`), `SelectButton` und `Chip` (ohne `forwardRef`),
   `WidgetButton` entfällt, `CommandButton` bleibt Hülle in `app/`.
   `Input` arbeitet live oder übernehmend (Enter oder Verlassen übernimmt,
   Escape bricht ab), Varianten `TextInput` (auch inline auf der
   Arbeitsfläche, ersetzt `InlineTextInput`) und `NumberInput`; `SelectMenu` ist Variante von `Popover`. Anzeige
   (`EmptyState`, `MiniHistogram`, `SurfaceLayers`, `SurfaceBorder`,
   `IconBadge`, `OptionLabel`) zieht nach `shared/ui/display/`.
   Controls nach Verhalten zusammengeführt (Ausrichtung, Position →
   `SegmentedControl`; Winkel → `NumberControl`; Palette →
   `SelectControl`; `ScrubbableNumber` → `NumberControl` aus Button und
   `NumberInput`, mit den Einheiten `px`, `ms`, `percent` und `degree`;
   `StepRange` → Option `steps` von `RangeControl`). Die Bündel werden
   ganze Groups (`TextStyleControls` → `TextGroup`,
   `NumberFormatControls` → `NumberFormatGroup`, `LayoutControls` →
   `LayoutGroup`, `PositionControls` → `PositionGroup`,
   `StrokeStyleControls` geht in `StrokeGroup` auf, `SurfaceControls`
   entfällt, weil jedes Element seine Groups listet (neue `ShapeGroup`,
   Border und Effects lesen den Renderer), `ShadowControls` geht in
   `EffectEditor` auf). Vorher trennt die Spec Position und Layout
   (`position` mit `side` und `alignment`, `layout` mit `gap` und
   `padding`; der Titel bekommt `alignment` für seinen Text), damit jede
   Group ihr eigenes Unterobjekt liest. Jede Group nimmt `value` und
   `onChange`, kennt ihren Titel und zeigt das Auge nur über
   `visibility`. Die Filterformulare bleiben Inhalt des
   Filter-Popovers ohne Group (Bearbeiten und Inhalt teilen nur Control,
   Primitive und Anzeige, `DEVELOPMENT.md` §21). Labels und Tooltip nutzen die Groups schon jetzt
   als Untergruppen; eigene Elemente werden sie im Design-Slice.
   Import-Grenzen je Ebene melden (scharf in Teil 10; Stand nach
   Schritt 11: 55 Meldungen, die 52 bisherigen unverändert, davon 40 aus
   Objektarten in `workspace/`, `dashboardStyle/` oder eine andere
   Objektart (Teil 7 und 8), 11 aus `objects/` (Teil 8), 1 aus `DataPanel`
   (Teil 10), dazu 3 neue in `shared/ui`, Fundliste). Verhalten, das
   kein Screenshot sieht (Runden, Escape, Pfeiltasten, Auto), sichern
   Vitest-Tests über reine Funktionen. Verdrahtung (Schritt 12): Elemente holen ihre Teile
   mit `createParts`, `getVisibility` nimmt einen Teil, die Farbskala
   rechnet ihre Größe in `colorScaleBox.ts` um. Optik-Commits (Schritt
   13, O7): Eine `Row` mit einem Control geht über beide Feldspalten
   (keine halben Zeilen, `layout` entfällt), und `FontWeightControl` und
   der Kursiv-Schalter gehen in einem Auswahlfeld „Schnitt“ auf (z. B.
   „Bold Italic“, kursive Inter aus `@fontsource-variable/inter`); das
   Modell bleibt. Optik-Runde (Schritt 14): Scrollbalken der Legende
   unter den Einträgen (O12), eine überlaufende Legende beginnt am Anfang
   (`safe`), Rinne des Panels auch in Safari (O13), der Smoke-Test wartet
   das Ende des Ziehens ab und wiederholt einen unruhigen Test einmal;
   dazu der Fehler im Zoom („Slider“ zeigte den Zustand von „Scroll“).
   Vereinfachungs-Scan: `AxisElement` mit dem Zoom und `LegendElement`
   mit dem Klick listen alle ihre Groups, das Panel ruft nur Elemente
   auf; `getDateAxis` als reine Funktion; ein Auge `VisibilityControl`
   für Group und Format-Panel; `LayoutGroup` und `NumberFormatGroup` als
   flache Listen von Zeilen; Regel „Kleine Group im Element“. Verworfen:
   ein abgeleitetes Label der `TitleGroup` und eine einheitliche
   Schreibweise für Klassen. Strukturberichte danach: 7 Ringe, 55
   Grenzverstöße (die 52 bisherigen und 3 Editoren in `shared/ui`, Teil
   10), 10 Kopien, keine ungenutzte Datei, 43 ungenutzte Exporte und
   Typen, ein ungenutztes Paket (`@dnd-kit/sortable`, Fundliste)
6. Paint vereinfachen (erledigt), Verhaltensänderung mit neuen
   Referenzbildern; vor der Persistenz, weil sich das gespeicherte
   Modell ändert. Ziel: eine Welt statt drei (`ColorControl` →
   `ColorEditor`, `PaintControl` → `PaintEditor`, Datenfarbe mit
   `GradientControl` und Zahnrad). Beschlossen:
   - ein Weg: Jede Farbe wird über `PaintControl` → `PaintEditor`
     bearbeitet, ohne Ausnahme; jede Farbzeile ist `[Swatch][Deckkraft]`.
     `ColorControl` und `GradientControl` entfallen
   - Aufbau des `PaintEditor`: ein `Editor` mit der Typ-Zeile oben,
     darunter ein Zweig je Typ, der seine Groups listet: Solid die
     `ColorGroup` (Picker mit Presets, vorher `ColorEditor`), Linear die
     Group „Angle“, Radial die Group „Shape“, beide dazu die
     `GradientStopsGroup`. Gleiches Muster wie Format-Panel, Auswahl und
     Element; die Zweige heißen nicht Element, weil ein Paint-Typ kein
     Objektteil ist. Eigene Komponenten je Typ (`LinearEditor`,
     `RadialEditor`) entfallen
   - Typ-Zeile als `SelectControl` mit Icon und Name (wie Figma), breit
     über die Zeile; nur, wenn der Ort mehr als einen Typ erlaubt (Regel,
     kein Sonderfall)
   - erlaubte Typen und Farben als Konfiguration des Aufrufers, nicht als
     Schalter am Editor (kein `hideAngle`). Der Editor weiß nie, wer ihn
     öffnet. Radiale Verläufe nur für Flächen:

     | Ort                         | Typen                 | Farben           |
     | --------------------------- | --------------------- | ---------------- |
     | Text, Effekt                | Solid                 | eigene           |
     | Hintergrund (Canvas, Box)   | Solid, Linear, Radial | eigene           |
     | Border                      | Solid, Linear¹        | eigene           |
     | Gridlines, Achse, Ticks     | Solid, Linear         | eigene           |
     | Data color: eine Farbe      | Solid                 | eigene           |
     | Data color: Farbskala       | nur Stopps²           | eigene           |
     | Fill (Balken, Punkt, Segm.) | Solid, Linear, Radial | Data             |
     | Area                        | Solid, Linear, Radial | Data             |
     | Line                        | Solid, Linear         | Data             |
     | Marks unter Farbskala       | Solid                 | Data             |
     | Stopp                       | Solid                 | wie sein Verlauf |

     ¹ nur wo der Renderer Verläufe zeichnet (`SURFACE_CAPABILITIES`)
     ² im Popover der Farbskala, nicht im `PaintEditor`

   - Datenfarbe als Art einer Farbe (`ColorValue` mit
     `{ kind: 'series' }`), im Picker als Swatch „Data“ nur dort, wo es
     Daten gibt. Die Fill-Zeile ist immer eine Fill-Zeile; was die
     Datenfarbe ist, steht in einer eigenen Zeile „Data color“. Das
     Zahnrad für Fade und Wertebereich entfällt
   - Datenfarbe in einem Teil `appearance.dataColor` mit drei Plätzen:
     `color` (eine Farbe), `palette` (Objekt mit `kind` und `colors`,
     damit #46 später nur ein optionales Feld ergänzt) und `scale`
     (Stopps statt Start- und Endfarbe, dazu `min` und `max`). Welcher
     gilt, folgt wie bisher aus dem Encoding; `colorScale` behält nur die
     Anzeige der Skala
   - Marks: „Data color“ sagt, welche Farbe (eine Farbe, Palette oder
     Skala), Fill, Line und Area sagen nur, wie gemalt wird (Solid, Linear,
     Radial), immer in der Datenfarbe; Verläufe sind Deckkraft-Verläufe
     der Datenfarbe. So bleibt die Farbe der Serie eine Quelle für Legende,
     Tooltip und Labels. Ein freier Verlauf auf einer Linie entfällt;
     Linien nach Wert färbt künftig die Farbskala (#69)
   - Fade: ein Verlauf mit Stopps in Datenfarbe, z. B. „Data 100 %“ →
     „Data 0 %“; `SeriesPaint` und der eigene Fade-Inhalt entfallen
   - Farbskala: kein eigener Typ und möglichst keine eigene Datei. Ihr
     Popover ist ein `Editor` aus einer Range-Zeile (Min, Max) und der
     `GradientStopsGroup`, direkt in der `DataColorGroup` (lose Inhalte
     wickelt ihr Autor); eine eigene Komponente erst, wenn es wächst. Sie
     ist keine Paint (kein Winkel, kein Typwechsel), darum kein Sondertyp
     „Linear ohne Winkel“. Range bleibt für absolute Werte (feste Werte
     über Filter, Schwellen, Mitte bei 0); die Stopps verteilen die Farben
     relativ. Ziehen ab Auto beim tatsächlichen Wert statt bei 0 braucht
     den Datenbereich im Format-Panel und kommt mit dem Slice „Daten für
     Format-Panel und Canvas“
   - Stopp: speichert weiter eine Farbe. Orte, die nur eine Farbe
     speichern (Stopp, Text, Effekt, feste Datenfarbe), passen am Aufruf
     an (`createSolidPaint`, `getPaintColor`). Den Editor der Stopp-Farbe
     reicht der `PaintEditor` an die Stopps herein, sonst entstünde ein
     Ring `PaintEditor` → Stopps → `PaintEditor`
   - Stopps wie in Figma: oben der Verlauf als Balken mit einem Griff je
     Stopp (O14). Ziehen am Griff ist der Hauptweg für die Position, ein
     Klick auf den Balken legt dort einen Stopp an, Pfeiltasten schieben
     um 1 % (Shift 10 %), Entf löscht (nie unter zwei). Ein Stopp ist
     immer gewählt, Griff und Zeile sind hervorgehoben; das Plus legt
     einen Stopp in der Mitte zwischen dem gewählten und dem nächsten an.
     Neue Stopps nehmen Farbe und Deckkraft des Verlaufs an ihrer Stelle.
     Darunter je Stopp eine `Row` nach Position sortiert: Position
     (Zahlenfeld ohne Ziehen) | Farbe | Deckkraft | Minus in der
     Icon-Spalte (O2). `Row` lernt dafür drei Controls (schmale erste
     Spalte) und `isSelected`, `NumberControl` die Prop `scrub`
   - Text: keine Deckkraft und keine Verläufe in Teil 6, nur ein
     `PaintControl` mit nur Solid; Verläufe für Text als Idee #68
   - Farbe je Kategorie (#46) gehört nicht in Teil 6
   - Rahmen: Jeder `…Editor` rendert sein `Editor` selbst, wie ein
     `…Group` seine `Group`; lose Inhalte wickelt ihr Autor in `Editor`.
     `PaintControl`, `DetailsControl` und `Row` (`details`) wickeln nicht
     mehr. Gilt in Teil 6 für `PaintEditor`, `EffectEditor`,
     `DetailsControl` und `Row` samt Aufrufern; die Tabelle
     (`DataTableFilterControl`) bleibt in der Fundliste. Die Regel kommt
     mit der Umsetzung nach `DEVELOPMENT.md` §21
   - Defaults, Style-Rezepte und Actions von Ask Cevyn ziehen mit.
     Geprüft: Ein Style übernimmt Datenfarbe und Palette
     (`takeStyleColors`, mit Test); die Stopps der Farbskala bleiben
     beim Anwenden eines Styles, weil ihre Standardfarben fest sind
     (vorher wurden Start- und Endfarbe darauf zurückgesetzt). Ask Cevyn
     hat keine Farb-Actions, dort ändert sich nichts
   - dazu, vorgezogen bzw. neu: Pins auf dem Verlaufsbalken (O14),
     Stopp-Zeilen auf dem Raster der `Row` (O2), Schrift der Controls
     11 px über `--control-font-size`, Editoren rendern ihren Rahmen
     selbst, Rows und Groups setzen fachliche Editoren ein (§21, Typ
     `editors` in der Grenzprüfung), Farbe als Part
     (`shared/ui/groups/paintParts.ts`). Strukturberichte danach: 7
     Ringe, 54 Grenzverstöße, 10 Kopien, keine ungenutzte Datei, 46
     ungenutzte Exporte und Typen, ein ungenutztes Paket
     (`@dnd-kit/sortable`, Fundliste)
7. Eine Sprache für Frontend und Backend (erledigt): Request- und
   Response-Typen kommen aus dem OpenAPI-Schema des Backends
   (`npm run api:types` → `shared/api/schema.ts`, `openapi-typescript`
   über `overrides` mit TypeScript 6); `scripts/check.sh` bricht ab, wenn
   die Datei veraltet ist. Die `…Api.ts`-Dateien und `datasets/types.ts`
   geben die erzeugten Typen weiter; die gespeicherte Spec bleibt eigenes
   Modell (`ChartSort`, `ChartLimit`), `tsc` prüft die Übergabe an den
   Request. Ein Vokabular: Sortierrichtung `direction` mit
   `SortDirection` für Chart und Table (auch in der Spec), `QueryFilter`
   (`ValuesFilter`, `RangeFilter`, `DateRangeFilter`) statt `ChartFilter`
   und `TableFilter`, Filtergrenzen im Request Pflicht (`null` heißt
   offen), `TableSort` mit `field`. `queries/` hält `types.ts`
   (Aggregation, Filter, Richtung), `aggregations.ts` (Namen, Icons,
   `getAggregatedLabel`) und `selection/` (`DataSelection`,
   `SelectionFilter`, `dataSelection.ts`); `cards/` und `table/`
   importieren nichts mehr aus `charts/`. Die Highlight-Query bekommt
   `isCategoryX` ausdrücklich statt `sort !== null`. Typ-Ringe gelöst:
   Basistypen der Objekte in `objects/objectBase.ts`, die Unions nach
   `kind` in `objects/types.ts`, `DashboardCanvas` in `dashboardStyle/`,
   `NumberStyle` in `valueFormats.ts`. Dazu `scripts/check.sh
--smoke-light` (Smoke nur im hellen Theme). Strukturberichte danach:
   0 Ringe (vorher 7), 30 Grenzverstöße (zu Beginn gemessen 52), 10
   Kopien, keine ungenutzte Datei, 41 ungenutzte Exporte und Typen
   (vorher 46), ein ungenutztes Paket (`@dnd-kit/sortable`, Fundliste)
8. Objekte:
   - Bauplan je Objektart: Was je Art verschieden ist (Anlegen, Inhalt im
     Rahmen, Format-Panel, Abfrage, Titel, Style anwenden, Drop-Ziele),
     steht in ihrem Eintrag in `objectDefinitions`; `workspace/`, `app/`
     und `dashboardStyle/` fragen nicht mehr nach `kind`. Prüfstein: Ein
     neuer Objekttyp braucht nur seinen Eintrag und seinen Ordner
   - gemeinsamer Code statt Paaren: `ChartItem` und `CardItem` →
     `ChartContent` und `CardContent`, Format-Panel, Titel und Abfrage
     über gemeinsame Bausteine; Encodings, Marks und der Kartenwert
     bleiben im Ordner ihrer Art
   - `chart/updateData` statt `chart/updateAggregation`,
     `chart/updateCategoryOrder` und `chart/updateTimeGrain`, wie
     `card/updateData`; Undo fasst wie heute nur Aggregationsänderungen
     zusammen; die Actions von Ask Cevyn bleiben und werden übersetzt
   - Objekte an einer Stelle nachschlagen: ein abgeleiteter Index aus der
     flachen Liste (Reihenfolge, nach Id, gewähltes Objekt) als
     Vorbereitung für Layout-Container (nach dem Alpha)
   - CSS-Trennung von Frame und Content (`chart-item*`; die Drop-Slots
     liegen seit Teil 8 Schritt 4.9 neben `ObjectDropOverlay`), mit
     Prüfung von Fokus und Drag; danach liegen die Teile neben Frame
     bzw. Content, `styles/canvas/` entfällt und #12 ist erledigt
   - Spec bewusst vereinfachen (mit Änderung der gespeicherten Spec, vor
     der Persistenz erlaubt, wenn es einen Mehrwert bringt): Zu Beginn
     ein Scan der Specs, zuerst der Objekte (`ObjectBase`,
     `ChartInstance`, `CardInstance`), dann darüber hinaus (`ChartSpec`,
     `CardSpec`, Dashboard, Styles), gegen M2 und gegen das Panel: Liest
     jede Group genau einen Teil? Hat ein Name eine Bedeutung? Stehen
     Teile zusammen, die zusammengehören? Ergebnis als Liste im Plan: je
     Fund heute, Vorschlag und betroffene Stellen (Defaults,
     Style-Rezepte, Actions von Ask Cevyn, Tests). Erste Einträge sind
     der Objektrahmen (`position` und `size` statt `layout`) und
     „Layout“ bei den Achsen-Labels (Fundliste, Bestandsaufnahme
     darunter). Abgrenzung zu Teil 9: Teil 8 übernimmt, was zur Hülle
     des Objekts gehört (Rahmen, Container, Titel, also auch Titel
     `text: string | null` statt `''`); Card-Quelle, Linienfläche,
     Legendenhöhe und ein Typ `Effect` bleiben in Teil 9 (Inhalt der
     Objekte). Was der Scan dort findet, kommt zu Teil 9
   - Ordnerstruktur, als letzter Schritt von Teil 8 (vorher entstehen und
     verschmelzen Dateien wie `ChartContent` und `CardContent`): nur
     verschieben (`git mv`, nur Pfade und Imports, eigener Commit). Je
     Objektart dieselben Unterordner nach Aufgabe: `content/` (was im
     Rahmen steht), `query/` (Daten holen, Aggregation, `getEffective…`),
     `format/` (Elemente und Groups des Format-Panels), `data/`
     (Bedienung der Daten-Einstellungen, heute „Chart data“), bei Charts
     zusätzlich `echarts/`; Modell und Einstieg (`types.ts`,
     `…Definitions.ts`, `create…Instance.ts`, `…Api.ts`) im Wurzelordner
     der Art. Kein leerer Ordner für eine Aufgabe, die eine Art nicht hat
     (die Card hat heute kein `data/`). `objects/` hält nur das
     Gemeinsame (Rahmen, Bauplan, `ContainerElement`, `ObjectTitle`).
     Heute liegen in `charts/` 35 Dateien direkt im Ordner, `cards/` und
     `objects/` sind ganz flach. Die Regel ersetzt in `ARCHITECTURE.md`
     den Satz „Für andere Unterordner gibt es noch keine feste Regel“.
     Dazu `shared/` trennen: die Bausteine der Spec (`textStyle`,
     `surface`, `layout`, `title` …) von ihrer Übersetzung nach CSS
     (`getTextStyleCss`, `getSurfaceStyle`, `getFillsCss` …, die React
     importieren) und von Hilfen ohne Bezug zur Spec (`config`,
     `platform`, `optionItem`, `useQuery`, `useDraftValue`,
     `timeGrain`)
   - Stand (in Arbeit): Vorab-Commits erledigt (`DataLabelsGroup`,
     Zoom und Legenden-Klick als kleine Groups, `charts/format/marks/`,
     Marks über `createParts`, Namen `ObjectInstance`, `ObjectBase`,
     `ResolvedStyle`). Spec der Hülle erledigt: Objekt =
     `{ id, kind, container, title, spec }`, `container` mit `position`,
     `layout` und den Teilen der `Surface` (`shape` statt
     `borderRadius`), `object.title` als Baustein `Title` (`text: null`
     heißt Standardtitel) mit `textAlign` im `TextStyle`,
     `appearance.dataLabels`, Legende und Tooltip ohne Ebene `surface`;
     Objekte entstehen nur per Klick im Picker. Lösch-Scan, Ebene A:
     ungenutzte Tokens und `.glass-liquid`, ungenutzte Exporte,
     `tooltip.fields`, `@dnd-kit/sortable`, eine Funktion für die
     Achsen-Defaults; Ebene B: Achsentitel nur noch im Format-Panel
     (kein Bearbeiten direkt im Chart); Ebene C: Zoom, Animation des
     Dashboards (Charts folgen `prefers-reduced-motion`), Modi des
     Legendenklicks (ein Klick blendet die Serie aus) und Wahl des
     Tooltip-Auslösers (`tooltipTrigger` im Bauplan) entfallen,
     `interaction` hält nur noch den Tooltip. `chart/updateData` ersetzt
     die Actions für Aggregation, Sortierung und Grain. Bauplan je Art
     (`chartObject`, `cardObject`): Anlegen, Größen, Picker und
     Standardtitel ohne `switch`; `objects/` geteilt in den Bauplan
     `object.ts` (importiert keine Art) und die Registry
     `objectRegistry.ts` (einziger Ort, der alle Arten kennt). Reducer
     je Art (`reduceChart`, `reduceCard`, über `objectId`), gemeinsamer
     Merge `updateSpecPart` und eine Undo-Regel für alle Arten. Style
     anwenden über `restyle` im Bauplan, `takeStyleColors` in `shared/`.
     Inhalt aus dem Bauplan (`ChartContent`, `CardContent`), ein Titel
     `ObjectTitle` für alle Arten, `ObjectGrid` ohne Weiche. Der Titel
     ist ein Teil des Containers (`object.container.title`, erste Group
     von `ContainerElement`, ein Klick darauf öffnet den Container);
     `object/updateTitle` und `TitleElement` entfallen. Der
     Format-Hinweis kommt für alle HTML-Teile aus
     `getObjectFormatHintProps`. Die Actions einer Art bindet
     `createActions` des Bauplans an ein Objekt (`ChartActions`,
     `CardActions`); `CanvasActions` kennen keine Methoden einer Art
     mehr. Ein Format-Panel für alle Arten (`ObjectFormatPanel`), je
     Element ein Eintrag im Bauplan (`formatElements`, kleine Elemente
     als `groups`); welches Element das Panel zeigt, beantwortet
     `objects/objectFormatElement.ts`. Die Drop-Slots kommen aus dem
     Bauplan (`getDropSlots`, `dropField`), ein `ObjectDropOverlay`
     zeichnet sie für alle Arten. Die Daten-Groups im Build Panel kommen
     aus `renderData` des Bauplans („Chart data“, die Card hat keine).
     Eine Suche für alle Objekte (`findObject`, `hasObject` in
     `objects/objectList.ts`) statt `findChart` und verstreuter
     `find`/`some`; Änderungen an unbekannten Objekten erzeugen keinen
     leeren Undo-Schritt mehr. Den Container ändern Rahmen, Titel, Grid
     und Format-Panel über einen Weg, die Objekt-Actions
     (`createObjectActions`); `CanvasActions` betreffen nur noch die
     Arbeitsfläche. Offen: Prüfstein Charttypen, CSS Frame/Content,
     Ordnerstruktur, Optik-Runde
9. Modelle:
   - Backend: ein Datensatz-Profil als einzige Quelle, die Summary wird
     daraus abgeleitet (Id und `row_count` einmal); Zählwerte
     (`missing_count`, `unique_count`) in `statistics`, `statistics` nie
     `null`, auch für Identifier; das Frontend folgt über die erzeugten
     Typen
   - gespeicherte Specs nach M2 (Titel siehe Teil 8): Card-Quelle
     `{ kind: 'rows' } | { kind: 'field'; field; aggregation }`;
     Linienfläche als `area: { visible, fill }`; feste Legendenhöhe als Konstante statt in der Spec; `limit: null` bleibt
     („kein Limit“)
   - Leitpunkt, I1 und I2 gehen darin auf: Spec wie das Panel
     schneiden. Die Aufteilung `data` / `appearance` / `interaction`
     stammt aus einer alten Oberfläche mit drei Ansichten. Ziel:
     `ChartSpec = { data, format }`; `data` ↔ Tab „Daten“ (encoding,
     aggregation, timeGrain, sort, limit), `format` ↔ Tab „Format“ mit
     genau einem Schlüssel je Element (`xAxis`, `yAxis`, `legend`,
     `colorScale`, `marks` mit `dataColor` und den bisherigen
     `bar`/`line`/`pie`/`scatter`, `dataLabels`, `tooltip` aus
     `interaction`). Die Liste der Elemente folgt aus dem Typ
     (`keyof ChartFormatSpec`). Card genauso:
     `{ data, format: { value, selectionLabel } }`. Actions
     `…/updateAppearance` → `…/updateFormat`. Vorgehen: zuerst Zielbild
     als Baum (Spec neben Panel, Chart und Card) zur Freigabe, dann je
     Element ein Commit. Backend und Actions von Ask Cevyn kennen
     `appearance` und `interaction` nicht
   - Inhalt der Objekte nach der Regel M3 (Scan aus Teil 8): Verhalten
     in die Elemente, `interaction` entfällt (I1); `appearance.marks`
     (I2); `shape` je Mark und `curve` statt `smooth` (I3); Farbskala
     mit `layout` statt `size` und flachen Teilen (I4); `area` und
     `effects[]` an den Marks (I5); Felder ohne Control prüfen: Achse
     `min`/`max`, `tooltip.delay`, Legende `symbol`, `overflow`,
     `itemWidth`, `itemHeight`, `inactiveColor` (I6, Fundliste
     „Control fehlt“); „Layout“ der
     Achsen-Labels (I7); `ChartObject`/`CardObject` und `background`
     des Dashboards (I8)
10. Grenzen, Doku und Abschluss-Inventur: ESLint-Grenzen,
    `import-linter` und Ringprüfung scharf schalten; `DataPanel` zieht
    von `datasets/` nach `app/`; `ARCHITECTURE.md`,
    `DESIGN_SYSTEM.md` und `DEVELOPMENT.md` nach dem tatsächlichen Stand;
    JSDoc an den angefassten Funktionen; offene Einträge der Fundliste
    abarbeiten und die Kopien aus `npm run check:copies` einmal
    durchgehen: je Kopie zusammenführen (gleiches Wissen), bewusst
    getrennt lassen (C7, mit einem Satz Begründung) oder in die
    Fundliste; zum Schluss derselbe Scan wie bei der Inventur, gegen die
    Regeln in Abschnitt 21 und das Register: was er findet, wird erledigt
    oder als Ausnahme eingetragen; CSS: Cascade Layers je Ebene und
    übrige Selektoren in fremde Bausteine auflösen (Regel „CSS gehört
    seiner Komponente“, `DEVELOPMENT.md` Abschnitt 21)
11. Fix der leeren Kategorie (#32), Verhaltensänderung, eigener
    Commit: ein Schlüssel für fehlende Werte beim Vergleichen (Selection,
    Filter, Gruppen im Backend), eine Anzeige über alle Charttypen

Kleine Funde nur mitnehmen, wenn die Datei ohnehin angefasst wird:
Funktionsnamen nach den Präfixen aus Abschnitt 21, Props, die an jeder
Aufrufstelle gleich sind, als Default, eine gemeinsame Schwelle für
Klick und Drag, überflüssige Exporte, Glossar-Einträge, der
Health-Endpunkt als Ausnahme in `ARCHITECTURE.md`.

Funde während des Slices (Regel oben, „Fundliste“):

| Fund                                                                                                                                                                                                                                                                                                                                                                 | Ort                                                                                                                                                                                                                        | Vorschlag                                                                                                                                                                                                                                                                                                | Teil                | Stand                                |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ------------------------------------ |
| `NumberInput` und `ScrubbableNumber` haben beide Entwurf bis Enter/Blur und Begrenzen auf min/max                                                                                                                                                                                                                                                                    | `shared/ui/primitives/NumberInput.tsx`, `controls/NumberControl.tsx`                                                                                                                                                       | `NumberControl` = `Button` mit `useScrub` + `NumberInput`; Regeln in `inputDraft.ts`                                                                                                                                                                                                                     | 5                   | erledigt (Schritt 5.4)               |
| 10 von 13 Klassen an `Button` schalten seine Pillen-Fläche (Hintergrund, Rahmen, Hover) per CSS wieder aus                                                                                                                                                                                                                                                           | `color-swatch-swatch`, `select-control-button`, `options-menu-item`, `segmented-control-option`, `position-grid-cell`, `check-list-item`, `scrubbable-number-handle`, `data-filter-clear(-all)`, `calculated-field-button` | `Button` bekommt die Fläche `ghost`; die Überschreib-Regeln entfallen. Swatch folgt in Schritt 4; `data-filter-clear-all` und `calculated-field-button` bleiben, weil sie beim Hover die volle Fläche zeigen                                                                                             | 5                   | erledigt                             |
| `OptionContent` (Anzeige) importiert den Typ `OptionItem` aus `Menu` (Primitive); auch Fachdateien hängen an der UI-Komponente                                                                                                                                                                                                                                       | `shared/ui/display/OptionLabel.tsx`, `shared/ui/primitives/SelectMenu.tsx`                                                                                                                                                 | `OptionItem` in eigener Typdatei `shared/optionItem.ts`; Familien `Option…` (eine Option) und `Select…` (Auswahl)                                                                                                                                                                                        | 5                   | erledigt (Schritt 6)                 |
| Escape im `NumberControl` übernimmt den getippten Wert doch: das Verlassen danach liest noch den alten Entwurf                                                                                                                                                                                                                                                       | `shared/ui/controls/NumberControl.tsx`                                                                                                                                                                                     | `NumberControl` nutzt `NumberInput` (`Input` im Modus „übernehmen“), Escape setzt vor dem Verlassen eine Marke                                                                                                                                                                                           | 5                   | erledigt (Schritt 5.4)               |
| Primitives und Controls lesen Farben, Radius und Schrift direkt aus den App-Tokens (`--color-*`, `--radius-*`, `--font-size-*`, rund 85 Stellen); überschreibbar sind nur `--control-border-color`, `--control-font-size` und `--control-width`                                                                                                                      | `shared/ui/primitives/*.css`, `shared/ui/controls/*.css`                                                                                                                                                                   | je Baustein `--control-*`-Variablen mit App-Token als Fallback (`ARCHITECTURE.md`, „Bausteine im Stil des Rahmens“)                                                                                                                                                                                      | Table-Objekt        | offen                                |
| `Popover` hat immer die App-Fläche (`glass glass-thick`), `Chip` den App-Glanz (`--glass-highlight`)                                                                                                                                                                                                                                                                 | `shared/ui/primitives/Popover.tsx`, `Chip.css`                                                                                                                                                                             | Fläche über eine überschreibbare Variable, damit ein Dropdown im Table-Objekt im Stil des Dashboards aufgeht                                                                                                                                                                                             | Table-Objekt        | offen                                |
| Zustände nutzen fest den App-Akzent (`--color-accent`, `--shadow-accent`, 16 Stellen), z. B. Fokus von Feldern                                                                                                                                                                                                                                                       | `shared/ui/primitives/*.css`, `shared/ui/controls/*.css`                                                                                                                                                                   | Akzent über eine Variable; auf dem Canvas entscheiden, ob der Akzent des Dashboards gilt                                                                                                                                                                                                                 | Table-Objekt        | offen                                |
| Fester Radius `3px` statt Token                                                                                                                                                                                                                                                                                                                                      | `shared/ui/controls/PositionGrid.css:48`                                                                                                                                                                                   | Plot-Zelle des Positionsrasters nutzt `--radius-xs`                                                                                                                                                                                                                                                      | Table-Objekt        | erledigt (Schritt 8.2)               |
| `AxisTitleGroup` und `TitleElement` bearbeiten beide Text und Textstil eines Titels, verschieden aufgebaut (O4)                                                                                                                                                                                                                                                      | `charts/format/AxisTitleGroup.tsx`, `objects/TitleElement.tsx`                                                                                                                                                             | `TitleGroup` als Variante von `TextGroup` für Achse, Farbskala und Objekt; Optik-Commit mit neuen Referenzbildern                                                                                                                                                                                        | 5                   | erledigt (Optik-Commit `TitleGroup`) |
| Interaktionen heißen in der Spec `enabled` (seit dem Lösch-Scan nur noch der Tooltip), Teile der Optik `visible`; `getVisibility` passt deshalb nur auf die Optik                                                                                                                                                                                                    | `charts/types.ts` (`ChartInteractionSpec`)                                                                                                                                                                                 | vor der Persistenz entscheiden: bewusst so lassen (Verhalten statt Sichtbarkeit) oder angleichen                                                                                                                                                                                                         | 9                   | offen                                |
| `--indent-nested` rückt nur noch den Hinweis „No matching fields“ ein, die Feldgruppen darüber nicht mehr (seit Section → Group)                                                                                                                                                                                                                                     | `datasets/FieldList.css`, `styles/tokens.css`                                                                                                                                                                              | Einrückung und Token entfernen                                                                                                                                                                                                                                                                           | 4                   | erledigt                             |
| Marks haben genau einen `Effect` (mit `{ kind: 'none' }`), Flächen eine Liste `SurfaceEffect[]`; die Oberfläche ist seit Teil 4 eine (`EffectsGroup`), das Modell noch zwei                                                                                                                                                                                          | `shared/effect.ts`, `charts/types.ts`                                                                                                                                                                                      | ein Typ `Effect` mit allen Arten; Marks speichern `effects: Effect[]` (höchstens einer), `none` entfällt                                                                                                                                                                                                 | 9                   | offen                                |
| `FieldList` und `DatasetProfileView` bauen dieselben einklappbaren Feldgruppen (Icon, Zahl, `defaultOpen`); `npm run check:copies` meldet die Kopie                                                                                                                                                                                                                  | `datasets/FieldList.tsx`, `datasets/DatasetProfileView.tsx`                                                                                                                                                                | eine gemeinsame `FieldGroup` für eine Feldgruppe                                                                                                                                                                                                                                                         | 10                  | offen                                |
| `RangeControl` und `CheckList` lesen App-Tokens direkt (`--color-accent`, `--shadow-accent`, `--color-surface-default`) und feste Maße (Griff 16px, Zeile 30px)                                                                                                                                                                                                      | `shared/ui/controls/RangeControl.css`, `CheckList.css`                                                                                                                                                                     | wie die übrigen Controls über `--control-*`-Variablen mit App-Token als Fallback; nötig für Filter auf dem Canvas                                                                                                                                                                                        | Table-Objekt        | offen                                |
| `DataTableFilterEditor` trägt die Endung der Bearbeiten-Ebene (`…Editor`), ist aber Inhalt, den der Betrachter bedient; das Popover nutzt nicht den Rahmen `Editor` (eigener Titel)                                                                                                                                                                                  | `table/DataTableFilterEditor.tsx`                                                                                                                                                                                          | Name nach der Domäne, z. B. `DataTableFilter`; mit dem Table-Objekt entscheiden                                                                                                                                                                                                                          | Table-Objekt        | offen                                |
| Vier fast gleiche leise Hinweis-Stile (klein, gedämpfte Farbe); dazu ist `EmptyState` schon drei Zustände in einem: leerer Inhalt (Chart ohne Felder), Fehler (`tone="danger"`) und seit Teil 6 ein Hinweis im `PaintEditor` („Data color“)                                                                                                                          | `table/DataTable.css` (`data-filter-note`, `data-table-hint`), `datasets/StatTile.css` (`stat-tile-hint`), `objects/ObjectDropOverlay.css` (`object-drop-slot-hint`), `shared/ui/display/EmptyState.tsx`                   | ein Zustands-Baustein in `display/` mit gleichem Markup und Arten `empty`, `info` (Hinweis), `error`, nur das CSS je Art verschieden; `EmptyState` geht darin auf, die vier Hinweis-Stile auch, wenn sie dasselbe meinen (C7)                                                                            | 10                  | offen                                |
| `NumberFormatGroup` verschachtelt die Zahlen-Zeilen in `{hasDetails ? (<>…</>) : null}`; die Group liest sich dadurch unruhiger als eine Liste von Rows                                                                                                                                                                                                              | `shared/ui/groups/NumberFormatGroup.tsx`                                                                                                                                                                                   | in der Bewertung am Ende des Slices prüfen, z. B. je Zeile eine eigene Bedingung statt eines Fragments                                                                                                                                                                                                   | 5                   | erledigt (Schritt 14.7)              |
| `SURFACE_CAPABILITIES` liest nur das Format-Panel (`BorderGroup`, `EffectsGroup`); die Renderer (`SurfaceLayers`, `getSurfaceCssText`) halten sich an die Tabelle, ohne sie zu lesen                                                                                                                                                                                 | `shared/surface.ts`, `shared/ui/display/SurfaceLayers.tsx`                                                                                                                                                                 | Renderer lesen die Tabelle mit, z. B. `css` lässt Korn und Verlauf über die Tabelle weg; sonst kann beides auseinanderlaufen                                                                                                                                                                             | 10                  | offen                                |
| Ein Control und zwei Rows importieren einen fachlichen Editor statt nur des leeren Rahmens `Editor`; die Grenzprüfung meldet es seit Schritt 11 (`controls`/`rows` → `containers`)                                                                                                                                                                                   | `shared/ui/controls/ColorControl.tsx` (`ColorEditor`), `rows/EffectRow.tsx` (`EffectEditor`), `rows/PaintRow.tsx` (`PaintEditor`)                                                                                          | entschieden in Teil 6: Rows und Groups setzen fachliche Editoren als Popover-Inhalt ein (eigener Typ `editors` in der Grenzprüfung), Controls nie (§21)                                                                                                                                                  | 10                  | erledigt (Teil 6, 6.7)               |
| `mode: 'full'` an den Elementen der Grenzprüfung ist in `eslint-plugin-boundaries` 7 veraltet; `partialMatch: false` ordnet anders zu (68 statt 55 Meldungen)                                                                                                                                                                                                        | `frontend/eslint.boundaries.config.js`                                                                                                                                                                                     | beim Scharfschalten auf die neue Schreibweise umstellen und die Muster so anpassen, dass dieselben Meldungen bleiben                                                                                                                                                                                     | 10                  | offen                                |
| Elemente lesen und schreiben Teile ihres Werts von Hand: `onChange({ ...value, x })` 60-mal in 20 Dateien, dazu eigene Setter (`setTitle`, `setTicks`, `setBar`, `setSurface` …) in 4 Dateien (C1)                                                                                                                                                                   | `charts/format/ChartFormatPanel.tsx`, `ColorScaleElement.tsx`, `LegendElement.tsx`, `TooltipGroup.tsx` u. a.                                                                                                               | Helfer `createParts` in `shared/ui/groups/`: `<PositionGroup {...part('position')} />`, verschachtelt `createParts(part('surface'))`; `getVisibility` nimmt denselben Teil; Setter entfallen (DEVELOPMENT §21, „Teile mit `createParts`“)                                                                | 5                   | erledigt (Schritt 12)                |
| Gleiches Label an jeder Group: 24 Labels in den Elementen, davon je sechsmal `Legend` und `Container`, fünfmal `Color scale` (C8)                                                                                                                                                                                                                                    | `charts/format/*Element.tsx`, `objects/ContainerElement.tsx`                                                                                                                                                               | Label einmal je Element in `createParts`, jeder Teil bringt es mit; eigenes `label` nur, wo es abweicht (z. B. `Legend text`); kein Context, damit man am Element sieht, woher es kommt                                                                                                                  | 5                   | erledigt (Schritt 12)                |
| `ColorScaleElement` rechnet in `createSizeBox` Länge und Dicke je nach Seite in W \| H um, im Element (C4); die Spec bleibt, damit die Skala beim Umsetzen ihre Form behält                                                                                                                                                                                          | `charts/format/colorScaleBox.ts`                                                                                                                                                                                           | Drehung als reine Funktionen `toBoxSize` und `toSideSize` mit Vitest-Test, `createSizeBox` setzt sie zusammen; das Element ruft sie nur auf                                                                                                                                                              | 5                   | erledigt (Schritt 12)                |
| Objektrahmen: eine Quelle (`ObjectBase`), aber `object.layout` (`x`, `y`, `width`, `height`) gehört im Panel zu zwei Groups (Position X \| Y, Layout W \| H), `object.container.layout` (Padding) heißt ebenfalls `layout`; Rahmen zurück über `onLayoutChange`, Container über `onChange`, `ContainerElement` klebt beides zu `box` (`LayoutBox`) zusammen (C2, C3) | `objects/types.ts`, `objects/ContainerElement.tsx`, `shared/ui/rows/BoxRow.tsx`                                                                                                                                            | Spec wie das Panel: `container.position` (`x`, `y`) und `container.layout` (`width`, `height`, `padding`), je ein Teil über `createParts`; Grenzen aus `getPlaceBounds`, Mindestgröße aus dem Bauplan; ein Weg zurück über `object/updateContainer`; `BoxRow` entfällt, beide Groups nutzen Feldtabellen | 8                   | erledigt (Teil 8, Schritt 2)         |
| „Layout“ meint bei den Achsen-Labels etwas anderes: eigene Untergruppe mit Tick-Anzahl und Neigung, keine `LayoutGroup`; sonst heißt Layout Größe und Abstand (C2)                                                                                                                                                                                                   | `charts/format/AxisLabelsGroup.tsx`                                                                                                                                                                                        | anderer Name oder Zeilen in die Labels-Group ziehen; Sichtänderung, bewusst entscheiden                                                                                                                                                                                                                  | 8 oder Design-Slice | offen                                |
| `TitleGroup` bekommt fast immer ein Label der Form „… title“ (`X axis title`, `Color scale title`), das der Aufrufer überschreibt                                                                                                                                                                                                                                    | `shared/ui/groups/TitleGroup.tsx`, `ChartFormatPanel.tsx`, `ColorScaleElement.tsx`, `objects/TitleElement.tsx`                                                                                                             | bleibt ausdrücklich: abgeleitet bräuchte das Objekt einen Sonderfall („Title title“), `label=` liest sich klarer                                                                                                                                                                                         | 5 (Scan)            | verworfen (Scan)                     |
| Die Farbskala gibt `LayoutGroup` `box` und `label` statt eines Teils, weil W \| H umgerechnet wird                                                                                                                                                                                                                                                                   | `charts/format/ColorScaleElement.tsx`, `colorScaleBox.ts`                                                                                                                                                                  | mit dem Objektrahmen: `LayoutGroup` nimmt einen Teil `layout`, die Farbskala liefert ihn aus `createSizeLayout` (`colorScaleSize.ts`)                                                                                                                                                                    | 8                   | erledigt (Teil 8, Schritt 2)         |
| Das Zahlenformat des Tooltips liegt beim Verhalten (`interaction.tooltip`), seine Optik bei `appearance.tooltip`; das Element braucht dafür zwei `createParts`                                                                                                                                                                                                       | `charts/types.ts`, `charts/format/TooltipGroup.tsx`                                                                                                                                                                        | im Spec-Scan prüfen, ob das Zahlenformat zur Optik gehört                                                                                                                                                                                                                                                | 9                   | offen                                |
| `CardValueElement` rendert die Group „Function“ selbst; ein Element listet nur Groups                                                                                                                                                                                                                                                                                | `cards/CardValueElement.tsx`                                                                                                                                                                                               | bleibt: eine einzeilige Group, die nur ein Element braucht, darf darin stehen (Regel in `DEVELOPMENT.md` §21)                                                                                                                                                                                            | 5 (Scan)            | erledigt (Scan, nur Regel)           |
| `ChartFormatPanel` berechnet für die X-Achse `dateAxis` (Grain, ob X ein Datum ist) direkt im JSX (C4)                                                                                                                                                                                                                                                               | `charts/format/ChartFormatPanel.tsx`                                                                                                                                                                                       | `AxisElement` mit den Groups der Achse; `getDateAxis` als reine Funktion mit Test neben `getEffectiveTimeGrain`; `getElementVisibility` fasst Legende, Titel und Achsen in einem Fall zusammen                                                                                                           | 5 (Scan)            | erledigt (Schritt 14.5)              |
| `TooltipGroup` benennt seine zwei Teile anders als die Elemente: `appearance`/`onAppearanceChange` und `value`/`onChange` (Interaktion), während `AxisElement` und `LegendElement` `value` für die Optik und ein Prop `{ value, onChange }` für die Interaktion nehmen                                                                                               | `charts/format/TooltipGroup.tsx`                                                                                                                                                                                           | an die Elemente angleichen, wenn der Tooltip ein eigenes Element wird                                                                                                                                                                                                                                    | 9                   | offen                                |
| Smoke wackelt an drei Stellen: „card with a field“ (hell, der Feld-Chip `revenue` noch im Zustand des Ziehens), Paint-Editor (dunkel, Popover nie ruhig) und einmal das linke Panel beim Update (ohne Rinne, 2 px tiefer)                                                                                                                                            | `frontend/smoke/fixtures.ts`, `frontend/playwright.config.ts`                                                                                                                                                              | `dropField` wartet das Ende der Drop-Animation ab; `retries: 1` meldet einzelne unruhige Aufnahmen als „flaky“; nach einem Update einmal normal laufen lassen (`DEVELOPMENT.md`). Popover und Panel nicht sicher erklärt: tauchen sie oft auf, Ursache suchen (Lage von Floating UI)                     | 5 (Optik-Runde)     | erledigt (Schritt 14.3)              |
| Mittig oder rechts ausgerichtete Legende mit Überlauf „Scroll“ schneidet ihre ersten Einträge ab und lässt sie nicht erreichen (`justify-content: center` ragt zu beiden Seiten über, gescrollt wird nur nach rechts)                                                                                                                                                | `charts/ChartLegend.tsx` (`ROW_ALIGNMENTS`)                                                                                                                                                                                | `safe center` und `safe flex-end`: läuft die Zeile über, beginnt sie am Anfang                                                                                                                                                                                                                           | 5 (Optik-Runde)     | erledigt (Schritt 14.1)              |
| Das Paket `@dnd-kit/sortable` steht in `package.json`, wird aber nirgends importiert (knip)                                                                                                                                                                                                                                                                          | `frontend/package.json`                                                                                                                                                                                                    | entfernen (`npm uninstall`)                                                                                                                                                                                                                                                                              | 10                  | erledigt (Teil 8, Lösch-Scan)        |
| Teil 5 exportiert Typen, die nur ihre Datei nutzt: `ButtonKind`, `InputMode`, `FormatElementSelect` (knip)                                                                                                                                                                                                                                                           | `shared/ui/primitives/Button.tsx`, `Input.tsx`, `containers/FormatPanel.tsx`                                                                                                                                               | Export entfernen, wenn knip in Teil 10 scharf wird                                                                                                                                                                                                                                                       | 10                  | erledigt (Teil 8, Lösch-Scan)        |
| `openapi-typescript` 7.13 verlangt TypeScript `^5`; das Projekt nutzt 6, darum ein Eintrag unter `overrides` (erzeugte Datei mit TS 6 geprüft: identisch)                                                                                                                                                                                                            | `frontend/package.json`                                                                                                                                                                                                    | Override entfernen, sobald eine Version TypeScript 6 unterstützt                                                                                                                                                                                                                                         | 10                  | offen                                |
| Charttypen, Encodings und Aggregationen stehen für Ask Cevyn zweimal: als Frontend-Modell (`ChartType`, `ChartEncoding`, `Aggregation`) und als Tool-Schema im Backend (`ai/models.py`); seit Teil 7 erscheinen beide im erzeugten Schema                                                                                                                            | `backend/app/ai/models.py`, `frontend/src/charts/types.ts`                                                                                                                                                                 | eine Quelle festlegen: das Tool-Schema aus den Regeln des Frontends (`chart_rules`) oder das Frontend-Modell aus dem Schema                                                                                                                                                                              | Ask Cevyn (3.22)    | offen                                |
| Control fehlt: Felder, die wirken, aber kein Control haben: Achse `min`/`max`, `tooltip.delay`, Legende `symbol`, `overflow`, `itemWidth`, `itemHeight` und `inactiveColor` (Lösch-Scan; die Spec darf dem Panel voraus sein, aber kein Feld ohne Wirkung haben)                                                                                                     | `charts/types.ts`, `ChartLegend.tsx`, `createAxesOptions.ts`, `createTooltipOption.ts`                                                                                                                                     | je Feld ein Control (Min und Max der Achsen mit 3.17) oder eine Konstante statt des Felds (I6)                                                                                                                                                                                                           | 9                   | offen                                |

Bestandsaufnahme Position und Layout (Eingabe für Teil 8):

| Group      | Wo                         | Zeilen                               | Daten                                |
| ---------- | -------------------------- | ------------------------------------ | ------------------------------------ |
| Position   | Objektrahmen (Chart, Card) | X \| Y in Rasterzellen               | `box` aus `object.layout`            |
| Position   | Legende                    | Details mit Raster, 8 Plätze         | `value`                              |
| Position   | Farbskala                  | Details mit Raster, 4 Seiten         | `value`                              |
| Position   | Data Labels                | Segmente, Seiten je Mark (`sides`)   | `value`                              |
| Layout     | Objektrahmen               | W \| H, darunter Padding             | `box` und `value` (`container`)      |
| Layout     | Farbskala                  | W \| H                               | `box`, umgerechnet (`createSizeBox`) |
| Layout     | Legende, Tooltip           | Gap \| Padding                       | `value`                              |
| Layout     | Dashboard                  | Gap                                  | `value`                              |
| („Layout“) | Achsen-Labels              | Tick-Anzahl \| Neigung (Untergruppe) | eigene `Group`, keine `LayoutGroup`  |

Nicht in diesem Slice: das Öffnen des Fill-Editors ausdrücklich steuern;
Rechenlogik aus `ChartColorScale` und `EncodingsWidget` ziehen; CSS
direkt in den Komponenten laden statt über `index.css`; Mark-Profile;
das Zahlenformat des Tooltips (→ Tooltip-Felder); JSDoc für alle
Funktionen; `dashboardStyle/` aufteilen.

### 3.15 Design-Richtlinien und Optik-Audit (geplant)

Direkt nach dem Refactoring (3.14). Ziel: Cevyn wirkt hochwertig und
eigen statt generisch, und der Inhalt bekommt den Platz. Im Vergleich
mit Power BI wirkt das Format-Panel bereits hochwertiger; der Canvas
dagegen ist weniger dicht: verschachtelte Rahmen, feste Ränder um den
Plot, große Schrift und starke Rundung lassen kleinen Charts wenig
Fläche.

Arbeitsweise:

- Planung vorab mit einer Panel-Werkbank (Artefakt); die Vorgabe für
  das Format-Panel kommt von dort
- Richtlinien je Ebene in `DESIGN_SYSTEM.md` mit Skizzen, danach Prüfung
  anhand der Smoke-Screenshots und `docs/design-findings.md` (Funde mit
  Stand „verschoben (Design-Slice)“); Fixe bevorzugt in den Basen
- Messen vorher und nachher: Anteil des Canvas am Fenster und Anteil
  des Plots an einem kleinen Chart (z. B. 320 × 200 px)
- Reihenfolge der Abschnitte: Grundlagen, Canvas, Format-Panel. Die
  Grundlagen zuerst, weil Canvas und Format-Panel sie nur anwenden;
  Canvas und Format-Panel hängen kaum voneinander ab

#### Grundlagen

Was für die ganze App gilt, als Tokens in `styles/tokens.css` und mit
Beschreibung in `DESIGN_SYSTEM.md`:

- Regel: Oberfläche drumherum weich (Panels, Popovers, Controls: Rundung,
  großzügig), Inhalt sachlich und dicht (Canvas, Charts, Cards: wenig
  Rundung, kein Standard-Schatten, kleine Abstände)
- Schrift: eine Skala mit fester Rolle je Stufe (z. B. 10 / 11 / 12 /
  14 px), getrennt nach Oberfläche und Inhalt (Achsen-Label, Achsentitel,
  Legende, Data Labels, Objekttitel); heute stehen 12, 13 und 14 px als
  Zahlen in den Defaults (`createChartInstance.ts`, `objects/object.ts`)
- Rundung: eine Skala; Controls und Popovers wie heute, Objekte 6 bis
  8 px, Canvas und Seite ohne; heute 24 px für App, Panels, Seite und
  Objekte (`--radius-lg`, `borderRadius: 24` in `objects/object.ts`,
  18 in `resolveStyle.ts`)
- Abstände: die vorhandene Skala prüfen; je eine Stufe für Innenrand der
  Seite, Abstand zwischen Kacheln und Innenrand der Objekte
- Flächentöne: drei Töne für Panels, Arbeitsfläche und Seite, in Hell
  und Dunkel; Editor und Inhalt trennen sich über den Ton und eine
  1-px-Linie statt über Rahmen (wie in Figma und Power BI)
- Werte im Code nur über Tokens, keine Zahlen für Rundung und Schrift in
  Defaults und CSS
- Titel der Groups in normaler Schreibweise („Text“, „Layout“) statt
  Großbuchstaben mit Laufweite; Hierarchie über Gewicht und Größe
- Geschmacks-Prüfung gegen den generischen Look, je Merkmal entscheiden:
  Großbuchstaben mit Laufweite (3 Stellen `uppercase`, 5 mit
  `letter-spacing`), schimmernder Hintergrund (`--background-ambient`),
  Glas-Effekt (12 Stellen `backdrop-filter`, nur für Schwebendes
  behalten), Rundung und Schatten auf allem (Schatten nur für
  Schwebendes, sonst 1-px-Linie), Funkel-Icon `Sparkles` für Ask Cevyn
  (eigenes Zeichen)

#### Canvas

- Toolbar je Ansicht: Die TopBar bleibt global (Branding, Navigation,
  Theme). Darunter eine Toolbar der Ansicht, für das Dashboard über die
  ganze Breite: Dokumentname, Undo/Redo, Platz für „＋ Einfügen“ (3.16),
  Panels ein/aus. Die Kopfzeile des Canvas entfällt; die
  Tabellenansicht kann später an derselben Stelle eine eigene Toolbar
  bekommen. Die Navigation Rail wird dabei mitgeprüft
- Dokumentname in die Toolbar; die reservierte Titelzeile über dem
  Raster (`dashboard-title` in `CanvasPanel.tsx`) entfällt, Objekte
  lassen sich bis ganz oben platzieren. Der sichtbare Titel kommt später
  als Textobjekt (3.21)
- Canvas füllt den Raum zwischen den Panels ohne eigene Rundung und
  Rand; heute liegen sechs Kästen zwischen Fensterrand und Chart (Rand
  der App, Arbeitsbereich, Canvas-Panel, Seite, Titelzeile, Objekt)
- Seite bei Größe „Auto“ ohne Rahmen, Rundung und Schatten, mit kleinem
  Innenrand; eine Kante und ein leichter Schatten erst bei fester
  Seitengröße (3.21), zentriert auf der Arbeitsfläche wie ein Frame in
  Figma. Der Innenrand richtet sich nicht mehr nach dem Schatten der
  Objekte (heute in `CanvasPanel.css`)
- Objekte: 6 bis 8 px Rundung, kein Standard-Schatten, Abstand zwischen
  Kacheln gleich dem Innenrand der Seite; weiche Optik bleibt über
  Dashboard-Styles wählbar
- Ränder des Plots nach Bedarf statt fest: heute 28 / 32 / 48 / 64 px
  (oben, rechts, unten, links) mit `containLabel: false` in
  `createGridOption.ts`; ein Chart von 320 × 200 px hat so 43 % Plot,
  mit gemessenen Rändern rund 70 %. Ränder aus den tatsächlichen
  Beschriftungen (ECharts `containLabel` bzw. `outerBounds`) plus ein
  kleiner Abstand; HTML-Teile wie die Legende richten sich weiter nach
  `getPlotInsets`
- Schrift auf dem Canvas nach der Skala der Grundlagen, Defaults und
  Style-Rezepte angepasst
- Referenz für die Dichte: ein schnell gebautes Dashboard in Power BI
  Desktop (Card, Scatter, Line, Bar, Donut auf einer Seite): Kacheln ohne
  Rundung, Rahmen und Schatten, fast Kante an Kante; Titel etwa 11 bis
  12 px, Achsen etwa 9 bis 10 px, gedämpft; der Plot füllt fast die
  ganze Kachel

#### Format-Panel

- Labels und Tooltip werden eigene Elemente in der Auswahl oben im
  Format-Panel (wie Legende und Achse); bei Marks bleibt je eine
  kompakte Gruppe mit Auge und einem Icon, das zum Element wechselt
- Untergruppen entfallen ganz (Regel in `DEVELOPMENT.md` Abschnitt 21
  und Context in `Group`)
- Scrollen zur Gruppe beim Klick entfällt; der Klick wählt weiter das
  Element aus
- Zeilen möglichst als Paar: Seit Teil 5 ist ein Control allein von
  selbst breit (keine halben Zeilen); Zielbild ist ein Paar in fast
  jeder Zeile. Zuerst eine Bestandsaufnahme aller Zeilen mit einem
  Control, dann je Fall entscheiden: wo das zweite Control fehlt,
  bekommt die Spec ein semantisch passendes Feld (z. B. Glow der Marks
  mit nur „Intensity“)
- Schriftauswahl (`fontFamily`) und Deckkraft für Text zusammen, damit
  die `TextStyleGroup` in einem Schritt ihren Endaufbau bekommt:
  [Schrift][Ausrichtung], [Schnitt][Größe], [Farbe][Deckkraft]. Einzeln
  eingeführt hätte die Ausrichtung bei Titeln keinen Partner. Die
  Textfarbe nutzt dann die `PaintRow` aus Teil 6 (nur Solid)
- Ausrichtung (`textAlign` im `TextStyle`) auch für Wert und
  Auswahl-Label der Card, damit ihr Inhalt mittig oder rechtsbündig
  stehen kann; dabei prüfen, ob der Titel der Farbskala sie ebenfalls
  braucht. Texte, die ECharts setzt (Legende, Achsen, Data Labels),
  bekommen keine
- Aktionsspalte einheitlich für ein oder zwei Icons festlegen
- verschobene Optik-Funde: Farbe und Deckkraft in einem Feld (O15),
  Icons eine Stufe kleiner (O16), Filter-Popover (O5)

Nicht in diesem Slice: das Build Panel (eigener Slice 3.16 direkt
danach, weil Funktionen verschoben werden) und die Datenansicht
(3.20). Für die Datenansicht gelten hier nur die Grundlagen.

### 3.16 Build Panel neu ordnen und Ebenen-Baum (geplant)

Das Build Panel mischt heute drei Aufgaben in einer langen Spalte:
Hinzufügen (Charttypen, Card), Daten (Dataset, Felder) und den
ausgewählten Chart (Chart data, ganz unten). Direkt nach dem
Design-Slice (3.15), dessen Toolbar es nutzt, und vor dem Table-Objekt
(3.18), das hier seinen Platz zum Einfügen bekommt. Eigener Slice statt
Teil von 3.15, weil Funktionen zwischen den Panels wandern.

- nach Aufgabe ordnen, wie in Power BI und Looker Studio:
  - Hinzufügen in die Toolbar der Arbeitsfläche (aus 3.15): „＋ Einfügen“
    als Popover mit Charttypen, Card, Table, später Text, mit Suche
  - links die Daten: Dataset als Auswahl oben, Felder als schlanke
    Zeilen mit Typ-Icon statt umrandeter Pillen; Ziehen bleibt
  - „Chart data“ ins rechte Panel als Tab „Daten“ neben „Format“: die
    Encodings als Felder, in die man ziehen kann, dazu Grain, Sort und
    Show; das Limit von Top N als Eingabe statt nur als Vorlagen
  - die Card genauso: Feld und Aggregation im Tab „Daten“ (heute sitzt
    die Aggregation im Element „Value“ des Format-Panels), die Optik des
    Werts bleibt im Format-Panel; damit entsteht `cards/data/`
- Ebenen-Baum als Tab im linken Panel, eine reine Ansicht über das
  bestehende Modell:
  - Dashboard › Objekte › ihre Teile (z. B. Chart › Title, Marks, X
    Axis, Y Axis, Legend)
  - Charts verhalten sich wie Komponenten in Figma: Teile sichtbar und
    formatierbar, die Struktur fest
  - Klick wählt aus wie ein Klick auf die Region, das Auge blendet aus,
    Doppelklick benennt um
- linkes Panel mit Tabs: Daten, Ebenen, Ask. Die heutige Eingabe von
  Ask Cevyn zieht als Tab „Ask“ ein, so wie sie jetzt funktioniert, nur
  ohne Verlauf; die Leiste unten auf der Arbeitsfläche (`AskCevynBar`)
  entfällt. Den Verlauf bringt 3.22, ohne dass sich der Ort noch einmal
  ändert

### 3.17 Daten für Format-Panel und Canvas (geplant)

Das Format-Panel sieht heute nur die Spec; Daten lädt und rechnet nur der
Canvas (`EChartCanvas`: `useChartQuery`, `usePointsQuery`,
`getColorScaleRange`). Viele kommende Funktionen brauchen im Panel
abgeleitete Werte der echten Daten, nie die Rohdaten selbst:

- ein Hook je Objekt (z. B. `useChartData`, später allgemein für Card
  und Table), den Canvas und Panel gleichermaßen nutzen, über einen
  geteilten Cache ohne doppelte Requests; `shared/useQuery` hat heute
  keinen. Eigener kleiner Cache oder TanStack Query wird am Slice-Start
  entschieden
- abgeleitete Werte als reine Funktionen mit Test, wie heute
  `getColorScaleRange`: Bereiche, Kategorien, Statistiken
- erster Nutzer: Min und Max der Farbskala (und später der Achsen)
  zeigen „Auto · 1,2 Mio.“, Ziehen und Pfeile starten beim
  tatsächlichen Wert, die Schrittweite folgt der Spanne
  (`NumberControl` mit `autoValue`); aus Teil 6 von 3.14
- danach möglich: Farbe je Kategorie (#46), Legende pro Eintrag
  (umbenennen, ausblenden, sortieren), manuelle Reihenfolge von
  Kategorien, Vorschau von Zahlen- und Datumsformat am echten Wert,
  Vorschläge (Mitte bei 0 für Werte über 0 hinweg, Hinweis bei mehr
  Kategorien als Farben, logarithmische Skala bei Ausreißern,
  Durchschnitt als Referenzlinie), Schwellen für Card und Table, Werte
  für Ask Cevyn

### 3.18 Table-Objekt (geplant)

Dritter Objekttyp neben Chart und Card, auf Basis von `DataTable` und
`table-query`:

- die Vorbereitung (gemeinsames Query-Vokabular in `queries/`, Bauplan
  je Objektart, CSS-Trennung von Frame und Content) erledigt das
  Refactoring (3.14)
- Randwerte des Tabellenfilters (`StepRange`) als reiner Helper mit Test
  (aus der Inventur des Refactorings)
- `TableInstance` in `ObjectInstance`, Registry-Eintrag in
  `objectDefinitions`, Picker-Gruppe „Cards & Table“
- Format über die Bausteine: Kopfzeile (`TextStyle`, `Fill`), Zellen
  (`TextStyle`, `NumberFormat`, `DateFormat`), Zeilen- und Spaltenlinien
  (`StrokeStyle`), Zebra-Streifen (`Fill`), Container wie bei Chart und
  Card
- zu klären: welche Spalten die Table zeigt (alle, Auswahl per Drop),
  und ob sie wie die Card der Selection folgt

### 3.19 Tooltip-Felder (geplant)

Direkt nach dem Table-Objekt:

- frei wählbare Zusatzfelder im Tooltip (wie in Power BI), z. B.
  `customers` im Scatter von revenue und profit
- das ungenutzte Feld `interaction.tooltip.fields: string[]` entfiel im
  Lösch-Scan (3.14, Teil 8); für aggregierte Charts braucht jedes Feld
  eine Aggregation, daher neu als `{ field, aggregation }[]`
- Scatter: Felder zusätzlich in der `points-query`; Bar, Line, Pie:
  `chart-query` liefert pro Gruppe zusätzliche aggregierte Werte
- Bedienung über dieselbe Feldliste wie die Spaltenauswahl der Table
  (Felder ziehen, sortieren, entfernen, Aggregation)
- dieselbe Feldwahl bestimmt auch den Inhalt der Datenlabels (heute fest
  Wert bzw. Anteil), z. B. Kategorie oder ein weiteres Feld

### 3.20 Datenansicht neu gestalten (geplant)

Die Ansicht mit Tabelle und Profiling (Navigation Rail, Tab neben dem
Dashboard) ist bisher weder geplant noch an die neue Optik angepasst.
Nach dem Table-Objekt (3.18), damit beide dieselbe Tabellen-Komponente
nutzen statt zwei Tabellen, die später angeglichen werden müssten:

- Tabelle der Datenansicht auf die Komponente des Table-Objekts
  umstellen
- Profiling (Kacheln, Feldgruppen) nach den Grundlagen aus 3.15
- eigene Toolbar der Ansicht an der Stelle der Dashboard-Toolbar (3.15),
  z. B. für Filter und Export
- Umfang am Slice-Start mit Skizzen festlegen

### 3.21 Dashboard-Einstellungen (geplant)

Im Format-Panel ohne Auswahl (aus 3.9), undo-fähig; als Unterobjekte
der `DashboardSpec` (wie `canvas`), weil sich ihre Form vor der
Persistenz festlegen soll:

- zuerst Textobjekt und Dokumentname, wie in Power BI: Dokumentname und
  sichtbarer Titel trennen sich
  - der Dokumentname (`dashboard.name`) steht seit 3.15 in der Toolbar
    des Dashboards, wie der Dateiname in Figma und Power BI; die
    reservierte Titelzeile über dem Raster ist dort schon entfallen
  - der sichtbare Titel ist ein Textobjekt im Grid: bei neuen Dashboards
    oben über die volle Breite angelegt, verschiebbar, skalierbar,
    löschbar; weitere Textobjekte für Zwischenüberschriften, Erklärtexte
    und Fußnoten
  - ein Textobjekt ist ein Kasten mit Text (Container mit `Surface`,
    `EditableText`, `TextStyle`) und im Kern ein neuer Objekttyp in der
    Registry; eine Card ist fast dasselbe, nur mit Daten
  - direkt danach nutzen Chart- und Card-Titel denselben Baustein,
    eingebettet im Objekt: Sie bewegen und skalieren sich mit ihm (keine
    freie Position), ihr Standardtext kommt aus den Daten, die Fläche ist
    optional und standardmäßig durchsichtig; `ObjectTitleAppearance`
    gilt für Chart und Card zugleich, ohne Fläche bleibt die Optik
    gleich (vorher als Lückenfüller nach 3.10b geplant, verschoben,
    damit der Titel den allgemeinen Baustein nutzt statt einer
    Sonderlösung)
  - vor der Persistenz, weil Dokumentname und Titel ins Dateiformat
    eingehen
- `canvas.background` ist seit 3.5 da (`Fill`, Gruppe Background)
- feste Seitengröße: `pageSize` (`Auto` wie heute oder fest, z. B.
  1280 × 720) als Voraussetzung für Zoom; bei fester Größe steht die
  Seite aus 3.9 zentriert auf der Arbeitsfläche
- `layout.padding` (Innenabstand der Seite; in 3.9 ein fester Wert für
  Titel und Grid)
- `format.locale` statt der Konstante `LOCALE` in `shared/config.ts`;
  heute zeigt Cevyn `1,234.56` auch für deutsches Publikum
- `interaction.crossHighlight`: ob ein Klick auf eine Mark die übrigen
  Objekte filtert
- später: Palette und Schrift als Teil der Dashboard-Styles (3.8)

### 3.22 Ask Cevyn ausbauen (geplant)

Ziel: Ask Cevyn erstellt eigenständig ganze Dashboards und formatiert
sie. Die Architektur bleibt: Claude erzeugt nur Cevyn Actions, das
Frontend prüft sie und wendet sie als ein Undo-Schritt an. Hängt an
3.18 und 3.21, weil die KI nur kann, was es als Action gibt.

- Action-Schema nur noch einmal beschreiben (#30): Frontend-Types bzw.
  Strukturprüfung per Codegen aus dem OpenAPI-Schema des Backends
  (heute doppelt in `backend/app/ai/models.py` und
  `frontend/src/actions/parseCevynActions.ts`)
- neue Actions:
  - `card/create`, später `table/create`
  - Layout über Reihenfolge und Größenklassen (z. B. klein, halb,
    volle Breite); der Code berechnet die Grid-Positionen
  - Formatierung über die Bausteine („Element + Baustein“, z. B.
    `numberFormat` der Y-Achsenbeschriftung), Farben als echte Werte
  - Dashboard-Styles anwenden (3.8) und Dashboard-Einstellungen
  - Verweise innerhalb eines Batches: neue Objekte bekommen einen
    eigenen Namen (`ref`), damit spätere Actions im selben Aufruf sie
    ansprechen können
- Gestaltungsregeln im System-Prompt (z. B. KPI-Cards oben, wenige
  Charts, passender Charttyp je Rolle, kurze Titel)
- kompakter Appearance-Kontext für bestehende Objekte
- Chat mit Verlauf: das Frontend schickt den Verlauf mit, das Backend
  bleibt zustandslos; Fehler des Validators gehen an Claude zurück, das
  sich korrigiert; der Verlauf wird nur angehängt, nie umgeschrieben
- Verlauf im Tab „Ask“ des linken Panels (der Tab entsteht in 3.16,
  dort zunächst ohne Verlauf; die Leiste unten auf der Arbeitsfläche ist
  seitdem entfallen)
- kleines Testset typischer Anfragen mit einfachen Prüfungen, um
  Verschlechterungen bei Prompt-Änderungen zu erkennen; Effort je nach
  Anfrage (ganzes Dashboard höher, kleine Änderungen niedriger)

### 3.23 Unabhängigkeit vom App-Namen (geplant)

Vor der Persistenz, weil der Name in Dateiendung und Dateiformat eingeht:

- Code-Bezeichner beschreiben die Funktion statt der Marke (z. B.
  `CevynAction` → `AssistantAction`, `AskCevynBar`, `useAskCevyn`,
  `run_cevyn_actions`)
- angezeigter Name als Konstante: `APP_NAME` und `ASSISTANT_NAME` in
  `shared/config.ts`, im Backend in einer `app/config.py` (API-Titel,
  System-Prompt)
- Doku, `AGENTS.md` und `README.md` anpassen
- der neue Name selbst ist noch offen

### 3.24 Persistenz (geplant)

- `serializeProject()` / `deserializeProject()` über den Workspace State
- `.cevyn`-Datei (JSON mit Format-Kennung und Version) speichern und
  öffnen; Autosave im Browser
- die Daten selbst: Uploads liegen im Backend nur im Arbeitsspeicher;
  das Projekt bringt sie mit (CSV oder Parquet in der Datei) oder lädt
  sie beim Öffnen neu hoch – zu Beginn des Slices entscheiden
- pro Version eine Migration; beim Laden prüfen wie bei
  `parseCevynActions`
- offene Schulden, die hier fällig werden: Semantic-Role-Overrides in
  den Project State (#29), Scroll- und Fokusverhalten beim Laden (#27,
  #28)

### 3.25 Alpha-Infrastruktur und Vollbild (geplant)

- Docker-Images für Frontend und Backend
- CI mit GitHub Actions: `npm run format`, `npm run build`,
  `npm run lint`, `uv run pytest`
- Betrieb: Empfehlung gehostete Web-App für einen eingeladenen Kreis;
  noch zu entscheiden
- Zugangsschutz (Einladungscode oder Magic Link über einen Anbieter),
  Upload-Limit, Datasets nach einer Zeit aus dem Speicher entfernen,
  Rate-Limit für Ask Cevyn
- Datenschutz-Hinweis für Tester (Daten gehen bei Ask Cevyn an die
  Claude-API)
- Vollbild für die Seite als Command mit Shortcut; Vollbild ist die
  Ansicht zum Analysieren und Präsentieren: Klicks, Brush und Legende
  analysieren nur, ohne Auswahl, Hover-Labels, Format- und
  Bearbeitungsaktionen (wie die Leseansicht in Power BI)

### Nicht im Alpha

- Slicer und dashboard-weite Filter (Abschnitt 4); die Selection
  deckt gemeinsames Filtern für den ersten Eindruck ab

## 4. Nach dem Alpha

### Slicer und Filterebenen (geplant)

Beschlossen:

- ein Objekttyp `slicer`; das Steuerelement (Dropdown, Liste, Range,
  Datum) folgt aus der Semantic Role und ist umschaltbar
- drei getrennte Filterebenen: Slicer (Dashboard), Selection
  (Cross-Highlight), Table-View-Filter (lokal, unverändert)
- die wirksamen Filter eines Objekts berechnet eine reine Funktion in
  der Workspace-Domäne; die Basis-Query trägt die Slicer-Filter, die
  Highlight-Query zusätzlich die Selection
- Slicer untereinander UND, Werte eines Slicers ODER; ein leerer Slicer
  filtert nicht, ein Slicer filtert sich nicht selbst
- der Slicer-Wert ist nicht undo-fähig (wie `selection`) und wird mit dem
  Projekt gespeichert; im MVP gilt ein Slicer für das ganze Dashboard
- Backend: ein gemeinsames Filtervokabular inklusive `date_range` für
  alle Queries, Filter auch für die Points Query; gemeinsame
  Filter-Controls mit der Table prüfen (`DataTableFilterForm`)

Ideen: Scope pro Slicer, kaskadierende Slicer-Optionen,
dashboard-weiter Filterbereich, Cross Filtering als Modus.

### Bearbeitung am Objekt (Rest)

- Encodings im Build Panel über ein X entfernen (wie in Power BI)
- eine gemeinsame „X Axis“ mit allen Gruppen statt der getrennten
  Elemente „X Axis“ und „X Axis Labels“; der Klick auf eine Region
  öffnet das Element und springt zur passenden Gruppe (Idee)
- Direct Manipulation von Elementen über ihre Regionen (z. B. Legende
  frei verschieben)

### Visualisierung

- Picker für viele Charttypen: Schnellauswahl in der Section „Charts“,
  „More“ als Popover mit Suche und Kategorien nach Zweck; Empfehlungen
  passend zu den gewählten Feldern (Idee)
- weitere Charttypen und Varianten als Issues: Stacked Bar (#13),
  Horizontal (#14), Stacked Area (#15), Heatmap (#16), Histogramm
  (#17), Kombi-Chart (#18); danach bei Bedarf Boxplot,
  Treemap, Sankey, Radar, Maps
- Drill-down, Referenzlinien, Mehrfachauswahl (#39), Range-Selection für Line
  und Bar
- Datum: Drill-down baut auf dem Zeitraster auf; später relative Daten
  („vor 3 Tagen“), Geschäftsjahre, eine Zeitzonen-Einstellung, Beispiele
  aus den echten Daten im DateFormat-Select, Datumsformat für Pie und
  Donut (#60)
- kleine Anteile bei Pie und Donut als „Other“ zusammenfassen (Idee)

### Canvas und Dashboard-Objekte

- Layout-Container wie Auto Layout in Figma, Container in Power Apps und
  Tableau: ein Container-Objekt im Grid, das seine Kinder horizontal
  oder vertikal anordnet (Gap, Padding, Ausrichtung, füllen oder an den
  Inhalt anpassen); für KPI-Leisten, Filterleisten, später Slicer neben
  einem Chart; der Ebenen-Baum aus 3.16 zeigt die Verschachtelung; das
  Grid bleibt, später kann die Seite selbst zum Container werden;
  vorbereitet im Refactoring (3.14: Objekte an einer Stelle durchlaufen)
  und in der Persistenz (3.24: Version und Migration von der flachen
  Liste zum Baum)
- Text-, Bild- und Vergleichs-Objekte; Textfelder als frei verschiebbare
  Kästen mit eigener Größe (Kasten-Modell, `ARCHITECTURE.md`)
- Kollisionsauflösung, Smart Guides, Gruppen, Mehrfachauswahl,
  Layers Panel, Z-Order
- Zoom (braucht `pageSize`, siehe 3.21)

### Daten

- Light Data Operations (Filter, Sort, Group) und Calculated Fields
  (`+ − × ÷`, Felder verbinden), die danach als normale Fields
  erscheinen
- Datenskala bei Bedarf: DuckDB, Parquet, Sampling, Caching – keine
  Migration nur aus Architekturgründen

### Explore und Machine Learning

- Explore: Python erzeugt Candidate Insights, die KI priorisiert und
  erklärt, Cevyn visualisiert über dieselbe Chart Engine
- Forecasts, Cluster und Anomalien als Erweiterung von Visual Analytics,
  kein eigenes ML-Studio

### Share

- Export: PNG, SVG, PDF, CSV, interaktives HTML (Titel und Container
  selbst zusammensetzen, #38)
- Publish: Share Link, veröffentlichte Dashboards
- Collaboration: Accounts, Organisationen, Rechte, Kommentare,
  Versionen; Speichern auf dem Server

## 5. MVP-Definition

Der erste echte Cevyn-MVP soll mindestens folgenden Workflow
ermöglichen:

```text
Upload Dataset
→ Understand Data
→ Review Types and Profile
→ Filter / Aggregate
→ Create Visualizations
→ Create Multiple Visualizations
→ Arrange Dashboard
→ Use Shared Filters and Selection
→ Save Project
→ Reopen Project
```

Das Ziel ist nicht maximale Feature-Anzahl, sondern ein vollständiger,
verständlicher und wiederholbarer Visual-Analytics-Workflow.

## 6. Erreicht

Kurzfassung der abgeschlossenen Slices; Details in `ARCHITECTURE.md`,
`DESIGN_SYSTEM.md` und der Git-Historie.

Daten

- CSV-Upload, Demo-Dataset im Backend (24.000 Rows), lesbare
  Upload-Fehler (422 statt 500)
- deterministisches `DatasetProfile` mit Physical Types, Semantic Roles,
  Statistiken und Histogrammen; Semantic-Role-Overrides, die Build
  Panel, Charts und Ask Cevyn sofort übernehmen
- Data-Bereich mit Profile (Kennzahl-Kacheln, Field-Kacheln) und Table
  (virtualisiert, Filter, Sortierung, Paging über `table-query`)
- Full Data Access: das Backend rechnet über den ganzen Datensatz
  (`chart-query`, `points-query` mit Sampling, `card-query`)

Visualisierung und Canvas

- Scatter, Line, Bar, Pie und Donut über den ECharts-Adapter mit
  Registry pro Charttyp; Series, Color- und Size-Encodings, Legende,
  kontinuierliche Farbskala
- Multi-Object-Canvas: `ObjectInstance` (Chart, Card) mit Frame und
  Content, Grid-Layout, Move, Resize, Duplicate, Delete, Tastatur
- Cross-Highlighting über eine globale Selection (Klick und Brush), auch
  für Cards mit Selection-Label; der Scatter lädt die Felder einer
  fremden Selection mit, um seine Punkte abzugleichen
- Undo/Redo mit Coalescing, Command-Registry mit Shortcuts und
  Hover-Titeln
- Cards mit Feld per Drop, Aggregation, Zahlenformat

Bearbeitung am Objekt

- Format-Modus: Pinsel oder Enter öffnet das Format-Popover, Regionen
  für Titel, Achsen, Achsenbeschriftungen, Legende, Marks und die freie
  Fläche (Element „Chart“ bzw. „Card“), Hover-Label im Format-Modus
- Tooltip, Datenlabels und Color Scale als Elemente bzw. Gruppen im
  Popover
- Inspector entfernt; Widgets in ihren Domänen; Dashboard-Einstellungen
  (Gap, Background, Animation) im Zahnrad der Canvas-Toolbar
- Format-Popover mit Gruppen statt Sections: alle Gruppen untereinander,
  Element-Schalter im Kopf, Gruppen-Schalter in der Überschrift, kurze
  Zeilen-Labels, feste Reihenfolge je Element (Marks über
  `MARK_GROUP_ORDER`); Color der Marks verweist bei kontinuierlicher
  Farbe auf die Color Scale
- kompakte Controls im Figma-Stil: Zeilen ohne Label mit Icon und
  Einheit im Feld (`ScrubbableNumber` mit `icon`, `unit`, `onAuto`),
  Farbzeile (`PaintControl`, `ColorField`) mit der Datenfarbe der Marks
  samt Palette, Verlauf und Range (⚙), Seltenes hinter ⚙
  (`DetailsPopover`); Auge, ＋/− und Pinsel statt Schaltern, `Toggle`
  und `Slider` entfernt
- Icon-Gruppen mit Icon und Wort über die volle Breite, Optionen mit
  Icons auch in Selects (`OptionContent`, Aggregationen mit Σ, x̄, x̃),
  dichtere Menüs; `PositionGrid` für Legende und Farbskala,
  `RotationDial` als Feld mit Nadel
- Data Labels als eigenes Element mit Positionen je Charttyp
  (`labelPositions`, eigene Icons); Zoom als Toggles Scroll | Slider,
  Legend Interaction als Off | Multiple | Single, Animation mit Easing
  und Duration

- Arbeitsfläche und Seite getrennt: neutrale Arbeitsfläche mit Toolbar
  (Undo, Redo, Pinsel), die Seite trägt den Style, Titel und Grid
  fluchten und scrollen gemeinsam
- Format-Panel rechts statt Popover (`FormatPanel`, ⌘⇧B), folgt der
  Auswahl, ohne Auswahl das Dashboard; Zeilen-Raster `1fr 1fr 24px`
  (`ControlRow` mit `pair`, `single`, `wide`, `action`, `isFull`)
- Ort statt Modus: kein Format-Modus mehr; Klick-Grammatik (Klick,
  ⌘/Ctrl-Klick, Doppelklick) und Hover-Label
- kleine Elemente als Gruppen ihres Elternteils (`formatGroups`):
  Datenlabels und Tooltip in Marks, Achsen-Labels in der Achse,
  Selection in Value
- Gruppen Position und Layout wie in Figma (`PositionControls`,
  `LayoutControls`, `BoxFieldsRow`): Chart und Card mit X | Y und W | H
  in Grid-Zellen, begrenzt wie beim Ziehen und undo-fähig; Richtung von
  Legende und Farbskala folgt aus der Seite

Style-Bausteine und Farben

- `TextStyle`, `StrokeStyle`, `NumberFormat`, `Fill`/`SeriesFill` mit
  je einer `…Controls`-Komponente
- `Effect` mit `EffectControls`: Glow (None/Glow, Intensity) für alle
  Marks in der Serienfarbe; abgeblendete Serien und Punkte leuchten
  nicht, Scatter ab 500 Punkten ohne Glow
- alle Marks mit Fill, Border und Effect (Balken, Scatter-Punkte, erstmals
  eine Appearance für Pie und Donut mit Innenradius); Achsenlinie mit
  `StrokeStyle`; Achsentitel als `title: { text, textStyle }` wie
  überall
- `ColorValue` als feste Farbe, Paletten als `ColorValue[]`; Flächen
  unter Linien in der Serienfarbe
- Paletten stabil erweitert (`getPaletteColor`): ab der sechsten
  Kategorie hellere bzw. dunklere Runden derselben Farben statt
  Wiederholung; vorhandene Kategorien behalten ihre Farbe
- `Layout` mit Position- und Layout-Bausteinen für Container,
  Dashboard, Legende, Farbskala und Datenlabels; Achsentitel mit
  eigenem `visible`
- Line: Points Auto/On/Off, Datenlabels auch ohne Punkte; Scatter:
  flächentreue Größe mit Size range, Labels ohne Überlappung
- neutrale App („grau bis aktiv“): Hover und aktive Controls grau, der
  Akzent nur für Auswahl, Fokus, Drop-Ziele, Format-Fokus und
  Primäraktion; Dashboard und App mit getrennten Farben und Akzenten;
  Canvas (`canvas.background`) und
  Container als `Fill` mit Deckkraft auf eigener Ebene, ohne Glass,
  Schatten und Presets; das Objekt im Format-Popover als feiner Ring
- Verläufe: gemeinsamer `Paint` für Fill und Stroke (Solid, linearer
  und radialer Verlauf mit Stopps), Fade für Serien-Flächen und -Linien;
  Typwahl, Winkel und Stopp-Liste (⚙ in der Überschrift) im
  `PaintControl`; Adapter für ECharts und CSS, Container-Rahmen als SVG
- Effekte: Schatten neben Glow für Marks (Versatz, Farbe und Deckkraft
  hinter ⚙); Container mit einer Liste `container.effects` aus
  Schatten, Innenschatten, Background Blur und Korn auf festen Ebenen;
  Gruppe Effects mit ＋ und Zeilen Art | Hauptwert | ⚙ | −; 16 px
  Innenabstand der Canvas gegen abgeschnittene Schatten
- Dashboard-Styles: Rezept (`StyleRecipe` in der `DashboardSpec`) plus
  Material (`solid`, `frosted`, `glass`) ergibt alle Werte; Graphite,
  Midnight, Daylight, Bloom und Indigo; Anwenden schreibt echte Werte
  als ein Undo-Schritt, `takeStyleColors` übernimmt generisch jede
  Farbe der Defaults; neue Objekte entstehen im aktuellen Style; keine
  Theme-Tokens mehr; Galerie im Dashboard-Popover mit Vorschau live aus
  dem Rezept (`SurfaceLayers`); Schnellauswahl der Style-Farben in
  jedem Farbwähler; Dashboards behalten ihre Farben im hellen und
  dunklen Editor

Kästen als HTML (3.10a)

- Vorbereitung: Scatter flackert nicht mehr bei einer Selection (#51);
  Format-Fokus als Rahmen statt Abdunkeln: Ein Klick legt Fokus-Rahmen
  über den Teil, bis ein anderer Klick etwas anderes wählt, kein Puls,
  kein Hover-Fokus aus dem Panel, keine Tooltip-Vorschau; Umriss im
  vollen Akzent mit Halo, im Fokus dicker
- schnellere Updates (#52, offen): Brush-Action nur mit Fläche, Fokus
  ohne Neuzeichnen, Scrubben einmal pro Frame; Scatter mit 2.000
  Punkten beim Scrubben 345 → 132 ms. Merge statt `notMerge` brachte
  gemessen nichts; der Rest liegt bei vielen Scatter-Punkten (#57)
- die Palette füllt ihren Select-Button
- `Surface` als eigener Baustein für jeden Kasten: Typ, `SurfaceControls`,
  `SurfaceLayers`, `SurfaceBorder`, `SurfaceEffectsControls`; was ein
  Renderer zeichnet, steht in `SURFACE_CAPABILITIES`; der Container
  sieht aus wie vorher
- Position von Legende und Farbskala als Feld, das ein `PositionGrid`
  öffnet: die Legende mit vollem 3×3-Raster (links und rechts mittig,
  kein eigenes Alignment-Control), die Farbskala als Kreuz der vier
  Seiten (`variant="cross"`); statt des anfangs geplanten Kreuzes mit
  Ausrichtung daneben
- Plätze um den Chart-Canvas (`.chart-body`); Farbskala als HTML an
  allen vier Seiten mit Minimum und Maximum wie bisher
  (`getColorScaleRange`, `continuous.layout.orientation` entfällt);
  engere Plot-Ränder
- Legende als HTML mit gleichem Verhalten: Ein- und Ausblenden über
  eine versteckte ECharts-Legende, Single und Multiple, inaktive Farbe,
  Hervorheben beim Hover, Umbruch oder Scrollen; das Messen in
  `createGridOption` und `getPieCenter` entfallen; Legende ohne
  Interaction ist eine Format-Region (#9), lange Legenden oben und
  unten richten sich richtig aus (#55)

Farbskala wie eine Achse und Flächen für Kästen (3.10b)

- Farbskala mit den Bausteinen der Achse: Titel (Name der Metrik),
  Werte mit Text und Zahlenformat, Ticks (Auto: Minimum und Maximum,
  sonst runde Werte über `getColorScaleTicks`, mit Vitest-Tests),
  Werte auf der vom Plot abgewandten Seite, vertikal ein gedrehter
  Titel wie an der Y-Achse; W | H des Balkens und Ausrichtung oben und
  unten; nur der Balken ist ein Kasten (Radius, Rand), Titel und Werte
  sind eigene Format-Regionen mit Sprung zu ihrer Gruppe
- Legende mit Fläche (`surface`) und Padding (Standard 8); ihre
  Einträge scrollen innerhalb der Fläche
- Tooltip-Aussehen pro Chart (`appearance.tooltip`): Layout (Gap,
  Padding), Fläche über den Renderer `css` (`getSurfaceCssText`, ohne
  Rand-Verlauf und Korn), Text und Zahlenformat; „Style anwenden“
  übernimmt seine Fläche komplett
- Ränder mit Auge (`StrokeAppearance`, `StrokeWidget`) für Container,
  Legende, Farbskala, Tooltip, Balken, Punkte und Segmente;
  ausgeblendet mit 1 px statt Breite 0
- `SurfaceControls` zeigt nur die Gruppen, deren Felder ein Kasten hat;
  Fokus-Rahmen um Marks mit 2 px Abstand; Frontend-Tests mit Vitest
  (`npm run test`)

Zeitraster und DateFormat

- Zeitraster in der `chart-query` (`time_grain`, `dt.truncate`, Wochen
  ab Montag); Standard ist das native Raster des Felds
  (`Field.native_grain`), wählbar in der Zeile „Grain“ des Build Panels
  (`ChartDataSpec.timeGrain`, `null` = nativ)
- Datumswerte als Wanduhrzeit (`parseDateValue`), behebt #34; ein
  Formatter auf `Intl.DateTimeFormat` mit Locale als Parameter und
  zwischengespeicherten Instanzen
- DateFormat als Auswahl per Beispiel: Auto folgt dem Raster, Vorlagen
  je Raster im breiten Select unter dem Format-Select der X-Achse
  (`DateFormatSelect`); Achse, Tooltip-Überschrift, Pie-Legende und
  Titel („… by month“) folgen dem Raster
- Klick auf einen Zeitraum wählt den ganzen Zeitraum: Datumsbereich als
  Chart-Filter für Highlight-Query, Scatter und Cards
- Modell: `FieldProfile` baut auf `Field` auf; `Field` ordnet ein,
  `statistics` beschreibt

Sortierung und Top N

- `ChartDataSpec.sort` (Wert oder Kategorie, auf- oder absteigend) und
  `limit` (Top/Bottom N, `null` = alle); Standard Value ↓ wie zuvor
- die `chart-query` begrenzt und sortiert über den ganzen Datensatz,
  nur bei kategorischer X; Top N nach der Summe über alle Series
- die Highlight-Query übernimmt die Kategorien der Basis-Query
  (`categories`), statt ein eigenes Top N zu rechnen
- Zeilen Sort und Show im Build Panel unter Category, undo-fähig
- Charttyp-Wechsel behält `spec.data`: Zeitraster, Sort und Show auch
  über einen Scatter hinweg, die Aggregation zwischen aggregierten Typen
- Booleans durchgängig als „true“/„false“: Selection auf
  Boolean-Kategorien, Zellen der Table View und Farben im Scatter

Theme-Umschalter (provisorisch)

- `IconButton` (Sonne/Mond) rechts in der `TopBar` schaltet
  `data-theme` am `<html>`; ohne Persistenz und Undo, Charts zeichnen
  über `useDocumentTheme` neu
- Light Theme in drei Stufen (kühles Grau, fast weiße Panels, Controls
  als Ink-Alpha dunkler als das Panel); Prinzip in `DESIGN_SYSTEM.md`,
  „Ebenen und Kontrast je Theme“

Ask Cevyn V1

- Action Layer: `CevynAction`s, Strukturprüfung, Validierung,
  Übersetzung in Workspace Actions, ein Undo-Schritt
- Claude mit Tool `run_cevyn_actions`, Dataset-Profil und
  Chart-Regeln als gecachter Kontext; Eingabeleiste mit Thinking Glow

Entwicklung

- Backend nach Domänen, Frontend nach Domänen mit `shared/useQuery`
- pytest-Tests für Queries, Uploads und API (`uv run pytest`)
