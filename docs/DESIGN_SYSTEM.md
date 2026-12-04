# Cevyn – Design System

## 1. Design Direction

Cevyn verwendet eine moderne, minimalistische und hochwertige
Produktoberfläche.

Visuelle Richtung:

- Apple-inspired Liquid Glass
- Glassmorphism mit Zurückhaltung
- dunkle Graphite- und Near-Black-Flächen
- neutrale Weiß-/Grau-Verläufe
- Electric Blue nur für Zustände (siehe 2)
- subtile Borders
- Layered Shadows
- Inner Highlights
- Backdrop Blur
- hohe visuelle Ruhe

Nicht erwünscht:

- Neon-/Cyberpunk-Look
- Gaming-Ästhetik
- übermäßige Glows
- unnötige visuelle Effekte
- zu viele verschachtelte Glass Cards

Daten und Inhalt bleiben visuell dominant.

Die App ist neutral („grau bis aktiv“): Hover und aktive Controls sind
grau, Farbe gehört dem Dashboard. Glass, Lichtkanten und Schatten
gehören den Editor-Flächen; Canvas und Container des Dashboards sind
Flächen mit `Fill`, Container dazu mit Effekten aus echten Werten
(`ARCHITECTURE.md`, „Farbebenen“ und „Effect“).

### Liquid Glass Surfaces

Glasflächen werden zentral über die Klasse `.glass`
(`src/styles/glass.css`) und die `--glass-*`-Tokens umgesetzt, nicht
pro Komponente.

| Stufe   | Klassen              | Verwendung                                                    | Blur        |
| ------- | -------------------- | ------------------------------------------------------------- | ----------- |
| thin    | `glass glass-thin`   | Panels                                                        | `--blur-md` |
| regular | `glass`              | Collapsible Sections (Variante `widget`)                      | keiner      |
| liquid  | `glass glass-liquid` | derzeit ohne Nutzer                                           | `--blur-md` |
| thick   | `glass glass-thick`  | Dropdowns, Popover, schwebendes Editor-Chrome (Ask Cevyn Bar) | `--blur-lg` |

`glass-liquid` ist die durchscheinende Stufe: Füllung ab transparent
mit einem Hauch Weiß unten (`--glass-fill-liquid`), Blur mit
Sättigung, hellere Lichtkante (`--glass-border-liquid`) und zwei feine
Kantenlinien (`--glass-highlight-liquid`), ohne weißen Glanzfleck oder
inneres Leuchten. Sie wirkt nur auf einem Hintergrund mit Farbverlauf;
seit 3.5 nutzt sie kein Element, weil Container des Dashboards keine
Glass-Flächen mehr sind.

Bestandteile:

- `--glass-fill-*`: leichter vertikaler Verlauf; im Dark Theme
  beginnen `thin`, `regular` und `liquid` oben transparent, damit das
  Glas nicht milchig wirkt;
- `--glass-border`: Lichtkante als Verlaufsring, oben links hell;
- `--glass-highlight`: feine innere Glanzlinie an der Oberkante;
- `--glass-shadow`: naher Kontaktschatten plus weiter Tiefenschatten;
- `--glass-fill-elevated`: hellere, fast deckende Füllung für Flächen,
  die über Karten schweben (Popover am Chart); im Dark Theme heller als
  die Karten, weil höhere Ebenen dort heller wirken;
- `--background-ambient`: weiches, neutrales Licht hinter der App (ohne
  Blau und Violett), damit das Glas sichtbar Licht bricht.

Die Canvas hat keine Glass-Fläche: Ihre Füllung ist `canvas.background`
(siehe 4, „Canvas“).

### Ebenen und Kontrast je Theme

Controls (Field, Segmented Control, Inputs, Buttons) und Hover-Flächen
heben sich vor allem über ihren Hintergrund vom Panel ab; der Rahmen
bleibt dezent (`--color-border-subtle`). Die Richtung kehrt sich je
Theme um, wie in Figma:

| Theme | App-Hintergrund         | Panel (`glass-thin`)   | Control, Hover, Aktiv                          |
| ----- | ----------------------- | ---------------------- | ---------------------------------------------- |
| dark  | fast schwarz            | dunkel, durchscheinend | Weiß mit wenig Deckkraft: heller als das Panel |
| light | kühles Grau (`#E6E9EE`) | fast weiß, nicht rein  | Ink mit wenig Deckkraft: dunkler als das Panel |

- Getragen von `--color-surface-subtle`, `-default`, `-hover` und
  `-active`; im Light Theme alle als Ink-Alpha (`rgba(47, 72, 103, …)`,
  0.03 bis 0.12), damit sie auf jeder Fläche eine Stufe dunkler liegen.
- Popover und Menüs (`glass-thick`, `-elevated`) sind in beiden Themes
  die hellste Fläche, weil sie über allem liegen.
- Weiß mit Deckkraft im Light Theme nur für Glanz und Kanten
  (`--glass-highlight`, `--glass-border`), nie für Controls: Weiß auf
  einem fast weißen Panel hat keinen Kontrast.
- Die Seite des Dashboards folgt dem Editor-Theme nicht; ihre Farben
  kommen aus dem Dashboard-Style.

Regeln:

- Blur nur auf Panels und Overlays, nicht auf verschachtelten Elementen.
- Bei scrollenden Containern sitzt `.glass` auf der äußeren,
  nicht scrollenden Hülle.
- Kleine Elemente wie Chips erhalten nur `--glass-highlight`, kein
  volles Glas.
- Bei `prefers-reduced-transparency` werden Glasflächen deckend.

### Typografie

Cevyn verwendet `Inter Variable`, lokal eingebunden über
`@fontsource-variable/inter`. Überschriften nutzen Semibold mit leicht
reduziertem Zeichenabstand. Numerische Werte in Controls und Tooltips
verwenden `tabular-nums`.

## 2. Electric Blue

Electric Blue wird sparsam verwendet für:

- Selection (Auswahlring am Objekt, Auswahl in der Tabelle)
- Focus
- Drag- und Drop-Ziele
- Handles
- Format-Fokus
- Sliders und Range-Auswahl
- Primäraktion und tonale Akzent-Buttons (`button-accent`)

Hover und aktive Zustände von Controls sind grau, nicht blau: Hover mit
`--color-surface-hover` und feiner neutraler Kante
(`--color-border-default`), aktive Icon-Toggles, Segmente, Menüeinträge
und die Rail mit `--color-surface-active` und `--color-text-primary`,
ohne Rand und Glow. Der aktive Zustand bleibt auch beim Hovern
sichtbar.

Ein Glow kann bestehen aus:

```text
bright core
+ blue edge
+ soft glow
+ low-opacity ambient glow
```

Nicht jedes blaue Element benötigt einen Glow.

Electric Blue ist keine Datenfarbe. Blau bedeutet in Cevyn Zustand
(ausgewählt, gezogen, fokussiert), damit Auswahl, Brush und Format-Fokus
auf jedem Chart lesbar bleiben. Die Standardfarben der Daten kommen
deshalb aus dem Dashboard-Style: eine geteilte Palette aus Teal, Orange,
Violett, Amber und Magenta in einer dunklen und einer hellen Variante
(`DATA_PALETTES` in `dashboardStyle/resolveStyle.ts`). Die erste
Farbe ist die Standard-Markfarbe (`dataColor.color`), in der
Paletten-Auswahl heißt sie „Style“. Die Palette ist für Farbsehschwächen
auf dunkler Fläche geprüft; in der hellen Variante ist Amber auf
`#B57800` abgedunkelt (3,4:1 statt 2,8:1), Teal und Violett liegen dort
bei etwa 3:1. Blau bleibt als eigene Farbe wählbar, ist aber keine Farbe
der Palette.

Der Akzent im Inhalt des Dashboards (Rolle `accent`, z. B.
Selection-Label der Card, Brush, Rand des Tooltips) ist davon getrennt
und kommt aus dem Style, in Graphite neutral hellgrau. Format-Fokus,
Auswahlring und der Ring der aktiven Style-Kachel bleiben beim
App-Akzent.

### Danger

Fehler verwenden eigene Tokens statt Electric Blue:

- `--color-danger`: Text und Icon eines Fehlers;
- `--color-danger-soft`: Fläche, z. B. Badge im Error-State;
- `--color-border-danger`: Rand dazu.

Beispiele: `EmptyState` mit `tone="danger"`, Upload-Fehler im Build
Panel (`.panel-error`), Fehlermeldungen von Ask Cevyn.

## 3. Layout Architecture

```text
┌ Cevyn                                                  ┐  TopBar
└────────────────────────────────────────────────────────┘
┌──┐
│◫ │  Active View
│▦ │
│  │
└──┘
Rail
```

TopBar:

- globale App-Ebene: Branding, später Workspace/Team, Account und
  Settings; keine View-Navigation;
- schlanke Leiste mit `glass glass-thin` und demselben Radius und
  Abstand wie die Panels;
- drei Spalten `1fr auto 1fr`, Wortmarke links auf einer Linie mit den
  Header-Icons der Panels, rechte Spalte für spätere Header Actions.

Navigation Rail (`NavigationRail`):

- Teil der AppShell, nicht des Visualize Workspace; immer sichtbar,
  unabhängig vom Collapse-State der Panels;
- schmale Glass-Fläche (`glass glass-thin`, 52 px) über die volle Höhe
  des Workspace;
- enthält ausschließlich Top-Level-Views, keine Settings;
- nur Icons als `IconButton` mit `variant="ghost"`, Tooltip über das
  Label; keine Cards um die Icons;
- Hover und aktiver View grau wie alle Ghost-Toggles (aktiv mit
  `--color-surface-active`), dazu `aria-current="page"`.

Implementierte Views: Visualize, Data. Geplant: Share; AI eher als Panel
oder Overlay als als eigener View.

### Icons

Ein Icon steht für genau eine Bedeutung:

| Bedeutung               | Icon                  |
| ----------------------- | --------------------- |
| View Data               | `Database`            |
| View Visualize          | `ChartNoAxesCombined` |
| konkreter Datensatz     | `FileSpreadsheet`     |
| Dataset-Section (Build) | `FolderOpen`          |
| Fields                  | `Columns3`            |
| Encodings               | `Waypoints`           |
| Build                   | `Blocks`              |
| Dashboard               | `LayoutDashboard`     |
| Zeilen (Rows)           | `Rows3`               |
| fehlende Werte          | `CircleDashed`        |
| doppelte Zeilen         | `Copy`                |

Die View-Icons der Rail werden an keiner anderen Stelle verwendet.

## 4. Visualize Workspace

```text
Build Panel | Canvas
```

Die Canvas erhält den verbleibenden Raum.

Der Visualize Workspace ist **eine** gemeinsame Glass-Fläche
(`visualize-workspace glass glass-thin` mit `--radius-lg`). Build und
Canvas haben darin keine eigene Fläche, keinen Schatten
und keinen großen Radius; sie sind nur durch Haarlinien
(`--color-border-subtle`) getrennt. TopBar und Navigation Rail bleiben
eigene Glass-Flächen.

### Panel

Beide Bereiche nutzen `Panel`.

- `isEmbedded` macht ein Panel zu einem Bereich innerhalb einer
  gemeinsamen Fläche: keine Glass-Klassen, kein Radius, Haarlinie zum
  vorherigen eingebetteten Panel (auf schmalen Viewports oben statt
  links). Ohne `isEmbedded` ist das Panel eine eigene Glass-Fläche
  (z. B. `DataPanel`).

- Header als eine Zeile: `IconBadge` mit Icon und kurzem Label, rechts
  `actions`. Keine Eyebrow-Überschrift über dem Titel.
- `icon` und `title` sind optional. `heading` ersetzt das Icon-Label
  durch eigenen Inhalt im selben `h2`; `title` bleibt ein String für
  die Labels „Hide …“ und „Show …“.
- Ohne Titel, `actions` und Collapse-Button rendert `Panel` keinen
  Header (Canvas, siehe unten). Objektbezogene Aktionen wie Duplicate
  und Delete gehören nicht in eine Toolbar, sondern an das Objekt (siehe
  Chart-Aktionsleiste). Formatieren ist kein Modus: Das Format-Panel
  rechts zeigt immer, was ausgewählt ist (Abschnitt 6); der Pinsel in
  der Canvas-Toolbar klappt es nur ein und aus.
- Der Header hat eine feste Mindesthöhe, damit alle Panels auf
  derselben Höhe beginnen, auch ohne Actions.
- Inhaltshöhe: `isScrollable` lässt das Panel seinen Inhalt selbst
  scrollen (Build Panel). `isFilled` lässt den Inhalt die
  Höhe füllen, das Kind scrollt selbst (Canvas mit `ChartGrid`, Data mit
  `DataTable`).
- Scrollbar wie in Figma im äußeren Rand: Bei `isScrollable` reicht der
  Scroll-Bereich bis an den Rand des Panels, der seitliche Innenabstand
  liegt im Scroll-Bereich (links 12 px, rechts 12 px abzüglich
  `--scrollbar-size`), und `scrollbar-gutter: stable` hält den Platz der
  Scrollbar frei. Der Inhalt sitzt so links und rechts 12 px vom Rand,
  mit und ohne Scrollbar, und nichts liegt unter ihr.

Alle scrollenden Bereiche teilen eine schmale Scrollbar aus `base.css`:
`--scrollbar-size` (8 px), Griff in `--color-scrollbar` bzw.
`--color-scrollbar-hover`, Spur durchsichtig. Nur Firefox erhält
`scrollbar-width: thin` und `scrollbar-color`, über
`@supports (-moz-appearance: none)`: Sobald sie gesetzt sind,
ignorieren Chrome und Safari die `::-webkit-scrollbar`-Regeln und
zeigen ihre eigene Scrollbar, die auf dem Mac über dem Inhalt liegt.
`@supports selector(::-webkit-scrollbar)` taugt nicht als Weiche, weil
Safari es als nicht unterstützt meldet. Weil die Scrollbar von Firefox
auf dem Mac ebenfalls überlagert, behalten scrollbare Panels dort rechts
den vollen Innenabstand. Bereiche, die Innenabstand und
Scrollen am selben Element tragen (Menüs, Details-Popover), haben die
Scrollbar damit schon außen.

Build Panel und Format-Panel sind einklappbar:

- `isCollapsed` und `onToggleCollapse` aktivieren das Verhalten; ohne
  `onToggleCollapse` gibt es keinen Toggle.
- `side` (`start | end`) bestimmt die Richtung des Toggle-Icons.
- Eingeklappt bleibt innerhalb des Workspace ein schmaler Strip (44 px)
  mit dem Panel-Icon als `IconButton` in Größe `sm` und mit Rahmen.
  Er wirkt dadurch nicht wie eine zweite Navigation Rail, deren Icons
  `ghost` sind.
- Der Inhalt wird nur ausgeblendet, nicht entfernt; Zustand wie
  geöffnete Sections bleibt erhalten.
- Cmd/Ctrl + B schaltet das Build Panel um, Cmd/Ctrl + Shift + B das
  Format-Panel (über die Command-Registry); beim Start sind beide offen.
- Der Layout-Zustand ist UI-State (`useWorkspaceLayout`), nicht Teil
  des Workspace-Reducers.

Auf schmaleren Viewports können Panels zu Overlays oder Drawern
werden.

### Canvas: Dashboard und Editor

Die Canvas trennt das Dashboard (das Ergebnis) vom Editor (dem
Werkzeug). Entscheidungsfrage für jedes neue Element:

> Würde man es in der Präsentation oder im Export sehen?

| Ja → Dashboard                     | Nein → Editor                                    |
| ---------------------------------- | ------------------------------------------------ |
| Dashboard-Titel, später Untertitel | Undo, Redo, Format, später Zoom, Present, Export |
| Charts, später KPI, Text, Slicer   | Ask Cevyn Bar                                    |
| Canvas-Hintergrund, Gap            | Chart-Aktionsleiste, Format-Panel, Build         |

```text
Canvas Panel = Arbeitsfläche (isEmbedded, isFilled, App-Theme)
├── Panel-Header         Toolbar als schmale Leiste (actions)
├── .dashboard-page      die Seite: Style-Fläche, Titel + ChartGrid
└── AskCevynBar          schwebend unten
```

- Die Arbeitsfläche ist neutral und folgt nur dem App-Theme. Sie trägt
  die Toolbar im vorhandenen `actions`-Slot des Panels: Undo, Redo und
  Pinsel als `CommandButton`s in `sm` und `ghost`, ohne eigene Fläche.
  Kopf und Rand
  sind kompakt (8 px über und unter der Leiste, 16 px seitlich, 24 px
  unter der Seite).
- Die Seite (`.dashboard-page`) füllt die Arbeitsfläche bis auf diesen
  Rand und bleibt stehen; Titel und Grid scrollen gemeinsam in ihr, ihr
  Ende ist immer sichtbar. Ein gemeinsamer Innenabstand (16 px) lässt
  den Titel über dem ersten Objekt fluchten und hält den
  Standard-Schatten eines Containers auf der Seite.
- Die Seite trägt die Füllung (`canvas.background`) als `background`
  und die Style-Variablen (`--canvas-*`). Rahmen
  (`--color-border-subtle`) und `--shadow-sm` gehören zur Arbeitsfläche,
  nicht zum Style: Sie trennen die Seite auch dann, wenn Style und App
  dieselbe Farbe haben. Die Füllung endet innerhalb des Rahmens
  (`background-clip: padding-box`), damit der halbtransparente Rahmen
  in jedem Style gleich aussieht. Das Grid hat keinen Radius, damit
  jedes Objekt seine Ecken selbst bestimmt.
- Ein späterer Präsentationsmodus zeigt nur die Seite, ohne Rahmen und
  Schatten.
- Einstellungen ohne eigenes Element auf der Canvas zeigt das
  Format-Panel, wenn nichts ausgewählt ist (`DashboardFormatPanel`):
  Style (Galerie, siehe 9t), Gap, Background (Fill der Canvas) und
  Animation (＋/−, Easing | Duration in einer Zeile). Ein Zahnrad gibt
  es nicht. Der Name bleibt inline im Titel, eine Einstellung hat
  genau eine Heimat.
- Der Titel ist auf 480 px begrenzt.

## 4a. Data Workspace

```text
[▦ sales.csv]                              [ Profile | Table ]
──────────────────────────────────────────────────────────────
▦ DATASET
┌ Rows ──┐ ┌ Fields ┐ ┌ Missing cells ┐ ┌ Duplicate rows ┐
│ 60     │ │ 6      │ │ 0  ▱▱▱▱▱▱▱▱   │ │ 0  ▱▱▱▱▱▱▱▱    │
──────────────────────────────────────────────────────────────
⫴ FIELDS 6
  # Measures 3
  ┌ revenue ───┐ ┌ profit ────┐ ┌ customers ─┐
  │ integer ·… │ │ integer ·… │ │ integer ·… │
  │ ▂▅█▆▃▂▁▃▅▂ │ │ ▃▅▇█▅▃▂▁▂▁ │ │ ▁▂▅▇█▆▄▃▂▁ │
  └────────────┘ └────────────┘ └────────────┘
```

- ein einzelnes `Panel` (`DataPanel`) mit `isFilled` als eigene
  Glass-Fläche, Datensatzname als Titel, rechts der
  Ansichts-Umschalter Profile | Table als `SegmentedControl`;
- Profile ist eine scrollbare Seite (`DatasetProfileView`) aus plain
  Sections mit Kachel-Raster, orientiert am Data Wrangler von VS Code;
- oben Kennzahlen des Datensatzes als `StatTile`, darunter die Fields
  gruppiert nach Semantic Role als Untergruppen (gleiche Gruppen,
  Icons und Labels wie im Build Panel, Identifiers eingeklappt);
- jede Field-Kachel (`FieldProfileTile`) ist quadratisch: Name,
  darunter leise Physical Type, Unique und Missing (nur wenn > 0),
  darunter die Semantic Role als `SelectControl` (deaktiviert, wenn nur
  eine Role erlaubt ist) mit Reset-Button (`IconButton`, ghost, xs) bei
  einem Override, darunter ein `MiniHistogram`, das die restliche Höhe
  füllt;
- Kacheln im `.auto-grid` mit `--grid-repeat: auto-fill` und 180 px
  Mindestbreite: wenige Kacheln behalten ihre Breite und stehen
  linksbündig, statt sich über die ganze Zeile zu dehnen;
- im Data View sind Kacheln pro Field gewollt; die Regel „nicht jedes
  Field als große Card“ gilt für das Build Panel;
- Laden und Fehler des Profils zeigt `EmptyState`; Table bleibt die
  Rohdatenansicht über `DataTable` und funktioniert ohne Profil.

### Table View

```text
 #  │ # revenue      ↓ │ ABC region       │ 📅 date
    │   integer        │   string         │   date
    │   ▂▅█▆▃▂▁▃▅▂     │   █▆▄▂▁▁         │   ▃▅▇█▅▃
────┼──────────────────┼──────────────────┼──────────────
 1  │          12 400  │ EU               │ 2024-01-03
 2  │           9 870  │ US               │ —
```

- echtes `<table>` in einer ruhigen Fläche wie die Profile-Kacheln
  (`--color-surface-subtle`, dünne Linie, `--radius-md`), keine
  zusätzliche Glass Card; die Fläche scrollt horizontal und vertikal;
- Spaltenkopf (`DataTableColumnHeader`): Role-Icon und Name, darunter
  leise der Physical Type, darunter ein `MiniHistogram` mit 20 px Höhe
  über die Spaltenbreite; der Slot bleibt leer, wenn keine passende
  Verteilung vorliegt, damit alle Köpfe gleich hoch sind;
- Icon über `getFieldGroupDefinition` aus der effektiven Role, also
  dieselben Icons wie Build Panel und Profile View;
- Header sticky mit `--color-surface-overlay` und Blur, kräftigere
  Unterkante als die Zeilen; Zeilennummer sticky links mit derselben
  Fläche, die Ecke liegt über beiden;
- nur horizontale Haarlinien, kompakte Zellen, Ellipsis ab 280 px,
  Measures rechtsbündig in tabellarischen Ziffern, fehlende Werte als
  leiser Strich;
- Hover zweistufig: Zeile leicht, Zelle etwas stärker; Electric Blue
  nur für die Zeilennummer bei Hover und den aktiven Sort-Pfeil;
- Sortieren über die Titelzeile im Spaltenkopf: aufsteigend →
  absteigend → unsortiert; aktiver Pfeil dauerhaft sichtbar, inaktiver
  nur bei Hover über dem Kopf (ohne Hover-Gerät immer leise sichtbar);
- Filter-Icon (`IconButton`, ghost, xs) neben dem Sortier-Button, gleiche
  Sichtbarkeitsregel wie der Sort-Pfeil; öffnet ein Glass-`Popover` mit
  einem Control je Semantic Role: Measure `RangeControl` über Stufen der
  Profil-Spanne, Temporal `RangeControl` über die erkannte Granularität,
  sonst `CheckList` mit Suche und Anzahl je Wert; Filter wirken sofort;
- Toolbar über der Table: Zeilenanzahl, aktive Filter als entfernbare
  `Chip`s (`isActive`) und „Clear all“; mit aktiven Filtern ist die
  Leiste in `--color-accent-soft` mit Accent-Rand getönt, sonst ein
  leiser Hinweis auf das Filtern im Spaltenkopf;
- Rows werden beim Scrollen nachgeladen und virtualisiert; beim Laden
  einer neuen Query bleiben die alten Zellen gedimmt sichtbar, Laden,
  Fehler und „No matching rows“ zeigt `EmptyState` unter dem Header.

## 5. Build Panel

Das Build Panel beantwortet:

> Was möchte ich bauen oder verwenden?

```text
BUILD

VISUALS
[ Scatter ] [ Line ] [ Bar  ]
[ Pie     ] [ Donut] [ More ]
─────────────────────────────
DATASET
[▦ sales.csv            ⤒ ]
   184K rows · 6 fields
─────────────────────────────
FIELDS
[ ⌕ Search fields          ]
   # Measures 2
   [ revenue ]
   [ profit  ]
   ABC Dimensions 1
   [ country ]
   📅 Time 1
   [ date    ]
[ + Calculated field       ]
```

### Sections

- Die Bereiche sind einklappbare Gruppen (`Group` mit `collapsible`):
  keine eigene Fläche, kleiner Header in Versalien, Trennung durch eine
  Haarlinie statt durch eine Box.
- Flächen haben nur die Objekte selbst (Kacheln, Dataset-Karte,
  Chips). Keine Kacheln in Kacheln.
- Eine Gruppe innerhalb einer Gruppe ist eine Untergruppe wie im
  Format-Panel: nicht eingerückt, kleiner Titel ohne Versalien, keine
  Trennlinie.
- Der Titel ist sekundär und wird beim Hover primär.
- `Group` bietet dafür `icon` vor dem Titel, `meta` für einen kleinen
  Zusatz dahinter (z. B. die Zahl der Felder), `defaultOpen` und
  `forceOpen`, das die Gruppe anzeigt, ohne ihren eigenen Zustand zu
  verändern (z. B. beim Suchen).
- Titel und Chevron klappen beide; der Chevron steht wie Auge und ＋ in
  der Aktionsspalte, Header-Icons sind einheitlich 14 px.
- `TextInput` nimmt ein optionales dekoratives `icon` links im Feld an
  (z. B. Suche); ohne `icon` bleibt das Markup unverändert.

### Visuals

- Pro Gruppe der Objekt-Registry (`objectGroups`) eine plain Section:
  „Charts“ (`ChartColumn`) und „Cards & Table“ (`LayoutPanelTop`).
- `ObjectPicker`: Icon-Raster aus `getGroupPickerOptions(group)` (Charts
  aus `chartDefinitionList`, Card mit `RectangleHorizontal`); Icon in
  Akzentfarbe, kleines Label.
- Eine Kachel legt ihr Objekt per Klick an; Ziehen auf die Canvas
  gibt es nicht mehr.
- „More“ (`showMore`) ist ein deaktivierter Platzhalter für weitere
  Charttypen, nur in der Section Charts, und kein Eintrag der Registry.
  Geplant: „More“ als Popover mit Suche (siehe `ROADMAP.md`).

### Dataset

- `DatasetCard`: Name, Zeilenzahl (kompakt formatiert) und
  Field-Anzahl, rechts Upload/Replace als Icon-Button.
- Die ganze Karte nimmt Dateien per Drop an.
- Ohne Upload zeigt sie das Demo-Dataset aus dem Backend („Demo
  data“); eine große Upload-Fläche gibt es nicht.

### Fields

- Gruppen über `groupFields` aus `src/datasets/fieldGroups.ts`:

```text
#    Measures      measure
ABC  Dimensions    dimension
📅   Time          temporal
ID   Identifiers   identifier (standardmäßig eingeklappt)
```

- Die Zuordnung Semantic Role → Gruppe liegt nur in `getFieldGroupKey`
  und gilt für Build Panel und Profile View. Maßgeblich ist die
  effektive Role inklusive Nutzer-Override.
- Leere Gruppen werden ausgeblendet; die Anzahl steht als `meta` im
  Gruppen-Header.
- Field Chips zeigen nur den Namen; das Typ-Icon trägt der
  Gruppen-Header. Das Drag-Overlay rendert denselben Chip ohne Icon.
- Field Search filtert nach Namen vor dem Gruppieren; während der Suche
  sind alle Gruppen über `forceOpen` geöffnet.
- „+ Calculated field“ ist ein deaktivierter Einstieg. Calculated
  Fields erscheinen später als normale Fields in ihrer Gruppe, mit ƒx
  am Chip als Herkunftsmarker.

Nicht jedes Field als große Card darstellen.

### Zeitraster am Encoding

- `EncodingsGroup` (`charts/data`) zeigt pro Encoding eine Zeile mit
  Feld-Select; liegt ein Datumsfeld auf X, folgt direkt darunter die
  Zeile „Grain“ (Day, Week, Month, Quarter, Year).
- Ob die Zeile erscheint und was Auto zeigt, kommt aus
  `getEffectiveTimeGrain`, derselben Funktion wie Query und Achse; bei
  Text auf X und beim Scatter fehlt sie.
- Auto steht im Menü als „Auto · Month“ (das native Raster des Felds),
  im Button als „Auto“ (`shortLabel`), weil zwei Wörter nicht ins Feld
  passen; Auto schreibt `timeGrain: null`.
- Eine eigene Zeile statt eines zweiten Selects neben dem Feld
  („date ▾ | Month ▾“), weil zwei Selects nebeneinander im Panel keinen
  Platz haben. Undo über die Action `chart/updateTimeGrain`.

### Sortierung und Top N am Encoding

- Liegt eine Kategorie auf X (Text oder Boolean), folgen im
  `EncodingsGroup` direkt unter dem Feld zwei Zeilen als einfache
  Selects:
  - Sort: Value ↓ · Value ↑ · A–Z · Z–A
  - Show: All · Top 5 · Top 10 · Bottom 5 · Bottom 10
- Ob die Zeilen erscheinen, kommt aus `getEffectiveCategoryOrder`,
  derselben Funktion wie die Query; bei Datums- und Zahlen-X und beim
  Scatter fehlen sie. Grain und Sort/Show schließen sich aus, unter X
  steht höchstens eine der beiden Gruppen.
- Top und Bottom wählen nach Wert aus, Sort ordnet nur die Anzeige
  („Top 5 + A–Z“ = die 5 größten, alphabetisch).
- Die Selects arbeiten mit Choices (`"value-desc"`, `"top-5"`), die
  `charts/data/categoryOrderOptions.ts` in die Spec übersetzt. Ein
  `count` außerhalb der Vorlagen erscheint als eigene Option („Top 7“),
  damit ein späteres Eingabefeld die Spec nicht ändert.
- Kein Details-Popover und kein Eingabefeld; das Build Panel wird später
  als Ganzes umgebaut. Undo über die Action `chart/updateCategoryOrder`.

## 6. Format-Panel

Einstellungen stehen im Format-Panel rechts der Arbeitsfläche, wie das
Design-Panel in Figma oder der Format-Bereich in Power BI: auswählen auf
der Seite, bearbeiten im festen Panel (Bedienung siehe „Bearbeitung am
Chart“). Daten-Zuordnung steht im Build Panel („Chart data“).

### Aufbau: Element, Gruppen, Zeilen (implementiert)

```text
┌─ 🖌  X Axis ▾                       👁 ┐   Kopf: Element + Auge
│ TITLE                              👁 │   Gruppe mit Auge
│ [Aa 12 px   ] [ A  A  A   ]        I  │   Zeilen ohne Label
│ ───────────────────────────────────── │
│ LABELS                                │   kleines Element als Gruppe
│ Layout                                │   Untergruppe
│ [⇕ Auto     ] [↻ 0°       ]           │
│ ───────────────────────────────────── │
│ GRIDLINES                          ⊘ │   aus: nur die Überschrift
│ ───────────────────────────────────── │
│ ZOOM                                  │
│ [🖱 Scroll    ] [▭ Slider    ]         │   Verhalten als Toggles
└───────────────────────────────────────┘
```

- **Hülle:** `FormatPanel` (`shared/ui`) ist ein `Panel` mit
  `side="end"`, einklappbar und so breit wie das Build Panel (228 px).
  `ChartFormatPanel`, `CardFormatPanel` und `DashboardFormatPanel`
  nutzen dieselbe Hülle; es gibt keinen zweiten Inspector.
- **Was es zeigt:** das gewählte Element des ausgewählten Objekts, ohne
  Auswahl das Dashboard (Style, Layout, Background, Animation). Wechselt
  die Auswahl, bleibt das Element, wenn das neue Objekt es hat (z. B.
  Legende von Chart zu Chart), sonst zeigt es „Chart“ bzw. „Card“
  (`resolveFormatElement`).
- **Element:** Der Kopf zeigt das Element als `SelectControl`
  (`variant="title"`). Lässt sich das ganze Element ausblenden (Titel,
  Legende, Farbskala, Achse), steht sein Auge rechts im Kopf
  (`visibility` an `FormatPanel`, benannt „Hide legend“). Ist das
  Element aus, bleibt nur der Kopf.
- **Gruppen:** Ein Element zeigt alle seine Gruppen untereinander. Die
  Überschrift ist klein, in Versalien, mit Haarlinie zur vorigen Gruppe.
  Es gibt keine Klapp-Gruppen: Das Auge ist das einzige Zuklappen, eine
  ausgeblendete Gruppe zeigt nur ihre Überschrift.
- **Kleine Elemente als Gruppen ihres Elternteils:** Data Labels und
  Tooltip stehen als Gruppen Labels und Tooltip in Marks, die Labels
  einer Achse als Gruppe Labels in der Achse, die Selection der Card als
  Gruppe in Value. Sie sind normale `Group`s; ihre eigenen
  Gruppen (Layout, Text, Format) werden darin zu Untergruppen mit
  ruhigerer Überschrift (normale Schreibung, ohne Haarlinie, 4 px zu
  ihren Zeilen). Im Element-Dropdown stehen sie nicht. Die Zuordnung
  steht an einer Stelle (`formatGroups` in
  `objects/formatPanelElement.ts`); jede solche Gruppe trägt ihr
  Element als `data-format-group`.
- **Überschrift:** rechts in der Icon-Spalte der Zeilen höchstens Auge
  oder ＋ (Regel 1 unter „Kompakte Controls“).
- **Zeilen:** kompakt und ohne Text-Label; den Kontext geben die
  Gruppe, Icons im Feld und Tooltips. Seltenes steht hinter ⚙.
- Das Panel scrollt; nach einem Klick auf einen Teil des Objekts holt es
  dessen Gruppe ins Bild (`revealedGroup`, `scrollIntoView` mit
  `nearest`).

### Feste Reihenfolge (implementiert)

Jedes Element ordnet seine Gruppen gleich:

```text
Inhalt → Position → Layout → Shape → Text → Fill → Stroke → Effect
→ Zahlen- und Datumsformat → Unterelemente → Verhalten
```

Ein Element füllt nur die Plätze, die es hat; fehlende Plätze fallen
weg, statt leer oder deaktiviert zu erscheinen. Der Platz ist fest, der
Titel darf zum Element passen (Fill heißt am Container „Background“,
bei Linien „Area“; Stroke heißt bei Linien „Line“, sonst „Border“).
Eine Vorlage, die die folgenden Gruppen auf einmal setzt, steht auf dem
Platz Inhalt vor ihnen, wie Figmas Textstil über den
Typografie-Details: Style ist die erste Gruppe des Dashboards.

| Element                  | Gruppen                                                                                                                |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Chart bzw. Card          | Position (X \| Y) · Layout (W \| H, Padding) · Shape (Radius) · Background · Border · Effects                          |
| Title                    | Content (Text) · Text (mit Alignment)                                                                                  |
| Marks                    | siehe Tabelle unten, zuletzt Labels und Tooltip                                                                        |
| X Axis, Y Axis           | Title · Labels (Layout: Ticks, Rotation · Text · Format) · Line · Gridlines · Zoom (X)                                 |
| Legend                   | Position (Feld mit Raster) · Layout (Gap, Padding) · Shape · Text · Background · Border · Effects · Interaction        |
| Color Scale              | Position (Feld mit Raster) · Layout (W \| H) · Shape · Border · Title · Labels (Layout: Ticks · Text · Format) · Ticks |
| Card Value               | Function (Aggregation) · Text · Format · Selection (Text)                                                              |
| Dashboard (ohne Auswahl) | Style · Layout (Gap) · Background · Animation                                                                          |

Labels in Marks enthält Position, Text und Format (nicht bei
Pie und Donut). Tooltip ist ein Kasten mit Layout (Gap, Padding) ·
Shape · Text · Background · Border · Effects · Format · Behavior
(Trigger; nicht bei Pie und Donut). Die Farbskala hat keine Fläche um
alles: Nur ihr Balken ist ein Kasten (Shape, Border); Title, Labels und
Ticks sind Unterelemente wie an der Achse.

Marks haben feste Plätze in `MARK_GROUP_ORDER`
(`charts/format/marks/MarksElement.tsx`), der einzigen Stelle mit ihrer
Reihenfolge; die Tabelle `chartTypeMarkGroups` füllt sie pro Charttyp
(je Typ eine Datei, z. B. `barMarks.tsx`):

| Platz      | Scatter                                    | Line                   | Bar           | Pie / Donut          |
| ---------- | ------------------------------------------ | ---------------------- | ------------- | -------------------- |
| Data color | Fill mit Datenfarbe                        | Line mit Datenfarbe    | wie Scatter   | Fill mit Palette     |
| Shape      | Symbol, Size bzw. Size range (Size-Feld)   | Straight \| Smooth     | Width, Radius | Inner radius (Donut) |
| Fill       | –                                          | Area (Deckkraft, Auge) | –             | –                    |
| Stroke     | Border                                     | –                      | Border        | Border               |
| Effect     | Effect (＋/−)                              | Effect (＋/−)          | Effect (＋/−) | Effect (＋/−)        |
| Points     | –                                          | Auto \| Always, Auge   | –             | –                    |
| Labels     | Labels mit Auge, Layout, Text, Format      | wie Scatter            | wie Scatter   | ohne Format          |
| Tooltip    | Tooltip mit Auge, Kasten, Format, Behavior | wie Scatter            | wie Scatter   | ohne Behavior        |

- Data color ist die Gruppe, die mit der Datenfarbe gezeichnet wird;
  siehe „Datenfarbe in der Farbzeile“ unter „Kompakte Controls“.
- Labels und Tooltip sind Gruppen wie die anderen; ihr Auge blendet die
  Datenlabels bzw. den Tooltip ein oder aus.
- Welchen Inhalt die Datenlabels zeigen, ist noch fest (Wert bzw. Anteil);
  die Wahl kommt mit „Tooltip-Felder“ (`ROADMAP.md`).

### Position und Layout (implementiert, 3.9)

Wie in Figma beantworten zwei Gruppen zwei Fragen:

| Gruppe   | Frage                                               | Zeilen                                                                                                                             |
| -------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Position | Wo sitzt das Element in seinem Elternteil?          | X \| Y, oder Positionsfeld mit Positionsraster (angedockt: Legende, Farbskala), oder Positions-Icons (Datenlabels); später Drehung |
| Layout   | Wie groß ist es, und wie verteilt es seinen Inhalt? | W \| H · Richtung \| Ausrichtung · Gap \| Padding                                                                                  |

```text
POSITION
[X 0       ] [Y 0       ]
LAYOUT
[W 12      ] [H 14      ]  ·    Icon-Spalte frei (Schloss)
[⛶ 16 px   ]
```

- Position steht im Panel vor Layout. Die Zeilen jeder Gruppe haben eine
  feste Reihenfolge; ein Element zeigt nur seine Zeilen.
- Kein Margin: Der Abstand nach außen ist das Gap des Elternteils, der
  nach innen das Padding. Die Text-Ausrichtung bleibt beim Text.
- `PositionGroup` und `LayoutGroup` bekommen denselben
  Layout-Wert, jede zeigt nur ihre Felder. `alignment` mit einer Seite
  (Legende) ist die Lage an dieser Seite und gehört zur Position, ohne
  Seite ist es die Ausrichtung des Inhalts im Layout.
- Einheit und Grenzen von X | Y und W | H kommen vom Element als Props
  (`unit`, `bounds`): Chart und Card rechnen in Grid-Zellen, begrenzt
  wie beim Ziehen (`getPlaceBounds` neben `movePlace` und
  `resizePlace`); Formen und Textfelder später in Pixeln, ohne Umbau der
  Zeilen. Beide Gruppen bauen ihre Zahlenfelder aus einer Feldtabelle
  (`renderNumberFields`, 9p).
- X, Y, W und H stehen als Buchstaben im Icon-Platz des Felds, wie in
  Figma. Zellen zeigen keine Einheit. Die Icon-Spalte der W|H-Zeile
  bleibt frei für ein späteres Seitenverhältnis-Schloss.
- Die Richtung folgt aus der Position (`getSideOrientation`): oben oder
  unten horizontal, links oder rechts vertikal, bei Legende und
  Farbskala gleich. Die Farbskala hat deshalb kein Richtungs-Control.
- W | H der Farbskala gelten für ihren Balken. Die Spec speichert Länge
  und Dicke (`colorScale.size`); welche davon W und welche H ist, folgt
  aus der Seite, so behält eine verschobene Skala ihre Form.
- Beim Container stehen X | Y in `container.position`, W | H und Padding
  in `container.layout`; ein Element = ein Teil der Spec, eine Group =
  ein Unterteil (`ARCHITECTURE.md`, „Kasten-Modell“).

Welches Element was bekommt:

| Element                  | Position              | Layout                                   |
| ------------------------ | --------------------- | ---------------------------------------- |
| Chart, Card              | X \| Y                | W \| H, Padding                          |
| Dashboard                | –                     | Gap (später Seitengröße W \| H, Padding) |
| Legende                  | Positionsfeld, Raster | Gap, Padding                             |
| Farbskala                | Positionsfeld, Raster | W \| H des Balkens                       |
| Datenlabels              | Positions-Icons       | –                                        |
| Tooltip                  | –                     | Gap (zwischen den Zeilen), Padding       |
| Rechteck, Kreis (später) | X \| Y, Drehung       | W \| H mit 🔒                            |
| Textfeld (später)        | X \| Y                | W \| H, Padding                          |

Jede Gruppe ist kurz, und keine Zeile steht an zwei Orten. Einträge ohne
Klammern sind implementiert, Einträge in Klammern und „später“ geplant.

### Elemente und Groups (implementiert)

Ein Element ist ein Eintrag der Auswahl im Kopf des Format-Panels, z. B.
`LegendElement` oder `AxisElement`; es hat kein eigenes Markup und listet
seine Groups in der festen Reihenfolge, eine pro Zeile (Kette und Regeln
in `DEVELOPMENT.md` §21).

- `Group` (`shared/ui/groups/`) ist der Abschnitt: `title` wird zur
  Überschrift, `visibility` zum Auge darin und `onAdd` zum ＋;
  `children` sind die Zeilen und dürfen fehlen (Gruppe nur mit Aktion).
  Nach ＋ scrollt die Gruppe ins Bild, sobald die neue Zeile gerendert
  ist (`scrollIntoView`, `nearest`), damit sie am unteren Rand des
  Panels nicht übersehen wird. Ohne `title` bleiben nur die Zeilen,
  z. B. im Build Panel unter „Chart data“. `FormatVisibility`
  (`visible`, `onChange`) ist der gemeinsame Typ für das Auge in Gruppe
  und Kopf; sein Name folgt aus dem Titel („Hide gridlines“). Das Auge
  ist überall dasselbe Control (`VisibilityControl`), in der Group wie
  im Kopf des Format-Panels.
- `group` nennt den Teil des Objekts, den die Gruppe formatiert, wenn er
  nicht das Element des Panels ist (`data-format-group`, z. B.
  „labels“ in Marks). Fokus und Hinscrollen lesen es; Aussehen und
  Verhalten der Gruppe ändern sich nicht. Untergruppen erben es.
- Die Überschrift steht auf dem Raster der Zeilen: Ihre Icons sitzen in
  der Icon-Spalte, eine Überschrift mit mehreren Icons verbreitert sie
  nach links. Die Icon-Leiste ist immer so hoch wie ein
  `xs`-Icon-Button, damit erscheinende Icons die Zeilen nicht
  verschieben. Aktionen einer Zeile, z. B. das ⚙ des Paints, stehen in
  deren eigener Icon-Spalte (`Row` mit `details` oder `remove`), nicht
  in der Überschrift.
- Verhalten ohne sichtbaren Teil (Zoom, Legend Interaction, Animation)
  hat kein Auge, sondern ＋/− oder Toggles in der Zeile (Regel 1 unter
  „Kompakte Controls“).
- Jede gemeinsame Group ist ein ganzer Abschnitt mit `value` und
  `onChange` (`TextStyleGroup`, `NumberFormatGroup`, `LayoutGroup`,
  `PositionGroup`, `ShapeGroup`, `StrokeGroup`, `BackgroundGroup`,
  `EffectsGroup`); ein Element gibt jeder ihren Teil mit
  `createParts` (`{...part('textStyle')}`). Teile aus `interaction`
  kommen als eigenes Prop `{ value, onChange }`, z. B. `zoom` der
  X-Achse oder der Klick der Legende.
- `AxisElement` listet Title, Labels, Line, Gridlines und an der X-Achse
  Zoom; die Farbskala nutzt dieselben `TitleGroup` und
  `AxisLabelsGroup`, ohne Drehung und Datum.
- `StrokeGroup` ist die Gruppe eines Strichs (`StrokeStyle`): Ränder,
  Achsenlinie, Gridlines, Ticks und die Linie der Marks. Das Auge kommt
  vom Aufrufer (`getVisibility`), blendet aus und behält die Werte; ein
  sichtbarer Strich hat mindestens 1 px.

Nicht jede einzelne Scalar Property erhält eine eigene Group.

### Kompakte Controls im Figma-Stil (implementiert, 3.4)

Ziel: Das Format-Panel sieht aus und bedient sich wie das Design-Panel in
Figma: dicht, ruhig, Icons statt Text-Labels, eine klare Sprache pro
Ebene. Die Spec hat sich dafür nicht geändert, nur die Darstellung der
Controls.

**Regel 1: drei Ebenen, jede mit eigener Sprache**

| Ebene                  | Inhalt                           | Erlaubte Controls                                                                 |
| ---------------------- | -------------------------------- | --------------------------------------------------------------------------------- |
| 1. Gruppen-Überschrift | Text in Versalien (FILL, STROKE) | rechts in der Icon-Spalte nur Auge oder ＋, nie ein Schalter                      |
| 2. Zeilen              | Werte, kompakt, ohne Text-Label  | Felder mit Icon im Feld, Icon-Gruppen, Toggles mit Icon und Wort, Icon-Toggles, − |
| 3. Details             | seltene Einstellungen            | hinter ⚙ am Zeilenende, als eigenes kleines Popover                               |

- **Auge:** blendet einen sichtbaren Teil ein oder aus (Title,
  Gridlines, Area, Points, Labels, Achsenlinie; im Kopf das ganze
  Element, auch den Tooltip); ausgeblendet zeigt die Gruppe nur ihre
  Überschrift.
- **＋ / −:** eine Sache mit Art und Parametern, die als Ganzes da ist
  oder nicht (Effect, Animation, später Referenzlinien). ＋ in der
  Überschrift setzt einen frischen Standard (`createEffect('glow')`,
  `DASHBOARD_ANIMATION`), − steht am Ende der Zeile; ohne Eintrag zeigt
  die Gruppe nur Überschrift und ＋.
- **Verhalten mit mehreren Wegen:** Toggles mit Icon und Wort in der
  Zeile; alle aus heißt aus (Zoom: Scroll | Slider, `enabled` folgt
  `inside || slider`).
- **Verhalten mit wenigen Modi:** eine Icon-Gruppe mit Wort, die „Off“
  einschließt, als breite Zeile (Legend Interaction: Off | Multi |
  Single, Off entspricht `enabled: false`).
- **Kein Pinsel in Gruppen:** Kleine Elemente sind Gruppen ihres
  Elternteils (Abschnitt 6), es gibt keinen Verweis auf ein anderes
  Element. Der Pinsel steht nur in der Canvas-Toolbar.
- **⚙ des Paints:** Stopps eines Verlaufs, Enden eines Fades oder Range
  der Farbskala stehen hinter dem ⚙ in der Icon-Spalte der Farbzeile
  (`Row` mit `details`, Größe `xs`). Pro Zeile steht dort höchstens
  ein Icon.
- Die Icon-Spalte trägt nur Aktionen (−, ⚙), keine Werte (O7). Eine
  An/Aus-Option, die zu einem Wert gehört, ist eine Option seines
  Controls, z. B. Kursiv im Schnitt „Bold Italic“. Einen `Toggle` gibt
  es nicht mehr.

**Regel 2: Zeilen-Muster der Bausteine**

```text
TEXT
[Aa 14 px      ]  [ A  A  A      ]  [I]
[● Default     ]  [ ≡  ≡  ≡      ]

FILL                          👁
[● ▬▬▬▬▬▬▬▬ ●]  [◐ 90 %      ]   ⚙

STROKE                        👁
[═ 2 px        ]  [ — ┄ ┈      ]
[ ■  ▥  ◎      ]
[● 94A3B8      ]  [◐ 100 %     ]

EFFECT                         ＋
[✦ Glow                         ]   −

FORMAT
[ Currency ▾                      ]
[.0 Auto       ]  [ 1,000 | 1K   ]
[⌶ €1.2K pro Monat                ]

POINTS                        👁
[ ◌ Auto          |  ⊙ Always        ]

ZOOM
[🖱 Scroll     ]  [▭ Slider    ]

INTERACTION
[ ⊘ Off   |  ☑ Multi   |  ☑ Single  ]

ANIMATION                      ＋
[ Ease out ▾   ]  [⏱ 500 ms    ]   −
```

- **Raster der Zeile** (`Row` ohne `label`, `.row-compact`): zwei
  gleich breite Feldspalten und eine Icon-Spalte (`1fr 1fr 24px`,
  Abstand `--row-gap`, Breite `--row-icon-width`). Alle Zeilen und die
  Icons der Überschriften stehen auf diesem Raster, Felder und Icons
  fluchten.
- **Keine halben Zeilen:** Die `Row` zählt ihre Controls, es gibt kein
  Prop dafür:

  | Controls | Aufbau                  | Beispiele                                     |
  | -------- | ----------------------- | --------------------------------------------- |
  | zwei     | Feld \| Feld \| Icon    | Farbe \| Deckkraft, Breite \| Stil der Linie  |
  | eins     | Feld über beide \| Icon | Texteingabe, Effekt, Format, Radius, Position |

  Fehlt ein optionales Control, wird das andere von selbst breit, z. B.
  die Textfarbe ohne Ausrichtung. Die Icon-Spalte bleibt immer frei,
  damit Felder und Icons aller Zeilen fluchten. Zielbild im
  Design-Slice: fast jede Zeile ein Paar; wo das zweite Control fehlt,
  bekommt die Spec ein passendes Feld.

- **Icon der Zeile** (`remove` oder `details`): höchstens ein Icon pro
  Zeile in der Icon-Spalte, Größe `xs`, nur − oder ⚙. Werte links,
  Icons rechts.
- **Mindestbreiten:** Selects zeigen ihren Text ganz, Zahlenfelder mit
  Einheit ab etwa 56 px; passt eine Zeile nicht, wird sie geteilt oder
  das Wort gekürzt (Easing „In-out“). Selects in kompakten Zeilen
  haben links 8 px und rücken den Chevron näher an Text und Rand
  (`--spread-gap` 4 px, rechts 4 px). Optionen einer Icon-Gruppe sind so
  breit wie ihr Inhalt, der Rest wird gleich verteilt.
- **Effekte wie Farben:** ein Feld mit Icon und Name der Art
  (`DetailsControl`) öffnet den Editor, oben die Art als Dropdown,
  darunter ihre Werte. Details-Popovers und Farbwähler öffnen links
  neben der Zeile, oben bündig. Mit `fitsContent` ist das Popover so
  breit wie sein Inhalt statt so breit wie das Panel, z. B. beim
  Positionsraster.
- **Farbzeile** (`PaintRow`, siehe 9q): eine Zeile pro Farbe, überall
  gleich: links das Feld (`PaintControl`: Swatch mit Hex-Wert, „Data“
  oder Typ), rechts die Deckkraft in % (Icon ◐, scrubbable). Jeder
  Swatch öffnet den `PaintEditor`: der Typ als Titel, darunter die
  Groups des Typs (Farbe, Winkel bzw. Form, Stopps). Was ein Ort
  erlaubt, sagt der Aufrufer (`PaintOptions`: Farben und Typen); gibt es
  nichts zu wählen, z. B. die Datenfarbe unter einer Farbskala, zeigt
  der Swatch nur an. Mehrere Farben einer Fläche
  (Hintergründe von Canvas und Container) sind mehrere Farbzeilen mit
  ＋ in der Überschrift und − am Zeilenende (`BackgroundGroup`, 9n).
- **Text:** Zeile 1 Schnitt (Select mit Gewicht und Kursiv, z. B.
  „Bold Italic“) | Größe (Icon Aa, Einheit px); Zeile 2 Farbe
  (`PaintControl` mit nur Solid; die Deckkraft für Text kommt mit der
  Schriftauswahl im Design-Slice) | Text-Ausrichtung
  als Icon-Gruppe, wo das Element sie hat (Titel), sonst ist die Farbe
  breit.
  Zur Trennung von Position, Anordnung und Text-Ausrichtung siehe
  `ARCHITECTURE.md`, „Kasten-Modell“.
- **Stroke:** zuerst die Farbzeile, darunter Breite (Icon ═, Einheit
  px) | Stil als Icon-Gruppe (— ┄ ┈); jede Gruppe beginnt so mit ihrer
  Farbe. Ein Stroke hat genau eine Farbe: Mehrere Farben übereinander
  wirken auf einer Linie kaum, und ECharts zeichnet je Mark eine. Cap,
  Join oder eigene Strichmuster wären eine Formänderung.
- **Effect:** Überschrift mit ＋; die Zeile zeigt Art (Glow ▾ bzw.
  Shadow ▾) | Blur (Icon ◌) | ⚙ | −. Kein Auge, weil `Effect` keinen
  ausgeblendeten Zustand kennt; ein Effekt pro Mark, da ECharts je Mark
  nur einen Schatten zeichnet. Am Container heißt die Gruppe Effects und
  zeigt eine Zeile pro Effekt (siehe 9o).
- **Number Format:** Format-Select (Auto, Number, Percent und die
  Währungen) | Decimals mit Auto (`onAuto`) | ⚙ mit Notation und
  Prefix | Suffix; an Achsenlabels zusätzlich Date im Select.
- **Date Format:** darunter ein breites Select ohne ⚙
  (`DateFormatSelect`, siehe 9m), nur die Vorlagen des Zeitrasters, jede
  als Beispiel; Auto zeigt, was es wählt („Auto · Mar 2025“).
- **Zahlenpaare** in einer Zeile: Size range (⤓ min | ⤒ max), Bar width
  | Radius, Ticks | Rotation der Achsenlabels, X | Y und W | H von Chart
  und Card (Feldtabelle, 9p).
- **Icon-Gruppen** (`SegmentedControl`) zeigen Icon und Wort
  (`OptionLabel`, siehe 9s). Nur Icons, die das Ergebnis zeigen,
  stehen allein (Ausrichtung, Strichstil, Scatter-Symbole, Seiten als
  Pfeile).
- **Position von Legende und Farbskala** als Positionsfeld, das ein
  das Positionsraster öffnet (siehe 9r); **Positionen der Datenlabels** je Charttyp aus `dataLabelPositions` der Registry mit
  eigenen Icons (`charts/chartIcons.ts`) und Wort (Top | Right |
  Inside).

**Datenfarbe als eigene Group (implementiert, Teil 6)**

Die Datenfarbe der Marks steht in der Group Data color
(`DataColorGroup`) auf dem ersten Platz von `MARK_GROUP_ORDER`
(`dataColor`). Sie sagt, **welche** Farbe; Fill, Area und Line sagen
nur, **wie** gemalt wird (Solid, Linear, Radial), immer in der
Datenfarbe (Swatch „Data“). Verläufe der Marks sind damit
Deckkraft-Verläufe der Datenfarbe, und Legende, Tooltip und Labels
haben eine Quelle.

| Chart                     | Paint der Marks                      | Reihenfolge                                     |
| ------------------------- | ------------------------------------ | ----------------------------------------------- |
| Bar, Scatter, Pie / Donut | Fill (Platz `fill`)                  | Data color → Shape → Fill → Border → Effect → … |
| Line                      | Line (Platz `stroke`), Area (`fill`) | Data color → Shape → Area → Line → Effect → …   |

Das Feld der Group folgt dem Farbmodus (`getColorEncodingMode`):

```text
konstant        [● 199E8A          ]      PaintControl + PaintEditor (Solid)
kategorial      [▬▬ Style         ▾]      SelectControl (Paletten)
kontinuierlich  [▓▒░ Scale         ]      PaintControl, Popover: Range + Stops
```

- Unter einer kontinuierlichen Farbskala färbt die Visual Map jede
  Mark: Fill, Area und Line bieten dann nur Solid in der Datenfarbe,
  ihr Swatch zeigt „Data“ ohne Editor. Bei Solid in der Datenfarbe mit
  mehreren Typen erklärt ein `EmptyState` im Editor, woher die Farbe
  kommt.
- Das Popover der Skala ist ein `Editor` mit Titel aus der Group Range
  (Min, Max mit Auto) und der `GradientStopsGroup`, direkt in der
  `DataColorGroup` ohne eigene Datei. Ziehen ab Auto beim echten Wert
  kommt mit dem Slice „Daten für Format-Panel und Canvas“.
- Die Palette ist ein `SelectControl`; Optionen, Farbstreifen und
  Zuordnung liefern reine Funktionen in `charts/format/paletteOptions.tsx`
  (`getPaletteOptions`, `renderPaletteOption`, `toPaletteName`,
  `toPaletteColors`). Das Menü zeigt jede Palette als Farbstreifen mit
  Namen, der Button nur den Streifen; Farben ohne passende Palette zeigen
  „Custom“.
- Spec: `appearance.dataColor` mit `color`, `palette` und `scale`
  (siehe `ARCHITECTURE.md`, „Farbwerte“); das Element Color Scale regelt
  nur die Anzeige der Skala (`colorScale`).

**Regel 3: Details-Popover statt Einrückung**

- ⚙ (`Row` mit `details`, siehe 9h) öffnet ein kleines Popover neben der
  Zeile, verschachtelt über den bestehenden `Popover` (`FloatingTree`);
  höchstens eine Ebene tief, schließt mit Escape und Klick daneben.
- Es hat `.format-widget-subproperties` und die Einrückung ganz
  ersetzt.
- Ab zwei inhaltlich verschiedenen Gruppen bekommt das Popover
  Sections: `Group`s mit Titel direkt im Body, z. B. Offset und
  Color des Schattens. Der Body übernimmt dann den Abstand des
  Format-Panels (12 px); einzelne Zeilen wie Fade bleiben ohne
  Überschrift.
- Der Editor einer Farbe öffnet sich am Swatch statt am ⚙ und hat
  keinen Kopf (`hasHeader={false}`): Seine Zeilen sagen, was er
  bearbeitet, wie beim Picker des Swatches.
- Solange ein Swatch seinen Picker oder Editor offen hat
  (`aria-expanded`), zeigt sein Feld den Fokus-Look; ein Swatch ohne
  Feld, z. B. ein Stopp, einen Ring im App-Akzent.

**Regel 4: Dichte und Ruhe**

- Zeilen 28 px (`--control-height-sm`), Schrift 11 px
  (`--font-size-2xs`), einheitlich wie in Figma: `Row` und `Editor`
  setzen `--control-font-size`, alle Controls lesen sie (außerhalb 12 px).
  Die Menüs der Selects ebenso, ohne Abstand zwischen den Einträgen.
- Felder ohne Rahmen, feine Kante erst bei Hover und Fokus: In
  `.row-compact` und im `Editor` ist `--control-border-color`
  transparent, und Felder, Selects, Segmented, `Button` und
  `IconButton` folgen dieser Variable.
- Glass nur für die Popover-Fläche, innen flach und ruhig.
- Kurze Übergänge (ca. 100–150 ms).
- Zahlenfelder: Pfeile ±1 Schritt, Shift ±10 Schritte, Enter übernimmt,
  Escape verwirft.

**Regel 5: Icons und Barrierefreiheit**

- Icons aus `lucide-react`, in Feldern einheitlich 14 px; eigene Icons
  über `createLucideIcon` im selben Strich (`charts/chartIcons.ts`).
- Ein Icon steht nur allein, wenn es das Ergebnis zeigt (Ausrichtung,
  Label-Positionen, Positionsraster, Strichstil, Scatter-Symbole) oder
  eine Konvention ist (B/I, Auge, ＋/−, ⚙, Pinsel). Sonst Icon und Wort
  oder nur das Wort; Verhalten bekommt immer ein Wort (Scroll, Slider,
  Off, Item, Axis).
- Ein Icon hat nie zwei Bedeutungen, und eine Bedeutung hat immer
  dasselbe Icon, z. B. ⤓ ⤒ für Min und Max bei Size range und
  Aggregationen, ⌜ für den Radius von Balken und Container.
- Jedes Icon ohne Text bekommt `title` und `aria-label` (z. B. „Stroke
  width“, „Advanced number format“); ohne Text-Label sind
  Tooltips die einzige Erklärung.
- Icon-Check vor jedem Slice-Ende: Würde ein neuer Nutzer das Icon ohne
  Tooltip erraten? Wenn nicht, bekommt es ein Wort.

**Komponenten** (erweitert statt neu gebaut):

| Bedarf                                 | Umsetzung                                            |
| -------------------------------------- | ---------------------------------------------------- |
| Zahlenfeld mit Icon, Einheit und Auto  | `NumberControl` mit `icon`, `unit` und `onAuto` (8)  |
| Winkel                                 | `NumberControl` mit `unit="degree"` (Pfeil als Icon) |
| Farbzeile                              | `PaintRow` mit `PaintControl` und `PaintEditor` (9q) |
| Toggle mit Icon und Wort               | `Button` mit `pressed` (Zoom)                        |
| Icon und Wort einer Option             | `OptionItem.icon`, gezeigt von `OptionLabel` (9s)    |
| Zeile auf dem Raster, Zeile ohne Label | `Row` ohne `label`, Breite aus der Zahl der Controls |
| Auge und ＋ in der Überschrift         | `Group` mit `visibility` und `onAdd`                 |
| Gruppe eines kleinen Elements          | `Group` mit `group`                                  |
| Details hinter ⚙                       | `Row` mit `details` (9h)                             |
| Icon und Text, die Details öffnen      | `DetailsControl` (9h)                                |
| 3×3-Raster                             | `SegmentedControl` mit `columns` (9r)                |
| Zahlenzeile X \| Y bzw. W \| H         | Feldtabelle mit `renderNumberFields` (9p)            |

Die Bausteine liefern weiter nur Zeilen; nur deren Inhalt ist kompakt,
dadurch wirkt eine Änderung auf alle Elemente gleichzeitig.

## 7. Control Mapping

### Visual Visibility

Verwenden:

Auge in der Gruppen-Überschrift bzw. im Popover-Kopf
(`FormatVisibility`).

Beispiele:

- Gridlines, Achsenlinie
- Area, Points
- Legend, Data Labels, Chart Title, X/Y Axis, Tooltip

### Boolean Feature

Verwenden:

- eine Sache mit Art und Parametern: ＋ in der Überschrift, − in der
  Zeile (Effect, Animation)
- mehrere unabhängige Wege eines Verhaltens: Toggles mit Icon und Wort
  (`Button` mit `isActive`), alle aus heißt aus (Zoom: Scroll | Slider)
- eine An/Aus-Option, die zu einem Wert gehört: Option des Controls
  dieses Werts, kein Icon-Toggle (Kursiv im Schnitt „Bold Italic“)

Einen `Toggle` (Schalter) gibt es nicht mehr; er wurde in 3.4 entfernt.

### Wenige exklusive Optionen

Verwenden:

`SegmentedControl`, ohne Nachbarfeld über die volle Breite der Zeile,
jede Option mit Icon und Wort (`OptionItem.icon`); nur Icons, die das
Ergebnis zeigen, stehen allein.

Beispiele:

```text
Off | Multi | Single
Item | Axis
Auto | Always
Straight | Smooth
Top | Right | Inside
```

### Viele Optionen

Verwenden:

`SelectControl`; Optionen mit `icon` zeigen es im Menü und im Button
(z. B. Σ Sum, x̄ Mean).

### Color

Jede Farbe wird auf einem Weg bearbeitet: ein Swatch öffnet den
`PaintEditor`, ohne Ausnahme. Die Bausteine bilden eine Leiter nach den
Ebenen aus `DEVELOPMENT.md` §21; keine Stufe gibt es doppelt.

| Ebene     | Baustein             | Aufgabe                                                                        |
| --------- | -------------------- | ------------------------------------------------------------------------------ |
| Primitive | `SwatchButton`       | Punkt einer Farbe oder eines Paints, auch mit Icon (Datenfarbe)                |
| Control   | `PaintControl`       | Feld: Swatch mit Hex-Wert, „Data“ oder Typ; öffnet den hereingereichten Editor |
| Control   | `GradientBarControl` | Verlauf als Balken mit einem Pin je Stopp                                      |
| Row       | `PaintRow`           | Farbzeile: `PaintControl` + Deckkraft, optional Minus                          |
| Group     | `ColorGroup`         | Group „Color“: Presets, Farbfläche mit Hue, Hex-Wert                           |
| Group     | `GradientStopsGroup` | Group „Stops“: Balken, je Stopp Position, Farbe, Deckkraft; Auswahl und ＋     |
| Container | `PaintEditor`        | Typ als Titel, darunter die Groups des Typs                                    |

- Erlaubte Farben und Typen kommen vom Aufrufer (`PaintOptions`, siehe
  `ARCHITECTURE.md`, „Paint“), nie als Schalter am Editor.
- Die Ebene über dem Control (Row oder Group) setzt den Editor ins
  Popover ein, z. B. `<PaintControl><PaintEditor /></PaintControl>`; ein
  Control importiert nie einen fachlichen Editor (§21).
- Orte, die nur eine Farbe speichern, geben sie als Part weiter:
  `toSolidPaintPart` (Text, Datenfarbe, Stopp) und `toFillPart` (Farbe
  mit Deckkraft, z. B. ein Schatten), beide in
  `shared/ui/groups/paintParts.ts`.
- Keine neuen spezialisierten Color Picker erzeugen; jede Farbauswahl
  läuft über die `ColorGroup` im `PaintEditor`.

Das Swatch der aktuellen Farbe hat immer einen dünnen neutralen Ring,
damit eine Farbe nah an der Fläche sichtbar bleibt, z. B. ein
Graphit-Hintergrund; der Leuchtring bleibt der Auswahl im Picker
vorbehalten.

### Offener numerischer Wert

Verwenden:

`NumberControl` mit Icon und Einheit im Feld (siehe 8)

Beispiele:

- Font Size, Stroke Width, Bar Width, Radius
- Gap, Padding
- Tick Count und Decimals mit Auto (`onAuto`)

### Begrenzter visueller Wert

Verwenden:

ebenfalls `NumberControl`, begrenzt über `min` und `max`; Winkel mit
`unit="degree"`. Im Popover gibt es keine Slider mehr (`Slider` wurde in
3.4 entfernt).

Beispiele:

- Opacity (%), Point Size, Glow Intensity
- Animation Duration (ms)
- Rotation der Achsenlabels (°)

### Numerisches Intervall

Verwenden:

- im Format-Panel ein Zahlenpaar in einer Zeile (Size range: ⤓ min |
  ⤒ max), die Grenzen gegenseitig begrenzt
- `RangeControl` über feste Stufen, wenn das Intervall über einer Skala
  gewählt wird, mit `formatStep` beschriftet (Table Filter)

### Field

Verwenden:

`Field Picker / Combobox`

Drag & Drop soll zusätzlich möglich sein, wenn es zum Workflow passt.

### Multiple Fields

Verwenden:

`Multi-Select / Chips`

### Text

Verwenden:

`Text Input`

### Moderne Control Patterns

Cevyn bevorzugt direkte, visuelle Controls gegenüber Texteingaben und
langen Dropdowns. Für neue Controls wird zuerst geprüft, ob eines der
folgenden Patterns passt.

Status: `implementiert`, `teilweise`, `geplant`.

| Pattern                      | Beispiel in Cevyn             | Nutzen                                           | Status                                                                             |
| ---------------------------- | ----------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------- |
| Scrubbable Number            | Font Size, Radius, Opacity    | Wert direkt ziehen statt eintippen               | implementiert (`NumberControl`)                                                    |
| Modifier Scrubbing           | Shift = grob, Alt = fein      | präzise Einstellung                              | teilweise (Shift ×10 bei den Pfeiltasten)                                          |
| Visual Position Picker       | Legend, Label Position        | 3×3-Feld bzw. Icons statt Dropdown               | implementiert (Positionsraster, Label-Positionen mit Icons)                        |
| XY Pad                       | Offset X/Y                    | Punkt in kleiner Fläche verschieben              | geplant                                                                            |
| Rotation Dial                | Axis Label Rotation, Verlauf  | Winkel als Pfeil sehen und ziehen                | implementiert (`NumberControl` mit `unit="degree"`)                                |
| Gradient Editor              | Verläufe, Color Scale         | Stops direkt auf dem Verlauf bewegen             | implementiert (`GradientStopsGroup` mit Pins auf dem Balken)                       |
| Field Wells / Drop Zones     | X, Y, Color, Size             | Field direkt auf ein Encoding ziehen             | implementiert (`EncodingDropSlots`)                                                |
| Chips / Tokens               | Filter, Series, Dimensions    | kompakt, sortierbar, entfernbar                  | teilweise (Field Chips, Filter-Chips der Table)                                    |
| Searchable Combobox          | Field Picker                  | tippen statt lange Listen durchsuchen            | geplant                                                                            |
| Visual Select                | Symbol, Line Style, Schnitt   | echte Vorschau statt Text                        | implementiert (Icon-Gruppen, Paletten mit Farbstreifen, Schnitte in ihrer Schrift) |
| Inline Text Editing          | Titel, Achsen, Dashboard-Name | Text direkt am Objekt bearbeiten                 | teilweise (`EditableText`, `TextInput` inline)                                     |
| Context Toolbar              | selektierter Chart            | wichtigste Aktionen direkt am Objekt             | geplant                                                                            |
| Command Palette              | ⌘K → „Add reference line“     | schnelle Bedienung ohne UI-Suche                 | geplant                                                                            |
| Inline Popover               | Farbe, Tooltip, Axis          | Details dort bearbeiten, wo sie gebraucht werden | teilweise (`SwatchButton`, `DetailsControl`)                                       |
| Mini Preview Control         | Line Width, Line Style, Area  | Einstellung direkt als Vorschau sehen            | geplant                                                                            |
| Direct Manipulation im Chart | Reference Line                | Element im Chart direkt ziehen                   | geplant                                                                            |
| Smart Defaults + Auto        | Axis Min/Max, Tick Count      | Werte nur bei Bedarf setzen                      | teilweise (Achsentitel, `onAuto` für Ticks und Decimals)                           |

Regeln:

- Ein Pattern wird als wiederverwendbares Control in `shared/ui`
  gebaut und nicht als One-off in einer Group.
- Jedes visuelle Control bietet zusätzlich eine präzise Eingabe oder
  Anzeige des Werts.
- Der Status in dieser Tabelle wird erst angepasst, wenn das Pattern im
  Code existiert.

## 8. NumberControl

`NumberControl` ist das wiederverwendbare numerische Control: ein Griff
(`Button`, `ghost`) und ein `NumberInput` im Modus „übernehmen“.

Es ist das eine Zahlenfeld im Format-Panel, für offene und für
begrenzte Werte:

```text
[═ 2 px     ]   Icon im Feld, Wert, Einheit
[⌁ Auto     ]   ohne Wert: Auto
```

- `icon` steht links im Feld und ist der Griff: seitlich ziehen ändert
  den Wert (`pixelsPerStep`, Standard 6 px je Schritt); ohne `icon`
  zeigt das Feld einen Griff.
- `unit` steht hinter dem Wert, z. B. `px`, `%`, `ms` oder `°`.
- `min`, `max` und `step` begrenzen ziehen, tippen und Pfeiltasten
  gleich; Pfeile ±1 Schritt, Shift ±10 Schritte, Enter übernimmt,
  Escape verwirft den Entwurf.
- `onAuto` erlaubt einen automatischen Wert: `value` ist dann `null`,
  das leere Feld zeigt „Auto“, Leeren ruft `onAuto`, Ziehen oder Pfeile
  starten beim Minimum (Tick Count der Achsenlabels, Decimals).
- `unit` kommt aus `NUMBER_UNITS` (`controls/numberUnits.tsx`) und
  nennt, was das Modell speichert: `px`, `ms`, `percent` (gespeichert wie
  gezeigt, z. B. Donut-Innenradius), `fraction` (gespeichert 0–1,
  gezeigt 0–100 %, z. B. Deckkraft) und `degree`. Wert, Grenzen und
  Schritt übergibt der Aufrufer wie gespeichert; die Einheit rechnet
  für das Feld um und gibt Standardgrenzen (`fraction` 0–1, `degree`
  ±90).
- `degree` zeigt als Icon einen Pfeil, der in Richtung des Winkels zeigt
  (beim Verlauf von Start nach Ende); der Verlauf nutzt ±180.

## 9. ColorGroup und Presets

`ColorGroup` ist die eine Farbauswahl, die Group „Color“ im Zweig
Solid des `PaintEditor`: oben die Preset-Swatches, darunter die
Farbfläche mit Hue (`react-colorful`) und das Hex-Feld. Wert und
Rückgabe sind ein `ColorValue` (siehe ARCHITECTURE, „Farbwerte“).

Grundstruktur:

- eine Reihe Swatches: vorn die Farben des Dashboard-Styles (Text,
  Muted, Accent, Data 1–5) aus dem Context `SharedColorPresets`, den die
  App aus dem Style befüllt (`createStyleColorPresets`), danach die des
  Einsatzorts (`presets`, `ColorPreset` in `colorPresets.ts`), z. B. der
  Swatch „Data“ (`DATA_COLOR_PRESET`, Icon statt Farbe) dort, wo die
  Datenfarbe erlaubt ist; `joinColorPresets` lässt doppelte Farben weg;
  ohne Swatches entfällt die Reihe; der Mindestabstand ist 4 px, die
  Swatches verteilen sich über die Breite
- Farbfläche und Hex-Feld für eine eigene Farbe

Die Schnellauswahl ist an jedem Einsatzort gleich, wie „Document
colors“ in Figma: Texte, Linien und Rahmen, Marks, Verläufe, Flächen von
Container und Canvas, Schatten.

- Ein Klick schreibt den Wert; nichts bleibt mit dem Style verknüpft.
  Nach einem Wechsel des Styles zeigen die Swatches dessen Farben,
  gewählte Werte bleiben.
- Es gibt kein „Default“: Den Ausgangszustand eines Elements stellt das
  Anwenden des Styles wieder her.
- Das Feld neben dem Swatch zeigt den Hex-Wert, nie einen Rollennamen.
- Das Label eines Swatches ist zugleich sein Hover-Titel.

Die Farbfläche zeigt die aktuelle Farbe; bei der Datenfarbe startet sie
bei einer festen Startfarbe. Farbfläche und Hex-Feld liefern immer eine
feste Farbe. Ein Klick auf einen Preset lässt den Picker offen.

Active State eines Presets:

- Electric Blue Ring;
- subtiler Glow;
- nicht nur Farbe als Zustandsindikator.

Eine Farbe ohne passenden Swatch markiert keinen Swatch. Die Deckkraft
ist kein Teil von `ColorValue`; sie steht in der Farbzeile neben dem
Feld (`PaintRow`).

## 9a. Ausrichtung

Die Ausrichtung ist ein `SegmentedControl` mit `iconOnly` und den
Optionen `ALIGNMENT_OPTIONS` (`shared/ui/groups/alignmentOptions.ts`):
`Alignment` (`start | center | end`, aus `shared/alignment.ts`)
mit Ausrichtungs-Icons, das Wort bleibt Name und Tooltip. Sie steht in
der `TextStyleGroup`, wenn der Text eine Ausrichtung hat
(`textStyle.textAlign`, heute der Objekttitel). Die Lage der Legende an
ihrer Seite (`position.alignment`) wählt das Positionsraster (9r). Ausrichtungen im
Domain Model verwenden immer `start | center | end`, nicht
`left | right`.

## 9b. EditableText

`EditableText` bearbeitet Text direkt am Objekt:

- Anzeige als Text mit Text-Cursor und dezenter Hover-Fläche; die
  Textkante springt dabei nicht;
- Klick öffnet ein Input mit markiertem Text;
- Enter oder Blur übernimmt, Escape verwirft;
- leerer Text bedeutet automatischer Wert, der als Placeholder
  erscheint;
- Tastaturereignisse im Input werden nicht an Canvas-Shortcuts
  weitergegeben.

Inline-Editing und Format-Panel ändern denselben Wert über dieselbe
Action.

Die Edit-Hälfte ist als `TextInput variant="inline"` eigenständig
nutzbar, z. B. als Overlay über Text, den nicht HTML rendert
(Achsentitel in ECharts). Den Entwurf mit Enter/Escape/Blur liefert
`Input` im Modus „übernehmen“; die Variante ergänzt Fokus mit
Markieren, Trimmen und die Tastatur-Isolation. Ein Pointer-Down außerhalb des Inputs übernimmt den
Wert, auch wenn eine Bibliothek das Default-Verhalten unterdrückt.

Gemeinsames Styling liegt in `EditableText.css`:

- `.editable-text-input` für jedes Inline-Input;
- `.editable-text-highlight` für die Hover-Fläche, wenn der Text nicht
  als `EditableText`-Button gerendert wird.

Komponentenspezifische Klassen wie `.chart-axis-title-input` und
`.chart-axis-title-hover` enthalten nur Position und Größe, keine
eigene Optik.

## 9c. CommandButton

`CommandButton` (`app/`) rendert einen `WorkspaceCommand` als
`IconButton`: Label, Icon und Aktion kommen aus dem Command, `disabled`
aus `isEnabled`. Toggle-Commands (z. B. Format) setzen `pressed`; der
Button erscheint dann gedrückt und trägt `aria-pressed`.
`size` (`sm | md`) und `variant` (`default | ghost`)
werden an `IconButton` durchgereicht; das Icon ist 16 bzw. 18 px groß.
Der Hover-Titel nennt das erste Tastenkürzel des Commands, z. B.
„Undo (⌘Z)“ auf dem Mac bzw. „Undo (Ctrl+Z)“ sonst
(`formatShortcut`); Commands ohne Kürzel zeigen nur das Label.

Buttons für Workspace-Befehle werden immer über `CommandButton` aus der
Registry gebaut, nicht als eigener `IconButton` mit eigenem Handler.
So bleiben Button und Shortcut derselbe Befehl.

`IconButton` zeigt `disabled` mit reduzierter Opacity, Cursor
`not-allowed` und ohne Hover-Effekt.

`Button` ist die Basis jedes Buttons. `kind` legt die Form fest: `text`
(Standard), `icon`, `tile` (Kachel, z. B. ein Charttyp im Picker),
`swatch` (Farbpunkt) und `chip` (Pille, z. B. ein Feld); die dünnen
Varianten `IconButton`, `SwatchButton`, `SelectButton` und `Chip` setzen
nur ihre Art und ihre Props. `pressed` markiert einen Schalter, der
gedrückt bleibt (`aria-pressed`), `isActive` eine gewählte Option ohne
Schalter, z. B. im Menü. `ref` ist ein normales Prop (React 19).

`IconButton` bietet `size` (`xs | sm | md`, Standard `md`) und
`variant` (`secondary | ghost`, Standard `secondary`). `ghost` hat in Ruhe
und beim Hovern keine Fläche und keinen Rahmen; aktiv zeigt er wie
jedes Control die graue Fläche `--color-surface-active`. Für ruhige
Aktionen in Section-Headern, der Canvas-Toolbar und der Rail.

`Button` (mit Text) bietet `size` (`sm`: Höhe `--control-height-sm` wie
die übrigen Controls einer `Row`; ohne `size` bestimmt der
Kontext die Höhe) und `variant` (`secondary`, Standard, Fläche wie
Felder; `accent`, tonal: Akzent-Text auf `--color-accent-soft` mit
Akzent-Rand, Hover mit `--shadow-accent`). `accent` hebt eine
weiterführende Aktion hervor, z. B. „Edit ›“ von den Marks zum Tooltip.
Ein solider Primary-Button ist bewusst nicht vorhanden: Er bleibt
abschließenden Aktionen vorbehalten (Speichern, Bestätigen), die es im
Editor bisher nicht gibt, weil Änderungen sofort wirken.

## 9d. StatTile

`StatTile` ist eine ruhige Kennzahl-Kachel auf `Tile`-Basis (keine
Glass-Fläche, nicht interaktiv): Icon und Label als `IconBadge`, große
Zahl (`--font-size-lg`, tabular nums), optional ein Anteilsbalken
(`share` von 0 bis 1) und ein leiser Hinweis (`hint`, einzeilig mit
Ellipsis und Tooltip).

- `value` ist bereits formatiert; formatiert wird über
  `src/shared/format/formatNumber.ts`.
- Der Balken zeigt immer den Anteil des Werts am Ganzen.
- Padding und Radius entsprechen den Chart-Picker-Kacheln. Andere
  Kacheln (z. B. `FieldProfileTile`) nutzen die Basisklassen
  `stat-tile` und `stat-tile-hint` statt eigener Kopien.

## 9e. MiniHistogram

`MiniHistogram` zeichnet eine Liste von `HistogramBar`s (`count`,
`label`, optional `isMuted`) als kleine Balken in Electric Blue, in
reinem CSS ohne ECharts.

- Höhe relativ zum größten Balken; leere Bins bleiben als 1-px-Linie
  sichtbar.
- Jeder Balken liegt in einer Spalte über die volle Höhe; der Tooltip
  zeigt Label und Anzahl.
- `isMuted` dämpft einen Balken, z. B. „Other“ bei Dimensions.
- Standardgröße 96 × 32 px, anpassbar über `--mini-histogram-width`
  und `--mini-histogram-height` (Field-Kachel: füllt die Resthöhe,
  Spaltenkopf der Table: 20 px).
- Die Komponente kennt keine Fields; die Umrechnung aus dem Profil
  liegt in `createDistributionBars`.

## 9f. CheckList

`CheckList` ist eine kontrollierte Mehrfachauswahl: `options` (`label`,
`value`, optional vorformatiertes `detail` wie eine Anzahl), `values`
und `onValuesChange`.

- Zeilen sind `Button`s mit `role="checkbox"` und `aria-checked`;
  Electric Blue nur im Kästchen, die Zeile bleibt ruhig.
- Die Liste scrollt ab 240 px selbst.
- `search` (`value`, `onValueChange`, optional `placeholder`) setzt ein
  Suchfeld (`TextInput` mit Lupe) über die Liste; es scrollt nicht mit.
  Die Liste meldet nur den Text, passende Optionen sucht der Aufrufer,
  z. B. der Table Filter auf dem Server. Ein Slicer kann die Suche
  später per Schalter ein- oder ausblenden.
- Die Komponente kennt keine Fields oder Filter; Einsatz im Table
  Filter, später für Slicer.

## 9g. RangeControl

`RangeControl` wählt einen Bereich über feste Stufen (`steps`, Zahlen
oder Daten) mit zwei nativen Range-Inputs auf einer Spur; die Griffe
können sich nicht überholen.

- `start` und `end` sind Stufen, `null` heißt offene Seite: Ein Griff an
  der ersten oder letzten Stufe lässt seine Seite offen, der volle
  Bereich ist also kein Filter (`rangeSteps.ts`, mit Test).
- Start und Ende stehen mit `formatStep` formatiert unter der Spur.
- Thumb in `--color-control-handle` mit Accent-Rand, nur der gewählte
  Bereich in Electric Blue.
- Hat ein Feld nur eine Stufe, zeigt der Aufrufer einen Hinweis statt
  der Spur (Table Filter: „All rows share one value.“).
- Die Komponente kennt keine Fields oder Filter; Einsatz im Table
  Filter, später für Slicer.

## 9h. Popover

`Popover` ist die eine schwebende Fläche für Dropdowns, Farbwähler und
Einstellungen am Chart (Floating UI, Portal, Schließen per Escape oder
Klick daneben):

- `renderTrigger` rendert einen eigenen Auslöser; alternativ
  positioniert `anchor` das Popover an einem Element oder einem
  virtuellen Rechteck, ohne eigenen Button (z. B. neben einem Chart).
- Ein optionaler `title` erzeugt einen Header mit Titel und einem
  Schließen-Button (`IconButton`, `ghost`, `xs`, benannt nach `label`).
  `title` ist ein Slot (`ReactNode`), z. B. Icon plus `SelectControl`
  im Kopf. Ohne `title` bleibt das Popover kopflos (Dropdowns,
  Farbwähler). `actions` nimmt Controls vor dem Schließen-Button auf.
- `SelectControl` hat eine `variant`: `control` (Default, Feld mit
  Rahmen, Menü so breit wie das Feld) und `title` (liest sich als
  Überschrift: ohne Rahmen und Fläche, Titel-Schrift, Hover leicht
  gedimmt, Menü so breit wie nötig). Das Menü (`SelectMenu`) hat
  28-px-Zeilen ohne Abstand mit 12-px-Schrift; Optionen zeigen Icon und
  Wort (`OptionLabel`), die gewählte einen Haken. Eine Option mit
  `disabled` (`OptionItem`) bleibt sichtbar, aber gedimmt und nicht
  wählbar, z. B. ein zweiter Background Blur.
- Details hinter ⚙: `Row` mit `details` setzt ein `IconButton`
  (`Settings2`, `ghost`, `xs`, gedrückt solange offen, benannt
  „Advanced …“) in die Icon-Spalte, das ein `Popover` (`editor`) mit
  `Editor` (Titel und Schließen) und den seltenen Zeilen öffnet, z. B.
  die Range der Farbskala oder Typ und Fade einer Serienfarbe.
  `DetailsControl` öffnet Details über Icon und kurzen Text im Feld,
  z. B. die Art eines Effekts oder Prefix | Suffix des Zahlenformats;
  `fitsContent` gibt den Details die Breite ihrer Zeilen. `open` und
  `onOpenChange` am `Popover` lassen den Aufrufer es steuern, z. B.
  nach ＋ in einer Liste.
- Verschachtelte Popovers bilden einen `FloatingTree`: Ein Klick in
  ein Kind-Popover (z. B. Farbwähler in einem Details-Popover) schließt
  das Eltern-Popover nicht.
- `keepOpenOn` (CSS-Selektor) nimmt Bereiche außerhalb vom Schließen
  per Klick aus, z. B. einen Auslöser, der das Popover selbst schließt. Floating UI schließt sonst schon bei `pointerdown`, und der
  folgende Klick würde es wieder öffnen.
- Positionierung: `flip` wechselt die Seite, `shift` hält das Popover
  im Viewport, bei Platzmangel auch quer zur Platzierung. Ein Popover
  neben einem sehr breiten Chart liegt dann notfalls über ihm, statt
  abgeschnitten zu werden.

## 9i. EmptyState

`EmptyState` ist das eine Muster für leere, ladende und fehlerhafte
Bereiche (Canvas, Chart, Data View, Table). Unterschiede laufen über
Props, nicht über Sonderkomponenten:

| Prop          | Werte                             | Wirkung                                                               |
| ------------- | --------------------------------- | --------------------------------------------------------------------- |
| `icon`        | ReactNode                         | Icon über dem Titel; Größe steuert das CSS                            |
| `iconVariant` | `badge` (Default), `illustration` | kleiner Kreis für Status oder großes, blasses Icon                    |
| `tone`        | `neutral` (Default), `danger`     | `danger`: Titel und Icon rot, Badge mit Danger-Fläche, `role="alert"` |
| `size`        | `md` (Default), `sm`              | `sm` für Chart-Karten: weniger Padding, kleinere Schrift              |

- `illustration` steht für „hier fehlt noch etwas“: leere Canvas
  (`LayoutDashboard`), leeres Chart (Icon des Charttyps aus
  `chartDefinitions`, damit leere Charts unterscheidbar bleiben).
- `badge` steht für Status: Laden (`LoaderCircle` mit Utility
  `.spin`), keine Treffer (`SearchX`), Fehler (`TriangleAlert`).
- Status-Helper wie `getTableStatus` geben direkt `EmptyStateProps`
  zurück.
- Im Chart liegt der Zustand über dem Canvas (`.chart-state`); das
  ECharts-Canvas ist dann per `visibility` ausgeblendet, damit leere
  Achsen oder der Pie-Ring den Hinweis nicht überdecken.

## 9j. TextStyleGroup

`TextStyleGroup` ist die eine Group für das Aussehen eines Textes
(`TextStyle`). Eigene Zeilen davor gehen als `children` hinein, z. B.
der Text eines Achsentitels:

- Zeile 1: Schnitt (`SelectControl`, sechs Schnitte von Inter: Light,
  Medium, Bold, je aufrecht und kursiv; jede Option in ihrer eigenen
  Schrift) | Size (`NumberControl`, Icon Aa, px). Gewicht und Kursiv
  bleiben im Modell getrennt (`fontWeight`, `fontStyle`), die Zuordnung
  steht in `fontFaceOptions.ts`.
- Zeile 2: Color (`PaintControl` mit `PaintEditor`, nur Solid, über
  `toSolidPaintPart`) | Ausrichtung (`SegmentedControl`, `iconOnly`),
  wenn der Wert `textAlign` hat (Objekttitel), sonst ist die Farbe
  breit. Texte, die ECharts setzt, haben keins
  (`Omit<TextStyle, 'textAlign'>`)
- `label` benennt die Controls für Screenreader, z. B. „Legend text“
  → „Legend text color“
- `minFontSize`/`maxFontSize` begrenzen die Größe (Standard 9–28), z. B.
  11–20 für Titel im festen Header, 16–96 für den Card-Wert
- der Picker der Color-Zeile zeigt die Farben des Styles (siehe 9);
  einen Default gibt es nicht

Keine Varianten über Flags: Die Group zeigt die Felder, die ihr Wert
hat; was ein Element zusätzlich braucht, ist eine eigene Zeile davor.

`TitleGroup` ist ihre Variante für einen Titel (`Title`: `text`,
`textStyle`, `visible`): zuerst der Text mit dem Standardtitel als
Platzhalter, dann die `TextStyleGroup`. Ein leerer Text wird `null`
(`toTitleText`) und zeigt wieder den Standard.

## 9k. StrokeGroup

`StrokeGroup` ist die Group für das Aussehen einer Linie oder eines
Umrisses (`StrokeStyle`), nach demselben Muster wie `TextStyleGroup`: eine
ganze Group mit `value` und `onChange`, `label` für Screenreader, `title`
für ihre Bedeutung (Border, Line, Gridlines, Ticks).

- zuerst die Farbzeile (`PaintRow`, siehe 9q): Feld und Opacity, Typ und
  Verlauf im Editor hinter dem Swatch
- darunter Width (`NumberControl`, Icon ═, px, `minWidth` bis
  `maxWidth`, Standard 1–8) | Style (Icon-Gruppe Solid/Dashed/Dotted mit
  `.line-style-preview`)
- `options` sagen, welche Farben und Typen der Strich erlaubt; Standard
  sind eigene Farben, Solid oder Linear (`STROKE_PAINT_OPTIONS`), die
  Linie der Line-Marks malt nur in der Datenfarbe
- das Auge kommt nur über `visibility`: Ein Strich mit Auge ist in der
  Spec ein `StrokeAppearance` (`visible`, `stroke`), der Aufrufer gibt
  den Strich und das Auge des Teils, z. B. `{...line('stroke')}` und
  `visibility={getVisibility(part('line'))}`
- genutzt von Achsenlinie, Gridlines und Ticks der Farbskala (bis 4 px)
  und ohne Auge von der Linie der Line-Marks (mit der Datenfarbe); später
  Tables
- `BorderGroup` ist die Hülle für Ränder mit Auge (Kästen, Balken,
  Scatter-Punkte, Pie-Segmente): Sie liest den `StrokeAppearance`, heißt
  immer „Border“ und bietet einen Verlauf nur, wo der Renderer ihn
  zeichnet (`SURFACE_CAPABILITIES`, Prop `renderer`)

## 9l. Style-Bausteine und Abdeckung

`TextStyle` ist das Muster für wiederkehrende Formatierung: ein Werttyp
ohne Domänenwissen in `shared/`, eine Controls-Komponente mit immer
denselben Zeilen und je eine Übersetzung pro Renderer (CSS, ECharts).
In der Spec steht der Baustein als benanntes Unterobjekt (z. B.
`title.textStyle`), damit eine Gruppe im Popover genau einem Typ
entspricht.

Vorhandene Bausteine:

- `TextStyle` mit `TextStyleGroup` (siehe 9j), als Titel `Title` mit
  `TitleGroup`: Objekt (`object.title`), Achsen und Farbskala
- `StrokeStyle` mit `StrokeGroup` (siehe 9k), mit Auge als
  `StrokeAppearance` (`visible`, `stroke`) und `BorderGroup`: Ränder
  der Kästen (`container.border`, `legend.border`, `bar.border` der
  Farbskala), Rahmen der Marks (`bar.border`, `scatter.border`,
  `pie.border`), Achsenlinie und Gridlines (`xAxis.line`,
  `xAxis.gridLines`) und Ticks der Farbskala (`colorScale.ticks`);
  ohne Auge die Linien-Marks (`line.stroke`, in der Datenfarbe)
- `NumberFormat` mit `NumberFormatGroup` (siehe 9m):
  Achsenbeschriftung (`AxisLabelsAppearance.numberFormat`), Werte der
  Farbskala (`colorScale.labels.numberFormat`), Card-Wert, Datenlabels
  und Tooltip (`interaction.tooltip.numberFormat`)
- `Fill` mit `PaintRow` (siehe 9q): Fläche unter Linien
  (`line.area`), Balken (`bar.fill`), Scatter-Punkte (`scatter.fill`)
  und Pie-Segmente (`pie.fill`), alle in der Datenfarbe (Solid, Fade
  oder radial); dazu als Liste `Fill[]` mit
  `BackgroundGroup` (siehe 9n) die Hintergründe von Container und
  Canvas (`container.background`, `canvas.background`) mit eigener
  Farbe oder Verlauf. Fill und Stroke teilen den `Paint` (siehe 9q)
- `Effect` mit `EffectControls` (siehe 9o): Glow in der Farbe der Serie
  bzw. des Segments oder Schatten mit eigener Farbe auf allen Marks
  (`line.effect`, `bar.effect`, `scatter.effect`, `pie.effect`)
- `Surface` mit `ShapeGroup`, `BackgroundGroup`, `BorderGroup` und
  `EffectsGroup` (siehe 9o): die Fläche eines Kastens
  aus Gruppen Shape (Radius), Background (`BackgroundGroup`), Border
  (`BorderGroup`) und Effects (`SurfaceEffect[]` mit
  `EffectsGroup`: Schatten, Innenschatten, Background Blur
  und Korn); flach in den Teil gemischt (`Surface & {…}`, keine Ebene
  `surface`): am Container (`container.shape`, `.background`, `.border`,
  `.effects`), an der Legende (`legend.shape` usw.), am Tooltip
  (`tooltip.shape` usw., Renderer `css`) und in Teilen am Balken der
  Farbskala (`colorScale.bar`: `shape` und `border`)
- `Position` mit `PositionGroup` und `Layout` mit `LayoutGroup` (siehe
  9p): Container (`container.position` X | Y, `container.layout` W | H
  und Padding), Dashboard (`dashboard.layout`), Legende
  (`legend.position`, `legend.layout`), Farbskala
  (`colorScale.position`, dazu W | H aus `colorScale.size`), Tooltip
  (`tooltip.layout`) und Datenlabels (`dataLabels.position`); die
  Ausrichtung des Titels (`title.textStyle.textAlign`) steht beim Text
  (`TextStyleGroup`)

Schatten von Marks und Container teilen `Shadow` und seine Gruppen im
`EffectEditor`.

Jedes Farbfeld dieser Bausteine ist ein `ColorValue`; die Farbauswahl
nutzt die `ColorGroup` mit der Reihe ihres Einsatzorts (siehe 9).

Ein neuer Baustein lohnt sich erst, wenn mindestens zwei Elemente ihn
tatsächlich nutzen oder der zweite Nutzer konkret geplant ist.
Erweiterungen bestehender Bausteine sind neue Felder oder neue
Varianten (`kind`), keine Formänderung.

### Formen und Serienfarbe

Jedes sichtbare Teil hat eine von drei Formen; aus der Form folgen die
Bausteine:

| Form   | Beispiele                                                                       | Bausteine                                                      |
| ------ | ------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Fläche | Container, Balken, Scatter-Punkt, Pie-Segment, Fläche unter Linie, Hintergründe | `Fill` bzw. `background`, Rahmen als `border`, Effect          |
| Linie  | Linien-Serie, Gridlines, Achsenlinie                                            | `stroke`, Effect                                               |
| Text   | Titel, Achsenbeschriftung, Datenlabel, Card-Wert                                | `textStyle`, bei Zahlen `numberFormat`, bei Datum `dateFormat` |

Marks (Balken, Linien, Punkte, Segmente) malen in der Datenfarbe
(`{ kind: 'series' }`), die die Group Data color festlegt; alle übrigen
Teile haben eine feste Farbe als `ColorValue`.

Feldnamen sind überall gleich: `textStyle`, `numberFormat`, `stroke`
(Linie), `border` (Umriss einer Fläche), `fill` (Fläche einer Serie),
`background` (feste Fläche), `effect`. Eine Suche nach dem Feldnamen
zeigt damit den Ist-Stand im Code.

### Ist und Soll

Planungsgrundlage für fehlende Formatierung; Spec-Pfade relativ zur
jeweiligen Appearance. Die Liste beschreibt den implementierten Stand
und wird mit jedem Baustein oder Element aktualisiert. Die Reihenfolge
der offenen Punkte steht in `ROADMAP.md`.

✓ vorhanden · ○ fehlt (geplant) · später: nach dem Alpha

Dashboard

| Teil      | Form   | Ist                 | Soll                        | Status |
| --------- | ------ | ------------------- | --------------------------- | ------ |
| Canvas    | Fläche | `canvas.background` | –                           | ✓      |
| Abstände  | –      | `layout.gap`        | zusätzlich `layout.padding` | ○      |
| Animation | –      | `animation`         | –                           | ✓      |

Objekt (Chart und Card)

| Teil               | Form   | Ist                                                                        | Soll | Status |
| ------------------ | ------ | -------------------------------------------------------------------------- | ---- | ------ |
| Container          | Fläche | `container.shape`, `.background`, `.border`, `.layout.padding`, `.effects` | –    | ✓      |
| Titel              | Text   | `title.text`, `.textStyle` (mit `textAlign`), `.visible`                   | –    | ✓      |
| Position und Größe | –      | `container.position` (`x`, `y`), `container.layout` (`width`, `height`)    | –    | ✓      |

Chart

| Teil               | Form         | Ist                                                                          | Soll                     | Status    |
| ------------------ | ------------ | ---------------------------------------------------------------------------- | ------------------------ | --------- |
| Achsentitel        | Text         | `xAxis.title.text`, `.textStyle`, `.visible`                                 | –                        | ✓         |
| Achsenbeschriftung | Text + Zahl  | `xAxis.labels.textStyle`, `.numberFormat`                                    | –                        | ✓         |
| Achsenbeschriftung | Datum        | `xAxis.labels.dateFormat` (Auto oder Vorlage des Rasters)                    | –                        | ✓         |
| Achsenlinie        | Linie        | `xAxis.line.visible`, `.stroke`                                              | –                        | ✓         |
| Gridlines          | Linie        | `xAxis.gridLines.stroke`                                                     | –                        | ✓         |
| Legende            | Text         | `legend.textStyle`, `.position`                                              | –                        | ✓         |
| Legende            | Fläche       | `legend.shape`, `.background`, `.border`, `.effects`, `.layout.padding`      | –                        | ✓         |
| Datenlabels        | Text + Zahl  | `dataLabels.textStyle`, `.numberFormat`, `.position`                         | Label-Box (Fill, Stroke) | ✓, später |
| Tooltip            | Zahl         | `interaction.tooltip.numberFormat`                                           | –                        | ✓         |
| Tooltip            | Datum        | Überschrift folgt `xAxis.labels.dateFormat`                                  | –                        | ✓         |
| Tooltip            | Text, Fläche | `tooltip.textStyle`, `.shape`, `.background`, `.border`, `.layout`           | –                        | ✓         |
| Farbskala          | Fläche       | `dataColor.scale` (Stopps, Min, Max), `colorScale.bar`, `.size`, `.position` | –                        | ✓         |
| Farbskala          | Text + Zahl  | `colorScale.title`, `.labels` (`textStyle`, `numberFormat`, `tickCount`)     | –                        | ✓         |
| Farbskala          | Linie        | `colorScale.ticks.visible`, `.stroke`                                        | –                        | ✓         |

Marks

| Teil                | Form   | Ist                                                                                      | Soll                 | Status |
| ------------------- | ------ | ---------------------------------------------------------------------------------------- | -------------------- | ------ |
| Linie               | Linie  | `line.stroke` (Datenfarbe), `line.effect`                                                | –                    | ✓      |
| Fläche unter Linie  | Fläche | `line.areaFill`, `line.area` (Datenfarbe)                                                | –                    | ✓      |
| Punkte auf Linie    | Fläche | `line.points` (`auto`, `on`, `off`)                                                      | Marker (Form, Größe) | später |
| Balken              | Fläche | `bar.fill` (Datenfarbe), `.border`, `.borderRadius`, `.barWidth`, `.effect`              | –                    | ✓      |
| Scatter-Punkte      | Fläche | `scatter.fill` (Datenfarbe), `.border`, `.effect`, `.symbol`, `.pointSize`, `.sizeRange` | –                    | ✓      |
| Pie-/Donut-Segmente | Fläche | `pie.fill` (Datenfarbe), `.border`, `.innerRadius` (nur Donut), `.effect`                | –                    | ✓      |

Card

| Teil            | Form        | Ist                                     | Soll                   | Status           |
| --------------- | ----------- | --------------------------------------- | ---------------------- | ---------------- |
| Wert            | Text + Zahl | `value.textStyle`, `value.numberFormat` | zusätzlich Ausrichtung | ✓, Ausrichtung ○ |
| Selection-Label | Text        | `selectionLabel.textStyle`              | –                      | ✓                |

## 9m. NumberFormatGroup

`NumberFormatGroup` ist die Group für das Zahlenformat eines Werts
(`NumberFormat`), `label` für Screenreader („Value format“).

```text
FORMAT
[ Euro ▾                 ]
[.0 Auto    ][ 1,200 | 1.2K ]
[⌶ €1,200.00             ]
```

- Format-Select mit Auto, Number, Percent und den Währungen; bei Auto
  entscheidet der Ort, der den Wert zeigt, daher steht dann nur das
  Select in der Group
- bei explizitem Stil: Decimals (`NumberControl` 0–6 mit `onAuto`, leer
  heißt Auto) | Notation (`SegmentedControl`, Standard | Compact), darunter
  eine Vorschau (`DetailsControl`), deren Icon Prefix | Suffix
  (`TextInput`) öffnet
- an Achsenlabels zusätzlich Date im Select (Prop `date` mit Wahl,
  Datumsformat und Grain) statt eines eigenen Typ-Selects; bei Date
  ersetzt das Datumsformat (`DateFormatRow`) die Zahlenzeilen
- Date gilt auch ohne Wahl, wenn ein Datumsfeld mit Auto auf der Achse
  liegt (`showsDateLabels`); das Select zeigt dann Date
- genutzt vom Card-Wert (`CardValueElement`), von den Labels einer Achse
  (`AxisLabelsGroup`), den Datenlabels (`LabelsGroup`, nicht bei Pie und
  Donut, die Anteile zeigen) und dem Tooltip

`DateFormatRow` (`shared/ui/rows/`) ist die Zeile für ein Datumsformat
(`DateFormat`): ein breites Select ohne ⚙ unter dem Format-Select, mit
`grain` und `label`.

```text
[ Date ▾                ]
[ Auto · Mar 2025 ▾     ]
```

- Optionen: Auto mit seinem Ergebnis, dann die Vorlagen des Rasters aus
  `DATE_PRESETS_BY_GRAIN`, jede als Beispiel, z. B. bei Month „Mar
  2025 · March 2025 · 03/2025 · 2025-03“
- Beispiel ist der 14.03.2025 (ein Tag über 12, damit Tag und Monat
  nicht verwechselt werden), bei Wochen dessen Montag; Beispiele aus
  den echten Daten wären besser, das Format-Panel kennt das
  Query-Ergebnis aber nicht
- eine gespeicherte Vorlage, die nicht zum Raster passt, erscheint als
  Auto, so wie der Chart sie zeichnet; die Wahl bleibt in der Spec
- kein Feld für die Einheit (sie kommt aus dem Raster) und keine
  Uhrzeit (Tag ist das feinste Raster)
- genutzt von der X-Achse (`dateAxis` aus `getDateAxis` mit Raster und
  Datumsfeld); die Table (`ROADMAP.md`, „Table-Objekt“) kann ihn für Datumszellen
  übernehmen

## 9n. BackgroundGroup

Eine Fläche einer Mark ist eine einzelne Farbzeile (`PaintRow`, siehe
9q); `BackgroundGroup` zeigt die Flächen eines Hintergrunds
(`Fill[]`), wie in Figma die oberste Ebene zuerst:

```text
BACKGROUND                         ＋
[◎ Radial          ] [◐  55 %]     −
[● 060B26          ] [◐ 100 %]     −
```

- je Fläche eine `PaintRow` mit `SURFACE_PAINT_OPTIONS` (eigene Farben,
  Solid, Linear, Radial): Feld | Deckkraft | − in der Icon-Spalte
  (`remove`)
- ＋ in der Überschrift legt oben eine Fläche an (`addFill`: Weiß 10 %)
  und öffnet sofort ihren Editor: Die Liste merkt sich die offene Zeile
  (höchstens eine) und öffnet die oberste, wenn sie wächst; beim
  Entfernen schließt sie den Editor, weil die Zeilen nachrücken. Auch
  Undo eines Entfernens öffnet daher die oberste Zeile.
- die Liste darf leer sein, die Fläche ist dann transparent
- genutzt von der Gruppe Background von Container (`ContainerElement`)
  und Canvas (Dashboard-Popover)
- bei Balken, Punkten und Segmenten ist die Deckkraft der Fläche die des
  ganzen Elements (ECharts kennt keine eigene Füll-Deckkraft): Rahmen
  und Glow blenden mit; der Rahmen hat zusätzlich seine eigene Opacity

## 9o. Effekte und Fläche eines Kastens

`EffectControls` ist die Zeile des Effekts einer Mark (`Effect`):
`label` für Screenreader („Bar shadow blur“).

- ohne Effekt zeigt die Gruppe Effect nur ihre Überschrift mit ＋, das
  einen Glow anlegt (`createEffect('glow')`, `blur` 12)
- mit Effekt eine `Row` mit `actions`: Art (`SelectControl`,
  Glow | Shadow) | Blur (`NumberControl`, Icon ◌, Glow 1–40, Shadow
  0–40) | ⚙ nur beim Shadow | − (entfernt den Effekt, `kind: 'none'`)
- ein Wechsel der Art legt den neuen Effekt mit Standardwerten an
  (`createEffect`)
- ein Effekt pro Mark, weil ECharts je Mark nur einen Schatten zeichnet
- kein Auge, weil `Effect` keinen ausgeblendeten Zustand kennt; Glow hat
  kein ⚙, weil er die Farbe der Mark nimmt
- genutzt von Linien, Balken, Scatter-Punkten und Pie-Segmenten in der
  Gruppe Effect der Marks
- Scatter zeichnet Effekte nur bis 500 Punkte (`MAX_GLOW_POINTS` im
  Adapter), weil jeder Punkt seinen eigenen Schatten weichzeichnet;
  darüber bleibt die Einstellung erhalten, ohne zu wirken, und das
  Control zeigt keinen Hinweis

`SurfaceEffectsControls` sind die Zeilen der Gruppe Effects einer
Fläche (`SurfaceEffect[]`), am Container im Element „Chart“ bzw.
„Card“, an der Legende und am Tooltip:

- ＋ in der Überschrift hängt immer einen Schatten an; ohne Effekte zeigt
  die Gruppe nur die Überschrift
- jede Zeile Art | Hauptwert | ⚙ | −: Art Shadow, Inner shadow, Blur
  (Background Blur) oder Noise; Hauptwert Blur (Icon ◌, 0–64), beim
  Korn die Intensität (Icon ◐, %); ⚙ bei Schatten und Innenschatten
  Offset, Blur und Farbe (`EffectEditor`), beim Korn die Größe (Icon ⤡,
  px); Blur ohne ⚙
- die Zeilen stehen nach Ebenen sortiert, ohne Drag; ein Wechsel der Art
  legt Standardwerte an und sortiert neu
- Blur und Noise sind gesperrt (`disabled` im Menü), wenn eine andere
  Zeile sie schon hat
- `kinds` beschränkt die angebotenen Arten auf die, die der Renderer
  zeichnet

Die Fläche eines Kastens sind vier Groups, die jedes Element selbst
listet, nur für die Felder, die es hat: `ShapeGroup` (Radius),
`BackgroundGroup`, `BorderGroup` (Variante von `StrokeGroup` mit Auge)
und `EffectsGroup`; Text steht zwischen Shape und Background (feste
Reihenfolge). Der Balken der Farbskala hat nur Shape und Border, weil
seine Füllung die Datenfarbe ist.

- was der Renderer zeichnen kann, lesen `BorderGroup` und `EffectsGroup`
  über `renderer` aus `SURFACE_CAPABILITIES` (`ARCHITECTURE.md`,
  „Surface“): beim Renderer `css` (Tooltip) bietet Border nur Solid an
  und Effects kein Korn
- `EffectsGroup` nimmt ohne `kinds` die Arten des Renderers, Titel
  „Effects“ und die Blur-Grenze einer Fläche; Marks geben `kinds`,
  `max={1}`, ihre Blur-Grenze und den Titel „Effect“

Hinter dem Feld eines Schattens zeigt der `EffectEditor` in seinem
eigenen `Editor` für Marks und Container dieselben Groups: Offset mit
X | Y (Buchstaben als Icon, −40 bis 40 px), Blur und Color als
`PaintRow` (Farbe | Deckkraft, über `toFillPart`). Die Werte ändern nur
ihre Felder, `kind` bleibt beim Ändern erhalten.

## 9p. PositionGroup, LayoutGroup und Feldtabellen

Die Groups Position und Layout (siehe „Position und Layout“ in 6), mit
`label` für Screenreader („Legend position“). Jede liest ihr eigenes
Unterobjekt (`position`, `layout`) und zeigt nur die Felder, die es hat.

- `PositionGroup`: X | Y, wenn die Position einen Punkt hat
  (Container); ein Element an allen vier Seiten
  bekommt ein Positionsfeld (`DetailsControl` mit `fitsContent` über
  die ganze Zeile): Icon der Seite (`PanelTop` usw.) und ihr Name
  (`getPositionLabel`, z. B. „Bottom left“, links und rechts nur die
  Seite). Es öffnet das Positionsraster (siehe 9r), mit Alignment das
  ganze Raster (Legende), ohne das Kreuz (Farbskala). Sonst eine
  Icon-Gruppe über die ganze Zeile, eingeschränkt über `sides`, z. B.
  die `dataLabelPositions` der Registry mit Icon und Wort; eine einzige
  Seite braucht kein Control
- `LayoutGroup`: W | H, dann Gap (Icon `Space`) | Padding (Icon
  `Fullscreen`; beide Schritt 2, px); hat das Element nur eins davon,
  ist es breit, ohne beide fällt die Zeile weg
- Feldtabelle: Jede der beiden Groups beschreibt ihre Zahlenfelder in
  einer Tabelle (`layoutFields`, `pointFields`, je Feld ein
  `NumberField`: Icon, Name, Grenzen, Schritt, optional eine feste
  Einheit), geprüft mit `satisfies Record<…, NumberField>`, sodass ein
  neues Feld im Typ ohne Eintrag ein Typfehler ist.
  `renderNumberFields` (`shared/ui/groups/numberFields.tsx`) baut daraus
  eine Zeile `NumberControl`s, lässt Felder weg, die der Wert nicht hat,
  legt die `bounds` des Aufrufers über die der Tabelle und gibt das
  geänderte Feld als Patch zurück. Felder ohne eigene Einheit (W, H, X,
  Y) nehmen die `unit` des Elements, z. B. px der Farbskala; Grid-Zellen
  haben keine. Buchstaben X, Y, W, H im Icon-Platz
- Die Farbskala rechnet ihre Länge und Dicke in W | H um und gibt der
  `LayoutGroup` einen fertigen Teil (`createSizeLayout` in
  `colorScaleSize.ts`)

## 9q. PaintRow, PaintControl, PaintEditor und Stopps

`PaintRow` ist die Farbzeile eines Fills oder Strokes (`paint` und
`opacity`, siehe `ARCHITECTURE.md`, „Paint“): `PaintControl` |
Deckkraft (`NumberControl`, Icon ◐, 5–100 %), optional ein Minus
(`remove`). `options` sagen, welche Farben und Typen der Ort erlaubt;
`StrokeGroup`, `BackgroundGroup`, die Fill-Gruppen der Marks und der
`EffectEditor` (Farbe und Deckkraft eines Schattens) bauen ihre Farbe
damit.

`PaintControl` ist das Feld eines Paints (`.swatch-control`): Der
Swatch zeigt den Paint selbst, auch einen Verlauf, die Datenfarbe als
Icon; daneben steht der Hex-Wert einer eigenen Farbe (direkt
editierbar), „Data“ oder der Typ eines Verlaufs. `name` ersetzt den
Text, z. B. „Scale“.

- `children` ist der Editor im Popover; die Ebene darüber setzt ihn
  ein. Ohne `children` gibt es nichts zu wählen, der Swatch zeigt nur
  an (z. B. Fill unter einer Farbskala)
- es hält den Offen-Zustand selbst; `open` und `onOpenChange` geben ihn
  an eine Liste ab, z. B. öffnet die `BackgroundGroup` eine neue Fläche
  sofort

`PaintEditor` rendert seinen `Editor` selbst, wie das Format-Panel mit
seinen Elementen:

- oben der Typ als Titel (`SelectControl` in der Variante `title`, mit
  `.paint-type-preview`), nur wenn der Ort mehr als einen Typ erlaubt
- darunter ein Zweig je Typ, der seine Groups listet: Solid die
  `ColorGroup` (mit dem Swatch „Data“, wo die Datenfarbe erlaubt ist;
  nur Datenfarbe zeigt einen `EmptyState`), Linear die Group Angle,
  Radial die Group Shape (X, Y −50 bis 150 %, Radius 1–200 %), beide dazu
  die `GradientStopsGroup`
- die Stopp-Farbe öffnet denselben `PaintEditor` mit nur Solid; er reicht
  sich als Render-Funktion an die Stopps, damit kein Ring entsteht

`GradientStopsGroup` ist die Group „Stops“ eines Verlaufs, wie in Figma:

```text
STOPS                               ＋
  ◉        ◯          ◯         ◯       ← Pins über dem Balken
[████████▓▓▓▓▓▓▒▒▒▒▒▒▒░░░░░░░░░░]
[0 %  ] [● 060B28] [◐ 100 %]        −   ← gewählt, bis an die Ränder
[40 % ] [● 505FBA] [◐ 100 %]        −
```

- `GradientBarControl`: je Stopp ein Pin über dem Balken (heller Ring
  in `--color-control-handle`, Spitze zum Balken, gewählt in Akzent);
  Ziehen am Pin ist der Hauptweg für die Position, ein Klick auf den
  Balken legt dort einen Stopp an, Pfeiltasten schieben um 1 % (Shift
  10 %), Entf löscht; ein Schachbrett hinter dem Verlauf zeigt die
  Deckkraft
- je Stopp eine `Row` mit drei Controls: Position (`NumberControl` mit
  `scrub={false}`, schmale erste Spalte `--row-lead-width`) | Farbe |
  Deckkraft, Minus in der Icon-Spalte, solange mehr als zwei Stopps da
  sind; die Zeilen sind nach Position sortiert
- ein Stopp ist immer gewählt (`isSelected`, die Zeile reicht im Editor
  bis an die Ränder); das ＋ legt einen Stopp mitten zwischen dem
  gewählten und dem nächsten an, in der Farbe des Verlaufs dort
- genutzt im `PaintEditor` (Linear, Radial) und im Popover der
  Farbskala

`.control-frame` (`shared/ui/controls/Control.css`) ist die gemeinsame
Fläche der Felder: Pill-Form, Rahmen über `--control-border-color` (in
kompakten Zeilen transparent), neutrale Kante bei Hover, Akzent-Kante bei
Fokus.

## 9r. Positionsraster

Das Positionsraster wählt die Seite eines Elements am Plot, ohne
Formänderung des `Layout`. Es ist ein `SegmentedControl` mit
`columns={3}`: Optionen aus `getPlacementOptions`
(`groups/positionOptions.ts`), `null` lässt eine Zelle leer. Es steht
im Popover des Positionsfelds (`PositionGroup`, siehe 9p), nicht direkt
im Panel. Mit Alignment ist es das Raster, ohne das Kreuz:

```text
grid (Legende, Farbskala)         cross (ohne Alignment)
[↖] [↑] [↗]  top: start | center | end      [ ] [↑] [ ]
[←] [ ] [→]  left | Plot | right            [←] [ ] [→]
[↙] [↓] [↘]  bottom: start | center | end   [ ] [↓] [ ]
```

- jede Zelle ist eine Option mit Namen aus `getPositionLabel` („Top
  left“, „Right“) und zeigt, wo das Element sitzt; die leere Mitte steht
  für den Plot (gestrichelt)
- Raster: Seite und Alignment; links und rechts nur mittig, weil
  Legende und Farbskala dort vertikal laufen
- Kreuz: nur die vier Seiten, die Ecken bleiben leer; es meldet nur
  `position`, ohne `alignment`, und die Zelle einer Seite steht für die
  ganze Seite
- `toPositionKey` und `toPosition` übersetzen zwischen Lage und Wert
  der Zelle (`"top-end"`, `"left"`), getestet in
  `positionOptions.test.ts`

## 9s. Optionen mit Icons

`OptionItem` (`shared/optionItem.ts`) ist eine Option von Select, Menü und
Icon-Gruppe: `label`, `value`, optional `icon` (`LucideIcon`) und
`shortLabel`, ein kürzerer Text für den Button von `SelectControl`,
wenn das Wort im Menü nicht ins Feld passt (Menü „Auto · Month“, Button
„Auto“).

- `OptionLabel` zeigt Icon und Wort einer Option, gleich in
  `SegmentedControl`, `SelectMenu` und im Button von `SelectControl`;
  lange Wörter enden mit „…“, das Icon schrumpft nicht
- `renderOption` ersetzt die Darstellung, z. B. nur ein Icon, das das
  Ergebnis zeigt, oder die Paletten-Vorschau; gibt `renderOption` in
  einer Icon-Gruppe `null` zurück, bleibt es bei Icon und Wort
- eigene Icons entstehen mit `createLucideIcon`, im Strich von Lucide
  auf einer 16-px-Fläche: die Label-Positionen je Mark (`BarLabelTop`,
  `PointLabelRight`, …) in `charts/chartIcons.ts`, x̄ bzw. x̃ für Mean
  und Median (`XBar`, `XTilde`) in `queries/aggregations.ts`
- Aggregationen tragen ihr Icon an einer Stelle (`AGGREGATION_ICONS`
  neben `AGGREGATION_LABELS` in `queries/aggregations.ts`): Σ Sum, x̄
  Mean, x̃ Median, ⤓ Min, ⤒ Max, # Count; `getAggregationOptions`
  liefert sie für Card und Build Panel
- weitere Aggregationen folgen einem System aus Grundzeichen und Zusatz,
  z. B. ↗ für kumuliert (Cumsum als Σ mit ↗, Π für Product)

## 9t. StyleGallery und Dashboard-Styles

`StyleGallery` (`dashboardStyle/`) ist die Gruppe „Style“ ganz oben im
Popover „Dashboard“: zwei Spalten mit Kacheln, je eine Vorschau und der
Name darunter, zentriert.

- Die Vorschau ist ein Mini-Dashboard, live aus dem Rezept gezeichnet
  statt aus Screenshots: Canvas, drei Container im Material des Styles
  (über `SurfaceLayers`, also mit echtem Blur, Korn und Lichtkante),
  darin Balken in den Datenfarben, eine Text- und eine gedämpfte
  Textzeile und eine Linie im Akzent.
- Ein Klick wendet den Style an, als ein Undo-Schritt; die Kachel des
  aktuellen Styles trägt `.is-active` mit einem Ring im App-Akzent,
  Hover und Fokus zeigen denselben Ring bzw. eine stärkere Kontur.
- Die Gruppe Background darunter zeigt nach dem Anwenden die Flächen
  des Styles und bleibt frei änderbar.

Ein Style ist ein Rezept aus wenigen Werten (`ARCHITECTURE.md`,
„Dashboard-Styles“); die Detailarbeit steckt in drei Materialien:

| Material  | Look                                                                                      |
| --------- | ----------------------------------------------------------------------------------------- |
| `solid`   | deckende Fläche, feiner Rand; im hellen Schema ein weicher Schatten                       |
| `frosted` | getönte, nach unten rechts durchlässigere Fläche über dem Leuchten der Canvas, Blur, Korn |
| `glass`   | dünner heller Schleier, Lichtkante als Verlaufsrand, Innenschatten, weiche Schatten       |

| Style    | Schema | Material  | Look                                                          |
| -------- | ------ | --------- | ------------------------------------------------------------- |
| Graphite | dunkel | `solid`   | Standard, neutral: Container `#202226` auf `#141518`          |
| Midnight | dunkel | `frosted` | Navy mit großem blauem Leuchten hinter den Containern         |
| Daylight | hell   | `solid`   | weiße Container auf kühlem Hellgrau `#E4E8EE`                 |
| Bloom    | hell   | `frosted` | weißes Frosted über Rosé mit Pfirsich, Flieder, Mint und Rosé |
| Indigo   | dunkel | `glass`   | Glas über Indigo mit violettem Licht von oben                 |

- Styles ändern Canvas, Container und Farben, nicht die Glow-Einstellungen
  der Marks und keine Achsen-Details.
- Helle Styles trennen weiße Container über eine getönte Grundfarbe der
  Canvas statt über stärkere Ränder oder Schatten.
- Für alle Styles gilt: Achsentitel und Achsenlabels in `textMuted`,
  Chart-Titel, Legende und Datenlabels in `text`; Gitterlinien in der
  Richtung der Textfarbe mit 10 %.
- Was ein Style nicht in der Spec hat, aber im HTML des Dashboards
  braucht (Dashboard-Titel, Empty States, Tooltip-Texte), kommt über
  CSS-Variablen aus dem Style, nie über App-Farben.

## 9u. Anzeige

Anzeige ist, was man sieht, aber nicht klickt oder tippt
(`shared/ui/display/`): `EmptyState`, `MiniHistogram`, `IconBadge`,
`OptionLabel`, `SurfaceLayers` und `SurfaceBorder`. Sie steht außerhalb
der Kette Container → Primitive, jede Ebene darf sie nutzen, und sie
nutzt selbst keine Ebene. Was klickbar wird, ist ein Primitive (z. B.
`Button` mit `kind`), nicht eine Anzeige mit Handler.

## 10. Legend

Legend erklärt diskrete Series oder Kategorien.

Beispiel:

```text
Series = Country

Germany
France
Italy
```

Legend und ihr interaktives Verhalten gehören zum Element „Legend“ im
Format-Panel:

```text
Legend                👁
├── Position     (Feld mit Positionsraster)
├── Layout       (Gap, Padding)
├── Shape
├── Text
├── Background
├── Border       👁
├── Effects
└── Interaction  [ Off | Multi | Single ]
```

Die Legend ist HTML (`ChartLegend`) und liegt im Platz ihrer Seite
neben dem Canvas:

- oben und unten eine Zeile, die nach dem Alignment am Plot sitzt;
  links und rechts eine Spalte, mittig zum Plot, höchstens 40 % der
  Chartbreite, lange Namen mit „…“ und dem vollen Namen im Tooltip
- Einträge: Symbol in der Form der Marks (Balken und Pie Rechteck, Linie
  Strich, Scatter dessen Symbol) in `itemWidth` × 14, Text im
  `textStyle`, Abstand `gap`
- Überlauf: `plain` umbricht, die umbrochenen Zeilen folgen dem
  Alignment; `auto` und `scroll` scrollen mit dünnem Balken, ohne
  Blätter-Pfeile
- Pie und Donut sitzen mittig im Rest des Canvas; ihre Legend steht per
  Default rechts, Prozent-Labels innerhalb der Segmente
- Fläche: Die Legend ist ein Kasten (Teile der `Surface` flach in
  `legend`, `SurfaceLayers`)
  mit Padding; standardmäßig ohne Füllung, mit ausgeblendetem Rand,
  Radius 8 und Padding 8, damit runde Ecken keine Einträge anschneiden.
  Die Einträge scrollen in einem inneren Element, so bleiben Fläche
  und Rand beim Scrollen stehen

Die Legend Interaction erscheint nur bei einer relevanten Legend. Sie
legt fest, was ein Klick auf einen Eintrag tut: nichts (Off,
`enabled: false`), Serien ein- und ausblenden (Multiple) oder nur eine
Serie zeigen (Single). Ausgeblendete Einträge stehen in der
Inactive-Farbe; Hover über einen Eintrag hebt seine Serie hervor. Bei
Off ist ein Eintrag kein Button, und ein Klick formatiert die Legende
wie jede Region ohne Daten-Aktion.

## 11. Color Scale

Color Scale erklärt kontinuierliche numerische Color Encodings.

Beispiel:

```text
Color = Revenue
```

Semantik:

```text
Categorical Color
→ Legend

Continuous Numeric Color
→ Color Scale
```

ECharts `visualMap` ist ein Renderer-Detail.

Im Cevyn UI heißt das Feature `Color Scale`.

Die Color Scale ist im Grunde eine Achse mit Farbverlauf statt Linie
und nutzt deshalb deren Bausteine. Sie ist HTML (`ChartColorScale`) und
liegt im Platz ihrer Seite neben dem Canvas, am Plot ausgerichtet:

- Balken: links und rechts aufrecht mit dem Maximum oben, oben und
  unten liegend mit dem Minimum links; Länge und Dicke frei (Standard
  200 × 20 px), Radius und Rand mit Auge; seine Füllung ist die
  Datenfarbe
- Werte auf der vom Plot abgewandten Seite, wie an einer Achse auf
  dieser Seite: Auto zeigt Minimum und Maximum bündig an den Enden,
  eine Tick-Anzahl runde Werte innerhalb des Bereichs
  (`getColorScaleTicks`; der Bereich und damit die Farben bleiben);
  Striche optional, standardmäßig aus
- Titel: der Name der Metrik (bei aggregierter Farbe z. B. „Mean of
  profit“) oder ein eigener Text; oben und unten waagerecht über dem
  Balken, links und rechts gedreht außen wie an der Y-Achse, höchstens
  so lang wie der Balken
- drei Format-Regionen wie bei einer Achse: Balken (`colorScale`),
  Titel (`colorScaleTitle`) und Werte (`colorScaleLabels`); Titel und
  Werte öffnen das Element mit ihrer Gruppe

```text
Color Scale           👁
├── Position     (Feld mit Positionsraster)
├── Layout       (W | H des Balkens)
├── Shape
├── Border       👁
├── Title        👁
├── Labels       👁  (Layout: Ticks · Text · Format)
└── Ticks        👁
```

Stopps und Range (Min, Max) der Skala stehen in der Group Data color
der Marks, im Popover „Scale“ (siehe 6, „Datenfarbe als eigene Group“).

## 12. Chart Tooltips

Chart-Tooltips verwenden standardmäßig strukturierte Zeilen mit
Feld- oder Seriennamen und lokal formatierten Werten.

Für Line und Bar steht der X-Wert als Überschrift über den sichtbaren
Serienwerten. Scatter zeigt die tatsächlich belegten X-, Y-, Size- und
Color-Encodings. Inhalte aus Datasets werden vor der Ausgabe als HTML
escaped.

Tooltips werden an `body` angehängt und daher nicht vom Chart-Rahmen
abgeschnitten.

Jeder Chart hat sein eigenes Tooltip-Aussehen (`appearance.tooltip`),
in Marks › Tooltip mit Layout (Padding, Gap zwischen den Zeilen),
Shape, Text, Background, Border, Effects, Format und Behavior. Die
Fläche zeichnet ECharts als CSS (Renderer `css`): kein Verlauf im Rand,
kein Korn. Farbe und Gewicht des Text-Stils gelten für Überschrift und
Werte, die Labels nehmen die Farbe gedämpft (`color-mix`, 64 %). Der
Default kommt aus dem Dashboard-Style; „Style anwenden“ ersetzt die
Fläche komplett wie beim Container und färbt den Text um.

## 13. Reuse Rules

Vor dem Erstellen neuer UI:

1. bestehende Komponente suchen;
2. prüfen, ob eine Prop-Erweiterung sinnvoll ist;
3. bestehende CSS Tokens und Klassen prüfen;
4. erst danach neue generische Abstraktion erstellen.

Nicht:

```text
LabelFontSizeInput
LegendFontSizeInput
AxisFontSizeInput
```

wenn:

```text
NumberControl
```

alle drei Fälle abdecken kann.

## 14. CSS

Custom CSS bleibt aktuell ein zentraler Teil des UI-Systems.

Bevor neue Styles geschrieben werden:

- bestehende Design Tokens prüfen;
- bestehende Utility-/Component-Klassen prüfen;
- bestehende Glass Surfaces prüfen;
- bestehende Spacing-/Radius-Patterns prüfen.

Keine nahezu identischen lokalen Styles kopieren.

`.auto-grid` ist über Custom Properties konfigurierbar: `--grid-min`
(Mindestbreite), `--grid-gap` und `--grid-repeat` (`auto-fit` als
Standard, `auto-fill`, wenn wenige Kacheln ihre Breite behalten sollen).

## 15. Interaction States

Komponenten sollen mindestens sinnvolle Zustände berücksichtigen:

- default
- hover
- active
- selected
- focus
- disabled

State darf nicht ausschließlich durch Farbe kommuniziert werden.

Zusätzlich können verwendet werden:

- Fill
- Border
- Icon
- Shape
- Tooltip
- `aria-label`

## 16. Direct Manipulation

Langfristig:

Fields und Visuals sind Drag Sources.

Während eines Drag-Vorgangs werden relevante Drop Targets sichtbar.

Beispiel:

```text
Field
→ drag
→ X Axis
```

oder:

```text
Field
→ drag
→ Color Encoding
```

Chart-Drag und ECharts-Interaktionen müssen getrennt bleiben.

Dashboard Objects werden nicht über ihre gesamte Fläche gezogen, damit
Zoom, Tooltip und Selection im Chart nicht gestört werden.

### Chart Layout Handles

Charts auf der Canvas verwenden Layout-Zonen im freien Rand um den Plot:

- Move: obere Leiste, Cursor `grab`, Grip-Icon mittig bei Hover oder
  Auswahl;
- Resize: schmale Zonen an allen vier Kanten und größere Zonen an den
  vier Ecken mit passendem Resize-Cursor und dezentem Hover-Highlight.

Die Größe der Handles (`--chart-handle-size`) ist unabhängig vom
Container-Padding. Der Titel-Header ist kein Move-Handle, damit er
editierbar bleibt.

Move und Resize rasten während des Drags live im Canvas-Grid ein.

### Chart Container

Der Container eines Objekts wird im Element „Chart“ bzw. „Card“ des
Format-Panels formatiert:

- Background über `BackgroundGroup`: eine oder mehrere Flächen mit
  eigener Farbe oder Verlauf und Deckkraft (Standard aus dem Material
  des aktuellen Styles, in Graphite eine Fläche `#202226`);
- Padding und Radius über `NumberControl` mit Icon und px;
- Rahmen über `StrokeGroup` (Breite 0 heißt kein Rahmen), als
  SVG gezeichnet (`SurfaceBorder`), damit Verlauf, Strichmuster und
  Radius zusammen gehen.

Background, Border, Radius und Effects sind die Fläche des Containers
(`Surface`, Groups Shape, Background, Border und Effects, siehe 9o). Der Container hat
kein Glass und keine festen Lichtkanten oder Schatten; was er davon
trägt, kommt aus seinen Werten. `SurfaceLayers` zeichnet Fläche,
Effekte und Rahmen auf festen Ebenen um den Inhalt (`ARCHITECTURE.md`,
„Surface“), gemeinsam mit der Vorschau der Style-Galerie. Das gilt für jedes Dashboard-Objekt. Vorgefertigte Looks
schreibt ein Dashboard-Style beim Anwenden (siehe 9t). Die Canvas hat 16 px Innenabstand, damit der
Standard-Schatten am Rand nicht abgeschnitten wird.

Der Titel sitzt als HTML-Header über dem Plot. Sein seitlicher Abstand
ist mindestens halb so groß wie der Radius, damit Start- und
End-Ausrichtung nicht in die Rundung laufen.

### Selection

Hover und Auswahl werden als innerer Ring über `::after` gezeigt
(Hover: `--color-border-default`, Auswahl: `--color-border-accent`).
Der Ring liegt innerhalb des Charts, wird daher weder vom Canvas-Rand
abgeschnitten noch von Nachbarn überdeckt und folgt dem Radius. Ein
Klick auf freie Canvas-Fläche hebt die Auswahl auf.

Neu hinzugefügte Charts werden ins Bild gescrollt, fokussiert und
einmalig kurz über den Ring hervorgehoben. Bei `prefers-reduced-motion`
entfällt die Animation.

### Chart-Aktionsleiste

Der ausgewählte Chart zeigt oben rechts auf Höhe des Titels eine
Aktionsleiste mit Duplicate und Delete (`CommandButton`, Größe `sm`).
Sie liegt über Auswahlring und Layout-Handles und erscheint nur am
ausgewählten Chart.

### Bearbeitung am Chart

Am Objekt lassen sich seine Teile direkt formatieren (aktuell das Objekt
als Ganzes, Titel, Marks mit Datenlabels und Tooltip, X- und Y-Achse mit
ihren Labels, Legende, Color Scale; bei Cards Titel, Wert und
Selection). Das Format-Panel (Abschnitt 6) zeigt immer, was ausgewählt
ist; einen Format-Modus gibt es nicht.

**Ort statt Modus:** Nicht ein Modus entscheidet, was ein Klick tut,
sondern die Stelle, auf die geklickt wird. Daten-Regionen analysieren,
alles andere formatiert direkt.

| Klick auf                                      | Ergebnis                                                       |
| ---------------------------------------------- | -------------------------------------------------------------- |
| Mark (Balken, Punkt, Segment), Datenlabel      | Filtern bzw. Cross-Highlight, auch am ausgewählten Chart       |
| Ziehen im Plot                                 | Brush, auch am ausgewählten Chart                              |
| Legenden-Eintrag mit Interaction an            | Serie ein- oder ausblenden                                     |
| Titel, Achse, Achsenbeschriftung               | Objekt auswählen und diesen Teil im Panel zeigen               |
| freie Fläche im Chart oder Rahmen, ohne Ziehen | Objekt auswählen, Panel zeigt „Chart“; eine Datenauswahl endet |
| Card (Titel, Wert, Selection)                  | den Teil im Panel zeigen (Cards filtern nicht)                 |

**Klick-Grammatik** für alle Objekte, auch spätere wie Table und Slicer:

| Geste                                      | Bedeutung                                                                                            |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| Klick                                      | die Hauptaktion der Region: die Daten-Aktion, wenn es eine gibt, sonst auswählen und formatieren     |
| ⌘-Klick (Mac), Ctrl-Klick (Windows, Linux) | formatiert jede Region ausnahmslos, auch Marks, Legende und spätere Spaltenköpfe; keine Daten-Aktion |
| Doppelklick                                | bearbeitet Text (Chart-, Achsen-, Card- und Dashboard-Titel); ein einfacher Klick wählt nur aus      |
| Shift-Klick                                | frei, später Mehrfachauswahl                                                                         |
| Rechtsklick                                | frei, später Kontextmenü; auf dem Mac ist Ctrl-Klick ein Rechtsklick und formatiert deshalb nicht    |

- Umsetzung an einer Stelle: `ObjectFrame` entscheidet über Klick und
  ⌘/Ctrl-Klick, der Inhalt meldet nur, welcher Teil unter dem Pointer
  liegt (`ShowFormatHint`). Welche Teile eine Daten-Aktion haben, steht
  in `dataActionElements` (Marks, Datenlabels); die Legende sagt es im
  Hinweis selbst (`hasDataAction`, nur mit Interaction an). Ein Klick,
  der sich mehr als 6 px bewegt hat, ist kein Klick (Brush). ⌘/Ctrl-Klick
  wird in der Capture-Phase am Frame angehalten, bevor ECharts ihn sieht:
  kein Filter, kein Umschalten der Legende, kein Brush. Die Plattform
  erkennt `shared/platform.ts` (`isFormatClick`), dieselbe Quelle wie
  die Anzeige der Shortcuts.
- Kein Doppelklick auf Marks: Der erste Klick filtert, der zweite hebt
  den Filter wieder auf.
- Enter am Objekt zeigt es als Ganzes im Panel und klappt das Panel auf.
  Esc oder ein Klick auf eine freie Stelle der Seite hebt die Auswahl
  auf; das Panel zeigt dann das Dashboard.
- Wird ein noch nicht ausgewähltes Objekt gedrückt, zeigt das Panel
  schon beim Drücken, was der Klick formatieren wird, damit es nicht
  erst das gemerkte Element des vorigen Objekts zeigt.

**Rückmeldung beim Hover:**

- Über Teilen ohne Daten-Aktion zeigt jedes Objekt eine Region und ein
  Label am Pointer, das sagt, was ein Klick formatiert („🖌 Format X
  axis“). Die Region ist ein Umriss ohne Fläche
  (`.chart-format-region`): 1,5 px im vollen Akzent (`--color-accent`),
  Radius `--radius-xs` (4 px), ringsum `--chart-region-frame` größer als
  der Teil (der negative Margin rechnet die Linie ein, der Abstand ist
  auf allen Seiten gleich), mit 1 px Halo in `--color-background` innen
  und außen, damit die Linie auf jedem Chart lesbar bleibt; bei Labels
  und Legende um alle Einträge. Über Marks, Datenlabels und einer
  Legende mit Interaction zeigt der Chart seinen Daten-Tooltip bzw.
  schaltet um; erst mit gehaltenem ⌘/Ctrl erscheinen dort Region und
  Label, und der Daten-Tooltip weicht.
- Region und Label sind reine Anzeige (`pointer-events: none`); den
  Klick bekommt der Teil selbst. Das Label liegt per Portal über der
  Seite, damit der Frame es nicht abschneidet, und spiegelt sich an den
  Fensterrändern. Look von `.chip` mit `--color-surface-overlay`,
  Akzent-Rand, `--shadow-sm` und Blur; Text aus `formatRegionLabels`.
- Über freier Fläche des ausgewählten Objekts erscheint ein halb
  starker Akzent-Ring innen am Frame und das Label „Format Chart ·
  ⌘-click any part“ (bzw. Ctrl); das ist der Hinweis auf ⌘/Ctrl-Klick.
  An anderen Objekten zeigt freie Fläche nichts.
- Ein Titel im Objekt zeigt beim Hover nur die Region, keine Hover-Fläche
  und keinen nativen Tooltip; Text-Cursor erst in der Eingabe.

**Format-Fokus als Rahmen, wie in Power BI:** Ein Klick auf einen Teil
legt Fokus-Rahmen über ihn, und sie bleiben, bis ein anderer Klick
etwas anderes wählt. Nichts wird abgedunkelt, es gibt keinen Puls und
keinen Fokus beim Hovern über das Panel.

- Fokus-Rahmen haben den Look der Region mit 1 px statt 1,5 px
  (`.chart-format-region.is-focus`); ein Teil aus mehreren Stücken
  bekommt einen Rahmen je Stück (z. B. jedes Label, jeder Balken), ab
  100 Stücken einen Rahmen um den Plot.
- Um Marks liegen Region und Fokus-Rahmen 2 px statt
  `--chart-region-frame` (4 px) vom Teil, damit sich die Rahmen
  gruppierter Balken nicht berühren. Jede Region trägt ihr Element als
  `data-element`; den Abstand setzt das Chart-CSS, `ObjectFrame`
  bleibt generisch.
- Die Rahmen folgen dem Chart: nach jeder Änderung, wenn ECharts fertig
  animiert hat, und bei jeder Größenänderung eines HTML-Teils.
- Beim Objekt als Ganzem zeigt der Ring volle Stärke. Während ein Text
  bearbeitet wird, z. B. der Titel, verschwindet sein Rahmen und kommt
  mit dem Schließen der Eingabe zurück.
- Der Tooltip hat keine Vorschau; er zeigt sich wie beim Lesen.

### Tastaturbedienung

Auf dem fokussierten Chart:

| Taste               | Aktion                                      |
| ------------------- | ------------------------------------------- |
| Pfeiltasten         | um eine Grid-Zelle verschieben              |
| Shift + Pfeiltasten | Größe über rechte bzw. untere Kante ändern  |
| Delete / Backspace  | Chart löschen                               |
| Cmd/Ctrl + D        | Chart duplizieren                           |
| Enter               | Chart als Ganzes im Format-Panel zeigen     |
| Escape              | Datenauswahl aufheben, danach Chart-Auswahl |

Shortcuts greifen nur, wenn der Chart selbst fokussiert ist, nicht ein
Element darin. Delete, Duplicate und Enter kommen aus der Command-Registry,
Pfeiltasten und Escape aus `ObjectFrame`. Nach dem Löschen erhält der nächste Chart in
Lesereihenfolge den Fokus; gibt es keinen Chart mehr, die leere Canvas.

Global, außer in Textfeldern:

| Taste                                  | Aktion                  |
| -------------------------------------- | ----------------------- |
| Cmd/Ctrl + Z                           | Rückgängig              |
| Cmd/Ctrl + Shift + Z oder Cmd/Ctrl + Y | Wiederholen             |
| Cmd/Ctrl + B                           | Build Panel umschalten  |
| Cmd/Ctrl + Shift + B                   | Format-Panel umschalten |

Escape darf nie der einzige Weg für eine Aktion sein. Im Vollbildmodus
behält sich der Browser Escape vor.

### Data Selection Highlight

Eine Datenauswahl im Chart wird über Kontrast statt über neue Farben
kommuniziert:

- nicht ausgewählte Elemente werden mit einheitlicher Opacity
  (`DIMMED_OPACITY = 0.2`) abgeblendet;
- ausgewählte Elemente behalten ihre Farbe; Kategorien wechseln durch
  eine Auswahl nie ihre Farbe;
- Elemente behalten ihre Position, damit keine Scheinanimation entsteht;
- abgeblendete Serien zeigen keine Labels;
- der Tooltip benennt Highlight-Werte mit der ausgewählten Kategorie;
- ein Brush-Rechteck verwendet die Akzentfarbe als Rahmen und eine
  schwach transparente Akzentfläche und bleibt sichtbar, solange seine
  Selection aktiv ist.

### Drop Targets

Drop Targets tragen ihre Bedeutung als typisiertes `DropTarget`.

Objekte entstehen per Klick im `ObjectPicker`, nicht per Ziehen; das
neue Objekt bekommt den ersten freien Platz (`findFreePlace` mit der
`defaultSize` des Objekttyps aus `objectDefinitions`).

Felder werden auf Drop-Slots gezogen. `DropSlot` (`workspace/`) ist der
gemeinsame Slot (Label, Hinweis, Text, `useDroppable`); Charts zeigen
ihn über `EncodingDropSlots` einmal pro Encoding, Cards einmal als
„Value“ (einspaltig, `.encoding-drop-slots.is-single`). Während des ganzen
Feld-Drags liegt über jedem Chart ein Overlay mit einem Slot pro
Encoding aus `definition.encodings`, auch im Empty State und bei Charts
ohne Achsen. Der Chart dahinter tritt per Opacity zurück, ohne Blur.
Die Slots stehen zentriert in einem 2er-Grid und zeigen ihren Zustand:

- recommended: Akzentrand, Akzenttönung, Akzent-Label und der Hinweis
  „Recommended“ neben dem Label;
- supported: neutraler Rand;
- invalid: ausgegraut mit ⊘ und „Not compatible“, nimmt keinen Drop an;
- leer: „Drop here“;
- belegt: „Replaces <Feld>“;
- is-over: volle Akzentfläche mit Glow und invertierter Schrift.

Die Einstufung kommt aus `getSemanticCompatibility` mit der Semantic
Role des gezogenen Felds. Die Wertzeile beschreibt, was der Drop
bewirkt, nicht nur den Inhalt des Slots. So bezieht sich
„Recommended“ erkennbar auf das gezogene Feld und nicht auf das Feld,
das gerade im Slot liegt.
