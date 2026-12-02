# Optik-Funde

Kleine Auffälligkeiten in der Oberfläche, die beim Arbeiten auffallen:
Stellen, die anders aussehen als gleichartige Stellen, unruhige Abstände
oder Ausrichtung, ungenutzter Platz, unklare Darstellung. Kleine Funde
werden in der Optik-Runde am Ende eines Teils erledigt (je Fix ein
Commit mit geprüften Differenzbildern), größere sind Eingabe für den
Slice „Design-Richtlinien und Optik-Audit“. Bevorzugt in einer Basis
lösen (`Row`, `Group`, `.control-frame`) statt an einer einzelnen Stelle.

Stand je Fund: offen · erledigt (Commit) · verschoben (Slice).

### O1 Row ohne Aktion nutzt die volle Breite

Ort: `shared/ui/Row`, alle Gruppen mit Zeilen ohne Icon

Vorher:

```text
[ Decimals  ] [ Notation  ]  ·
[ Prefix               ]     ·
```

Nachher:

```text
[ Decimals     ] [ Notation    ]
[ Prefix                       ]
```

Vorschlag: Zeilen ohne Icon lassen die leere Icon-Spalte weg, je Gruppe
entschieden. · Aufwand: S · Wo lösen: `Row.css` · Stand: verworfen.
Umgesetzt und wieder zurückgenommen: Spalten, die je Gruppe an anderer
Stelle beginnen, bleiben unruhig, auch wenn die oberste Gruppe
entscheidet. Ersetzt durch O6.

### O2 Stopp-Zeile auf dem Raster der Row

Ort: `shared/ui/GradientStopRow`, Gruppe „Stops“ im `PaintEditor`

Vorher:

```text
■ [↔ 0 %     ] [◐ 100 %    ] −
■ [↔ 100 %   ] [◐ 100 %    ] −
```

Nachher:

```text
[■ 0 %       ] [◐ 100 %    ]  −
[■ 100 %     ] [◐ 100 %    ]  −
```

Vorschlag: Die Zeile ist eine `Row` mit drei Controls wie in Figma:
Position (Zahlenfeld ohne Ziehen, gezogen wird am Griff, O14) | Farbe |
Deckkraft, Minus in der Icon-Spalte unter dem Plus der Gruppe; das
eigene Raster `.gradient-stop` entfällt. Der Swatch im Positionsfeld
(erste Idee) scheitert daran, dass das Icon dort der Ziehgriff ist. ·
Aufwand: S · Wo lösen: `GradientStopsGroup` über `Row` · Stand: erledigt
(Teil 6, Schritt 6.5)

### O3 Hinweis „No matching fields“ eingerückt

Ort: `datasets/FieldList`, Build Panel, Gruppe „Fields“ bei leerer Suche

Vorher:

```text
[🔍 xyz              ]
    No matching fields
```

Nachher:

```text
[🔍 xyz              ]
No matching fields
```

Vorschlag: Die Einrückung stammt aus der Zeit der verschachtelten
Sections; seit Section → Group stehen die Feldgruppen bündig, der
Hinweis auch; danach wird `--indent-nested` nicht mehr genutzt. ·
Aufwand: S · Wo lösen: `FieldList.css`, `tokens.css` · Stand: erledigt
(Teil 4)

### O4 Titel von Achse und Objekt verschieden aufgebaut

Ort: `charts/format/AxisTitleGroup`, `objects/TitleElement`

Vorher:

```text
Achse:                    Objekt:
TITLE              👁     CONTENT
[ Automatic         ]     [ Automatic         ]
[ 12 ][ Bold ]            TEXT
                          [ 14 ][ Bold ] [≡]
```

Nachher:

```text
beide:
TITLE              👁
[ Automatic         ]
[ 12 ][ Bold ]   (Ausrichtung nur beim Objekt)
```

Vorschlag: Eine gemeinsame `TitleGroup` in `shared/ui/groups/`, Variante
von `TextGroup` (§21): Zeile mit dem Titeltext und dem Standardtitel als
Platzhalter, optional Ausrichtung und Schriftgrenzen; Nutzer sind
Achsentitel, Titel der Farbskala und Objekt-Titel, `AxisTitleGroup` geht
darin auf. Das Auge des Objekttitels bleibt im Panel-Kopf. · Aufwand: M ·
Wo lösen: neue `TitleGroup` · Stand: erledigt (Teil 5, Optik-Commit
`TitleGroup` nach Schritt 10.7)

### O5 Filter-Popover breiter als die Editoren

Ort: `table/DataTable.css` (`.data-filter-popover`)

Vorher:

```text
Editor:  |<-- 250 px -->|
Filter:  |<--- 260 px --->|
```

Nachher:

```text
Editor:  |<-- 250 px -->|
Filter:  |<-- 250 px -->|
```

Vorschlag: Der Filter nutzt die Breite und den Innenabstand der
Editor-Fläche (`variant="editor"` ohne die Platzierung links) statt
eigener Werte. · Aufwand: S · Wo lösen: `Popover.css` · Stand: offen
(Design-Slice)

### O6 Festes Raster für jede Row

Ort: `shared/ui/Row`, alle Zeilen im Format-Panel und in Editoren

Vorher (nach O1):

```text
LAYOUT
[ W 12          ] [ H 14          ]
TEXT
[ 13 px    ] [ A A A    ]  I
FORMAT
[ Auto                         ▾ ]
```

Nachher:

```text
LAYOUT
[ W 12     ] [ H 14     ]  ·
TEXT
[ 13 px    ] [ A A A    ]  I
FORMAT
[ Auto                 ▾ ]  ·
```

Vorschlag: Jede Row hat immer dieselben drei Spalten `1fr 1fr 24px`, die
Aktionsspalte bleibt auch leer reserviert, wie in Figma. Arten vorerst:
Paar, Einzeln (Spalte 1), Breit (Spalte 1 und 2, nie über die
Aktionsspalte). Untergruppen ändern das Raster nicht. Provisorium bis
zum Design-Slice. · Aufwand: S · Wo lösen: `Row.css` · Stand: erledigt
(Teil 4); „Einzeln“ entfällt in Teil 5 (O7)

### O7 In der Aktionsspalte nur Aktionen

Ort: Aktionsspalte jeder Row, vorher der Kursiv-Schalter in jeder Group
„Text“ (`TextGroup`)

Vorher:

```text
TEXT
[ 13 px    ] [ A A A    ]  I     ← I ist ein Wert, keine Aktion
[ ● EEF4FF ]               ·     ← halbe Zeile
```

Nachher:

```text
mit Ausrichtung (Titel)            ohne Ausrichtung
[ Schnitt  ▾ ][ 13 px   ]  ·       [ Schnitt  ▾ ][ 13 px   ]  ·
[ ● Farbe    ][ ≡  ≡  ≡ ]  ·       [ ● Farbe               ]  ·
```

Vorschlag: In der Aktionsspalte stehen nur Aktionen (Auge, ＋, −,
Zahnrad), nie Werte; der Kursiv-Schalter geht mit dem Schriftgewicht in
einem Auswahlfeld „Schnitt“ auf (sechs Schnitte von Inter, z. B. „Bold
Italic“, jede Option in ihrer eigenen Schrift). Kein Feld „Schrift“,
solange es nur Inter gibt. Dazu die Regel der Basis `Row`: keine halben
Zeilen, ein Control allein geht über beide Feldspalten, die Art
„Einzeln“ und das Prop `layout` entfallen. Lange Schnitte wie „Medium
Italic“ werden im Feld gekürzt, der Tooltip zeigt den ganzen Namen (wie
in Figma). · Aufwand: M · Wo lösen: `Row`, `TextGroup`, Regel in
`DESIGN_SYSTEM.md` · Stand: erledigt (Teil 5, Schritt 13); Endaufbau mit
Schriftauswahl und Deckkraft im Design-Slice

### O8 Controls füllen ihre Zelle in gleicher Höhe und mit gleichem Rahmen

Ort: alle Controls in Rows, aufgefallen bei Format (`Auto` neben
`1,200 | 1.2K`)

Vorher:

```text
[⇥ Auto     ]  (1,200|1.2K)      ← Segmente schmaler, anderer Rahmen
```

Nachher:

```text
[⇥ Auto     ] [1,200 | 1.2K]  ·  ← beide füllen ihre Zelle
```

Vorschlag: Alle Controls haben dieselbe Höhe und denselben Rahmen
(`.control-frame`) und füllen ihre Zelle, auch `SegmentedControl`. ·
Aufwand: S · Wo lösen: `.control-frame`, `SegmentedControl.css` · Stand:
offen (Design-Slice)

### O9 Zeilen der Gruppe „Format“ neu ordnen

Ort: `shared/ui/NumberFormatControls`, Gruppe „Format“ (Labels, Tooltip,
Achsen, Card)

Vorher:

```text
FORMAT
[ Number                 ▾ ]  ·
[⇥ Auto    ] [1,200 | 1.2K]  ·
[⌶ $1.2K                 ]  ·
```

Nachher (Richtung, im Design-Slice festlegen):

```text
FORMAT
[ Number   ▾ ] [ 1.2K     ▾ ]  ·
[⇥ 2         ] [⌶ $ … €     ]  ·
```

Vorschlag: Format, Nachkommastellen, Notation und Vorschau als Ganzes
neu ordnen, sodass jede Zeile ein Paar ist und die Vorschau nicht eine
eigene Zeile braucht. · Aufwand: M · Wo lösen: `NumberFormatControls` ·
Stand: verschoben (Design-Slice)

### O10 Gewählte Option im Menü verliert beim Hover ihre Fläche

Ort: Menü jeder Auswahl (`SelectMenu`, `.select-menu-item`), z. B. Format oder
Aggregation

Vorher:

```text
[ Number     ✓ ]   ← gewählt: aktive Fläche
[ Percent      ]
  Maus auf „Number“:
[ Number     ✓ ]   ← Fläche wechselt auf den Hover-Ton
```

Nachher:

```text
  Maus auf „Number“:
[ Number     ✓ ]   ← bleibt aktiv, wie ein gewähltes Segment
```

Vorschlag: Der Hover-Ton gilt nur für nicht gewählte Optionen
(`.menu-item:hover:not(:disabled, .is-active)`), wie beim
`SegmentedControl`. · Aufwand: S · Wo lösen: `Menu.css` · Stand: erledigt (Teil 5, Schritt 4)

### O11 Swatch sitzt im Control über der Mitte

Ort: jeder Swatch in einem Control (`ColorControl`, `PaintControl`,
`DetailsControl`, `GradientControl`, Stopp-Zeile)

Vorher:

```text
[ ● EEF4FF ]   ← Swatch 1–2 px über der Mitte
```

Nachher:

```text
[ ● EEF4FF ]   ← Swatch genau mittig
```

Vorschlag: Die Hülle `.color-swatch` entfällt; sie ist ein Block,
dessen Zeilenhöhe Platz für Unterlängen lässt, sodass der Swatch auf der
Grundlinie sitzt. Ohne Hülle zentriert das Raster des Controls den
Swatch. · Aufwand: S · Wo lösen: Controls mit Swatch, `SwatchButton.css`
· Stand: erledigt (Teil 5, Schritt 4)

### O12 Scrollbalken der Legende liegt über den Einträgen

Ort: Legende mit Überlauf „scroll“ (`ChartLegend.css`,
`.chart-legend-entries.is-scrolling`), z. B. Pie mit fünf Ländern unten

Vorher:

```text
[■ United States  ■ Germany  ■ Japan  ■ France]
 ▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔   ← Balken mitten über den Einträgen
```

Nachher:

```text
[■ United States  ■ Germany  ■ Japan  ■ France]
 ▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔                 ← Balken unter den Einträgen
```

Vorschlag: Platz für den Balken unter (bzw. neben) den Einträgen, z. B.
`scrollbar-gutter: stable` oder ein Innenabstand in Balkenbreite;
macOS blendet den Balken sonst über dem Inhalt ein. Ursache war
`scrollbar-width: thin` an den Einträgen: Damit nehmen Chrome und Safari
den Balken des Systems statt des eigenen aus `base.css`. Ohne die Zeile
nimmt der Balken eigenen Platz unter den Einträgen. · Aufwand: S · Wo
lösen: `ChartLegend.css` · Stand: erledigt (Teil 5, Schritt 14.1)

### O13 Inhalt des Format-Panels springt mit dem Scrollbalken

Ort: jedes scrollende Panel (`Panel.css`, `.panel.is-scrollable
.panel-content`), z. B. Format-Panel einer Legende, Auge von Border
schließen

Vorher:

```text
mit Scrollbalken        ohne Scrollbalken
BORDER         👁 ▐     BORDER           👁
                ↑ 12 px               ↑ näher am Rand
```

Nachher:

```text
BORDER         👁 ▐     BORDER         👁
                ↑ 12 px                ↑ 12 px
```

Nur in Safari; Chrome ist korrekt. In Safari ist der Abstand rechts
auch sonst uneinheitlich und hängt von der Breite des Fensters ab.

Vorschlag: Der Abstand rechts bleibt gleich, ob der Inhalt scrollt oder
nicht. `scrollbar-gutter: stable` und der eigene `::-webkit-scrollbar`
halten die Rinne in Chrome frei; Safari rechnet sie anders (überlagernde
Balken in macOS). Dort die Rinne nicht vom Balken abhängig machen, z. B.
mit vollem Innenabstand wie im Firefox-Zweig. Umgesetzt: Safari kennt
`scrollbar-gutter` nicht, darum scrollt der Inhalt mit `overflow-y:
scroll`; mit dem eigenen Balken bleibt die Rinne so auch ohne Überlauf,
dann leer. `scrollbar-gutter: stable` bleibt für Chrome, das ohne
sichtbare Balken (Smoke, headless) sonst keine Rinne hält; Firefox
behält `auto` und den vollen Innenabstand. · Aufwand: S · Wo lösen:
`Panel.css` (Basis, gilt für alle Panels) · Stand: erledigt (Teil 5,
Schritt 14.2)

### O14 Griffe auf dem Vorschaubalken der Stopps

Ort: `GradientStopsGroup` im `PaintEditor` (Linear, Radial, Farbskala)

Vorher (Teil 6):

```text
[████████▓▓▓▓▓▒▒▒▒░░░░]        ← Vorschau, nur Anzeige
[■ 0 %         ] [◐ 100 %    ]  −
[■ 100 %       ] [◐ 0 %      ]  −
```

Nachher:

```text
[████████▓▓▓▓▓▒▒▒▒░░░░]
 ▲              ▲     ▲         ← Griffe: ziehen verschiebt den Stopp,
                                  Klick auf den Balken legt einen an,
                                  der gewählte Griff ist markiert
[■ 0 %         ] [◐ 100 %    ]  −
```

Vorschlag: Der Vorschaubalken wird bedienbar wie in Figma: je Stopp ein
Griff in seiner Farbe, Ziehen ändert die Position, ein Klick auf den
Balken fügt einen Stopp an dieser Stelle hinzu (Farbe aus dem Verlauf
dort), der gewählte Griff hebt seine Zeile hervor. Die Zeilen bleiben
für genaue Werte und Tastatur. Dank Teil 6 ändert sich nur
`GradientStopsGroup`. · Aufwand: M · Wo lösen: `GradientStopsGroup` ·
Stand: erledigt (Teil 6, Schritt 6.5, vorgezogen: Pins über dem Balken
sind der Hauptweg für die Position; dazu Pfeiltasten, Entf und das Plus
zwischen gewähltem und nächstem Stopp)

### O15 Farbe und Deckkraft in einem Feld

Ort: alle Paint-Zeilen (`PaintRow`, Stopp-Zeilen der
`GradientStopsGroup`), Kopf des `PaintEditor`

Vorher:

```text
[■ 000000    ] [◐ 100 %    ]  −
[Linear          ⌄]
```

Nachher:

```text
[■ 000000         100 %   ]  −
[Linear       ⌄]     ⇆   ⟲
```

Vorschlag: Wie in Figma stehen Farbe und Deckkraft in einem Feld, das
spart eine Spalte und lässt in den Stopp-Zeilen Platz für die Position.
Neben dem Typ zwei Aktionen für Verläufe: Spiegeln (Stopps umkehren)
und Drehen (Winkel um 90°). Gilt für alle Paint-Zeilen zugleich, nicht
nur für die Stopps. · Aufwand: M · Wo lösen: `PaintControl`,
`PaintRow`, `PaintEditor` · Stand: verschoben (Design-Slice)

### O16 Icons im Panel eine Stufe kleiner, zentral über eine Größe

Ort: alle Icons in Controls und Rows (`OptionLabel`, `NumberControl`,
`IconButton`, Kopf der `Group`), besonders Segmente nur mit Icons

Vorher:

```text
[ ◆  ▲  ✕  ● ]   [◐ 100 %]      ← Icons 14 px neben Text 11 px
```

Nachher:

```text
[ ◆ ▲ ✕ ● ]      [◐ 100 %]      ← Icons 12–13 px, eine Größe für alle
```

Vorschlag: Seit 6.5.10 ist der Text der Controls 11 px, die Icons sind
fest 14 px (`size={14}` an vielen Stellen) und wirken daneben groß, vor
allem Segmente nur mit Icons. Eine Größe `--control-icon-size` (bzw. eine
Konstante für `size`) an einer Stelle, alle Icons im Panel lesen sie;
dabei prüfen, ob die Scatter-Symbole (Raute, Dreieck, Kreuz) bei 12 px
unterscheidbar bleiben. Nicht nur die Segmente verkleinern, sonst wird
es wieder uneinheitlich. · Aufwand: S–M · Wo lösen: `OptionLabel`,
Controls mit Icon · Stand: verschoben (Design-Slice)

### O17 Sechs Kästen zwischen Fensterrand und Chart

Ort: `app/App.css`, `workspace/CanvasPanel.css`, `CanvasPanel.tsx`,
`objects/objectDefaults.ts`

Vorher:

```text
┌ App (8 px Rand, Ambient-Verlauf) ───────────────────────────┐
│ ┌ Arbeitsbereich (24 px Rundung) ─────────────────────────┐ │
│ │ ┌ Build ┐ ┌ Canvas-Panel ───────────────────┐ ┌ Format ┐│ │
│ │ │       │ │ ↶ ↷                      ◨      │ │        ││ │
│ │ │       │ │ ┌ Seite (Rahmen, 24 px, Schatten)┐│ │        ││ │
│ │ │       │ │ │ Untitled dashboard            ││ │        ││ │
│ │ │       │ │ │ ╭ Objekt (24 px, Schatten) ╮  ││ │        ││ │
```

Nachher:

```text
┌ TopBar (global: Branding, Navigation, Theme) ────────────────┐
├ Q3 Sales ▾ │ ↶ ↷ │ ＋ Einfügen                         ◧  ◨ ┤ ← Toolbar
├ Build ─────┬ Canvas ───────────────────────────┬ Format ─────┤
│            │┌ Objekt ┐┌ Objekt ┐┌ Objekt ┐      │             │
│            │└────────┘└────────┘└────────┘      │             │
```

Vorschlag: Der Canvas füllt den Raum zwischen den Panels ohne eigene
Rundung und Rand; Editor und Inhalt trennen sich über den Flächenton und
eine 1-px-Linie (wie Figma und Power BI). Toolbar je Ansicht unter der
globalen TopBar mit Dokumentname, Undo/Redo, Platz für „＋ Einfügen“ und
Panels ein/aus; die Kopfzeile des Canvas und die Titelzeile über dem
Raster entfallen. Seite bei „Auto“ ohne Rahmen, Rundung und Schatten;
Objekte 6 bis 8 px, ohne Standard-Schatten. Den Innenrand bestimmt das
Raster, nicht mehr der Schatten. · Aufwand: M · Wo lösen: Tokens,
`App.css`, `CanvasPanel`, Defaults · Stand: verschoben (Design-Slice,
Canvas)

### O18 Feste Ränder um den Plot

Ort: `charts/echarts/createGridOption.ts`

Vorher (Chart 320 × 200 px):

```text
┌──────────────────────────────┐
│            28 px             │
│      ┌──────────────────┐    │
│ 64 px│  Plot 224 × 124  │32px│   Plot ≈ 43 % der Kachel
│      └──────────────────┘    │
│            48 px             │
└──────────────────────────────┘
```

Nachher:

```text
┌──────────────────────────────┐
│ ┌──────────────────────────┐ │
│7│    Plot ≈ 276 × 164      │ │   Plot ≈ 70 % der Kachel
│0└──────────────────────────┘ │
│   A        B        C        │
└──────────────────────────────┘
```

Vorschlag: Ränder aus den tatsächlichen Beschriftungen statt fester
Werte (`containLabel: false` mit 28 / 32 / 48 / 64 px): ECharts misst
die Achsen-Labels (`containLabel` bzw. `outerBounds`), dazu ein kleiner
Abstand; rechts nur so viel, wie das letzte Label überhängt. HTML-Teile
neben dem Plot (Legende, Farbskala) richten sich weiter nach
`getPlotInsets`, das dann die gemessenen Ränder liefern muss. Größter
Einzelgewinn für kleine Charts. · Aufwand: M · Wo lösen:
`createGridOption.ts`, `getPlotInsets` · Stand: verschoben
(Design-Slice, Canvas)

### O19 Schrift auf dem Canvas größer als nötig

Ort: `charts/createChartInstance.ts` (12 und 13 px),
`objects/objectDefaults.ts` (Titel 14 px medium), Style-Rezepte

Vorher:

```text
Revenue by region                ← 14 px medium
7 Mio ┤ ██  ██                   ← 12 px
      └ DACH  Nordics
```

Nachher:

```text
Revenue by region                ← 12 px, Rolle „Objekttitel“
7 Mio ┤ ██  ██                   ← 10 px, Rolle „Achsen-Label“, gedämpft
      └ DACH  Nordics
```

Vorschlag: eine Schriftskala mit Rollen aus den Grundlagen (z. B. 10 /
11 / 12 / 14 px); Defaults und Style-Rezepte lesen die Rolle statt einer
Zahl. Referenz: ein Dashboard in Power BI Desktop mit Titeln um 11 bis
12 px und Achsen um 9 bis 10 px. Kleinere Schrift braucht auch weniger
Rand (O18). · Aufwand: S–M · Wo lösen: Tokens, Defaults, Style-Rezepte ·
Stand: verschoben (Design-Slice, Grundlagen)

### O20 Titel der Groups in Großbuchstaben

Ort: Kopf der `Group` und weitere Überschriften (3 Stellen
`text-transform: uppercase`, 5 mit `letter-spacing`)

Vorher:

```text
TEXT                         ◉
[ Bold Italic ▾ ][ 13 px    ]
```

Nachher:

```text
Text                         ◉
[ Bold Italic ▾ ][ 13 px    ]
```

Vorschlag: normale Schreibweise, Hierarchie über Gewicht und Größe
(z. B. 12 px medium in voller Textfarbe) statt Großbuchstaben mit
Laufweite. Teil der Geschmacks-Prüfung gegen den generischen Look
(dazu Ambient-Verlauf, Glas-Effekt, Schatten und Rundung auf allem,
Funkel-Icon; Liste in der Roadmap 3.15, „Grundlagen“). · Aufwand: S ·
Wo lösen: `Group.css`, Tokens · Stand: verschoben (Design-Slice,
Grundlagen)
