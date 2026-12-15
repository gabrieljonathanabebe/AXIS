# Cevyn – Architecture

> **Veraltet.** Diese Datei beschreibt den Stand vor dem Umbau. Das
> Zielbild steht in `FOUNDATION.md`; neu geschrieben wird sie am Ende
> des Umbaus (FOUNDATION 15.5, Schritt 2).

## 1. Architekturziele

Die Architektur von Cevyn soll:

- modular bleiben;
- externe Libraries vom Domain Model trennen;
- mehrere Produktmodi auf einem gemeinsamen Core ermöglichen;
- Visualisierungen unabhängig vom Renderer beschreiben;
- Data Handling auf Visual Analytics begrenzen;
- AI über validierte Cevyn Actions in den Core integrieren;
- Project State serialisierbar halten;
- spätere Persistenz und `.cevyn`-Dateien ermöglichen.

Cevyn wird zunächst als modularer Monolith entwickelt.

Microservices sind aktuell nicht vorgesehen.

## 2. High-Level Product Architecture

```mermaid
flowchart TB
    Shell[Visual Analytics Workspace]

    Shell --> Manual[Manual Build]
    Shell --> Ask[Ask Cevyn]
    Shell --> Explore[Explore]

    Manual --> Core[Shared Domain Core]
    Ask --> Actions[Cevyn Actions]
    Explore --> Actions
    Actions --> Core

    Core --> Dataset[Dataset Model]
    Core --> Profile[Profiles]
    Core --> Charts[Chart Specs]
    Core --> Dashboard[Dashboard State]
    Core --> Project[Project State]
```

Die Produktmodi sind unterschiedliche Zugänge zum selben Workspace.
Sie verwenden keine voneinander isolierten Datenmodelle.

## 3. App Shell

Die App Shell rahmt die Workspaces über eine globale TopBar und eine
Navigation Rail:

```text
AppShell
├── TopBar (Branding, später Workspace/Team, Account, Settings)
└── AppBody
    ├── NavigationRail (Top-Level-Views)
    └── Active View
        ├── Visualize Workspace
        │   ├── Build Panel
        │   ├── Canvas (Arbeitsfläche mit Toolbar und Seite)
        │   └── Format-Panel (Auswahl bzw. Dashboard)
        └── Data Workspace
            └── Data Panel (Profile | Table)
```

Der aktive Workspace (`WorkspaceView`) ist UI-State in
`useWorkspaceLayout`, nicht Teil des Workspace-Reducers und nicht
undo-fähig. Beide Workspaces bleiben gemountet und werden über `hidden`
umgeschaltet, damit Chart-Instanzen und lokaler UI-Zustand erhalten
bleiben.

Data und Visualize arbeiten auf demselben Dataset. `useDatasets` lädt
beim Start das Demo-Dataset aus dem Backend und nach einem Upload das
neue Dataset; Summary und `DatasetProfile` werden gemeinsam geladen und
gemeinsam gesetzt. Rows lädt das Frontend nicht als Ganzes: jede Ansicht
fragt im Backend genau das ab, was sie zeigt (Table: eine Seite Rows,
aggregierte Charts: Gruppen, Scatter: ein Sample). Der Data Workspace
hat keine eigene Dataset- oder Upload-Logik. Profile-Ansicht und Build Panel gruppieren
Fields über das `DatasetProfile` und dieselben Semantic Role Overrides
(siehe Abschnitt 11); die Table View liest daraus Role, Physical Type
und Verteilung. Ask Cevyn nutzt es als Kontext für Claude (siehe Ask
Cevyn).

Die Table lädt Rows seitenweise über die Table Query und rendert nur
die sichtbaren Zeilen; Sortierung und Table Filter laufen im Backend
über den ganzen Datensatz (siehe Table Query).

Ask Cevyn und Explore werden als integrierte Modi oder fokussierte
Ansichten angebunden. Sie bilden keine unabhängige Suite neben dem
Visual-Analytics-Workspace.

### Manual Build

```text
Build Panel
→ Canvas
→ Format-Panel für die Auswahl
```

### Ask Cevyn

```text
Natural Language
→ validated Cevyn Actions
→ ChartSpec / Dashboard State
```

### Explore

```text
Deterministic Candidate Insights
→ AI Ranking / Explanation
→ ChartSpec
```

## 4. Technical Stack

Aktueller bzw. geplanter Stack:

### Frontend

- React
- TypeScript
- Vite
- Apache ECharts
- dnd-kit
- Custom CSS
- Lucide React

Zustandsmanagement kann bei wachsender Komplexität zentralisiert
werden. Zustandstechnologie ist eine Implementierungsentscheidung und
nicht Teil des Domain Models.

### Backend

- FastAPI
- Python
- Polars für CSV-Daten und gruppierte Chart-Abfragen
- Anthropic Python SDK für AI Commands (Claude Sonnet 5.5)

Datasets liegen aktuell als Polars-DataFrames im In-Memory-Store.
Das Demo-Dataset ist ein reguläres Backend-Dataset: `demo.csv` wird beim
Start über `lifespan` mit der festen ID `demo` registriert, über
denselben Weg wie ein Upload (`read_csv_frame`, `register_dataset`).
Line-, Bar-, Pie- und Donut-Charts nutzen serverseitige
Gruppierungsaggregationen.
Scatter lädt Einzelpunkte über die Points Query, ab 2.000 Rows als
Sample; die Table lädt seitenweise über die Table Query.

Bei konkretem Bedarf vorgesehen:

- DuckDB
- NumPy, scikit-learn oder statsmodels für klar begrenzte statistische
  und spätere ML-Erweiterungen der visuellen Analyse

PostgreSQL kann später für Application Metadata und persistente
Projects verwendet werden.

### Code-Struktur

Frontend und Backend sind nach Domänen gegliedert, nicht nach
Dateiarten. Eine Domäne bündelt alles, was zu ihr gehört: Komponenten,
Hooks, Logik, Types und API-Zugriff.

Backend (`backend/app/`):

```text
main.py      App, CORS, Lifespan, Router-Registrierung
datasets/    Upload, Store, Schema Detection, Profiling
queries/     Chart-, Points-, Table- und Field-Values-Query, filters.py
ai/          Ask Cevyn: Claude-Aufruf und Kontext
```

- Jede Domäne hat ein eigenes `router.py` (Endpoints) und `models.py`
  (Pydantic Request/Result); die Logik liegt in eigenen Modulen
  daneben. `main.py` enthält keine Endpoints.
- `queries/filters.py` baut Filter-Ausdrücke und prüft Filter; Chart-
  und Table Query nutzen dieselben Funktionen.

Frontend (`frontend/src/`):

```text
app/         App Shell, Commands, Workspace-Layout
shared/      API-Client, UI-Controls, Formatierung, Text-Stil, Hooks
datasets/    Dataset laden, Profil, Semantic Roles, Data Panel
table/       Table View, Table Query, Table Filter
charts/      Chart Registry, ChartContent, Queries, echarts/ (Adapter),
             format/ (Format-Panel und Widgets), data/ (Encodings, Aggregation)
objects/     Dashboard-Objekte: Modell, Registry, ObjectFrame, ObjectPicker,
             Format-Zuordnung, Container- und Titel-Widget
workspace/   Workspace State, Reducer, History, Canvas, Drag and Drop,
             Dashboard-Einstellungen
ai/          Ask Cevyn
actions/     Action Layer (Cevyn Actions)
```

- Jede Domäne hat eine `types.ts`. Backend-Zugriffe liegen in
  `<domäne>Api.ts` (z. B. `chartsApi.ts`) und laufen über
  `shared/api/client.ts` (`get`, `post` für FormData, `postJson` für
  JSON-Requests).
- Request- und Response-Typen werden aus dem OpenAPI-Schema des Backends
  erzeugt, nicht von Hand geschrieben; die Pydantic-Modelle sind die
  einzige Quelle. `npm run api:types` liest das Schema ohne Server
  (`backend/scripts/export_openapi.py`) und schreibt mit
  `openapi-typescript` `shared/api/schema.ts` (nie von Hand ändern).
  Die Domänen geben die Typen in `…Api.ts` bzw. `types.ts` weiter, die
  Verbraucher importieren von dort. `scripts/check.sh` bricht ab, wenn
  die Datei nicht mehr zum Backend passt.
- Erzeugt wird, was über die API geht: Requests, Responses und das
  Vokabular des Backends (`Field` als `DataField`, `SemanticRole`,
  `TimeGrain`, Profil, `GroupAggregation`, `SortDirection`, Filter). Die
  gespeicherte Spec bleibt eigenes Modell (z. B. `ChartSort`,
  `ChartLimit`); wo sie in einen Request übergeht (`createChartQuery`),
  prüft `tsc`, dass beide zusammenpassen. Was das Schema nur grob kennt,
  beschreibt das Backend genauer, ohne die Validierung zu ändern (Zeilen
  als `DataRow` mit `WithJsonSchema`).
- Unterordner gibt es für abgegrenzte Gruppen innerhalb einer Domäne
  (z. B. `charts/echarts/content`, `charts/format`). `shared/ui` ist
  nach Ebene geordnet (`primitives/`, `controls/`, `rows/`, `groups/`,
  `containers/`, `tiles/`; Regel in `DEVELOPMENT.md` Abschnitt 21);
  was im Komponentenregister noch keine Ebene hat, liegt direkt in
  `shared/ui`. Für andere Unterordner gibt es noch keine feste Regel.
- Komponenten-CSS liegt neben seiner Komponente (z. B.
  `charts/ChartLegend.css`); `src/styles/` hält Tokens, Themes und die
  globale Basis. `src/index.css` lädt alle Dateien in fester
  Reihenfolge, die Reihenfolge ist Teil der Kaskade. Bis Teil 8 des
  Refactorings (3.14) liegt `ChartItem.css` noch unter
  `styles/canvas/`, weil es Frame und Content mischt; die Drop-Slots
  liegen schon neben ihrer Komponente (`objects/ObjectDropOverlay.css`).

Abhängigkeitsrichtung im Frontend (beschlossen): Imports zeigen nur
nach unten, Objekt-Domänen importieren nie voneinander.

| Schicht | Ordner                                           | Inhalt                                                                        |
| ------- | ------------------------------------------------ | ----------------------------------------------------------------------------- |
| 1       | `shared/`                                        | domänenfrei: UI-Controls, API-Client, Werteformatierung, generische Hooks     |
| 2       | `datasets/`, `queries/`                          | Daten-Vokabular: Fields, Semantic Roles, Aggregation, Filter, Selection       |
| 3       | `objects/`                                       | was alle Dashboard-Objekte teilen: Frame, Layout, Container, Format-Zuordnung |
| 4       | `charts/`, `cards/`, `table/`, später `slicers/` | was nur ein Objekttyp braucht                                                 |
| 5       | `workspace/`, `app/`, `actions/`, `ai/`          | Orchestrierung; darf aus allen Schichten importieren                          |

- Faustregel: Braucht es nur ein Objekttyp, liegt es in dessen Ordner.
  Brauchen es mehrere, liegt es in der untersten Schicht, deren
  Bedeutung passt (domänenfrei → `shared/`, Daten oder Abfrage →
  `queries/`, Objekt → `objects/`).
- Ausnahme: Die Registry `objects/objectRegistry.ts` kennt alle
  Objekttypen (Unions, `objectDefinitions`, `createObject`,
  `getObjectTitle`).
  Sie bleibt klein und erhalten pro neuem Typ einen Eintrag.
- Was je Objektart verschieden ist, steht in ihrem Bauplan im Ordner
  der Art (`charts/chartObject.ts`, `cards/cardObject.ts`), den
  `objectDefinitions` nur auflistet. Umgesetzt: Anlegen, Größen, Picker,
  Standardtitel, Inhalt im Rahmen, Style anwenden, Actions, Format-Panel,
  Drop-Ziele und Daten im Build Panel. Die Abfrage stellt jede Art in
  ihrem Inhalt über das gemeinsame `shared/useQuery`. `app/` und
  `dashboardStyle/` fragen nicht mehr nach `kind`, `workspace/` nur
  noch für die Charts von Ask Cevyn (`useChartWorkspace`); ein neuer
  Objekttyp braucht nur seinen Bauplan und seinen Ordner.
- `queries/` spiegelt `backend/app/queries/`: gemeinsames Vokabular
  aller Queries, das Chart, Card, Table und Slicer teilen. `types.ts`
  (`Aggregation`, `GroupAggregation`, `QueryFilter`, `SortDirection`),
  `aggregations.ts` (Namen, Icons und Optionen der Aggregationen,
  `getAggregatedLabel`) und `selection/` (`DataSelection`,
  `SelectionFilter` und ihre Bedeutung in `dataSelection.ts`).
- Typen ohne Ringe: `objects/` hat zwei Dateien mit fester Richtung.
  `objects/object.ts` ist der Bauplan jedes Objekts: was es hat
  (`ObjectBase`, `ObjectContainer`, `ObjectPlace`, `ElementRect` …),
  womit es startet (`createDefaultContainer`, `createDefaultTitle`) und
  was eine Art liefern muss (`ObjectDefinition`); die Datei importiert
  keine Objektart. `objects/objectRegistry.ts` ist der einzige Ort, der
  alle Arten kennt (`ObjectInstance`, `ObjectTemplate`,
  `ObjectFormatElement`, `FormatTarget`, `objectDefinitions` und die
  Funktionen darüber). Charts und Cards importieren nur `object.ts`,
  die Registry importiert die Arten.

Laden von Backend-Daten: `shared/useQuery` kapselt das gemeinsame
Ladeverhalten. Der Hook lädt neu, sobald sich der Inhalt des Requests
ändert, verwirft veraltete Antworten und lädt bei `request === null`
nichts. Mit `keepPreviousResult` bleibt das letzte Ergebnis bis zur
neuen Antwort sichtbar. `useChartQuery`, `usePointsQuery` und
`useFieldValues` sind dünne Wrapper darum; `useTableRows` bleibt
eigenständig, weil es Seiten nachlädt.

## 5. Technical Architecture

```mermaid
flowchart TB
    UI[Visual Analytics Workspace]
    Core[Shared Domain Core]
    Adapter[ECharts Adapter]
    API[FastAPI API]
    Query[Visual Query Engine]
    Profile[Deterministic Profiling]
    Candidates[Candidate Insights]
    Prompt[Natural Language]
    AI[AI Ranking / Explanation]
    Actions[Validated Cevyn Actions]

    UI --> Core
    Core --> Adapter
    UI --> API
    API --> Query
    API --> Profile
    API --> Candidates
    Candidates --> AI
    Prompt --> AI
    AI --> Actions
    Actions --> Core

    Query --> Polars[Polars current]
    Profile --> Polars
    Candidates --> Polars

    API --> Metadata[Application Metadata]
    Metadata --> Postgres[PostgreSQL later]
```

Polars ist bereits im Einsatz. DuckDB ist noch nicht eingeführt.

Backend-Komponenten bleiben auf Profiling, Visual Queries, leichte
Transformationen und Candidate Generation begrenzt. Eine andere
Execution Engine wird erst bei einem konkreten Skalierungsbedarf
eingeführt.

AI erzeugt keine ECharts-Optionen. AI-Ausgaben werden als Cevyn Actions
validiert und verändern ausschließlich das bestehende Domain Model.

## 6. Chart Architecture

ECharts ist Rendering Engine und nicht das Cevyn-Produktmodell.

Der zentrale Datenfluss lautet:

```mermaid
flowchart LR
    UI[UI / Format-Panel]
    Spec[ChartSpec]
    Adapter[ECharts Adapter]
    Option[EChartsOption]
    ECharts[ECharts]

    UI --> Spec
    Spec --> Adapter
    Adapter --> Option
    Option --> ECharts
```

Regel:

```text
UI
→ Cevyn Domain Model
→ Renderer Adapter
→ Renderer
```

Raw ECharts Options sollen nicht unkontrolliert über React-Komponenten
verteilt werden.

### ECharts Adapter

Renderer-spezifischer Code liegt unter `src/charts/echarts`.

`createEChartOption` ist ein kleiner Orchestrator. Er kombiniert allgemeine
Optionen wie Tooltip, Legend und Interaktion mit dem
charttypspezifischen Content. Er liefert `EChartRender`: die Option für
den Canvas und die Einträge der HTML-Legende (`LegendEntry`: Name und
Farbe). `EChartCanvas` rechnet beides beim Rendern (`useMemo`), ein
Effect setzt nur noch die Option.

### Zahlen- und Datumsformatierung

Zahlen und Datumswerte werden nur über `src/shared/format/`
formatiert (`formatNumber.ts`, `formatDate.ts`). Eigene
`Intl.NumberFormat`- oder `Intl.DateTimeFormat`-Instanzen außerhalb
davon gibt es nicht. Die Locale steht als `LOCALE` in
`src/shared/config.ts`, der Sammelstelle für app-weite
Frontend-Einstellungen; Domain-Konstanten bleiben in ihrem Ordner.

Ein Zahlenformat ist der Baustein `NumberFormat` aus
`src/shared/format/valueFormats.ts` (`style`, `currency`, `decimals`,
`compact`, `prefix`, `suffix`). Ihn tragen die Achsenbeschriftung
(`AxisLabelsAppearance.numberFormat`), der Card-Wert, die Datenlabels
und der Tooltip (`interaction.tooltip.numberFormat`). Ob eine Achse
Zahlen oder Datumswerte zeigt, ist ein eigenes Feld
(`AxisLabelsAppearance.valueType`), kein Teil des Zahlenformats.

`createNumberFormatter(format)` baut daraus einen Formatter auf Basis von
`Intl.NumberFormat`; `decimals: null` lässt den Stil entscheiden
(Number und Currency höchstens 2, Percent 1). `auto` formatiert wie
`number`, Orte mit eigenem Standard lösen es vorher auf:

- die Achse überlässt die Labels bei `auto` ECharts;
- der Card-Wert zeigt bei `auto` kompakt (`formatCompactNumber`);
- Datenlabels (Bar, Line, Scatter) und Tooltip übernehmen bei `auto`
  das ganze Format der Y-Achse (`resolveNumberFormat`,
  `createLabelNumberFormatter`); Pie zeigt Anteile (`{d}%`);
- die Werte der Farbskala haben ein eigenes Format
  (`colorScale.labels.numberFormat`, Standard kompakt);
- Datumsachsen nutzen ein eigenes Datumsformat (unten).

Datumswerte sind Wanduhrzeit: `parseDateValue` (`formatDate.ts`) ist
die einzige Stelle, die sie einliest. Jahr, Monat und Tag gelten wie
geschrieben, Uhrzeit und Offset werden ignoriert; formatiert wird in
UTC, also ohne Umrechnung in eine Zeitzone. `"2025-03-01T00:30:00"`
bleibt so in jeder Zeitzone der 1. März.

Ein Datumsformat ist der Baustein `DateFormat` aus `valueFormats.ts`:
`{ style: 'auto' }` oder `{ style: 'preset'; preset: DatePreset }`.
`DATE_PRESETS_BY_GRAIN` legt fest, welche Vorlagen zu welchem
Zeitraster passen (z. B. Month: `month-short`, `month-long`,
`month-numeric`, `month-iso`); die erste ist Auto.
`createDateFormatter(format, grain, locale)` löst über
`resolveDatePreset` auf: Eine Vorlage, die nicht zum Raster passt,
fällt beim Zeichnen auf Auto zurück, ohne die Spec zu ändern; nach einem
Wechsel zurück gilt sie wieder. Die `Intl.DateTimeFormat`-Instanzen sind
je Locale und Optionen zwischengespeichert; Quartal, ISO-Woche
(„W11 2025“), ISO-Texte und kurze Jahre setzt der Formatter selbst
zusammen.

- Eine Achse zeigt Datumswerte, wenn im Format-Select Date gewählt ist
  oder ein Datumsfeld mit Format „Auto“ auf ihr liegt
  (`showsDateLabels`); ihr Format ist `AxisLabelsAppearance.dateFormat`,
  das Raster kommt aus `getEffectiveTimeGrain`.
- Tooltip-Überschrift und die Kategorien von Pie und Donut (Legende)
  folgen dem Datumsformat der X-Achse; Pie und Donut haben dafür noch
  keine Bedienung (#60).
- `formatDate` bleibt das Standardformat von Profil und Table-Filter.

### Text-Formatierung

Alle Texte auf der Canvas nutzen denselben Baustein `TextStyle` aus
`src/shared/textStyle.ts` (`color`, `fontSize`, `fontStyle`,
`fontWeight`, `textAlign`). Jedes Text-Element trägt ihn als
`textStyle`. Texte ohne Ausrichtung nehmen `Omit<TextStyle,
'textAlign'>`: alles, was ECharts setzt (Achsen, Legende, Data Labels,
Tooltip), dazu vorerst Wert und Auswahl-Label der Card (Roadmap 3.15).
`textAlign` richtet die Zeilen in ihrem Kasten aus; wo der Kasten
sitzt, sagt seine Position (`Position.alignment`, siehe „Platzierung“).
Beide teilen nur den Wertetyp `Alignment` (`shared/alignment.ts`): Ein
Baustein importiert nur Bausteine, aus denen er besteht, darum liegt ein
gemeinsamer Wertetyp in einer eigenen Datei. Rotation und Zahlenformat
bleiben Felder des Elements.

- ECharts-Texte (Achsen, Legende, Data Labels) übersetzt
  `createTextStyleOption` im Adapter; HTML-Texte (Titel, Card-Wert,
  Selection-Label) setzt `getTextStyleCss` als Inline-Style
- `FONT_WEIGHT_VALUES` bildet `light | medium | bold` auf 200/500/800 ab,
  für CSS, ECharts und die Canvas-Messung der Legende
- ein Titel ist der Baustein `Title` (`shared/title.ts`: `text`,
  `textStyle`, `visible`). Jedes Objekt trägt ihn als Teil seines
  Containers, `object.container.title`;
  Achsen und Farbskala nehmen `AxisTitleAppearance` (`Pick<Title, 'text'
| 'visible'>` mit einem `textStyle` ohne Ausrichtung). `text: null`
  heißt Standardtitel; `toTitleText` macht aus einem leeren Feld `null`,
  Leser nehmen `title.text ?? Standard`. Den Titel eines neuen Objekts
  erzeugt `createDefaultTitle` in `objects/object.ts`, aufgerufen von
  `createDefaultContainer`
- Sichtbarkeit eines dargestellten Elements heißt `visible`; `enabled`
  steht nur für Interaktion (Tooltip)

Linien und Umrisse folgen demselben Muster: `StrokeStyle` aus
`src/shared/strokeStyle.ts` (`lineStyle`, `opacity`, `paint`, `width`;
`LineStyle` liegt ebenfalls dort). Ein Strich mit Auge ist
`StrokeAppearance` (`visible`, `stroke`, ebenfalls dort): Ihn tragen
die Ränder aller Kästen (`Surface.border`, also Container, Legende,
Tooltip, und der Balken der Farbskala), Achsenlinie und Gridlines jeder
Achse (`xAxis.line`, `xAxis.gridLines`), die Ticks der Farbskala und
die Rahmen der Flächen-Marks (`bar.border`, `scatter.border`,
`pie.border`). Ausgeblendet heißt `visible: false`, nicht Breite 0; die
Werte bleiben. Neue Ränder sind ausgeblendet mit 1 px in der Randfarbe
des Styles (`createBorder`). Linien-Marks tragen einen `StrokeStyle`
ohne Auge (`line.stroke`); sein Paint malt in der Datenfarbe
(`{ kind: 'series' }`, siehe „Farbwerte“ und „Paint“).

- ECharts-Linien übersetzt `createStrokeStyleOption` im Adapter; bei
  Serien reicht der Aufrufer die Serienfarbe als dritten Parameter
  hinein und multipliziert die Deckkraft mit dem Dimming der Selection
- Rahmen von Flächen übersetzt `createBorderOption` in `borderColor`,
  `borderType` und `borderWidth` des `itemStyle`; ECharts kennt dort
  keine Rahmen-Deckkraft, daher geht `opacity` als Alpha in die Farbe
  bzw. in jeden Stopp (`createPaintColor`). Das Auge kennt ECharts
  nicht: Ein ausgeblendeter Rahmen bekommt dort Breite 0
- Achsenlinie und Gridlines folgen der Achse: eine ausgeblendete Achse
  blendet beide aus, die Ticks hängen nur an der Achse
- Der Rahmen einer HTML-Fläche ist ein SVG (`SurfaceBorder` in
  `shared/ui/`), weil CSS-Rahmen Verlauf, Strichmuster und Radius nicht
  zusammen können: ein `rect` mit `rx`, `stroke-dasharray` (Dashed
  `4w 2w`, Dotted `w` wie in ECharts) und einem Verlauf in
  `objectBoundingBox`. Das SVG liegt um die halbe Breite eingerückt
  (`.surface-border`, `--surface-border-inset`), damit der Strich innen
  am Rand sitzt.

Flächen nutzen `Fill` aus `src/shared/fill.ts` (`opacity`, `paint`).
Die Fläche unter Linien (`line.area`, mit `areaFill` als
Sichtbarkeit), Balken (`bar.fill`), Scatter-Punkte (`scatter.fill`) und
Pie-Segmente (`pie.fill`) tragen einen `Fill`, dessen Paint in der
Datenfarbe malt: Jede Fläche nimmt die Farbe ihrer Serie bzw. ihres
Segments (Palette oder `dataColor.color`), der Adapter setzt sie wie bei
der Linie. Bei
Balken, Punkten und Segmenten wirkt die Deckkraft als `itemStyle.opacity`
auf das ganze Element samt Rahmen und Glow; bei Balken multipliziert sie
sich mit dem Dimming der Selection. Pie und Donut teilen sich `pie`; der
Innenradius (`pie.innerRadius`, Prozent der Chartgröße) gilt nur beim
Donut. Die Hintergründe von Container (`container.background`) und
Canvas (`canvas.background`) sind eine Liste `Fill[]` mit eigener Farbe,
die oberste Fläche zuerst (Index 0 liegt oben); Marks behalten eine
Fläche, weil ECharts je Mark nur eine zeichnet. ECharts übersetzt
`createFillOption`, HTML malt die Liste als einen CSS-Hintergrund auf
einer eigenen Ebene (siehe „Farbebenen“).

**Paint**

Fill und Stroke tragen ihre Farbe als `paint` aus `src/shared/paint.ts`,
weil beide dieselbe Farbzeile (`PaintRow`) nutzen. Es gibt nur einen
`Paint`; ob eine Farbe die Datenfarbe ist, sagt ihr `ColorValue`
(`{ kind: 'series' }`, siehe „Farbwerte“), auch in jedem Stopp.

```ts
type GradientStop = {
  color: ColorValue
  opacity: number // 0–1, relativ zur Deckkraft der Zeile
  position: number // 0–1
}

type RadialShape = {
  centerX: number // 0–1, relativ zur Breite
  centerY: number // 0–1, relativ zur Höhe
  radius: number // 0–1, relativ zu Breite und Höhe
}

type Paint =
  | { kind: 'solid'; color: ColorValue }
  | ({
      kind: 'gradient'
      type: 'linear' | 'radial'
      angle: number
      stops: GradientStop[] // mindestens zwei
    } & RadialShape)

type PaintOptions = {
  colors: 'own' | 'data' | 'both' // welche Farben der Ort anbietet
  types: PaintType[] // Solid, Linear, Radial in der Reihenfolge des Menüs
}
```

- Was ein Ort erlaubt, sagt der Aufrufer mit `PaintOptions`, nie ein
  Schalter am Editor: Flächen `SURFACE_PAINT_OPTIONS` (eigene Farben,
  alle Typen), Linien `STROKE_PAINT_OPTIONS` (eigene, Solid und
  Linear), eine Farbe `SOLID_PAINT_OPTIONS`; die Marks nur in der
  Datenfarbe (`charts/format/marks/`: Fill und Area alle Typen, Line ohne
  Radial, unter einer kontinuierlichen Farbskala nur Solid).
  `hasPaintChoice` sagt, ob es hinter dem Swatch etwas zu wählen gibt;
  die Datenfarbe allein hat nichts.
- Ein Fade ist ein Verlauf mit Stopps in der Datenfarbe, z. B. „Data
  100 %“ → „Data 0 %“. `hasSeriesColor` sagt, ob ein Paint die
  Datenfarbe nutzt; `getPaintColor` liefert die Farbe, für die ein
  Paint steht (Solid bzw. erster Stopp), z. B. für den Rand des
  Tooltips. Orte, die nur eine Farbe speichern (Text, Schatten, Stopp,
  eine Datenfarbe), passen am Aufruf an: `createSolidPaint` hinein,
  `getPaintColor` heraus; im Panel übernehmen das `toSolidPaintPart`
  und `toFillPart` (`shared/ui/groups/paintParts.ts`).
- Die Deckkraft der Zeile (`opacity`) gilt für den ganzen Paint; Stopps
  sind relativ dazu (wie in Figma). Eine Area mit 25 % und einem Fade
  von 100 % nach 0 % läuft von 25 % an der Linie bis 0 %.
- Winkel in Grad, 0 = nach rechts, gegen den Uhrzeigersinn wie die
  Rotation der Achsenlabels, −180 bis 180, Standard −90 (nach unten,
  `DEFAULT_GRADIENT_ANGLE`). CSS bekommt `90 − angle`,
  `getLinearGradientPoints` rechnet ihn für ECharts und SVG in
  Start- und Endpunkt der Bounding Box um.
- Radial läuft vom Mittelpunkt (`centerX`, `centerY`) nach außen; der
  `radius` ist relativ zu Breite und Höhe, die Form also eine Ellipse
  im Seitenverhältnis der Fläche. Standard ist die Mitte mit 0,5
  (`DEFAULT_RADIAL_SHAPE`), also bis an die Kanten. Der Mittelpunkt darf
  außerhalb der Fläche liegen (−50 bis 150 %), z. B. für ein Leuchten,
  das von oben hereinfällt. Jeder Verlauf trägt Winkel und Shape; ein
  Wechsel zwischen linear und radial behält beide.
- Ein Typwechsel (`changePaintType`): Solid → Verlauf legt zwei Stopps
  in der bisherigen Farbe an, deckend bei einer eigenen Farbe, bei der
  Datenfarbe als Fade nach 0 %; Verlauf → Solid behält die Farbe des
  ersten Stopps.
- Stopps (reine Funktionen in `shared/paint.ts`): `getGradientStopAt`
  liefert Farbe und Deckkraft des Verlaufs an einer Stelle (gemischt
  über `mixColorValues`; neben der Datenfarbe gewinnt die nähere
  Farbe), z. B. für einen Stopp per Klick auf den Balken oder per ＋;
  `getAddedStopPosition` legt das ＋ zwischen den gewählten und den
  nächsten Stopp; `placeGradientStop` sortiert und findet einen Stopp
  wieder, damit er beim Überholen gewählt bleibt. Gespeichert werden
  die Stopps nach Position sortiert, sobald sie bearbeitet sind.
- Adapter: `getPaintCss(paint, opacity)` für HTML (Stopps als
  `color-mix` mit `transparent`, die Deckkraft eingerechnet; radial als
  `radial-gradient(r% r% at x% y%, …)`), `createPaintColor(paint,
opacity, seriesColor?)` (`charts/echarts/createPaintColor.ts`) für
  ECharts mit `resolveColor` und `color.modifyAlpha`, `SurfaceBorder`
  für den SVG-Rahmen (`radialGradient` mit `cx`, `cy`, `r` in Einheiten
  der Bounding Box).
- Renderer-Unterschiede, bewusst hingenommen: ECharts zeichnet radial
  nur Kreise (Radius relativ zur kürzeren Seite, 0,5 also bis zur
  näheren Kante), CSS und SVG dieselbe Ellipse; ECharts und SVG
  normieren den linearen Winkel auf die Bounding Box, CSS nutzt den
  echten Bildschirmwinkel (gleich bei 0°, ±90° und 180°).
- Unter einer kontinuierlichen Farbskala färbt die versteckte
  `visualMap` jede Mark selbst: `createPaintColor` liefert für die
  Datenfarbe ohne Serienfarbe `undefined`, und die Marks bieten dort
  nur Solid in der Datenfarbe an. Die Visual Map nimmt die Stopps der
  Skala (`getVisualMapColors`): gleichmäßig verteilte Stopps so, wie
  sie sind, andere einmal pro Prozent abgetastet, weil ECharts seine
  Farben gleichmäßig verteilt.
- Text bleibt einfarbig (`TextStyle.color`): ECharts zeichnet keinen
  Text mit Verlauf (Idee #68).

**Effect**

Effekte stehen in `src/shared/effect.ts`. Feste Regel: Effekte gibt es
überall, wo ein Element eine Fläche hat, in dem Umfang, den sein
Renderer zeichnen kann. Marks (ECharts) haben deshalb einen Effekt,
HTML-Flächen eine Liste.

```ts
type Shadow = {
  blur: number
  color: ColorValue
  offsetX: number
  offsetY: number
  opacity: number
}

type Effect =
  // Marks
  | { kind: 'none' }
  | { kind: 'glow'; blur: number }
  | ({ kind: 'shadow' } & Shadow)

type SurfaceEffect =
  // HTML-Flächen (Surface), Liste
  | ({ kind: 'shadow' } & Shadow)
  | ({ kind: 'innerShadow' } & Shadow)
  | { kind: 'backgroundBlur'; blur: number }
  | { kind: 'noise'; opacity: number; size: number }
```

- Glow ist ein Schatten ohne Versatz in der Farbe der Mark, Shadow hat
  eigene Farbe und Deckkraft. Alle Marks tragen einen Effekt:
  `line.effect`, `bar.effect`, `scatter.effect` und `pie.effect`
  (Standard `none`).
- Container tragen `container.effects` (Standard leer). Die Art legt
  die Ebene fest; die Reihenfolge der Liste bestimmt der Nutzer wie in
  Figma und ändert die Darstellung nur unter Schatten gleicher Art;
  Background Blur und Korn höchstens einmal
  (`isSurfaceEffectTaken`), Schatten und Innenschatten mehrfach, z. B.
  Kontakt- und Tiefenschatten.
- Standardwerte an einer Stelle (`createEffect`,
  `createSurfaceEffect`): Schatten x 0, y 4, Blur 12, Schwarz 25 %;
  Innenschatten x 0, y 1, Blur 0, Weiß 8 %; Background Blur 16; Korn
  8 %, 100 px. Schattenfarben sind feste Farben.

Marks in ECharts:

- `createEffectOption` übersetzt beide Arten in `shadowBlur`,
  `shadowColor` und beim Shadow `shadowOffsetX/Y` auf `lineStyle` bzw.
  `itemStyle`; die Farbe des Shadow über `resolveColor` und
  `color.modifyAlpha`
- die Serienfarbe ist zugleich das Signal, dass Effekte erlaubt sind:
  ohne sie (kontinuierliche Farbskala, die Visual Map färbt pro Wert)
  bleiben Glow und Shadow aus, weil ECharts sonst schwarz zeichnet
- Basis-Serien, die eine Selection abblendet, leuchten nicht; nur die
  hervorgehobene Serie leuchtet. Beim Scatter sind abgeblendete Punkte
  einzelne Datenpunkte; ihr eigener `itemStyle` setzt
  `shadowColor: 'transparent'`, weil sie Versatz und Farbe sonst vom
  Serien-`itemStyle` erben.
  Pie und Donut zeigen bei einer Selection nur die hervorgehobenen
  Werte
- Pie-Segmente leuchten einzeln in ihrer Palettenfarbe (Glow im
  `itemStyle` jedes Datenpunkts)
- Scatter zeichnet den Glow nur bis `MAX_GLOW_POINTS` (500) Punkte im
  ganzen Chart; darüber gibt der Adapter keine Farbe an
  `createEffectOption`, die Spec bleibt unverändert
- der Glow ist im hellen und dunklen Theme gleich stark; `ChartTheme`
  schwächt ihn bewusst nicht ab, damit derselbe Wert gleich wirkt

**Surface**

Die Fläche eines Kastens ist ein eigener Baustein (`shared/surface.ts`),
genau einmal für alle Kästen: der Container jedes Objekts, die Legende,
der Tooltip und in Teilen der Balken der Farbskala (`colorScale.bar`);
später Textfelder. Ihre Teile liegen flach im Element, eine Ebene
`surface` gibt es in der Spec nicht: Jede Group liest einen Teil
(Leitregel, `DEVELOPMENT.md` §21). `Surface` ist der Typ, den die
Renderer bekommen (`getSurfaceStyle(legend)`, `SurfaceLayers`).

```ts
type Surface = {
  background: Fill[]
  border: StrokeAppearance
  effects: SurfaceEffect[]
  shape: SurfaceShape // { borderRadius }
}

type ObjectContainer = Surface & {
  layout: ObjectLayout
  position: ObjectPosition
}
type LegendAppearance = Surface & { layout; position; textStyle; … }
type TooltipAppearance = Surface & {
  layout: Pick<Layout, 'gap' | 'padding'>
  textStyle: Omit<TextStyle, 'textAlign'>
}
// Balken der Farbskala: Füllung ist die Datenfarbe
type ColorScaleBar = Pick<Surface, 'border' | 'shape'>
```

- Namensregel: `Surface…` für die Fläche und ihre Teile
  (`SurfaceLayers`, `SurfaceBorder`), `Container…` nur für den Kasten eines
  Objekts (`ObjectContainer`, `ContainerWidget`).
- Was ein Renderer zeichnen kann, steht an einer Stelle
  (`SURFACE_CAPABILITIES`, `SurfaceRenderer`): `html` zeichnet alles,
  `css` (CSS an einem Element, das ECharts rendert, z. B. der Tooltip)
  keinen Verlauf im Rahmen und kein Korn. `BorderGroup` und
  `EffectsGroup` fragen die Tabelle über `renderer`: beim Renderer `css`
  bietet der Rand nur Solid an, die Effekte kein Korn. Heute liest nur
  das Format-Panel die Tabelle; die Renderer halten sich an sie, ohne
  sie zu lesen (Fundliste).
- Der Renderer `css` ist `getSurfaceCssText` (`surface.ts`): eine Liste
  von CSS-Angaben für `extraCssText` des Tooltips; ein Verlauf im Rand
  wird zu seiner Farbe (`getPaintColor`), Innen- und Schlagschatten
  teilen `box-shadow`, Korn entfällt.
- Jedes Element listet die Groups seiner Fläche selbst, nur für die
  Felder, die es hat, in der festen Reihenfolge: `ShapeGroup` (Radius),
  `TextStyleGroup`, `BackgroundGroup`, `BorderGroup`, `EffectsGroup`; der
  Balken der Farbskala hat nur Shape und Border.
- Der Tooltip hat sein Aussehen pro Chart in `appearance.tooltip`; sein
  Verhalten (an/aus, Zahlenformat, Verzögerung) bleibt in
  `interaction.tooltip`; was ihn auslöst, die Mark oder alle Marks an
  einem X, legt der Charttyp fest (`tooltipTrigger` in
  `chartDefinitions`). Der Default kommt aus
  `ResolvedStyle.tooltip` (eine `Surface`); `createTooltipOption` liest
  nur die Spec.

Flächen in HTML (`SurfaceLayers` in `shared/ui/`, gemeinsam für
`ObjectFrame` und die Vorschau der Style-Galerie;
`shared/ui/Surface.css`), von unten nach oben:

| Ebene           | Umsetzung                                                |
| --------------- | -------------------------------------------------------- |
| Schatten        | `box-shadow` am Element selbst (`--surface-shadow`)      |
| Background Blur | `.surface-backdrop`, `backdrop-filter: blur(…)`          |
| Fläche          | `.surface-background` (Fill mit Deckkraft)               |
| Korn            | `.surface-noise`, statische SVG-Kachel (`feTurbulence`)  |
| Innenschatten   | `.surface-inner-shadow`, `box-shadow: inset …`           |
| Inhalt, Rahmen  | Content, dann `SurfaceBorder` (SVG)                      |
| Ring            | Hover und Auswahl über `::after` (nur beim Objekt-Frame) |

- `SurfaceLayers` zeichnet die Ebenen um den Inhalt, `getSurfaceStyle`
  setzt die CSS-Variablen (`--surface-*`) am Element darum; die Klasse
  `.surface` gibt ihm Position, Radius, Schatten, `overflow: hidden` und
  Isolation. Frame und Vorschau zeigen so dieselbe Fläche.
- Schatten am Element selbst, weil `overflow: hidden` Kind-Ebenen
  abschneidet, den eigenen `box-shadow` aber nicht.
- Blur, Korn und Innenschatten haben eigene Ebenen mit `z-index: -1`;
  die DOM-Reihenfolge legt sie übereinander. Blur und Korn werden nur
  gerendert, wenn es sie gibt, weil schon `blur(0)` eine eigene
  Compositing-Ebene kostet.
- Der Blur sieht nur, was zwischen ihm und dem nächsten Backdrop Root
  liegt: Zwischen Canvas und Container darf nichts `opacity`, `filter`
  oder `mask` tragen.
- `getShadowsCss` (in `effect.ts`, neben dem Typ wie `getPaintCss`)
  baut die `box-shadow`-Liste, `getColorCss(value, opacity)` mischt die
  Deckkraft mit `transparent`.
- Korn ist eine Kachel statt eines Live-Filters; die Größe skaliert die
  Kachel (`background-size`), die Intensität ist ihre Deckkraft.
- `prefers-reduced-transparency`: Blur und Korn entfallen.
- Die Seite (`.dashboard-page`) hat 16 px Innenabstand, so weit wie
  der Standard-Schatten reicht; das Grid selbst hat keinen, und
  `getGridStep` liest sein Padding weiterhin aus. Größere Schatten
  dürfen am Rand der scrollenden Seite abgeschnitten werden.

### Platzierung

Wo ein Element sitzt, beschreibt `Position` (`alignment`, `side`, `x`,
`y`) in `src/shared/position.ts`, dazu `Side` und `Orientation`; wie
groß es ist und wie es seinen Inhalt verteilt, `Layout` (`gap`,
`height`, `padding`, `width`) in `src/shared/layout.ts`. Beide sind die
eine Quelle ihrer Felder: Jedes Element trägt nur die Felder, die es
hat, als `Pick` in den Unterobjekten `position` und `layout`; die
Seiten lassen sich über den Typparameter einschränken.

| Element     | `position`                                  | `layout`                                         |
| ----------- | ------------------------------------------- | ------------------------------------------------ |
| Legende     | `Pick<Position, 'alignment' \| 'side'>`     | `Pick<Layout, 'gap' \| 'padding'>`               |
| Farbskala   | `Pick<Position, 'alignment' \| 'side'>`     | –                                                |
| Data Labels | `Pick<Position<DataLabelPosition>, 'side'>` | –                                                |
| Tooltip     | –                                           | `Pick<Layout, 'gap' \| 'padding'>`               |
| Container   | `Pick<Position, 'x' \| 'y'>` (Grid-Zellen)  | `Pick<Layout, 'height' \| 'padding' \| 'width'>` |
| Dashboard   | –                                           | `Pick<Layout, 'gap'>`                            |

Der Titel hat weder Position noch Layout: seine Ausrichtung ist die des
Texts (`title.textStyle.textAlign`, siehe „Kasten-Modell“).

- `alignment` meint die Lage entlang der Seite, gemessen am Plot: Eine
  Legende unten mit `start` beginnt am Anfang des Plots. Links und
  rechts sitzen Legende und Farbskala immer mittig (das Positionsraster
  bietet dort nur die Mitte).
- die Größe des Farbskala-Balkens steht nicht im Layout, sondern in
  `colorScale.size` (`length`, `thickness`); das Panel zeigt sie als
  W | H je nach Seite
- ein neues Feld eines Elements erweitert sein `Pick`, kein neuer Typ;
  das bisherige Legendenfeld für den Überlauf heißt `overflow`
- die Richtung an einer Seite folgt aus der Seite (`getSideOrientation`
  in `shared/position.ts`), links und rechts vertikal, oben und unten
  horizontal; die Spec speichert keine Richtung (`orientation` der
  Farbskala ist mit 3.10a entfallen)
- nicht zum Layout gehört die Form (`shape.borderRadius`, `barWidth`)
- Platz und Größe eines Objekts im Grid stehen im Container
  (`container.position`, `container.layout`, in Grid-Zellen); Ziehen,
  Tastatur und Format-Panel ändern sie über `ObjectActions`
  (`object/updateContainer`),
  begrenzt über `getPlaceBounds` (siehe „Canvas Layout“)

**Kasten-Modell (in Arbeit)**

Die Spec trennt drei Bedeutungen. Elemente mit eigener Fläche
werden als Kasten beschrieben, wie Frames und Textebenen in Figma:

| Bedeutung        | Frage                                 | Heute                            |
| ---------------- | ------------------------------------- | -------------------------------- |
| Position         | Wo sitzt der Kasten in seinem Eltern? | `position` (`side`, `alignment`) |
| Anordnung        | Wie ordnet der Kasten seinen Inhalt?  | `layout` (`gap`, `padding`)      |
| Text-Ausrichtung | Wie steht der Text im Kasten?         | `textStyle.textAlign`            |

- Ein Kasten trägt Position, Anordnung, Fläche (Fill, Stroke, Radius)
  und Text; die Gruppen des Format-Panels folgen schon dieser
  Reihenfolge (`DESIGN_SYSTEM.md`, „Feste Reihenfolge“).
- Seit 3.10a gibt es die Fläche als `Surface` (siehe „Surface“) mit
  ihren Groups (Shape, Background, Border, Effects) und dem HTML-Renderer
  `SurfaceLayers`; Legende und
  Farbskala sind HTML (siehe „Container vs. Content“). Ihre Flächen und
  die des Tooltips kamen mit 3.10b; die Farbskala hat keine Fläche um
  alles, nur ihr Balken ist ein Kasten.
- Entschieden in Teil 5 des Refactorings (vor der Persistenz): Die Spec
  trennt Position und Anordnung (`position`, `layout`); das ersetzt die
  Entscheidung aus 3.10a, beides in `layout` zu lassen.
- Der Tooltip bleibt ein Kasten in ECharts; seine Fläche zeichnet der
  Renderer `css` (siehe `SURFACE_CAPABILITIES`).
- Später: frei verschiebbare Kästen mit eigener Größe (Versatz bzw. x/y,
  Breite, Höhe, vertikale Ausrichtung), zusammen mit dem Text-Objekt.
- Seit 3.4 steht die Text-Ausrichtung des Titels in der Oberfläche beim
  Text, seit Teil 8 auch in der Spec beim Text
  (`title.textStyle.textAlign`).
- Das Format-Panel trennt Position (`PositionGroup`) und Anordnung samt
  Größe (`LayoutGroup`) wie in Figma; jede liest ihr eigenes Unterobjekt
  und zeigt genau die Felder, die es hat. Die Farbskala speichert ihre
  Größe noch als `size` (`length`, `thickness`) und reicht sie über
  `createSizeLayout` als W | H an die `LayoutGroup` (Teil 9: `layout`).

### Darstellung der Marks

- Kategorien nehmen ihre Farbe über `getPaletteColor(palette, index)`
  (`charts/echarts/resolveColor.ts`): Die erste Runde ist die Palette
  selbst, jede weitere Runde eine hellere bzw. dunklere Variante derselben
  Farben (`PALETTE_ROUND_SHIFTS`; heller über `color.lift`, dunkler als
  Mischung mit Schwarz). Die Farbe hängt nur am Index, eine neue
  Kategorie färbt die übrigen nicht um. Die Content-Builder geben der
  Legende dieselbe Farbe mit (`ChartContent.legend`), aus derselben
  Liste und mit demselben Index wie die Marks
- Punkte auf Linien: `line.points` ist `auto | on | off`; `auto` zeigt
  sie bis `MAX_LINE_SYMBOLS` (30) Datenpunkte. ECharts zeichnet Labels
  einer Linie nur an ihren Symbolen, daher bleiben die Symbole bei
  sichtbaren Labels an und werden ohne gewünschte Punkte mit Größe 0
  gezeichnet. `symbolSize` wird immer ausdrücklich gesetzt
  (`LINE_SYMBOL_SIZE`), weil `undefined` den ECharts-Default ersetzt
- die Größe von Scatter-Punkten mit Size-Encoding ist flächentreu: Der
  Durchmesser wächst mit der Wurzel des Werts, der größte Wert bekommt
  `scatter.sizeRange.max`, `min` ist die Untergrenze
  (`createAreaSymbolSize` in der Serie statt einer linearen
  `visualMap`)
- Labels von Linien und Scatter-Punkten blenden Überlappungen aus
  (`labelLayout: { hideOverlap: true }`)

### Farbwerte

Jedes Farbfeld der Specs ist ein `ColorValue` aus
`src/shared/colorValue.ts`: eine feste Hex-Farbe
(`{ kind: 'custom'; color }`) oder die Datenfarbe (`{ kind: 'series' }`,
`SERIES_COLOR`), die beim Zeichnen die Farbe der Serie bzw. Kategorie
annimmt. Das gilt für `TextStyle`, die Farben im `Paint` von
`StrokeStyle` und `Fill` (Solid und jeder Stopp, auch in den
Hintergründen von Container und Canvas), `legend.inactiveColor` und
Schatten.

Die Datenfarbe eines Charts steht in einem Teil,
`appearance.dataColor`:

```ts
type DataColor = {
  color: ColorValue // eine Farbe, ohne Farbfeld
  palette: { kind: 'palette'; colors: ColorValue[] } // Kategorien
  scale: { max: number | null; min: number | null; stops: GradientStop[] }
}
```

Welcher Platz gilt, folgt aus dem Encoding (`getColorEncodingMode`).
Die Palette ist ein Objekt mit `kind`, damit Farbe je Kategorie (#46)
später nur ein Feld ergänzt; `resolvePalette` löst sie im Adapter auf.
`appearance.colorScale` regelt nur die Anzeige der Skala (Position,
Größe, Balken, Titel, Labels, Ticks).

- Seit den Dashboard-Styles gibt es keine Tokens mehr: Eine Farbe in der
  Spec folgt weder dem Editor-Theme noch dem Style, sie bleibt, wie sie
  geschrieben wurde. Rollennamen (`text`, `textMuted`, `axis`, …) gibt
  es nur im Style (siehe „Dashboard-Styles“).
- `ColorValue` ist eine Union mit `kind`; geplant ist `{ kind: 'rule' }`
  für bedingte Formatierung, ohne Formänderung.
  `isColorValue` erkennt eine Farbe, wenn eine Funktion eine ganze
  Appearance durchläuft (`takeStyleColors`).
- Standardwerte erzeugen die Default-Funktionen der Domain aus dem
  aktuellen Style: `createDefaultTitle` und `createDefaultContainer`
  (`objects/object.ts`), `createDefaultChartSpec`
  (`createChartInstance`) und `createDefaultCardSpec`
  (`createCardInstance`); `createColorValue` macht aus einer Hex-Farbe
  des Styles den Wert der Spec.
- HTML löst über `getColorCss` auf (Hex, unter voller Deckkraft mit
  `transparent` gemischt; die Datenfarbe als `currentColor` bzw. die
  übergebene Serienfarbe); `getTextStyleCss` und `getPaintCss` nutzen
  ihn. ECharts bekommt dieselben Farben über `resolveColor(value,
seriesColor)`; die
  Adapter-Helper (`createTextStyleOption`, `createStrokeStyleOption`,
  `createFillOption`, `createPaintColor`, …) brauchen dafür kein Theme.
- `ChartTheme` (`charts/echarts/chartTheme.ts`) trägt nur den Style
  (Brush, Dimmen, Tooltip) und den Format-Fokus der App. `readChartTheme`
  in `EChartCanvas` liest aus dem CSS am Chart-Element nur
  `--color-accent`; der Style kommt als Prop vom Workspace. `theme` hängt
  am `ChartContentContext`.
- `data-theme` steht fest auf `dark` in `index.html`; einen Umschalter
  gibt es noch nicht. Weil der Format-Fokus aus dem App-Theme kommt,
  beobachtet `useDocumentTheme` (`charts/`) das Attribut und ist eine
  Abhängigkeit des Zeichen-Effekts; ein Wechsel des Styles zeichnet die
  Charts über die Spec neu.

### Farbebenen

Cevyn trennt die Farben des Werkzeugs von denen des Dashboards, damit
ein Dashboard mit eigener Markenfarbe nicht gegen ein blaues Editor-UI
arbeitet. So halten es auch Figma, Power BI und Tableau: neutrales
Werkzeug, Farbe gehört dem Inhalt.

| Ebene     | Teile                                                                   | Quelle                                                 |
| --------- | ----------------------------------------------------------------------- | ------------------------------------------------------ |
| App       | Rail, TopBar, Toolbar, Popover, Controls, Auswahl, Format-Fokus         | `styles/themes.css` (`--color-*`, `--glass-*`)         |
| Dashboard | Canvas, Container, Titel, Texte, Achsen, Raster, Akzent, Tooltip, Brush | Werte in der Spec; dashboard-weite Werte aus dem Style |
| Daten     | Serien, Paletten, Farbskala                                             | Palette in der Spec, ihr Standard aus dem Style        |

- Das Dashboard verweist nie auf App-Farben: Es behält alle Farben, wenn
  der Editor das Theme wechselt (geprüft mit hellem Dashboard im dunklen
  Editor und umgekehrt). Der App-Akzent `--color-accent` bleibt für
  Zustände: Auswahl, Format-Fokus, Ring der aktiven Style-Kachel.
- Braucht HTML im Dashboard eine Farbe des Styles, die nicht in der Spec
  steht, setzt die Stelle eine CSS-Variable aus dem Style: `CanvasPanel`
  setzt an der Seite (`.dashboard-page`) `--canvas-text` und
  `--canvas-text-muted` (Dashboard-Titel,
  Empty States im Dashboard). Der Tooltip setzt `--chart-tooltip-text`,
  `--chart-tooltip-value-weight` und `--chart-tooltip-gap` aus seinem
  Text-Stil und Layout an seinem eigenen Element, weil er am `body`
  hängt; die Labels mischen die Textfarbe gedämpft (`color-mix`).
- Canvas und Container sind Flächen aus echten Werten: eine Liste von
  `Fill` mit Farbe oder Verlauf und Deckkraft, z. B. Grundfarbe plus
  radiale Leuchtflächen. Rand und Effekte (Schatten, Lichtkante als
  Innenschatten, Blur, Korn; siehe „Effect“) stellt der Nutzer selbst ein
  oder schreibt ein Style beim Anwenden.
- `CanvasPanel` setzt `--canvas-background` als `background` der Seite
  (`.dashboard-page`, innerhalb ihres Rahmens); `ObjectFrame` setzt
  `--chart-background` für die eigene Ebene `.chart-item-background`
  (über dem Background Blur, dessen Ebene bei neuen Füllungen neu
  mountet, damit Chromium nicht die alte Canvas weiter zeigt).
  `getFillsCss` (`shared/fill.ts`) baut
  daraus einen CSS-Hintergrund mit einer Schicht je Fläche, die erste
  oben wie die Zeilen der Gruppe. CSS kennt keine Deckkraft je Schicht,
  deshalb trägt jede Schicht ihre Deckkraft in den Farben; eine
  Solid-Fläche wird ein gleichmäßiger Verlauf, weil nur die unterste
  Schicht eine reine Farbe sein darf. Eine leere Liste ist `none`.

### Bausteine im Stil des Rahmens

Status: beschlossen, Umsetzung mit dem Table-Objekt.

Inhalte auf dem Canvas, die der Nutzer baut (Table-Objekt, Slicer),
zeigen eigene Bedienelemente: Filter, Sortieren, ein Dropdown. Sie
bekommen keine zweite Logik, sondern nutzen dieselben Primitives und
Controls wie die App, nur im Stil des Dashboards statt im App-Theme.

- Primitives und Controls nehmen Farben, Radius und Schrift nur über
  CSS-Variablen, die ein umgebender Rahmen überschreiben kann (z. B.
  `--control-bg`, `--text-color`), mit dem App-Theme als Fallback, etwa
  `var(--control-bg, var(--color-surface-default))`.
- In App-Panels kommen die Werte aus dem App-Theme; auf dem Canvas setzt
  der `ObjectFrame` sie aus dem Stil des Objekts (Spec), so wie heute
  `--chart-background`.
- Nutzerinhalte sind Fachansichten in ihrer Domäne und rendern aus ihrer
  Spec. Für alles Bedienbare nutzen sie dieselben Bausteine; eigene
  Logik nur für die Darstellung von Daten (ECharts-Canvas,
  Tabellenzellen).
- Gemeinsam sind nur Controls, Primitives und Anzeige; Group, Row,
  Element und Editor gehören zum Bearbeiten im Format-Panel
  (`DEVELOPMENT.md` §21). Der Filter einer Tabellenspalte setzt die
  Controls direkt zusammen (`RangeControl` mit Stufen, `CheckList` mit
  Suche); ein Slicer nutzt dieselben mit seiner eigenen Datenquelle.
- Bearbeiten (Hover-Rahmen, Format-Fokus, Cmd+Klick) ist Sache des
  `ObjectFrame`, nicht der Bausteine, damit Inhalte auch in einer reinen
  Ansicht oder einem Export funktionieren.

Heute lesen die Bausteine die App-Tokens meist direkt; die offenen
Stellen stehen in der Fundliste (`ROADMAP.md`, Teil „Table-Objekt“).

### Dashboard-Styles

Ein Style ist ein vorgefertigter Look für das ganze Dashboard
(`src/dashboardStyle/`). Die `DashboardSpec` speichert das Rezept des
aktuellen Styles (`style`); alle Werte entstehen daraus.

```ts
type StyleRecipe = {
  accent: string
  canvas: {
    base: string
    glows: CanvasGlow[] // RadialShape & { color }
  }
  material: 'frosted' | 'glass' | 'solid'
  name: string
  scheme: 'dark' | 'light'
  surface: string // Grundton der Container
}
```

`StyleRecipe` (Spec) → `resolveStyle` → `ResolvedStyle` →
Default-Funktionen (neue Objekte), Anwenden, `ChartTheme` (Brush,
Dimmen, Tooltip), Galerie und Schnellauswahl im Farbwähler.

- `resolveStyle` ist rein; der Workspace leitet den Style per
  `useMemo` aus der Spec ab (`style` aus `useChartWorkspace`), damit die
  Charts nur bei einem echten Wechsel neu zeichnen. `ResolvedStyle`
  enthält Canvas und Container in der Form der Spec, die Rollenfarben
  (`StyleColors`: `text`, `textMuted`, `axis`, `gridLine`, `border`,
  `inactive`, `accent`), die Datenpalette, `dimmedOpacity` und die
  Fläche des Tooltips als `Surface` (Default neuer Charts).
- Das Schema liefert Rollenfarben, Datenpalette (die geteilte Palette in
  einer hellen und einer dunklen Variante), Dimmen und Tooltip-Schatten.
  Der Tooltip nimmt im dunklen Schema die Grundfarbe der Canvas, im
  hellen die der Container, weil `surface` bei Glas nur eine helle
  Tönung ist.
- Das Material (`materials.ts`) erzeugt Fläche, Rand und Effekte jedes
  Containers; die Detailarbeit steckt dort einmal:

| Material  | erzeugt                                                                                                          |
| --------- | ---------------------------------------------------------------------------------------------------------------- |
| `solid`   | eine Fläche aus `surface`, feiner Rand (12 %); im hellen Schema ein weicher Schatten                             |
| `frosted` | Verlauf 127° aus `surface` (94 % → 59 %), Background Blur 40, Korn; kein Rand, kein Schatten                     |
| `glass`   | dünner Schleier (Zeile 70 %, Stopps 12 % → 5 %), Lichtkante als Verlaufsrand, Innenschatten, Blur, zwei Schatten |

- Die Canvas besteht aus den Leuchtflächen (radiale Verläufe einer
  Farbe, oben in der Liste) und der Grundfarbe darunter. Helle Styles
  trennen weiße Container über eine getönte Grundfarbe.
- `styleRecipes.ts` hält die Rezepte (`STYLE_RECIPES`): Graphite
  (Standard), Midnight, Daylight, Bloom, Indigo. Ein neuer Style ist ein
  Material plus wenige Farben.
- Neue Objekte entstehen im aktuellen Style: `createObject`,
  `createActions` des Charts (Charttyp wechseln) und `translateCevynActions`
  reichen ihn an die Default-Funktionen.
- Anwenden statt Verknüpfen: `createApplyStyleActions`
  (`applyDashboardStyle.ts`) erzeugt `dashboard/update` (Rezept und
  Canvas), je Objekt `object/updateContainer` (Fläche, Rand und Effekte
  aus dem Material, die Farben des Titels; Radius und Padding bleiben)
  und die Inhalts-Action aus `restyle` des Bauplans,
  ohne `switch` über `kind`: Der Chart liefert `chart/updateAppearance`
  und ersetzt zusätzlich die Fläche des Tooltips komplett, weil
  `takeStyleColors` Füllungen nicht anfasst; die Card liefert
  `card/updateAppearance`. `applyStyle`
  (`CanvasActions`) wendet sie als `history/applyBatch` an, also als ein
  Undo-Schritt; danach ist jedes Feld frei änderbar.
- `takeStyleColors(current, defaults)` (`shared/`, weil jede Objektart
  sie nutzt) läuft Appearance und Defaults des Objekttyps im neuen
  Style parallel durch: Jede Farbe der Defaults (auch Paletten) wird
  übernommen, alles andere bleibt; ein Wert mit anderem `kind` bleibt
  ganz (z. B. ein Glow oder ein eigener Verlauf). Ein neues Element ist
  abgedeckt, sobald seine Default-Farbe aus dem Style kommt; eine zweite
  Liste gibt es nicht.
- in Kauf genommen: Ein erneut angewendeter Style überschreibt auch von
  Hand geänderte Farben (Undo fängt es auf).
- Dev-Konsole: `cevyn.applyStyle(cevyn.styles.Midnight)`.

### Container vs. Content

Jedes Objekt auf der Canvas besteht aus einem generischen Frame und
einem Content pro Objekttyp:

- `ObjectFrame` (`objects/`) besitzt den Container für jedes Objekt:
  Background, Rahmen, Radius, Padding, Position und Größe, Auswahl- und
  Hover-Ring, Fokus und Tastatur, Layout-Handles, Aktionsleiste und die
  Format-Region. Am Frame hängt `data-object-id`.
- `ObjectTitle` (`objects/`) zeigt den Titel jedes Objekts über dem
  Inhalt, direkt editierbar; ohne eigenen Text zeigt er den
  Standardtitel aus dem Bauplan als Platzhalter.
- Der Inhalt kommt aus dem Bauplan (`Content`, Props
  `ObjectContentProps` in `objects/object.ts`): `ChartContent`
  (`charts/ChartItem.tsx`) mit dem Chart-Body, `CardContent`
  (`cards/CardItem.tsx`) mit Wert und Auswahl. Beide rendern direkt in
  den Frame; Drop-Slots zeichnet nicht der Inhalt, sondern das Grid
  (`ObjectDropOverlay`, siehe „Drag and Drop“). Rechtecke aus ECharts
  rechnet `offsetRect` (`EChartCanvas`) über `getRectInFrame` in
  Koordinaten des Frames um, wo immer der Canvas im Body sitzt.
- Der Chart-Body (`.chart-body`, unter dem Header) ist ein CSS-Grid:
  der Canvas in der Mitte, ringsum vier Plätze (`top`, `right`,
  `bottom`, `left`). Legende (`ChartLegend`) und Farbskala
  (`ChartColorScale`) sind HTML und liegen im Platz ihrer Seite; ein
  gefüllter Platz nimmt dem Canvas Raum, und ECharts passt sich über
  den `ResizeObserver` an. Beide richten sich am Plot aus:
  `getPlotInsets` (`createGridOption.ts`) liefert die Abstände des
  Plots im Canvas, bei Pie und Donut null (der Canvas zählt).
- ECharts besitzt nur den Inhalt des Plots: Grid, Achsen, Series,
  Labels, Tooltip und Brush. Legende und `visualMap` gibt es dort
  nur noch versteckt (`show: false`): Die Legende filtert über
  `selected` die ausgeblendeten Serien bzw. Segmente, die `visualMap`
  färbt die Marks.

`ObjectGrid` (Datei noch `workspace/ChartGrid.tsx`) setzt alles
zusammen, ohne `switch` über `kind`: Der Frame erhält Objekt, Layout,
Auswahl und `label` (`getObjectTitle`), Titel und Inhalt kommen über
`children` als Funktion, die `showFormatHint` und `showFormatFocus` des
Frames erhält. Ein neuer Objekttyp liefert nur seinen Content im
Bauplan; Titel, Auswahl, Verschieben, Löschen und Format-Regionen
kommen für alle Arten. Die CSS-Klassen
(`chart-item*`, `--chart-*`) sind noch nicht in Frame und Content
getrennt; das folgt mit dem zweiten Objekttyp.

Container-Eigenschaften erreichen ECharts nicht. Die Option setzt
`backgroundColor: 'transparent'`, damit die Container-Fläche
durchscheint.

Der Charttitel wird als HTML-Header in `ObjectTitle` gerendert, nicht
als ECharts-`title`. Er ist wie bei jedem Objekt ein Teil des Containers,
`object.container.title` (Baustein `Title`), nicht Teil der `ChartSpec`.
Der automatische
Titel („Y by X“) wird in `src/charts/getChartTitle.ts` abgeleitet und
von Header und `aria-label` (über `getObjectTitle` und den Bauplan)
gemeinsam genutzt. Dort
liegt auch `getDefaultAxisTitle` (X: Feldname, Y: Value Label wie
„Count of country“); es spiegelt die Achsennamen im Adapter und dient
dem Format-Panel als Platzhalter.

Die Achsentitel rendert weiterhin ECharts; ihren Text bearbeitet nur
das Format-Panel (Element der Achse). Der Hover auf `axisName` meldet
die Achse als Teil unter dem Pointer (siehe unten).

Formatieren am Objekt hat keinen Modus („Ort statt Modus“,
`DESIGN_SYSTEM.md`, „Bearbeitung am Chart“): Das Format-Panel zeigt immer
die Auswahl, und ein Klick entscheidet nach der Stelle, die er trifft.

```text
Hover im Content (Adapter-Events, EditableText, Card-Teile)
→ ShowFormatHint({ element, rect } | null) → ObjectFrame.formatHint
Klick bzw. ⌘/Ctrl-Klick (ObjectFrame)
→ onFormatElement(element) → ObjectGrid ergänzt objectId
→ App.chooseFormatElement: gemerktes Element, im Fokus bis zum nächsten Klick
→ resolveObjectFormatElement (Auswahl) → getObjectParentFormatElement → Format-Panel
→ ChartActions.setAppearance → chart/updateAppearance
```

- Teile unter dem Pointer: Achsentitel, Achsen-Labels, Marks und
  Datenlabels melden ihren Hover über Adapter-Events
  (`createFormatHintFromEvent`, misst mit `getElementRect`) und beim
  Verlassen `null` (`mouseout`). Gemessen wird der Teil als Ganzes: die
  Labels einer Achse als ihre Label-Gruppe; Marks messen die Form unter
  dem Pointer (Punkt, Balken, Segment, bei Linien der ganze Pfad).
  HTML-Teile (Titel, Legende, Farbskala, Teile einer Card) bekommen
  ihren Namen und den Hinweis aus einer Funktion für alle Arten:
  `getObjectFormatHintProps(element, onFormatHint)`
  (`objects/elementRect.ts`) setzt `data-format-element`, meldet sich
  über `onPointerEnter` und `onPointerLeave` und misst sich mit
  `getRectInFrame`. Alles kommt als `ElementRect` in Koordinaten des
  Frames im `formatHint` des `ObjectFrame` an.
- Klick-Grammatik im Frame: Ein normaler Klick läuft erst zum Content
  (Filter, Legende umschalten, Brush) und formatiert danach nur, wenn
  der Teil keine Daten-Aktion hat und der Druck sich höchstens 6 px
  bewegt hat; ohne Teil unter dem Pointer ist es `container`. Ob ein
  Teil eine Daten-Aktion hat, sagt `hasDataAction`: der Hinweis selbst
  (`FormatHint.hasDataAction`, die Legende nur, solange ihre Einträge
  umschalten), sonst `dataActionElements` (Marks, Datenlabels). ⌘/Ctrl-Klick
  (`isFormatClick`, `shared/platform.ts`) hält der Frame in der
  Capture-Phase an (`onPointerDownCapture`, `onMouseDownCapture`,
  `onClickCapture`), bevor ECharts ihn sieht, und formatiert jeden Teil.
  Drückt man ein noch nicht ausgewähltes Objekt, setzt der Frame das
  Element schon beim Druck, damit Auswahl und Element in einem Render
  wechseln. Frame und Content kennen keine Format-Widgets.
- `FormatTarget` (`objects/objectRegistry.ts`) ist `element` und `objectId`.
  `ObjectFormatElement` ist die Union der formatierbaren Teile aller
  Objekttypen (`ChartFormatElement | CardFormatElement`). Beide
  enthalten `ContainerFormatElement` (`'container'`): das Objekt als
  Ganzes, im Dropdown „Chart“ bzw. „Card“, mit `ContainerWidget`.
- Gemerktes Element und Panel-Element: `App` hält das zuletzt gewählte
  Element als Region (z. B. `labels`), nicht im Workspace-Reducer und
  nicht undo-fähig. Welches Element das Panel zeigt, beantwortet eine
  Datei, `objects/objectFormatElement.ts`, ohne eine Art zu kennen:
  `resolveObjectFormatElement` prüft das gemerkte Element gegen das
  ausgewählte Objekt und fällt auf `container` zurück; so bleibt z. B.
  die Legende von Chart zu Chart. `getObjectParentFormatElement` macht aus
  kleinen Elementen ihr Elternteil: Jeder Eintrag im Bauplan nennt seine
  kleinen Elemente in `groups` (`marks`: `dataLabels`, `tooltip`;
  `xAxis`: `xAxisLabels`; `yAxis`: `yAxisLabels`; `colorScale`:
  `colorScaleTitle`, `colorScaleLabels`; `value`: `selectionLabel`),
  und `title` → `container` gilt für alle Arten. Das Panel zeigt das
  Elternteil, die Region bleibt Gruppe für Hinscrollen und Fokus.
- `ChartFormatElement` (`charts/types.ts`) sind die Teile eines Charts:
  Schlüssel von `ChartAppearanceSpec` (`labels`, `legend`, `title`,
  `xAxis`, `yAxis`) plus `xAxisLabels` und `yAxisLabels` für die
  Tick-Labels, `marks` für Datenfarbe und die Marks des Charttyps sowie
  `colorScale` (Balken) mit `colorScaleTitle` und `colorScaleLabels`,
  `tooltip` und `container`.
- Ein Format-Panel für alle Arten: `ObjectFormatPanel` (`objects/`)
  kennt keine Art. Das Dropdown liefert
  `getObjectFormatElementOptions(object, fields)`
  (`objects/objectFormatElement.ts`): zuerst der Container („Chart“,
  „Card“, mit dem Titel als erster Gruppe), dann die Elemente aus
  `formatElements` des Bauplans, die das Objekt gerade hat. Jedes
  Element steht dort mit einem Eintrag (`ObjectFormatElementEntry`):
  `label` fürs Dropdown, `groups` für die kleinen Elemente,
  `isShown(object, fields)` (Achsen nur
  kartesisch, Legende wie `isLegendRelevant`, Color Scale bei
  kontinuierlicher Farbe), `visibility` für das Auge im Kopf (Legende,
  Farbskala, Achse; das Auge des Titels sitzt im Kopf seiner Gruppe)
  und `render`, das die Gruppen im Panel zeichnet. Jeder Eintrag
  bekommt dasselbe Paket `ObjectPanelProps` (Objekt, Actions der Art
  aus `createActions`, Felder, Style); das Build Panel gibt es an
  `renderData` des Bauplans (siehe „Callback-Bündel in der UI“). Die
  Tabellen liegen bei der Art (`charts/format/chartFormatElements.tsx`,
  `cards/cardFormatElements.tsx`); die Schlüssel sind die Elemente im
  Dropdown, kleine Elemente sind `groups` ihres Eintrags. Den
  Container ändert das Panel über `createObjectActions`. `MarksElement`
  (`charts/format/marks/`) füllt die festen
  Plätze aus `MARK_GROUP_ORDER`: die Groups des Charttyps aus der
  Tabelle `chartTypeMarkGroups` (je Typ eine Datei, geteilt Fill, Border
  und Effect in `sharedMarkGroups`), zuletzt Data Labels
  (`DataLabelsGroup`) und Tooltip (`TooltipGroup`); die Achse legt
  `AxisWidget` mit `part="labels"` in ihre Gruppe Labels, die Card
  ihre Selection in Value, `ContainerElement` den Titel zuerst. Diese
  Gruppen tragen `group`
  (`data-format-group`). Gruppen gehören zum Element, das sie
  betreffen: Line und Gridlines zur Achse.
- Hülle: `FormatPanel` (`shared/ui`) übernimmt Kopf, Element-Auswahl,
  Auge, Einklappen und Scrollen; `revealedGroup` scrollt nach einem
  Klick die Gruppe mit diesem `data-format-group` ins Bild.
  `ObjectFormatPanel` (`objects/`, für jede Art) und
  `DashboardFormatPanel` (`workspace/`, ohne Auswahl) nutzen sie. Eingeklappt bzw. offen ist UI-State
  (`useWorkspaceLayout`).
- Format-Fokus: Das gewählte Element bleibt im Fokus, bis ein anderer
  Klick ein anderes wählt; es gibt keinen Hover-Fokus aus dem Panel und
  keinen Puls. `App` gibt es mit dem ausgewählten Objekt als
  `formatTarget` an die Canvas (ohne Auswahl `null`). Nichts wird
  gedimmt: Der Frame legt Fokus-Rahmen (`.chart-format-region.is-focus`)
  über die Teile des Elements.
- Gemessen wird dort, wo der Teil entsteht. Teile, die ECharts zeichnet,
  misst `measureFocusRects` (`charts/echarts/`, die einzige Stelle mit
  ECharts-Interna) ohne neues Zeichnen: Labels, Marks (eine Linie als
  ganzer Pfad), Achsen und Achsen-Labels; über `MAX_FRAMED_PARTS` (100)
  Teilen bekommt der Plot einen Rahmen. `EChartCanvas` misst beim
  Wechsel des Elements und nach jedem `finished`, wenn ECharts fertig
  animiert hat, und meldet über `onFormatFocus`. HTML-Teile tragen
  `data-format-element`; der Frame misst sie selbst im Layout-Effect
  und wieder bei jeder Größenänderung (`ResizeObserver`), ein von React
  ersetzter Teil wird neu gesucht. Ein Eingabefeld an seiner Stelle,
  z. B. beim Bearbeiten des Titels, bekommt keinen Rahmen.
- Der Tooltip hat keine Vorschau mehr; er zeigt sich wie beim Lesen.
  Der Brush ist immer aktiv (`syncBrush`).
- Solange ⌘/Ctrl gehalten wird (`useIsFormatKeyHeld`), setzt
  `EChartCanvas` per Merge `tooltip.show: false`, damit das Label am
  Pointer den Daten-Tooltip ersetzt.
- Das Format-Label am Pointer gehört dem `ObjectFrame`: Es liegt per
  `FloatingPortal` über der Seite, Text aus dem `formatHint` bzw. dem
  Objekttyp. Die Position schreibt `moveFormatLabel` bei `pointermove`
  direkt als CSS-Variablen ans Label, ohne React-State, damit
  Mausbewegungen weder Frame noch Content neu rendern.
  Das Plot-Grid kartesischer Charts (`createGridOption`) hat feste Ränder
  für Achsen-Labels und -Titel (`BASE_GRID`); Legende und Farbskala
  nehmen sich ihren Platz im Chart-Body, nicht im Canvas. Pie und Donut
  sitzen mittig in ihrem Canvas.

Legende (`ChartLegend`):

- Einträge kommen aus dem Adapter (`EChartRender.legend`), Form der
  Symbole nach Charttyp (`legend.symbol: 'auto'`: Balken und Pie
  Rechteck, Linie Strich, Scatter dessen Symbol).
- Oben und unten eine Zeile, die nach `alignment` am Plot sitzt
  (`justify-self`) und umbrochene Zeilen ebenso ausrichtet
  (`justify-content`); ist sie breiter als der Plot, nimmt sie dessen
  Breite und beginnt am Anfang. Links und rechts eine Spalte, mittig,
  höchstens 40 % der Chartbreite (`cqw`), lange Namen mit „…“.
  `overflow: 'plain'` umbricht, `auto` und `scroll` scrollen nativ.
- Ausgeblendete Einträge sind React-State in `EChartCanvas`, nicht in
  der Spec; sie gehen als `selected` in die versteckte ECharts-Legende
  und gelten nur, solange die Legende sichtbar und interaktiv ist.
  `multiple` schaltet einen Eintrag um, `single` zeigt nur den einen;
  Hover hebt Serie bzw. Segment hervor (`highlight`, `downplay`).

Farbskala (`ChartColorScale`): aufgebaut wie eine Achse aus Titel,
Balken und Werten, am Plot ausgerichtet, vertikal mit dem Maximum oben,
horizontal mit dem Minimum links. Den Bereich rechnet
`getColorScaleRange` (`charts/`, ohne ECharts) aus Spec und Daten;
dieselbe Funktion liefert der `visualMap` Minimum und Maximum, so passen
Skala und Marks immer zusammen. Die Werte rechnet `getColorScaleTicks`
(rein, mit Tests): Auto zeigt Minimum und Maximum, eine Tick-Anzahl
runde Werte innerhalb des Bereichs, der Bereich bleibt. Weil der Balken
HTML ist, liegen die Ticks per CSS an ihrem Anteil der Balkenlänge,
ohne Messen. Titel, Balken und Werte sind eigene Format-Regionen
(`data-format-element`).

Chart-Content wird über eine typsichere Registry erzeugt:

```text
ChartType
→ ChartContentBuilder
→ Series, Legenden-Einträge sowie optionale Visual Maps und Achsen
```

Aktuell existieren getrennte Builder für:

- Scatter-Content auf Basis der geladenen Rohdaten;
- aggregierten Line-/Bar-Content auf Basis des Backend-Resultsets;
- radialen Pie-/Donut-Content auf Basis des Backend-Resultsets.

Neue Charttypen erhalten einen eigenen Builder oder verwenden einen
gemeinsamen Builder, wenn Datenvertrag und Renderingstruktur tatsächlich
identisch sind. Die Registry stellt sicher, dass jeder `ChartType` einem
Builder zugeordnet ist.

### Selection und Cross-Highlighting

ECharts-Events werden ausschließlich im Adapter in die Domain übersetzt
(`createSelectionFromEvent`). React-Komponenten sehen nur
`DataSelection`, keine ECharts-Event-Parameter.

```text
ECharts click
→ createSelectionFromEvent
→ DataSelection
→ selection/set
→ WorkspaceState.selection
→ alle Charts
```

Eine Selection besteht aus einer Liste von Filtern, die gemeinsam gelten
(UND). Ein Filter ist eine Werteliste (`values`), ein numerischer
Bereich (`range`) oder ein Datumsbereich (`date_range`, Grenzen
eingeschlossen, mit dem Zeitraster für das Label).

Quellen:

- Klick in Line, Bar, Pie und Donut: Wertefilter auf die Kategorie des
  X-Felds; gilt ein Zeitraster (Datumsfeld auf X), ein Datumsbereich
  über den ganzen Zeitraum (`getPeriodEnd` in `shared/timeGrain.ts`),
  z. B. 2025-03-01 bis 2025-03-31 für „Mar 2025“;
- Klick in Scatter: Wertefilter auf die Kategorie eines kategorialen
  Color-Felds (Serienname);
- Brush in Scatter: zwei Bereichsfilter auf das X- und das Y-Feld
  (`createSelectionFromBrush`).

Ein erneuter Klick auf dieselbe Kategorie oder ein Klick auf eine leere
Fläche im Chart hebt die Selection auf.

Der Brush ist im Scatter immer aktiv: Ziehen erzeugt ein Rechteck. Weil `setOption` den Brush-Zustand
zurücksetzt, gleicht `syncBrush` nach jedem Rendering den Brush-Modus
und das sichtbare Rechteck mit der Selection ab. Das Rechteck wird also
aus dem Domain State gezeichnet und verschwindet, sobald die Selection
aus einem anderen Chart stammt oder gelöscht wird. Das eigene Abblenden
von ECharts (`outOfBrush`) ist deaktiviert; abgeblendet wird
ausschließlich über die Selection.

Die Selection gilt global und unabhängig davon, ob ein Chart das
Selection-Feld selbst codiert. Jeder Chart hebt den Anteil seiner eigenen
Kennzahl hervor, der auf die ausgewählten Zeilen entfällt:

- Line und Bar: Zusätzlich zur Basis-Query läuft eine Highlight-Query mit
  der Selection als Filter. Die Basis-Serien werden abgeblendet, die
  Highlight-Serien liegen auf einer versteckten zweiten X-Achse mit
  denselben Kategorien darüber. Die Highlight-Linie verbindet Lücken.
- Pie und Donut: Bei aktiver Selection werden nur die gefilterten Werte
  gezeigt, in der Reihenfolge der Basis-Query (siehe „Aggregated Chart
  Query“). Die Farben hängen am Kategorienamen der Basis-Query.
- Scatter: Punkte des Samples, die nicht zur Selection passen, werden im
  Frontend abgeblendet, ohne zusätzliche Query.
- Card: Die `card-query` trägt die Selection als Filter; die Card zeigt
  den gefilterten Wert und darunter die Selection als Label in
  Akzentfarbe (z. B. „United States“, bei einem Zeitraum „Q1 2025“),
  bei einem Bereich (Brush) nur „Filtered“. Ohne Selection bleibt das Label leer; seine Zeile ist
  immer reserviert, damit der Wert nicht springt.

Die Bedeutung einer Selection (Zeilenzugehörigkeit, Vergleich,
Beschriftung, Query-Filter über `getSelectionQueryFilters`) liegt in
`src/queries/selection/dataSelection.ts`, ihre Typen in
`queries/selection/types.ts`; Charts, Cards, Tooltip und Canvas nutzen
sie gemeinsam.

Der Tooltip benennt Highlight-Werte mit der ausgewählten Kategorie bzw.
dem ausgewählten Bereich. Im
Quell-Chart entfallen die Highlight-Zeilen, weil sie dort die Basiswerte
nur wiederholen würden. Gemeinsame Konstanten wie die Abblend-Opacity
liegen in `content/selectionStyle.ts`.

## 7. ChartDefinition vs. ChartSpec

### ChartDefinition

Beschreibt Regeln eines Charttyps.

Beispiele:

- verfügbare Encodings;
- Positionen der Data Labels (`dataLabelPositions`, als `OptionItem` mit
  eigenem Icon aus `charts/chartIcons.ts`);
- kompatible Semantic Roles;
- verfügbare Format-Elemente und -Abschnitte (über `coordinates`);
- Defaults;
- Aggregation Rules;
- Fähigkeiten (`dataMode`, `coordinates`).

Alle Definitionen liegen in `src/charts/chartDefinitions.ts`,
typisiert als `Record<ChartType, ChartDefinition>`. Typabhängiges
Verhalten fragt die Fähigkeiten einer Definition ab, nicht den
Typnamen:

| Fähigkeit     | Werte                  | steuert                                                                             |
| ------------- | ---------------------- | ----------------------------------------------------------------------------------- |
| `dataMode`    | `aggregated`, `points` | Chart- oder Points-Query, Titel „vs.“/„by“, Selection per Klick oder Brush, Tooltip |
| `coordinates` | `cartesian`, `radial`  | Grid, Farbmodus, Format-Elemente (Achsen nur kartesisch)                            |

Abfragen laufen über Helper in `chartDefinitions.ts`:
`isPointsChartType`, `isRadialChartType`, `hasAggregatedColor`
(aggregierter Chart mit `color`-Encoding in der Definition und gesetztem
Color-Feld; dann wird das Color-Feld mitaggregiert) und
`getMissingEncodings` (Encodings mit `required: true`, die noch leer
sind; Grundlage des Empty State im Chart).

Ein neuer Charttyp braucht damit einen Eintrag in `chartDefinitions`,
einen Content-Builder in der Registry (siehe Abschnitt 6) und ggf.
eigene Mark-Appearance. Wo sich ein Typ tatsächlich anders darstellt,
bleibt die Abfrage bewusst am Typnamen: Mark-Gruppen je Typ in der
Tabelle `chartTypeMarkGroups` (`charts/format/marks/MarksElement.tsx`,
je Typ eine Datei), die Line-Series in
`createAggregatedSeriesOption`
und der Donut-Radius. Ein neuer Wert für `dataMode` oder `coordinates`
(z. B. für Histogram oder Radar) erweitert die Union und die
betroffenen Helper.

### ChartSpec

Beschreibt die konkrete Instanz einer Visualisierung.

Beispiel:

```text
Line Chart

X = Date
Y = Revenue
Series = Country
Aggregation = Sum
```

ChartDefinition ist die Regel.

ChartSpec ist die konkrete Konfiguration.

Neue Charts starten mit leerem Encoding (`createDefaultChartSpec`
kennt den Datensatz nicht); Cevyn rät keine Felder. Beim Typwechsel
(`setChartType` in `charts/chartReducer.ts`) bleibt `spec.data`
erhalten; nur was der
neue Typ anders liest, startet neu:

- `carryOverEncoding` behält die Encodings, die der neue Typ kennt;
  zwischen `points` und `aggregated` startet das Encoding leer.
- Die Aggregation bleibt zwischen aggregierten Typen (z. B. Mean von
  Bar zu Pie); zwischen `points` und `aggregated` kommt sie aus dem
  Default des neuen Typs (Scatter `none`, sonst `sum`).
- Zeitraster, Sort und Show bleiben gespeichert, auch über einen
  Scatter hinweg (Bar → Scatter → Bar bringt sie zurück). Ob sie für
  den aktuellen Typ gelten, leiten `getEffectiveTimeGrain` und
  `getEffectiveCategoryOrder` ab, nach dem Muster „Spec speichert,
  Helper entscheiden“.

Wechselt dabei `coordinates` (kartesisch ↔ radial), übernimmt das Chart
Label-Sichtbarkeit und Legend-Position aus dem Default des neuen Typs.

### Abgeleitete Aggregation

Was ein aggregiertes Chart tatsächlich abfragt, wird beim Lesen aus
Spec und Feldern abgeleitet (`getEffectiveAggregation.ts`), nicht beim
Setzen von Y gespeichert:

- `getValueField`: Feld des Werts; ist Y leer, zählt das Chart X
  (`y = x`).
- `isCountOnly`: Y leer oder Y kein Measure → es wird gezählt.
- `getEffectiveAggregation`: `count` in diesen Fällen, sonst die
  gespeicherte `aggregation`.
- `getValueLabel`: Name des Werts für Achse, Tooltip und Titel, z. B.
  „Count of country“.

Query, „Chart data“ im Build Panel (Aggregation-Select deaktiviert mit „Count“),
Beschriftung und Default-Titel lesen dieselbe Ableitung. Die
gespeicherte Aggregation bleibt erhalten und gilt wieder, sobald ein
Measure auf Y liegt. Y ist deshalb bei Bar, Line, Pie und Donut nicht
`required` und akzeptiert alle Roles; Measures bleiben `recommended`.

Encodings referenzieren Fields nur über den Namen
(`ChartEncoding = { x?: string, … }`). Semantic Role und Physical Type
werden beim Lesen aus `dataset.fields` nachgeschlagen. Der Spec kopiert
keine Field-Metadaten, bleibt serialisierbar und kann nach einem Role
Override nicht veralten.

## 8. Dashboard-Objekte und Workspace State

Alles auf der Canvas ist eine `ObjectInstance`
(`objects/objectRegistry.ts`): eine Union über `kind` mit gemeinsamer
Basis (`objects/object.ts`).
Inhalt, Container und Titel bleiben getrennt:

```ts
type ObjectContainer = Surface & {
  layout: ObjectLayout // Pick<Layout, 'height' | 'padding' | 'width'>
  position: ObjectPosition // Pick<Position, 'x' | 'y'>, Grid-Zellen
}

type ObjectBase = {
  id: string
  container: ObjectContainer
  title: Title // shared/title.ts
}

// charts/types.ts
type ChartInstance = ObjectBase & {
  kind: 'chart'
  type: ChartType
  spec: ChartSpec
}

// cards/types.ts
type CardInstance = ObjectBase & {
  kind: 'card'
  spec: CardSpec // data: field + aggregation, appearance: value + selection
}

type ObjectInstance = ChartInstance | CardInstance // später | Table | …
```

- Jede Domäne definiert ihre Variante aus der Basis (`ChartInstance` in
  `charts/`, `CardInstance` in `cards/`), `objects/objectRegistry.ts`
  sammelt sie zur Union. `ObjectKind` leitet sich aus der Union ab. Die
  Basis importiert keine Objektart, sonst entstünde ein Ring.
- Eine Card zeigt einen auf einen Wert reduzierten Wert. Ob Zahl oder
  später Text, folgt aus der Reduktion des Felds, nicht aus einer
  Variante. `CardAppearanceSpec` hat einen Eintrag pro Element
  (`value`, `selectionLabel`); `CardFormatElement` leitet sich daraus
  ab, zusammen mit `container` und `title` aller Objekte
  (`ContainerFormatElement`, `TitleFormatElement`). Ein späterer Trend
  oder ein Histogramm kommt als weiteres Element dazu.
- Ohne Feld zählt die Card die Zeilen („Count of rows“). Beim Drop
  eines Felds setzt `dropCardField` die Aggregation aus der Semantic
  Role (Measure → `sum`, sonst `count`); `getCardAggregations` begrenzt
  die Auswahl im Format-Panel entsprechend.
- `container` beschreibt die Formatierung des Containers und ist bewusst
  nicht Teil des Inhalts (siehe Abschnitt 6, Container vs. Content). Der
  Hintergrund ist eine Liste `Fill[]` (Standard eine Fläche `#202226`,
  100 %), Effekte sind
  eine Liste `effects` (Standard leer, siehe „Effect“).
- `findObject(objects, id)` und `hasObject(objects, id)`
  (`objects/objectList.ts`) sind die eine Suche in der Objektliste, für
  jede Art: `App` (gewähltes Objekt), Reducer, History, `ObjectGrid`,
  Registry und Ask Cevyn fragen darüber. Ob ein gefundenes Objekt ein
  Chart ist, prüft nur, wer Chart-Inhalt braucht (Ask-Cevyn-Validierung).

Jede Objektart füllt den Vertrag `ObjectDefinition<TObject, TTemplate>`
(`objects/object.ts`) in ihrem eigenen Ordner aus: `chartObject`
(`charts/chartObject.ts`) und `cardObject` (`cards/cardObject.ts`); das
Template gehört zur Art (`ChartTemplate`, `CardTemplate` in ihren
`types.ts`). Die Registry `objectDefinitions`
(`objects/objectRegistry.ts`) listet die Baupläne nur auf; ihr Typ
verlangt einen Bauplan pro `ObjectKind`. Ein Bauplan enthält:

- `defaultSize` für Hinzufügen und Ask Cevyn,
  `minSize` für das Verkleinern;
- `label` als Name in Command- und Griff-Labels („Delete card“);
- `group` als Section des Pickers (`objectGroups`: Charts,
  Cards & Table);
- `options` für den Picker im Build Panel; bei Charts aus
  `chartDefinitionList` abgeleitet. Eine Option trägt Icon, Label,
  `addLabel` und ein `ObjectTemplate` (`{ kind: 'chart', chartType }`
  oder `{ kind: 'card' }`), reine Daten;
- `create(template, place, style)` erzeugt ein Objekt der Art mit
  Defaults;
- `restyle(object, style)` liefert die Inhalts-Action, die die Farben
  eines Styles übernimmt (siehe „Dashboard-Styles“);
- `getDefaultTitle(object, fields)` liefert den Standardtitel;
- `Content` zeichnet den Inhalt im Rahmen (`ChartContent`,
  `CardContent`); die Format-Elemente der Art typisieren seine Hinweise
  (`ShowFormatHint<ChartFormatElement>`);
- `createActions(objectId, dispatch, style)` bindet die Actions der Art
  an ein Objekt (`ChartActions`, `CardActions`); `dispatch` ist ein
  `ObjectDispatch`, nimmt also die Inhalts-Actions der Art und
  `object/updateContainer`;
- `formatElements` listet die Elemente der Art im Format-Panel, je
  Element ein Eintrag mit `label`, `isShown`, `visibility` und `render`
  (siehe „Container vs. Content“).

`getGroupPickerOptions(group)` liefert die Optionen einer Section für
den `ObjectPicker`. `createObject(template, objects, style)` sucht einen
freien Platz in der Standardgröße und ruft `create` des Bauplans auf;
`getObjectTitle(object, fields)` liefert den eigenen Titel oder den
Standardtitel aus dem Bauplan. Beide kommen ohne `switch` über `kind`
aus.

Der Workspace hält alle Objekte, das Dashboard, die Editor-Auswahl und
die Datenauswahl:

```text
WorkspaceState
├── dashboard: DashboardSpec
├── objects: ObjectInstance[]
├── selectedObjectId: string | null
└── selection: DataSelection | null
```

`useChartWorkspace` leitet daraus `charts` (für Ask Cevyn) ab.

Format-Panel: Die Hülle `FormatPanel` (`shared/ui`) übernimmt Kopf,
Element-Auswahl, Auge, Einklappen und Scrollen für jedes Objekt und das
Dashboard; die Gruppen kommen als `children` und stehen untereinander.
`ObjectFormatPanel` (`objects/`) zeichnet den Container für alle Arten
und die übrigen Elemente aus der Tabelle `formatElements` des Bauplans;
die Elemente einer Art liegen in ihrer Domäne (`charts/format/`,
`cards/`), was alle Objekte teilen (`ContainerElement`), in `objects/`.

```ts
type DashboardLayout = Pick<Layout, 'gap'>

type DashboardCanvas = {
  background: Fill
}

type DashboardSpec = {
  canvas: DashboardCanvas
  layout: DashboardLayout
  name: string
}
```

`DashboardSpec` beschreibt Einstellungen, die für das ganze Dashboard
gelten (`src/workspace/types.ts`; `DashboardCanvas` in
`dashboardStyle/types.ts`, weil der Style die Canvas erzeugt). `canvas.background` sind die Flächen
der Canvas (Standard eine Fläche `#141518`, 100 %), im Format-Panel ohne Auswahl
die Gruppe Background. `layout.gap` ist der Abstand in Pixeln zwischen den
Grid-Zellen. Animation ist keine Einstellung: Charts animieren mit
fester Dauer und Kurve (`createEChartOption`) und ohne Animation, wenn
das System weniger Bewegung wünscht (`usePrefersReducedMotion`, wie
das CSS des Rahmens). Spaltenzahl und Zeilenhöhe bleiben Konstanten
(siehe Canvas Layout), damit bestehende Container ihre Bedeutung
behalten. Aktuell gibt es genau ein Dashboard, daher tragen
Dashboard-Actions keine ID.

```ts
// queries/selection/types.ts
type SelectionFilter =
  | { kind: 'values'; field: string; values: DataValue[] }
  | { kind: 'range'; field: string; min: number; max: number }
  | {
      kind: 'date_range'
      field: string
      start: string
      end: string
      grain: TimeGrain
    }

type DataSelection = {
  sourceChartId: string
  filters: SelectionFilter[]
}
```

Format-Panel, Aktionsleiste und „Chart data“ arbeiten auf dem
selektierten Objekt. Einstellungen des ganzen Dashboards zeigt das
Format-Panel, wenn nichts ausgewählt ist; es gibt keinen eigenen
Auswahl-State für das Dashboard.

`selectedObjectId` und `selection` sind getrennte Konzepte:

- `selectedObjectId` ist die Editor-Auswahl und bestimmt, welches
  Objekt Format-Panel und Aktionsleiste bearbeiten.
- `selection` ist die Datenauswahl für Dashboard-Interaktion. Sie ist
  feldbasiert, an keine Achse gebunden und gilt für alle Charts
  (siehe Abschnitt 6, Selection und Cross-Highlighting).

### Workspace Actions

Änderungen am Workspace laufen ausschließlich über typisierte,
serialisierbare `WorkspaceAction`s und den reinen `workspaceReducer`
(`src/workspace/workspaceReducer.ts`):

```text
UI Event
→ WorkspaceAction
→ workspaceReducer
→ WorkspaceState
→ Render
```

Aktuelle Actions, in drei Ebenen:

- Liste der Objekte (Workspace): `object/add`, `object/duplicate`,
  `object/remove`, `object/select`;
- Basis jedes Objekts, für alle Arten gleich (`ObjectBaseAction` in
  `objects/object.ts`): `object/updateContainer` (Titel, Platz, Größe,
  Padding und Fläche; ein Teil wird ganz ersetzt, z. B. der Titel);
- Inhalt eines Charts (`ChartAction` in `charts/types.ts`):
  `chart/setType`, `chart/updateData` (Aggregation, Grain, Sort und
  Show, wie `card/updateData`), `chart/updateEncoding`,
  `chart/updateAppearance` (auch die Marks, je Mark ganz über
  `createParts`), `chart/updateInteraction`;
- Inhalt einer Card (`CardAction` in `cards/types.ts`):
  `card/updateData`, `card/updateAppearance`;
- `dashboard/update` (Name, Canvas, Style), `dashboard/updateLayout`;
- `selection/set`, `selection/clear`.

Container und Titel ändert `reduceObjectBase` (`objects/object.ts`).
Inhalts-Actions (`ObjectContentAction`, die Union in
`objectRegistry.ts`; ihre Form `ObjectContentActionBase` steht in
`object.ts`) behandelt der `workspaceReducer` nicht selbst: Er sucht
das Objekt über `objectId` und gibt die Action an `reduceObjectContent`
weiter, das den Reducer aus dem Bauplan der Art aufruft (`reduceChart` in
`charts/chartReducer.ts`, `reduceCard` in `cards/cardReducer.ts`). Der
Präfix der Action nennt die Art; eine Action einer anderen Art (z. B.
`card/updateData` an einem Chart) bleibt ohne Wirkung. Die Reducer der
Arten mischen Patches über `updateSpecPart` (`objects/object.ts`) in
`spec.data`, `spec.appearance` usw. Eine neue Art bringt ihre Actions
und ihren Reducer mit, der `workspaceReducer` bleibt gleich.
`selection/set` wird ignoriert, wenn
das Quell-Objekt nicht existiert. `object/remove` verwirft die
Selection, wenn ihr Quell-Chart entfernt wird. War das entfernte Objekt
selektiert, wählt `object/remove` das nächste Objekt in Lesereihenfolge
(nach `y`, dann `x`) bzw. das vorherige aus (`findNeighborObjectId`).

Format-Panel und Inline-Editing auf der Canvas verwenden dieselben
Actions. Der Titel eines Objekts wird z. B. im Panel und direkt auf
der Canvas über `object/updateContainer` geändert, ein Achsentitel über
`chart/updateAppearance`, der Dashboard-Name im
Canvas-Header über `dashboard/update`. Style, Gap und Background
ändert `DashboardFormatPanel` über die `CanvasActions`
`applyStyle`, `updateDashboardLayout` und `updateDashboard`.

Regeln:

- Jede Objekt- und Inhalts-Action adressiert ihr Objekt explizit über
  `objectId`.
- `update*`-Actions tragen einen `patch` statt einzelner Key/Value-Paare.
- Der Reducer bleibt deterministisch. Nicht-deterministische oder
  dataset-abhängige Werte wie neue IDs, Default Specs und freie
  Layout-Positionen werden vor dem Dispatch erzeugt und in der Action
  übergeben.
- Reiner UI-State wie Drag-Zustand oder selektiertes Field gehört nicht
  in den Workspace State.

Die Actions sind die gemeinsame Grundlage für manuelle Bedienung und
später für Ask Cevyn und Explore (siehe Abschnitt 16). Externe
Aufträge laufen nicht direkt als `WorkspaceAction`, sondern über den
Action Layer.

### Callback-Bündel in der UI

`useChartWorkspace` hält den Workspace State und reicht Änderungen als
Callbacks an die UI. Zusammengehörige Callbacks, die durch mehrere
Komponenten-Ebenen gereicht werden, werden zu einem typisierten
`<Bereich>Actions`-Objekt gebündelt und als ein Prop `actions`
übergeben. Einzelne Callbacks oder solche, die nur eine Ebene tief
gehen, bleiben `on…`-Props.

| Objekt          | Type                 | erzeugt in                                        | Weg                                                                            |
| --------------- | -------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------ |
| `ObjectActions` | `objects/object.ts`  | `createObjectActions(objectId, dispatch)`         | `ObjectGrid` → `ObjectFrame` / `ObjectTitle`; `ObjectFormatPanel` → Container  |
| `ChartActions`  | `charts/types.ts`    | `createActions` im Bauplan (`createChartActions`) | `ObjectFormatPanel` → Elemente; `BuildPanel` → `renderData` („Chart data“)     |
| `CardActions`   | `cards/types.ts`     | `createActions` im Bauplan (`createCardActions`)  | `ObjectFormatPanel` → Elemente                                                 |
| `CanvasActions` | `workspace/types.ts` | `useChartWorkspace`                               | `CanvasPanel` → `ObjectGrid` → `ObjectFrame` / `ChartContent` → `EChartCanvas` |

- Die Actions einer Art bindet `createActions` des Bauplans an ein
  Objekt; sie brauchen deshalb keine Id. `ObjectFormatPanel` erzeugt sie
  für das gewählte Objekt, `BuildPanel` für die Daten-Groups aus
  `renderData` des Bauplans („Chart data“; die Card hat keine). Den
  Container samt Titel ändern sie nicht.
- Den Container ändert jedes Objekt über einen Weg: `ObjectActions`
  (`updateContainer`), gebunden mit `createObjectActions` an ein Objekt
  wie die Actions einer Art. `ObjectGrid` bindet sie je
  Objekt für Rahmen (Tastatur), Titel und das Loslassen eines Griffs,
  `ObjectFormatPanel` für das gewählte Objekt. Panels und Grid bekommen
  dafür `dispatch` (`ObjectDispatch`).
- Das Dashboard ändern `CanvasActions` (`updateDashboard`,
  `updateDashboardLayout`).
- `CanvasActions` betreffen die Arbeitsfläche als Ganzes: welches Objekt
  gewählt ist (`selectObject`, aus Frame und Grid), die Daten-Selection
  (aus dem Content) und das Dashboard. Sie kennen keine Methoden einer
  Art und ändern keinen Container.
- Bewusst einzeln bleiben z. B. `onAskCevyn`, `onRenameDashboard` sowie
  `onEditAxisTitle` und `onHoverAxisTitle` (lokaler State in
  `ChartItem`).
- Diese Objekte sind UI-Verdrahtung, keine Domain-Actions. Sie
  dispatchen intern `WorkspaceAction`s.

Drag and Drop liegt in `useWorkspaceDnd` (Sensoren, aktiver Drag,
Drop-Auswertung über `dropField` des Bauplans) und wird von
`useChartWorkspace` eingebunden.

### Action Layer

`CevynAction`s sind externe, absichtsbasierte Aufträge, z. B. später von
AI Commands (`src/actions/types.ts`). Sie adressieren Fields per Name
und bestehende Charts per `chartId`; neue IDs, Layouts oder Default
Specs enthalten sie nicht. Der Action Layer
prüft sie und übersetzt sie in bestehende `WorkspaceAction`s
(`src/actions/`):

```text
unknown (JSON)
→ parseCevynActions      (Struktur → CevynAction[])
→ validateCevynAction    (Chart Registry, Semantic Roles, Draft-State)
→ translateCevynActions  (→ WorkspaceAction[], Draft-State)
→ history/applyBatch     (ein Undo-Schritt)
```

- `parseCevynActions` prüft ungeprüften Input nur auf seine Form:
  Array, bekannter Action-Typ, Pflichtfelder, Property-Typen, bekannte
  Encoding-Keys; unbekannte Properties sind Fehler. Werte wie Charttyp,
  Aggregation oder Field-Namen prüft erst `validateCevynAction`. Die
  Regeln stehen deklarativ in `actionShapes`; TypeScript erzwingt, dass
  sie zu `CevynAction` passen. Strukturfehler werden gesammelt; vor
  Validierung und Übersetzung wird abgebrochen.
- `validateCevynAction` prüft gegen dieselben Regeln wie die manuelle
  Bedienung: Charttyp in `chartDefinitions`, Aggregation in
  `supportedAggregations`, Field existiert in `dataset.fields` und ist
  laut `getSemanticCompatibility` nicht `invalid`. Alle Fehler werden
  gesammelt zurückgegeben.
- Geprüft wird gegen den Draft-State, nicht gegen den gespeicherten
  State: Eine Action sieht den Effekt aller vorherigen Actions im
  Batch. Chart-Actions schlagen fehl, wenn `findObject` dort keinen Chart
  findet (auch bei der ID eines anderen Objekttyps); Encoding und
  Aggregation werden gegen den Charttyp des
  Draft-Charts geprüft (z. B. nach `chart/setType` im selben Batch).
- `translateCevynActions` übersetzt jede `CevynAction` in genau eine
  bestehende `WorkspaceAction` und ergänzt dabei, was der Reducer
  braucht: IDs, freie Plätze und Defaults über `createChartInstance`
  und `findFreePlace` (Größe aus `objectDefinitions`), Default Specs
  über `createDefaultChartSpec`; `chart/setTitle` wird zu
  `object/updateContainer` mit dem ganzen Titel. Angegebene Werte
  überschreiben die Defaults.
  Jede übersetzte
  Action wird auf den Draft-State angewendet.
- Alles oder nichts: Ist eine Action ungültig, wird keine ausgeführt;
  das Ergebnis (`CevynActionResult`) enthält dann die Fehler mit Index.
  Fehler ohne Index betreffen den ganzen Batch (z. B. kein Array).
- `useChartWorkspace.runActions` ist der einzige Einstieg und nimmt
  `unknown` entgegen. Im Dev-Build
  ist er zusätzlich als `window.cevyn.run` für die Browser-Konsole
  verfügbar.
- Aktuelle Actions:
  - `chart/create` (Charttyp, optional Encoding und Aggregation)
    → `object/add`;
  - `chart/setType` → `chart/setType`; wie im Build Panel bleiben
    `spec.data` und passende Encodings erhalten (`carryOverEncoding`),
    die Aggregation nur zwischen aggregierten Typen (siehe „ChartSpec“);
  - `chart/updateEncoding` → `chart/updateEncoding`;
  - `chart/updateAggregation` (nur `aggregation`)
    → `chart/updateData`;
  - `chart/setTitle` (Text) → `object/updateContainer` (Teil `title`,
    Text gesetzt); schaltet den Titel ein;
  - `chart/remove` → `object/remove`.
- Das Cevyn-Vokabular bleibt bewusst chart-bezogen (`chart/*`,
  `chartId`), ebenso das Backend-Schema in `app/ai/models.py`; nur die
  Übersetzung führt Struktur-Actions auf `object/*` zurück. Actions für
  weitere Objekttypen sind noch nicht geplant.
- Charts, die im selben Batch erst erstellt werden, können noch nicht
  adressiert werden, da ihre ID erst bei der Übersetzung entsteht.
- Die Strukturprüfung bleibt im Frontend, weil dort ausgeführt wird und
  Actions aus mehreren Quellen kommen können. Das JSON Schema für das
  AI Tool Calling liegt im Backend (siehe Ask Cevyn) und beschreibt
  dieselbe Form wie `actionShapes`; der Abgleich ist manuell.

### Ask Cevyn

AI Commands laufen über den Action Layer, nicht über eigene
Workspace-Logik:

```text
AskCevynBar (Canvas)
→ useAskCevyn          (dataset.fields, Charts, Chart-Regeln)
→ POST /datasets/{id}/ai-commands   (backend/app/ai/ai_commands.py)
→ Kontext aus DatasetProfile + Chart-Regeln   (ai_context.py)
→ Claude, Tool run_cevyn_actions
→ AiCommandResult      ({ actions: unknown[] | null, message })
→ runActions
```

- Das Backend beschreibt die Actions als Pydantic-Modelle
  (`CevynActionBatch` in `models.py`): camelCase-Aliase, `extra="forbid"`
  (`additionalProperties: false`), optionale Felder ohne `null` im Schema
  (`SkipJsonSchema[None]`), Charttyp und Aggregation als Enum. Daraus
  entsteht das `input_schema` des einzigen Tools.
- Das Schema wird pro Request gebaut (`build_input_schema`): Encodings
  erhalten die Field-Namen als Enum. Eine leere Liste bleibt ein freier
  String, da ein leeres Enum ungültig ist. `chartId` bleibt bewusst ohne
  Enum, damit das Schema pro Dataset stabil und cachebar bleibt; falsche
  IDs lehnt die Validierung ab.
- `tool_choice` ist `auto` ohne parallele Aufrufe. Claude liefert also
  höchstens einen Aufruf mit allen Actions oder nur Text, wenn keine
  Action passt.
- Das Tool ist bewusst nicht `strict`. Strict Tool Use erzwingt die
  Keys von `ChartEncoding` in Schema-Reihenfolge; schreibt Claude
  `x, y` vor `color`, fällt `color` weg (oder landet im String von `y`)
  und die Action wird wiederholt. Ohne `strict` sind die Enums Hinweise,
  keine Garantie.
- Das Backend reicht `actions` ungeprüft weiter; Form und Werte prüft
  ausschließlich `runActions`.
- Der Kontext entsteht aus zwei Quellen. Das Frontend schickt, was nur
  dort existiert: `dataset.fields` mit effektiven Roles (Overrides), pro
  Chart ID, Typ, Encoding, Aggregation und sichtbaren Titel sowie die
  aus `chartDefinitions` abgeleiteten Chart-Regeln (`AiChartRule`). Das
  Backend ergänzt das `DatasetProfile` aus dem Store.
- `ai_context.py` formt daraus kompakten Text: `<chart_rules>` mit
  Aggregationen und Roles je Encoding, `<dataset>` mit einer Zeile pro
  Field (Name, Physical Type, effektive Role, Werte). Statistiken gehen
  nur mit, wenn ihr `kind` zur effektiven Role passt, sonst nur die
  Anzahl der Werte; Histogramme nie.
- Prompt Caching: `tools` → `system` → `messages` bilden den Prefix.
  Tool-Schema, System-Prompt und Kontext hängen nur von Dataset,
  Overrides und Chart Registry ab; der Cache-Breakpoint liegt am Ende des
  Kontexts. Charts und Prompt stehen in der User-Message, damit neue
  Charts den Cache nicht invalidieren. Das Log zeigt gelesene und
  geschriebene Cache-Tokens.
- Der Endpoint ist zustandslos: jeder Prompt ist unabhängig, es gibt
  keinen Gesprächsverlauf. Der aktuelle Workspace ist der Kontext.
- `useAskCevyn` hält nur UI-State (Status, Meldungen), nicht den
  Workspace State. Die Antwort wird über einen Ref mit dem aktuellen
  `runActions` ausgeführt, damit Änderungen während der Wartezeit nicht
  überschrieben werden.
- Fehler von Claude werden als `502` mit `detail` gemeldet; der
  API-Client übernimmt `detail` als Fehlermeldung.
- Konfiguration über `backend/.env`: `ANTHROPIC_API_KEY`; mit
  `CEVYN_AI_STUB=1` antwortet ein Stub ohne Claude.

### Undo/Redo

Die History liegt als eigener Reducer um den `workspaceReducer`
(`src/workspace/workspaceHistory.ts`):

```text
WorkspaceHistoryState
├── past: WorkspaceSnapshot[]
├── present: WorkspaceState
└── future: WorkspaceSnapshot[]
```

`useChartWorkspace` dispatcht jede `WorkspaceAction` verpackt als
`history/apply` mit Timestamp; dazu kommen `history/undo` und
`history/redo`. `history/applyBatch` wendet mehrere `WorkspaceAction`s
nacheinander an und speichert davor genau einen Snapshot; ein Batch
wird nie mit anderen Schritten zusammengefasst. Der `workspaceReducer`
selbst kennt keine History.

Regeln:

- Undo-fähig sind alle Actions außer `object/select` und
  `selection/*`; diese ändern nur `present`.
- Eine Action, die den State nicht verändert, erzeugt keinen Schritt.
  Dafür gibt der Reducer bei einer unbekannten Objekt-Id oder einem
  unveränderten Objekt den alten State zurück, z. B. für eine späte
  Änderung an einem gerade gelöschten Chart.
- Ein Snapshot enthält `objects`, `dashboard` und `selectedObjectId`.
  Undo stellt damit auch die Auswahl wieder her, z. B. nach einem
  Delete.
  Die Datenauswahl bleibt erhalten, solange ihr Quell-Chart existiert.
- Actions mit `patch` und gleichem Coalesce-Key (Action-Typ, ggf.
  `objectId`, Patch-Keys) innerhalb von 500 ms werden zu einem Schritt
  zusammengefasst. Dadurch ergeben Scrubbing, Slider, Farbpicker,
  Pfeil-Nudges und Tippen in Textfeldern einen Schritt, ohne dass die
  Controls Gesten melden. Eine Art kann das für ihre Inhalts-Actions
  abschalten (`groupsQuickEdits` im Bauplan, gefragt über
  `groupsQuickObjectContentEdits`): Beim Chart fasst
  `chart/updateData` nur zusammen, wenn der Patch ausschließlich
  Aggregationen ändert; Grain, Sort und Show bleiben je Änderung ein
  Schritt.
- Die History ist auf 100 Schritte begrenzt und wird nicht persistiert.

### Commands

Workspace-Befehle sind als `WorkspaceCommand` beschrieben (Label, Icon,
Shortcuts, `isEnabled`, optional `isActive`, `run`, Scope) und werden in
`useWorkspaceCommands` zentral erzeugt. Dieselbe Registry speist
Shortcuts und Buttons:

```text
useWorkspaceCommands
├── useCommandShortcuts → globaler Keydown-Listener
└── CommandButton       → Canvas-Toolbar, Aktionsleiste im ObjectFrame
```

- Aktuelle Commands: `history.undo`, `history.redo`, `object.duplicate`,
  `object.delete`, `object.format`, Build Panel umschalten. Die Objekt-Commands wirken auf `selectedObjectId`; ihre
  Labels lauten vorerst noch „… chart“.
- Toggle-Commands wie Format setzen `isActive`; `CommandButton` zeigt
  sie dann als gedrückten Button.
- Scope `global` greift überall, Scope `object` nur, wenn der Frame
  selbst fokussiert ist (`[data-object-id]`).
- In Textfeldern und `contenteditable` greift kein Shortcut; dort bleibt
  z. B. das native Text-Undo erhalten.
- Control-lokale Tastaturbedienung (Slider, `NumberControl`,
  `TextInput variant="inline"`) sowie Pfeiltasten
  und Escape auf dem fokussierten Objekt bleiben in den Komponenten
  (`ObjectFrame`).

### Canvas Layout

Platz (`container.position`) und Größe (`container.layout.width`,
`.height`) eines Objekts werden in Grid-Zellen angegeben, nicht in
Pixeln. Die Canvas verwendet ein 24-spaltiges Grid mit fester
Zeilenhöhe (`src/workspace/chartLayout.ts`). Die Raster-Helfer arbeiten
auf `ObjectPlace` (`{ layout, position }`).

- Neue und duplizierte Objekte werden auf dem ersten freien Platz
  angelegt (`findFreePlace`, Standardgröße aus `objectDefinitions`).
- Move und Resize sind reine Funktionen (`movePlace`, `resizePlace`)
  mit Grenzen für Grid-Rand und Mindestgröße (`getPlaceBounds`);
  `resizePlace` behält das Padding. Maus-Drag und Tastatur verwenden
  dieselben Funktionen, das Format-Panel dieselben Grenzen.
- Während eines Drags wird nur eine lokale Vorschau gerendert. Beim
  Loslassen entsteht genau eine `object/updateContainer`-Action.
- Überlappende Objekte werden aktuell nicht automatisch aufgelöst.

### Drag and Drop

Drag Sources und Drop Targets beschreiben ihre Bedeutung über typisierte
Daten statt über ID-Strings:

- `DragPayload`: `field` oder `object-layout` (Griff am `ObjectFrame`
  mit `objectId` und Modus);
- `ObjectDropTarget` (`objects/objectRegistry.ts`): `kind`, `objectId`
  und `slot`, für jede Art gleich.

Objekte aus dem Picker entstehen nur per Klick (`addObject(template)`,
am ersten freien Platz); Ziehen aus dem Picker gibt es seit Teil 8
nicht mehr.

Das gezogene Feld (`draggedField`) wird von `App` bis zum `ObjectGrid`
gereicht; der Inhalt bekommt es nicht. Die Drop-Slots kommen aus dem
Bauplan: `getDropSlots(object, field)` liefert reine Daten je Slot
(`ObjectDropSlot`: `key`, `label`, das Feld darin, `fit`), beim Chart
einen Slot pro Encoding mit `getSemanticCompatibility`, bei der Card
einen Slot „Value“; je Art liegen beide Funktionen in
`charts/chartDropSlots.ts` bzw. `cards/cardDropSlots.ts`.
`ObjectDropOverlay` (`objects/`) zeichnet sie für jede Art und
deaktiviert ungültige Droppables. Beim Loslassen wählt `useWorkspaceDnd`
das Objekt und dispatcht `dropField(objectId, slot, field)` aus dem
Bauplan (`chart/updateEncoding` bzw. `card/updateData` mit der
Aggregation aus der Semantic Role), ohne nach der Art zu fragen; die
Kompatibilität prüft es nicht erneut.

## 9. Bearbeitung am Objekt

Jede Einstellung hat genau eine Heimat: Was ein sichtbares Element
betrifft, wird im Format-Panel bei diesem Element bearbeitet; kleine
Elemente sind Gruppen ihres Elternteils, Verhalten ohne eigenes Element
gehört als Gruppe zum Element, das es betrifft. Was Daten zuordnet,
liegt im Build Panel, was das ganze Dashboard betrifft, im Format-Panel
ohne Auswahl.

| Bereich                          | Ort                                                               |
| -------------------------------- | ----------------------------------------------------------------- |
| Container, Rahmen                | Element „Chart“/„Card“ (Klick auf freie Fläche, Enter)            |
| Titel                            | Gruppe Title in „Chart“/„Card“, per Doppelklick inline editierbar |
| Marks                            | Element „Marks“ (⌘/Ctrl-Klick auf eine Mark)                      |
| Datenlabels                      | Gruppe Labels in „Marks“ (⌘/Ctrl-Klick auf ein Label)             |
| Tooltip                          | Gruppe Tooltip in „Marks“                                         |
| Achsen, Gridlines                | Elemente „X/Y Axis“: Title, Labels, Line, Gridlines               |
| Card Selection                   | Gruppe Selection in „Value“                                       |
| Legende                          | Element „Legend“: Gruppen Position, Layout, Fläche, Text          |
| Color Scale                      | Element „Color Scale“ (Klick auf die Skala)                       |
| Charttyp, Encodings, Aggregation | Build Panel, Abschnitt „Chart data“                               |
| Dashboard-Name                   | inline im Canvas-Titel                                            |
| Style, Gap, Background           | Format-Panel ohne Auswahl                                         |

Die Widgets liegen in ihrer Domäne (`charts/format/`, `charts/data/`,
`cards/`, `objects/`, `workspace/`) und rendern ihre Zeilen über
`FormatWidget` (`shared/ui`); welche Elemente ein Objekt hat,
bestimmen `formatElements` im Bauplan und die Fähigkeiten der Chart
Registry.

## 10. Encoding Semantics

Diskrete und kontinuierliche Encodings müssen unterschieden werden.

### Discrete

Beispiel:

```text
Color = Country
```

Darstellung:

```text
Legend
```

### Continuous

Beispiel:

```text
Color = Revenue
```

Darstellung:

```text
Color Scale
```

ECharts kann dafür intern `visualMap` verwenden.

Der Begriff `visualMap` soll jedoch nicht das Cevyn Domain Model
bestimmen.

### Color Channel Ownership

Ein explizites Color-Encoding besitzt Vorrang vor Series:

- Color mit Role Measure verwendet eine kontinuierliche Color Scale;
- Color mit anderer Role verwendet eine kategorische Palette und Legend;
- ohne Color kann Series den kategorischen Farbkanal übernehmen.

Series bleibt bei gleichzeitigem numerischem Color als Gruppierung erhalten,
besitzt aber nicht mehr den Farbkanal. Deshalb wird in diesem Fall keine
farbige Series-Legend angezeigt.

Die Entscheidung trifft allein `getColorEncodingMode` über die
effektive Semantic Role des Color-Fields. Adapter (Serien, Visual Map,
Selection), Legend und Format-Elemente (Legende bzw. Color Scale) folgen
diesem Modus.

## 11. Data Architecture

Der Datenfluss ist auf Visual Analytics begrenzt. Er unterstützt
Verständnis, Visual Queries und leichte Vorbereitung, aber keine
allgemeinen ETL-Pipelines.

```mermaid
flowchart LR
    Source[Dataset]
    Filter[Filter]
    Calculate[Calculate]
    Aggregate[Aggregate]
    Sort[Sort]
    Result[Analytical Result]
    Visual[Visualization]

    Source --> Filter
    Filter --> Calculate
    Calculate --> Aggregate
    Aggregate --> Sort
    Sort --> Result
    Result --> Visual
```

Nicht jeder Workflow benötigt jeden Schritt.

### Deterministic Profiling

Profiling wird zunächst im Python-Backend ausgeführt:

```text
Dataset
→ Physical Types und Semantic Roles
→ Summary Statistics
→ Missing Values und Duplicates
→ Profile Result
```

Profile Results sind deterministische Datenprodukte. AI kann sie
priorisieren und erklären, berechnet sie aber nicht selbst.

Implementiert in `backend/app/datasets/profiling.py`:

- Das `DatasetProfile` wird beim Upload einmal berechnet, im
  `StoredDataset` gehalten und über `GET /datasets/{id}/profile`
  ausgeliefert. Die Upload-Response (`DatasetSummary`) bleibt schlank.
- Dataset-Ebene: `row_count`, `column_count`, `missing_count` (Summe
  der Null-Zellen), `duplicate_rows` (überzählige identische Zeilen).
- Field-Ebene: `FieldProfile` baut auf `Field` auf (Backend
  `class FieldProfile(Field)`, Frontend `DataField & {…}`), das JSON
  bleibt flach: `name`, `physical_type`, `semantic_role`,
  `native_grain`, dazu `missing_count`, `unique_count` (ohne Nulls) und
  `statistics`. `create_fields` reduziert die Profile auf ihren
  `Field`-Teil für die `DatasetSummary`.
- `statistics` ist eine über `kind` unterschiedene Union und hängt von
  der Semantic Role ab: Measure (min, max, mean, median), Dimension
  (häufigste Werte, bei Gleichstand nach Wert sortiert), Temporal
  (min/max als ISO-String). Identifier haben keine Statistiken.
- `native_grain` (`TimeGrain`: `day`, `week`, `month`, `quarter`,
  `year` oder `null`) ist das native Raster eines Datumsfelds (nach
  physischem Typ, `is_date_type`): der häufigste Abstand in Tagen
  zwischen aufeinander folgenden eindeutigen Datumswerten; Monate,
  Quartale und Jahre über Bereiche (z. B. 28–31 Tage).

Regel (seit 3.11): `Field` ordnet ein, `statistics` beschreibt. Trifft
Code außerhalb der Data-Ansicht mit einem Wert eine Entscheidung (Typ →
Kompatibilität, Rolle → Aggregation, natives Raster → Standardraster),
gehört er an `Field`; wird er nur angezeigt, in `statistics`. Alles an
`Field` ist erkannt und überschreibbar (Rolle per Override, Raster per
`ChartDataSpec.timeGrain`), nach dem Muster „`null` = abgeleitet“. Die
Zählwerte (`missing_count`, `unique_count`) stehen heute noch direkt am
Profil; sie nach `statistics` zu verschieben, ist geplant (Refactoring
nach 3.11).

- Measure und Temporal enthalten ein Histogramm (`histogram`): Anzahl
  der Werte in gleich breiten Bins zwischen min und max, höchstens 20
  Bins und nicht mehr als eindeutige Werte. Die Bin-Grenzen werden
  nicht übertragen, sondern aus min, max und Bin-Anzahl abgeleitet.
  Date/Datetime werden über ihre physische Zahl gebinnt.
- Die Semantic Role wird nur an einer Stelle erkannt
  (`infer_semantic_role` in `schema_detection.py`). Die Fields der
  `DatasetSummary` tragen dieselbe erkannte `semantic_role`.
- Im Frontend liegen die Types in `src/datasets/types.ts`, der Abruf
  in `fetchDatasetProfile`.
- `groupFieldProfiles` (`src/datasets/fieldGroups.ts`) gruppiert Field
  Profiles nach Semantic Role mit denselben Gruppen wie das Build
  Panel. `createDistributionBars` (`src/datasets/fieldDistribution.ts`)
  übersetzt Histogramm bzw. `value_counts` in UI-Balken; Dimensions
  erhalten zusätzlich „Other“ für die übrigen Werte.

### Semantic Role Overrides

Die erkannte Semantic Role kann vom Nutzer korrigiert werden. Overrides
sind Nutzerentscheidungen und kein Teil des Profiling-Ergebnisses:

```text
DatasetProfile.fields[].semantic_role   erkannte Role (unverändert)
SemanticRoleOverrides                   { fieldName: SemanticRole }
→ getSemanticRole(field, overrides)     effektive Role
```

- `SemanticRoleOverrides` liegt im Frontend in `useDatasets` neben dem
  geladenen Dataset und wird beim Laden eines neuen Datensatzes
  geleert. Ein Override, der der erkannten Role entspricht, wird
  entfernt.
- `src/datasets/semanticRoles.ts` enthält die effektive Role
  (`getSemanticRole`), die Labels und die je Physical Type erlaubten
  Roles (`getAllowedSemanticRoles`); die erkannte Role ist immer
  erlaubt.
- `groupFieldProfiles` (Profile View) und `groupFields` (Build Panel)
  gruppieren nach der effektiven Role über `getFieldGroupKey`;
  `getFieldGroupDefinition` liefert daraus Icon und Label, z. B. für
  die Spaltenköpfe der Table View.
- Das Backend kennt die Overrides nicht. Statistiken bleiben die der
  erkannten Role; die Chart-Query-Validierung prüft Physical Types und
  ist davon nicht betroffen.
- Die Table View zeigt eine Verteilung nur, wenn `statistics.kind` zur
  effektiven Role passt; nach einem Override auf eine andere Role
  bleibt der Platz leer.
- `useDatasets` wendet die Overrides über `applySemanticRoleOverrides`
  auf die `DataField`s an und gibt ein Dataset mit effektiven Roles
  aus. Compatibility, abgeleitete Aggregation, Color Mode und der
  ECharts-Adapter lesen nur `field.semantic_role` und kennen weder
  Profil noch Overrides.
- Geplant: Overrides werden Teil des serialisierbaren Project State
  (Abschnitt 17) und damit undo-fähig und speicherbar.

### Aggregated Chart Query

Line-, Bar-, Pie- und Donut-Charts verwenden ein gruppiertes
Backend-Resultset. Der Request enthält:

- `x` und `y`;
- optional `series`;
- `aggregation` für den Y-Wert;
- optional `color` und `color_aggregation`;
- `filters` als Liste von `QueryFilter`: Wertefilter `{ kind: 'values',
field, values }`, Bereichsfilter `{ kind: 'range', field, min, max }`
  und Datumsbereiche `{ kind: 'date_range', field, start, end }`; beide
  Grenzen stehen immer im Request, `null` heißt offen, aber nicht beide;
- optional `time_grain` (`day`, `week`, `month`, `quarter`, `year`);
- optional `sort` (`{ by: 'value' | 'category', direction: 'asc' |
'desc' }`, `direction` wie bei der Table) und `limit` (`{ kind: 'top'
| 'bottom', count }`, `count` ab 1);
- optional `categories`, die X-Werte der Basis-Query für die
  Highlight-Query (siehe unten).

Mit `time_grain` kürzt die Query X vor dem Gruppieren auf den Beginn
seines Zeitraums (`build_x_expression`, Polars `dt.truncate`, Wochen ab
Montag) und castet auf `Date`; X kommt dann als `"2025-03-01"` an. Ein
Raster auf einem X ohne Datum wird mit 422 abgelehnt
(`is_date_type`). Das Frontend leitet das Raster mit
`getEffectiveTimeGrain(data, fields)` ab: Datumsfeld auf X (nach
physischem Typ, nicht nach Rolle) → `timeGrain ?? native_grain ??
'day'`; Charts ohne Aggregation (Scatter) und X ohne Datum haben kein
Raster. Dieselbe Funktion nutzen Achse, Tooltip, Titel („Mean of profit
by month“), Build Panel und Selection.

Filter werden vor der Gruppierung angewendet und untereinander mit UND
verknüpft. Wertefilter vergleichen auf dem als String gecasteten
Feldwert, damit Kategorien aus dem Resultset direkt als Filterwerte
dienen können. Bereichsfilter vergleichen numerisch inklusive der
Grenzen und sind nur für numerische Felder erlaubt. Datumsbereiche
vergleichen das Datum (Datetime nach seinem Tag) inklusive der Grenzen
und sind nur für Datumsfelder erlaubt. Unbekannte Filterfelder und
Bereiche auf unpassenden Feldern werden mit 422 abgelehnt.

Das Resultset enthält pro Gruppe:

- `x`;
- optional `series`;
- `value`;
- optional `color_value`.

X und Series kommen als Text; Booleans als `"true"` und `"false"`
(`format_group_value`), dieselbe Schreibweise wie der Text-Cast der
Wertefilter und `String(value)` im Frontend, damit eine Kategorie aus
dem Resultset als Filterwert wieder passt.

Reihenfolge und Begrenzung der Gruppen (`aggregate_chart_frame`):

- Zahlen- und Datums-X: aufsteigend nach X; `sort`, `limit` und
  `categories` sind dort nicht erlaubt (422).
- Kategorische X (physischer Typ `string` oder `boolean`,
  `is_category_type`): Zuerst begrenzt `limit` auf die Kategorien mit
  der größten (`top`) bzw. kleinsten (`bottom`) Summe von `value` über
  alle Series, danach ordnet `sort` die Anzeige. Top und Bottom wählen
  also immer nach Wert aus, auch bei Sort A–Z; ohne `sort` gilt
  Value ↓. Namen vergleichen ohne Groß- und Kleinschreibung, `false`
  vor `true`; die Gruppe ohne Kategorie steht bei Sort nach Namen
  zuletzt, bei Sort nach Wert zählt sie wie jede andere.
- Bei Gleichstand bleibt die Reihenfolge des ersten Vorkommens; die
  Gruppen einer Kategorie bleiben zusammen, die Series-Reihenfolge
  innerhalb eines X stabil.
- Mit `categories` behält die Query genau diese Kategorien in genau
  dieser Reihenfolge; Kategorien ohne Gruppe entfallen. `categories`
  und `limit` schließen sich aus (422).

`MAX_CHART_POINTS` gilt nach der Begrenzung; ein Top 10 aus mehr als
2.000 Kategorien ist also möglich. Das Frontend übernimmt die
Reihenfolge unverändert.

Das Frontend schickt `sort` und `limit` nur bei kategorischer X:
`getEffectiveCategoryOrder(data, fields)` liefert `{ sort, limit }`
aus der Spec oder `null` (Datums- und Zahlen-X, Scatter). Dieselbe
Funktion entscheidet, ob das Build Panel die Zeilen Sort und Show
zeigt.

`color_value` ist ein zusätzlich aggregiertes Ergebnisfeld und verändert
weder die Gruppierung noch `value`. Color darf dasselbe Feld wie Y mit einer
eigenen Aggregation redundant codieren, aber nicht dasselbe Feld wie X oder
Series verwenden.

Der Request wird in der Chart-Domäne aus der `ChartInstance` abgeleitet
(`createChartQuery`) und nicht in React-Komponenten zusammengesetzt. Bei
aktiver Selection leitet `createHighlightQuery` daraus eine zweite
Query ab, die die Selection als Filter trägt. Die Basis-Query bleibt
dabei unverändert und wird nicht erneut geladen.

Bei kategorischer X rechnet die Highlight-Query kein eigenes Top N
(ob X Kategorien hält, übergibt der Aufrufer ausdrücklich mit
`isCategoryX`, dieselbe Regel wie `getEffectiveCategoryOrder`):
Ein Top 5 unter der Selection wäre ein anderes Top 5. Sie übernimmt
stattdessen die Kategorien aus dem Ergebnis der Basis-Query
(`categories`, ohne Duplikate durch Series) und setzt `sort` und
`limit` auf `null`. Sie wartet dafür auf das Basis-Ergebnis;
`useChartQuery` behält kein altes Ergebnis, die Kategorien sind also
nie veraltet. Bei Datums- und Zahlen-X läuft sie wie bisher parallel
zur Basis-Query.

```text
Basis-Query (sort, limit) → Ergebnis → X-Werte
→ createHighlightQuery (categories, Selection als Filter)
→ dieselben Kategorien in derselben Reihenfolge, gefilterte Werte
```

### Card Query

Cards nutzen `POST /datasets/{id}/card-query` (`queries/card_query.py`):
Feld (optional), Aggregation und Filter rein, `{ value }` raus. Ohne
Feld liefert die Query die Zeilenzahl nach den Filtern. Die Aggregation
nutzt `build_aggregation_expression` der Chart Query. Das Ergebnis ist
bewusst ein Objekt, damit spätere Teile (z. B. ein Trend) dazukommen
können. Filter trägt der Request schon; gefüllt werden sie mit der
Filterebene (Slicer).

### Points Query

Scatter zeichnet Einzelzeilen statt Gruppen und nutzt deshalb
`POST /datasets/{id}/points-query`:

- Request: `fields`, die encodierten Felder (x, y, optional size und
  color) und die Felder, nach denen die aktive Selection filtert;
  abgeleitet über `createPointsQuery` aus `ChartInstance` und Selection.
  Der Scatter gleicht seine Punkte im Frontend mit der Selection ab
  (`isRowInSelection`) und braucht dafür auch die Felder einer Selection
  aus einem anderen Chart, z. B. die Kategorie eines angeklickten
  Balkens;
- Ergebnis: `rows` mit nur diesen Spalten und `total_count` des
  Datensatzes;
- über `MAX_CHART_POINTS` (2.000) wird gesampelt statt abgeschnitten
  (fester Seed, damit das Sample stabil bleibt); so zeigt der Scatter die
  Verteilung des ganzen Datensatzes.

Pro Chart ist genau eine Query aktiv: `createChartQuery` liefert für
Charts mit `dataMode: 'points'` (Scatter) `null`, `createPointsQuery`
für alle anderen (siehe Abschnitt 7).
`ChartContentContext.points` trägt das Sample in den ECharts-Adapter.

### Table Query und Table Filter

Die Table nutzt `POST /datasets/{id}/table-query` mit `offset`, `limit`
(max. 500), optional `sort` (`field`, `direction`) und `filters`. Das
Backend filtert, sortiert stabil (`maintain_order`, `null` zuletzt) und
liefert eine Seite `rows` sowie `total_count` nach dem Filtern.

```text
DataTable (sort, filters)
→ useTableRows (Seite 0, weitere Seiten beim Scrollen)
→ table-query
→ Rows im Virtualizer (@tanstack/react-virtual)
```

Table, Charts und Cards filtern mit demselben `QueryFilter`; den Datumsbereich
(`date_range`, `start`, `end` als ISO-Datum, eine Seite darf offen sein)
teilen Table und Charts seit 3.11. Alle Filter laufen über dieselbe
`build_filter_expression` wie die Chart Query; offene
Grenzen über `build_bounds_expression` für Zahlen und Datumswerte.
Validierung (unbekanntes Field, Range nur numerisch, Date Range nur auf
Datumsfeldern) ist mit der Chart Query geteilt.

Die Werteliste für Wertefilter liefert
`GET /datasets/{id}/fields/{field}/values` (optional `search`,
höchstens 100 Werte, häufigste zuerst, `total_count` der passenden
Werte). Gezählt wird mit derselben Funktion wie im Profiling
(`count_values`).

Entscheidung: Table Filter gelten nur für die Table View. Sie wirken
nicht auf Charts und sind lokaler UI-State der `DataTable`. Slicer und
dashboard-weite Filter sind eine eigene, spätere Ebene.

### Explore Candidate Pipeline

Explore verwendet denselben Daten- und Chartpfad wie manuell erstellte
Visualisierungen:

```text
Dataset und Profile Results
→ Python Candidate Generation
→ Candidate Insights
→ AI Ranking / Explanation
→ validated Cevyn Actions
→ ChartSpec
→ ECharts Adapter
```

Candidate Generation bleibt deterministisch. AI priorisiert und
erklärt Kandidaten, erzeugt aber weder analytische Ergebnisse noch
direkten ECharts-Code.

## 12. Calculated Fields

Calculated Fields sind Row-Level Expressions.

Sie bleiben auf leichte Ableitungen begrenzt, die für Encodings,
Aggregationen und visuelle Analyse benötigt werden.

Beispiel:

```text
Home Goals + ":" + Away Goals
→ Result
```

Die Definition soll unabhängig von Python, Polars oder SQL gespeichert
werden.

Konzeptionelles AST:

```ts
{
  type: "concat",
  values: [
    {
      type: "field",
      field: "home_goals"
    },
    {
      type: "literal",
      value: ":"
    },
    {
      type: "field",
      field: "away_goals"
    }
  ]
}
```

Execution:

```mermaid
flowchart LR
    AST[Cevyn Expression AST]
    Compiler[Expression Compiler]

    AST --> Compiler
    Compiler --> Polars[Polars Expression]
    Compiler --> SQL[DuckDB SQL]
```

Die konkrete Engine kann sich ändern, ohne das gespeicherte
Calculated Field zu verändern.

## 13. Calculated Fields vs. Metrics

```mermaid
flowchart LR
    Raw[Raw Rows]
    Calc[Calculated Field]
    Rows[Derived Rows]
    Agg[Metric / Aggregation]
    Result[Analytical Result]

    Raw --> Calc
    Calc --> Rows
    Rows --> Agg
    Agg --> Result
```

Calculated Field:

```text
row → row
```

Metric:

```text
rows → aggregated value
```

## 14. Semantic Types

Physical Type und Semantic Type sollen getrennt betrachtet werden.

Beispiele Physical Types:

- integer
- float
- string
- boolean
- date
- datetime

Beispiele Semantic Types:

- numeric
- categorical
- temporal
- identifier

Später möglich:

- geographic
- text

Chart-Kompatibilität soll primär auf Semantic Types basieren.

Umgesetzt sind diese Semantic Types als Semantic Roles (`measure`,
`dimension`, `temporal`, `identifier`), erkannt allein im Profiling
(siehe Abschnitt 11). Ein separates `semantic_type` gibt es nicht mehr.

Das Build Panel gruppiert Fields über `groupFields`
(`src/datasets/fieldGroups.ts`). Die Zuordnung Field → Gruppe liegt
allein in `getFieldGroupKey` und leitet sich aus der effektiven
Semantic Role (inklusive Overrides) ab.

## 15. Compatibility

Fields können für einen Slot unterschiedliche Kompatibilität besitzen:

```text
recommended
supported
invalid
```

Inkompatible Fields sollen nicht zwingend global versteckt werden.

Drop Targets können den Zustand visuell kommunizieren.

## 16. Shared State Across Product Modes

Alle Produktmodi verwenden denselben Shared Core.

```mermaid
flowchart TB
    Core[Shared Data Model]

    Manual[Manual Build]
    Ask[Ask Cevyn]
    Explore[Explore]

    Manual --> Core
    Ask --> Core
    Explore --> Core

    Core --> Result[Fields / Metrics / ChartSpecs / Dashboard State]

    Result --> Manual
    Result --> Ask
    Result --> Explore
```

Eine manuelle Änderung, ein AI Command und ein Explore-Vorschlag
erzeugen dieselben Actions und ChartSpecs. Dadurch bleiben Ergebnisse
editierbar und zwischen den Modi konsistent.

Implementiert ist aktuell die Action-Grundlage für Charts im Workspace
(siehe Abschnitt 8). Ask Cevyn nutzt sie über den Action Layer, Explore
noch nicht.

## 17. Project State

Langfristiges Domain Model:

```text
Project
├── Dataset[]
├── DataProfile[]
├── LightTransformation[]
├── CalculatedField[]
├── Metric[]
├── ObjectInstance[]
├── Dashboard[]
├── SharedFilter[]
└── SelectionState
```

Vom `SelectionState` existiert aktuell eine erste Form als `selection`
im `WorkspaceState` (Abschnitt 8). Von `Dashboard` existiert eine erste
Form als einzelne `DashboardSpec` im `WorkspaceState`; mehrere
Dashboards und die Zuordnung von Objekten zu Dashboards sind noch nicht
umgesetzt.

Ein Wert soll möglichst einmal definiert und anschließend
wiederverwendet werden.

Beispiel:

```text
Profit = Revenue - Cost

├── Bar Chart
├── KPI
└── Dashboard Filter
```

## 18. Persistence

Project State soll serialisierbar bleiben.

Dadurch können unterschiedliche Persistence Targets denselben State
verwenden.

```mermaid
flowchart LR
    State[Project State]
    Serialize[serializeProject]

    State --> Serialize

    Serialize --> Local[Local Storage]
    Serialize --> File[.cevyn File]
    Serialize --> Backend[Backend Persistence]
    Serialize --> Cloud[Cloud Project later]
```

Gegenrichtung:

```text
deserializeProject()
→ Project State
→ React renders Workspace
```

## 19. `.cevyn` Project Format

Die erste Version kann ein JSON-basiertes Format sein.

Beispiel:

```json
{
  "format": "cevyn",
  "version": 1,
  "project": {},
  "datasets": [],
  "dashboard": {}
}
```

Von Anfang an muss eine Formatversion vorhanden sein.

```text
format
version
```

Dadurch können später Migrationspfade für ältere Projektdateien
implementiert werden.

Langfristig kann `.cevyn` ein Container sein:

```text
project.cevyn
├── manifest.json
├── project.json
├── dashboard.json
├── data/
│   └── dataset.parquet
└── assets/
    └── image.png
```

Diese Containerstruktur ist kein MVP-Ziel.

## 20. Architekturprinzip

Bei neuen Features zuerst fragen:

> Gehört diese Funktion in das bestehende Domain Model oder entsteht
> gerade unnötig eine zweite parallele Struktur?

Gemeinsame Konzepte sollen zentral modelliert und von Manual Build,
Ask Cevyn und Explore wiederverwendet werden.
