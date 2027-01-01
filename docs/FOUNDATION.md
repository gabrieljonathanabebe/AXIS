# Cevyn – Fundament (Zielbild)

## 0. Zweck und Stand

Diese Datei ist das Zielbild für den Umbau der Schicht aus Objekt,
Format-Panel und Canvas. Sie ist der einzige Maßstab für diesen Umbau.

- **Der Bestand ist kein Maßstab.** Was nicht ins Zielbild passt, wird
  gelöscht oder als `idea`-Issue notiert, nicht angepasst.
- Daten, Abfragen, Backend, ECharts-Optionsbau im Kern und die Controls
  in `shared/ui` bleiben; sie sind nicht das Problem.
- Code, Kommentare und Commit-Messages sind Englisch, Erklärungen
  Deutsch.

**Stand:** Stücke 1–13 entschieden (Umsetzung: Abschnitt 16). Offen: Abschnitt 18. Ideen für später: Abschnitt 17.
Alles hier ist **geplant**, nichts davon ist implementiert. Aussagen
über den Ist-Zustand stehen in den anderen Dokumenten.

| Stück | Thema                              | Stand                                       |
| ----- | ---------------------------------- | ------------------------------------------- |
| 1     | Das Visual                         | entschieden                                 |
| 2     | Änderungen                         | entschieden                                 |
| 3     | Bauplan und Registry               | entschieden                                 |
| 4     | Bausteine                          | entschieden                                 |
| 5     | Format-Panel                       | entschieden                                 |
| 6     | Canvas                             | entschieden                                 |
| 7     | Chart                              | entschieden                                 |
| 8     | Card                               | entschieden                                 |
| 9     | Panels und Ask Cevyn               | entschieden                                 |
| 10    | Stil                               | entschieden                                 |
| 11    | Alle Dateien, Typ-Inventar, Ordner | entschieden (`FOUNDATION_INVENTORY.md`, 13) |
| 12    | Regeln, Begriffe und Docs          | entschieden (15)                            |
| 13    | Reihenfolge der Umsetzung          | entschieden (16)                            |

## 1. Grundregeln

Die Grundregeln stehen in `DEVELOPMENT.md` §21. Verweise in diesem Plan
auf „Grundregel N“ meinen:

| Grundregel | 1–4   | 5, 6 | 7   | 8   | 9   | 10  | 11  | 12  |
| ---------- | ----- | ---- | --- | --- | --- | --- | --- | --- |
| in §21     | M1–M4 | M5   | M6  | M7  | M8  | C10 | S3  | C2  |

## 2. Stück 1: Das Visual

### 2.1 Form

```ts
type VisualBase = {
  id: string
  container: VisualContainer // the hull: place, size, surface
  title: Title // the heading, the same for every kind
}

type Chart = VisualBase & {
  kind: 'chart'
  type: ChartType // 'bar' | 'line' | 'pie' | 'donut' | 'scatter'
  data: ChartData
  appearance: ChartAppearance
}

type Card = VisualBase & {
  kind: 'card'
  type: CardType // 'singleValue'
  data: CardData
  appearance: CardAppearance
}

type Visual = Chart | Card
```

- `Visual` ist eine Union, damit `visual.kind === 'chart'` die Daten
  eingrenzt. `VisualBase` ist alles, was alle Visuals gemeinsam haben.
- Der Vertrag der Arten (`visuals/definition/`) kennt `Visual` nicht: Die
  Union zählt die Arten auf und liegt deshalb über ihnen. Der Vertrag
  beschreibt nur die Form, die jede Art erfüllt:

  ```ts
  // visuals/definition/visualDefinition.ts
  type AnyVisual = VisualBase & {
    kind: string
    type: string
    data: object
    appearance: object
  }
  // visuals/visual.ts
  type VisualData = Visual['data'] // for AssistantAction
  ```

  Jede Art erfüllt `AnyVisual` von selbst (`Chart` ist ein `AnyVisual`).
  Alles im Vertrag nimmt `V extends AnyVisual`.

- Typen werden ausdrücklich geschrieben, ohne Baukasten wie `ObjectOf`.
- Es gibt keine Hülle `spec`. Das ganze Visual _ist_ die Spec.
- `type` steht oben, bei jeder Art (Vega-Lite: `mark`; Power BI:
  `visualType`). `data` beschreibt, welche Felder wie zusammengefasst
  werden; die Abfrage wird daraus abgeleitet.
- Der Titel ist ein eigener Teil neben dem Container. Er gehört allen
  Arten gleich und sitzt im Container, ist aber nicht die Hülle.
- Nie im Visual: Sitzungszustand (was aktiv ist) und Berechnetes
  (Standardtitel, aufgelöste Werte).

### 2.2 Anlegen: ein Weg

```ts
function createVisual(kind, type, data, place): Visual {
  const definition = getVisualDefinition(kind)
  return {
    id: crypto.randomUUID(),
    kind,
    type,
    container: createContainer(place),
    title: DEFAULT_TITLE,
    data: { ...definition.defaultData, ...data },
    appearance:
      definition.createAppearance?.(definition.types[type]) ??
      definition.defaultAppearance,
  }
}
```

- Picker, Ask Cevyn und alle anderen rufen nur `createVisual` auf.
- `create…` baut aus Eingaben. Ein Standardwert ohne Eingabe ist eine
  Konstante (`defaultData`, `defaultAppearance`, `DEFAULT_TITLE`).
- Der Stil ist keine Eingabe: Was vom Stil kommt, ist `null` (Stück 10).
- Standardwerte kennen den Typ nicht. Was vom Typ abhängt, ist `null`
  und wird beim Lesen aufgelöst.
- Einzige Ausnahme ist ein Auge, das nie `null` ist: Beim Anlegen setzt
  `createAppearance` es nach dem Typ, z. B. die Data Labels eines Charts
  nach `dataLabelsOnCreate` (8.2). Beim Typwechsel bleibt alles.
- Es gibt keine Templates. Eine Picker-Option ist `{ kind, type }` plus
  Label und Icon.

### 2.3 Aggregation

```ts
type Aggregation = 'sum' | 'mean' | 'median' | 'min' | 'max' | 'count'
```

Ein Typ, gleicher Name in Frontend und Backend. `'none'` entfällt:
Dass Scatter einzelne Punkte zeigt, sagt `dataMode: 'points'`.

### 2.4 Was wegfällt

| Heute                                                       | Neu                                             |
| ----------------------------------------------------------- | ----------------------------------------------- |
| `ChartSpec`, `CardSpec` (Hülle `spec`)                      | die Teile stehen oben                           |
| `ObjectBase`                                                | `VisualBase` (mit `title`)                      |
| `ObjectInstance`, `ChartInstance`, `CardInstance`           | `Visual`, `Chart`, `Card`                       |
| `ObjectKind`                                                | `VisualKind`                                    |
| `ChartTemplate`, `CardTemplate`, `ObjectTemplate`           | entfallen                                       |
| `createChartInstance`, `createCardInstance`, `createObject` | `createVisual`                                  |
| `createDefaultChartSpec`, `createDefaultCardSpec`           | `defaultData`, `defaultAppearance`              |
| `createDefaultContainer`, `createDefaultTitle`              | `createContainer(place)`, `DEFAULT_TITLE`       |
| `container.title`                                           | `visual.title`                                  |
| `GroupAggregation`, `Aggregation` mit `'none'`              | `Aggregation` (auch Backend-Enum und KI-Schema) |
| Prüfungen auf `'none'` (6 Dateien)                          | Prüfung auf `dataMode`                          |
| Card ohne `type`                                            | `type: 'singleValue'`                           |

## 3. Stück 2: Änderungen

### 3.1 Zustand: Dokument und Sitzung

```ts
type EditorState = {
  dashboard: Dashboard // document: what is saved
  activeVisualId: string | null // session: whose inspector is open
  selection: DataSelection | null // session: what was clicked in a chart
}

type Dashboard = {
  version: number // schema version of the saved document
  name: string
  datasetIds: string[] // datasets added to this dashboard
  style: StyleRecipe
  page: DashboardPage
  visuals: Visual[]
}

type DashboardPage = {
  // the sheet the visuals sit on
  background: Paint[] | null // null = the style's
  spacing: Spacing // padding of the grid, gap between visuals
}
```

- **Canvas** ist die Arbeitsfläche des Editors (`CanvasPanel`), **Page**
  das Blatt des Dashboards darin. Betrachter, Export und Präsentation
  sehen nur die Page.
- Gespeichert wird `dashboard`, sonst nichts. Spätere Änderungen am
  Modell bekommen je eine Migration, die alte Versionen beim Laden
  umbaut. `dashboard/migrations.ts` entsteht mit der Persistenz; bis
  dahin gibt es nur `version: 1`.
- Ein neues Dashboard ist die Konstante `DEFAULT_DASHBOARD`, weil es
  keine Eingabe hat (2.2).
- **aktiv** = wird bearbeitet; **selection** = Datenauswahl
  (Cross-Filter). `selection.sourceVisualId` statt `sourceChartId`.

### 3.2 Aktionen

```ts
// dashboard/dashboardReducer.ts: changes to the document
type DashboardAction =
  | {
      type: 'dashboard/update'
      patch: Partial<Omit<Dashboard, 'visuals' | 'version'>>
    }
  | { type: 'visual/add'; visual: Visual }
  | { type: 'visual/update'; id: string; patch: VisualPatch<Visual> }
  | { type: 'visual/remove'; id: string }

// editor/editorReducer.ts: the session on top (Stück 11)
type EditorAction =
  | DashboardAction
  | { type: 'activeVisual/set'; id: string | null }
  | { type: 'selection/set'; selection: DataSelection | null }

// visuals/definition/visualDefinition.ts: the contract, below the kinds
type VisualPatch<V extends AnyVisual> = {
  type?: V['type']
  container?: Partial<VisualContainer>
  title?: Partial<Title>
  data?: Partial<V['data']>
  appearance?: Partial<V['appearance']>
}
```

- Jede Änderung an jedem Visual läuft über `visual/update`: Ziehen,
  Titel, Format-Panel, Daten-Panel, Typwechsel, Stil, Feld ablegen,
  Ask Cevyn (wie `updateShape` in tldraw).
- Ein Patch ersetzt Schlüssel innerhalb der Teile, tiefer wird nichts
  gemischt. Eine Group gibt immer ihren ganzen Wert zurück
  (`createParts`).

### 3.3 Reducer

```ts
function dashboardReducer(
  dashboard: Dashboard,
  action: DashboardAction,
): Dashboard // dashboard/
function editorReducer(state: EditorState, action: EditorAction): EditorState // editor/: calls dashboardReducer
function updateVisual(visual: Visual, patch: VisualPatch<Visual>): Visual
function copyVisual(source: Visual, visuals: Visual[]): Visual
```

- Ein Reducer, kein Reducer je Art. `dashboardReducer` ändert das
  Dokument; `editorReducer` ruft ihn und regelt danach die Sitzung (das
  neue Visual wird aktiv …). Ask Cevyn erzeugt nur `DashboardAction`.
- Ändert sich nichts, bleibt der Zustand derselbe (kein leerer
  Undo-Schritt). Das regelt eine Stelle, `mergePatch(value, patch)` in
  `shared/mergePatch.ts`; `updateVisual` und `dashboard/update` nutzen
  sie, kein Absender prüft selbst:
  - Verglichen wird je Schlüssel der Inhalt, denn Patches ersetzen ganze
    Teile. Ist er gleich, bleibt das alte Objekt stehen; so ruhen auch
    `useMemo` und Abfragen.
  - Ändert sich kein Schlüssel, kommt `value` selbst zurück.
  - Die Reihenfolge der Schlüssel zählt nicht; ein Schlüssel mit
    `undefined` und ein fehlender Schlüssel sind verschieden.
- Kopieren ist `copyVisual` plus `visual/add`; es gibt einen Weg zum
  Hinzufügen.
- Hinzufügen macht das neue Visual aktiv. Entfernen macht den Nachbarn
  aktiv und leert die Datenauswahl, wenn sie aus diesem Visual stammt.

### 3.4 Undo

```ts
type EditorSnapshot = Pick<EditorState, 'dashboard' | 'activeVisualId'>
```

- Nicht rückgängig zu machen: `activeVisual/set`, `selection/set`.
- Eine Regel fürs Zusammenfassen: schnelle Wiederholungen derselben
  Schlüssel innerhalb von 500 ms werden ein Schritt, nur bei
  `container`, `title`, `appearance` und `dashboard`. Änderungen an
  `type` und `data` sind immer eigene Schritte, auch zusammen mit anderen
  Teilen.
- „Dieselben Schlüssel“ heißt am Visual: Teil und Schlüssel darin, z. B.
  `appearance.legend`. Eine schnelle Änderung an den Marks und eine an der
  Legende bleiben zwei Schritte.
- „Reset to Auto“ sagt selbst, dass es ein eigener Schritt ist
  (`isOwnStep`): Weder die Änderung davor noch die danach verschmilzt mit
  ihm, auch nicht innerhalb von 500 ms. Am Wert `null` wird es nicht
  erraten, denn auch ein leer getippter Titel ist `null`.
- Stapel (Ask Cevyn) sind ein Schritt. Ein Stilwechsel ist eine
  Aktion (Stück 10).

### 3.5 Wer ändert wie

```ts
// editor/ only
const { state, dispatch, dispatchBatch, undo, redo, canUndo, canRedo } =
  useEditor()
```

- Der Editor hält nur Zustand und Verlauf. Was Aktionen erzeugt
  (Ask Cevyn), liegt in seiner Domäne und nutzt `dispatchBatch`.
- Es gibt keine gebundenen Aktionsobjekte. Komponenten in `visuals/`
  und in den Arten bekommen `onUpdate` bzw. `value`/`onChange`.

### 3.6 Was wegfällt

| Heute                                                                                                                                           | Neu                                        |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `objects` neben `dashboard`                                                                                                                     | `dashboard.visuals`                        |
| `DashboardSpec`, `DashboardLayout`, `dashboard.layout.gap`                                                                                      | `Dashboard`, `page.spacing`                |
| `selectedObjectId`, `object/select`, `selectObject`                                                                                             | `activeVisualId`, `activeVisual/set`       |
| `selection/clear`, `selectData`, `clearSelection`                                                                                               | `selection/set` (mit `null` zum Leeren)    |
| `sourceChartId`                                                                                                                                 | `sourceVisualId`                           |
| `object/updateContainer`, `ObjectBaseAction`                                                                                                    | `visual/update`                            |
| `ObjectContentAction`, `ChartAction` (5), `CardAction` (2)                                                                                      | `visual/update`                            |
| `ChartActions`, `CardActions`, `ObjectActions`, `CanvasActions`, `ActionsOf`, `ObjectDispatch`                                                  | entfallen                                  |
| `SetAppearance`, `SetChartType`, `SetEncodingField`, `SetInteraction`, `ChartDataPatch`, `ChartAggregationKey`, `ObjectUpdater`                 | entfallen                                  |
| `createObjectActions`, `createChartActions`, `createCardActions`                                                                                | entfallen                                  |
| `reduceObjectBase`, `reduceObjectContent`, `reduceChart`, `reduceCard`, `updateSpecPart`                                                        | `updateVisual`                             |
| `setChartType`, `carryOverEncoding`                                                                                                             | entfallen (Grundregel 1)                   |
| `groupsQuickEdits`, `groupsQuickChartEdits`, `groupsQuickObjectContentEdits`, `isAggregationPatch`, `AGGREGATION_KEYS`, `isObjectContentAction` | eine Regel in der History                  |
| `object/duplicate`, `duplicateObject`                                                                                                           | `copyVisual` + `visual/add`                |
| `dashboard/updateLayout`, `updateDashboardLayout`, `updateDashboard`, `renameDashboard`                                                         | `dashboard/update`                         |
| `applyStyle`                                                                                                                                    | `dashboard/update` mit `style` (Stück 10)  |
| `runActions`, `charts` im Hook                                                                                                                  | in ihre Domäne (Stück 9)                   |
| `useChartWorkspace`                                                                                                                             | `useEditor` mit Context (`EditorProvider`) |
| Dateien `chartReducer.ts`, `cardReducer.ts`, `createChartActions.ts`, `createCardActions.ts`                                                    | entfallen                                  |

## 4. Stück 3: Bauplan und Registry

### 4.1 Der Bauplan einer Art

```ts
type VisualDefinition<
  V extends AnyVisual,
  D = unknown, // resolved data: ResolvedChartData, ResolvedCardData
  T extends VisualTypeDefinition = VisualTypeDefinition, // ChartTypeDefinition, …
> = {
  kind: V['kind']
  label: string // 'Chart'
  pluralLabel: string // 'Charts' (picker section)
  icon: LucideIcon // picker section
  types: Record<V['type'], T> // one button each in the picker
  defaultSize: Size
  minSize: Size
  defaultData: V['data']
  defaultAppearance: V['appearance'] // style values are null
  // only when a visual is created: an eye by the type (chart: data labels; 2.2)
  createAppearance?: (type: T) => V['appearance']
  resolveData: (visual: V, fields: DataField[]) => D // once per caller, then passed on
  // what applies now, also behind Auto in the panel (11.7)
  resolveAppearance: (
    visual: V,
    data: D,
    style: ResolvedStyle,
  ) => V['appearance']
  // data colors a null paint of a mark stands for, one or several; charts only
  getDataColors?: (visual: V, data: D, style: ResolvedStyle) => string[]
  getDefaultTitle: (data: D) => string
  Content: ComponentType<VisualContentProps<V>>
  sections: SectionForm<Part, FormContext<V, D, T>>[] // Format tab, in this order (6.2);
  // Part: container, title or a key of appearance, each key bound to its part
  setup: GroupEntry<V['data'], FormContext<V, D, T>>[] // Setup tab: groups after the fields (chart: Order)
  slotSettings: {
    [K in keyof V['data']]?: ControlForm<V['data'][K], FormContext<V, D, T>>
  }
  // controls shown under a slot (10.2)
  getFieldSlots: (visual: V, data: D) => FieldSlot<V>[] // data: resolved once by the caller
  setField: (visual: V, slot: string, field: DataField | null) => VisualPatch<V>
}

type VisualTypeDefinition = { label: string; icon: LucideIcon }
```

- Drei Typparameter: die Art `V`, ihre aufgelösten Daten `D` und ihre
  Typ-Beschreibung `T`. Der Vertrag kennt die Arten nicht und kann von
  `Chart` nicht auf `ResolvedChartData` schließen; ausdrückliche
  Parameter statt Declaration Merging (C3). Jede Art nennt sie einmal
  (`ChartDefinition`, `ChartFormContext`). Der Bauplan enthält nur, was
  je Art verschieden ist.
- Was das Panel zeigt, beschreibt der Bauplan als Daten (Stück 5). Was
  der Bauplan selbst zeichnet (`Content`), ist eine Komponente.
- **`resolveAppearance`** gibt dem Panel, was gerade gilt, ohne nach der
  Art zu fragen (11.7). **`getDataColors`** liefert nur, wer Marks hat: die
  eine Farbe, die Palette oder die Farben der Skala, immer als Liste. Ein
  Eintrag zeigt diese Farbe, mehrere ergeben den mehrfarbigen Kreis (6.6).
- `Definition` ist der Begriff für den Bauplan. `Plugin` bleibt frei
  für Visuals von Dritten.

### 4.2 Die Typen einer Art

```ts
const chartTypeDefinitions = {
  bar: { label: 'Bar', icon: ChartColumn, … },
  …
} satisfies Record<ChartType, ChartTypeDefinition>

const cardTypeDefinitions = {
  singleValue: { label: 'Single value', icon: RectangleHorizontal },
} satisfies Record<CardType, VisualTypeDefinition>
```

- Fehlt ein Eintrag, meldet TypeScript einen Fehler.
- Die Einträge sind die Knöpfe im Picker. Das Hinzufügen-Label wird
  abgeleitet („Add Bar chart“).
- `chartDefinition` = Bauplan der Art, `chartTypeDefinitions` = ihre
  Typen, `getChartTypeDefinition(type)`.

### 4.3 Registry

```ts
const visualDefinitions = {
  chart: chartDefinition,
  card: cardDefinition,
} satisfies { [K in VisualKind]: { kind: K } }

function getVisualDefinition(kind: VisualKind): VisualDefinition<Visual>
```

- Allgemeiner Code fragt nur die Registry; Code einer Art importiert
  ihren eigenen Bauplan direkt.
- Jeder Bauplan prüft sich an seinem eigenen Typ (`ChartDefinition`); die
  Registry prüft nur, dass jede Art da ist und unter ihrem Schlüssel
  steht.
- Umgewandelt wird an genau zwei Stellen, beide in `visuals/`:
  `getVisualDefinition` (Art und Bauplan) und `createVisual` (die Teile
  des neuen Visuals). TypeScript kann sie nicht verbinden („korrelierte
  Unions“); ein Kommentar sagt das je Stelle. `createVisual` ist über die
  Art generisch, `createVisual('card', 'bar', …)` bleibt ein Typfehler.

### 4.4 Allgemeine Funktionen

```ts
createVisual(kind, type, data, place): Visual
updateVisual(visual, patch): Visual
copyVisual(source, visuals): Visual
resolveTitle(title, defaultText, style): Title
// text = title.text ?? definition.getDefaultTitle(data)
```

### 4.5 Picker

Ein Abschnitt je Art (`pluralLabel`, `icon`), ein `IconButton` je Typ,
der Name als Tooltip (10.1).

### 4.6 Eine neue Art hinzufügen

1. Typen der Art: `XData`, `XAppearance`, `XType`, `X`.
2. `xTypeDefinitions` (`satisfies Record<XType, …>`) und
   `xDefinition: VisualDefinition<X, ResolvedXData>`.
3. Je eine Zeile in `type Visual = …` und in `visualDefinitions`.

Fehlt ein Schritt, meldet TypeScript einen Fehler.

### 4.7 Vorgemerkt

- **Export** (Bild, CSV): ein Bauplan-Feld für die Formate kommt erst
  mit dem Export. Export liest nur, ändert nichts und steht nicht im
  Zustand.

### 4.8 Was wegfällt

| Heute                                                                                          | Neu                                                                     |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `ObjectDefinition` mit 5 Typparametern                                                         | `VisualDefinition<V>`                                                   |
| `objectDefinitions`, `getObjectDefinition`, `objectRegistry.ts`                                | `visualDefinitions`, `getVisualDefinition`                              |
| `chartObject`, `cardObject`                                                                    | `chartDefinition`, `cardDefinition`                                     |
| `ChartDefinition` (ein Charttyp), `chartDefinitionList`, `getChartDefinition`                  | `ChartTypeDefinition`, `chartTypeDefinitions`, `getChartTypeDefinition` |
| `options`, `ObjectPickerOption<TTemplate>`, `addLabel`                                         | `types`, abgeleitetes Label                                             |
| `group`, `ObjectGroup`, `objectGroups`, `ObjectGroupDefinition`, `getGroupPickerOptions`       | ein Abschnitt je Art                                                    |
| `create`, `restyle`, `createActions`, `reduce`, `groupsQuickEdits` im Bauplan                  | entfallen bzw. allgemein                                                |
| `formatElements`, `ObjectFormatElementEntry`                                                   | `sections`                                                              |
| `renderData`                                                                                   | `setup`                                                                 |
| `getDropSlots`, `dropField`                                                                    | `getFieldSlots`, `setField`                                             |
| `ActionsOf`, `FormatElementOf`, `DefinitionOf`, `isObjectContentAction`, `reduceObjectContent` | entfallen                                                               |
| `getObjectTitle`                                                                               | `resolveTitle`                                                          |
| `ObjectSize`                                                                                   | `Size`                                                                  |

## 5. Stück 4: Bausteine

Ein Baustein ist eine feste Gruppe von Werten, die an mehreren Stellen
vorkommt. Jeder Baustein hat genau eine Bearbeitung: eine Group, wenn
er mehrere Felder hat, ein Control, wenn er ein einzelner Wert ist.

### 5.1 Alle Bausteine

```ts
// place
type Position = { x: number; y: number } // grid cells
type Size = { width: number; height: number } // grid cells
type Spacing = { padding: number; gap: number } // px
type Anchor = { side: Side; alignment: Alignment } // docked at a side

// color and paint
type Color = { hex: string | null; opacity: number }
// hex null: on marks the data color, elsewhere the style's color for that place
type Paint = SolidPaint | LinearPaint | RadialPaint // as in Figma (Stück 11)
type SolidPaint = { kind: 'solid'; opacity: number; hex: string | null }
type LinearPaint = {
  kind: 'linear'
  opacity: number
  angle: number
  stops: GradientStop[]
}
type RadialPaint = {
  kind: 'radial'
  opacity: number
  centerX: number
  centerY: number
  radius: number
  stops: GradientStop[]
}
// opacity: of the whole paint, also of a gradient; each stop has its own
// hex null: the data color on marks, else the style's color
// switching linear ↔ radial keeps the stops (changePaintKind)
type GradientStop = { position: number; color: Color }
type Fill = { visible: boolean; paint: Paint } // a single fill with eye; opacity is in the paint
type Stroke = {
  visible: boolean
  paint: Paint
  width: number
  lineStyle: LineStyle
}
type Shadow = { color: Color; blur: number; offsetX: number; offsetY: number }
type MarkEffect = { visible: boolean } & ( // drawn by ECharts
  ({ kind: 'shadow' } & Shadow) | { kind: 'glow'; blur: number }
)

// surface (piece 10)
type Shape = { borderRadius: number }
type Material = {
  fill: Paint // color of the sheet
  blur: number // px, how blurred the view through it is; 0 = clear
  grain: Grain
}
type Grain = { opacity: number; size: number } // opacity 0 = smooth; px
type SurfaceShadow = Shadow & ({ type: 'drop' } | { type: 'inner' }) // list entry, no eye; CSS

// text
type TextStyle = {
  color: Color
  fontSize: number
  fontFace: FontFace // one value, as in Figma: 'bold-italic'
}
type FontFace =
  | 'regular'
  | 'italic'
  | 'medium'
  | 'medium-italic'
  | 'semibold'
  | 'semibold-italic'
  | 'bold'
  | 'bold-italic'
// CSS and ECharts get weight and italic from one table, FONT_FACES
type Title = {
  visible: boolean
  text: string | null // null = default text
  textStyle: TextStyle
  alignment: Alignment
  wrap: boolean // long text: wrap to a new line, else cut with …
}

// values
type NumberFormat = {
  type: 'number' | 'percent' | CurrencyCode | null // 'EUR' = currency; null = auto
  decimals: number | null
  compact: boolean
  prefix: string
  suffix: string
}
type DateFormat = DatePreset | null // null = auto
```

Dazu einfache Auswahllisten: `Side`, `Alignment`, `LineStyle`,
`FontFace`.

### 5.2 Kombinationen

Eine Kombination hat einen Namen, aber keinen Schlüssel und keine
eigene Group. Sie wird flach eingesetzt.

```ts
type Surface = {
  // the sheet the content sits on
  shape: Shape // form; a fixed default, not from the style
  material: Material | null // null = the style's
  border: Stroke | null // null = the style's
  shadows: SurfaceShadow[] | null // null = the style's
}
// shared/blocks/place.ts: a block, used by grid, container and later text
type Place = { position: Position; size: Size }

// visuals/definition/visualDefinition.ts: VisualBase needs it
type VisualContainer = Surface &
  Place & {
    spacing: Spacing // padding: inside; gap: between title and content
  }
```

### 5.3 Farbe in drei Ebenen

- **`Color`** ist eine Farbe: Farbwert plus Deckkraft, immer zusammen.
  Sie steht dort, wo nur eine Farbe erlaubt ist: Text, Schatten, Stopp.
- **`Paint`** ist, womit gemalt wird: eine Farbe oder ein Verlauf, mit
  einer Deckkraft für das Ganze (Stück 11). Eine einfarbige Paint hat
  nur `hex`, damit die Deckkraft nicht doppelt steht.
- **`Fill` und `Stroke`** sagen, wohin gemalt wird, mit Auge (und beim
  Strich mit Breite und Strichart).
- Text hat eine `Color`, kein `Paint`: ECharts kann Text nicht mit
  Verlauf zeichnen.
- `hex: null` heißt Auto: an Marks die Datenfarbe, sonst die Farbe des
  Stils. Wo das Panel Auto anbietet, steht in 11.7.

### 5.4 Augen und Listen

- Einzelne Füllungen, Striche und Mark-Effekte haben ein Auge.
- Einträge einer Liste (Page-Hintergrund, Schatten einer Fläche) haben
  kein Auge; entfernen heißt ausblenden.

### 5.5 Was wegfällt

| Heute                                                                                                                                      | Neu                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| `Layout` (gap, height, padding, width), `PartialLayout`, 7× `Pick<Layout, …>`                                                              | `Size`, `Spacing`                                                             |
| `Position` (alignment, side, x, y), `PartialPosition`, 8× `Pick<Position, …>`                                                              | `Position`, `Anchor`                                                          |
| `container.layout`, `ObjectPlace`                                                                                                          | `container.size`, `container.spacing`, `Place`                                |
| `ColorValue` (`custom`/`series`), `SERIES_COLOR`, `createColorValue`                                                                       | `Color`                                                                       |
| `Fill.opacity`, `Stroke.opacity`                                                                                                           | `Paint.opacity` (das Ganze, auch ein Verlauf)                                 |
| `GradientStop.opacity`, `Shadow.opacity`                                                                                                   | `Color.opacity`                                                               |
| `background: Fill[]`                                                                                                                       | Container, Legende, Tooltip: `material.fill`; Page: `background: Paint[]`     |
| `StrokeStyle`, `StrokeAppearance`                                                                                                          | `Stroke`                                                                      |
| `Effect` mit `'none'`, `AnyEffect`, `SurfaceEffect`                                                                                        | `MarkEffect` (mit Auge); an Flächen `Material` und `SurfaceShadow` (Stück 10) |
| `areaFill: boolean` + `area: Fill`                                                                                                         | `area: Fill`                                                                  |
| `TextStyle.textAlign`, 26× `Omit<TextStyle, 'textAlign'>`, `PartialTextStyle`                                                              | `TextStyle` ohne Ausrichtung, `Title.alignment`                               |
| `AxisTitleAppearance`, `Pick<Title, …>`                                                                                                    | `Title`                                                                       |
| `SurfaceShape`                                                                                                                             | `Shape`                                                                       |
| `DateFormat` als `{ style: 'auto' } \| { style: 'preset'; … }`                                                                             | `DatePreset \| null`                                                          |
| `NumberFormat.style` mit `'auto'`, `ValueFormat`                                                                                           | `NumberFormat.type` mit `null`                                                |
| `BorderGroup` neben `StrokeGroup`                                                                                                          | `StrokeGroup`                                                                 |
| Groups mit Typparametern (`LayoutGroup<T>`, `PositionGroup<T>`, `TitleGroup<T>`, `TextStyleGroup<T>`, `StrokeGroup<T>`, `EffectsGroup<T>`) | eine Group je Baustein, ohne Typparameter                                     |
| `ColorGroup`                                                                                                                               | `ColorControl`                                                                |
| `PaintColors`, `PaintOptions`                                                                                                              | Panel bietet Datenfarbe nur, wo es sie gibt                                   |

## 6. Stück 5: Format-Panel

In Stück 11 umgestellt: **Das Panel wird aus Beschreibungen
gezeichnet.** Je Baustein und je Section gibt es eine kleine
Beschreibung (Daten). Ein paar allgemeine Komponenten zeichnen alles.
Vorbild ist das Format-Panel von Power BI (Cards → Groups → Slices).

### 6.1 Ebenen und Begriffe

| Ebene   | Was man sieht                                 | Grammatik (Typ)        | Beschreibung (Daten)                   | Komponente                                                   |
| ------- | --------------------------------------------- | ---------------------- | -------------------------------------- | ------------------------------------------------------------ |
| Tab     | Setup · Format                                | –                      | –                                      | `VisualSetup`, `VisualFormat`, `DashboardFormat`             |
| Section | ein klappbarer Teil, z. B. „Legend“           | `SectionForm`          | `LEGEND_SECTION_FORM`                  | `Section`                                                    |
| Group   | ein Baustein, z. B. „Border“                  | `GroupForm`            | `STROKE_GROUP_FORM`                    | `Group`                                                      |
| Row     | eine Zeile: ein Feld breit oder zwei als Paar | `RowForm`              | inline: `['width', 'style']`           | `Row`                                                        |
| Control | ein Feld                                      | `ControlForm` (`kind`) | inline oder `AGGREGATION_CONTROL_FORM` | `Control` wählt je `kind`: `NumberControl`, `PaintControl` … |

- **Format** = der Tab, Gegenstück zu Setup. **`appearance`** = die
  gespeicherten Werte.
- **Section** = ein Teil des Format-Tabs: `'container'`, `'title'` und
  die Schlüssel von `appearance`. Das Wort „Element“ gibt es im Code
  nicht.
- **Jede Komponente zeichnet ihre Form.** `Section` zeichnet Groups,
  `Group` zeichnet Rows mit Controls. Welches Control, sagt `kind`:
  `kind: 'number'` → `NumberControl`.
- **Primitives** (`Button`, `IconButton`, `Input`, `Popover`,
  `SwatchButton` …) haben keine Form. Sie sind das Material der
  Controls und wissen nichts von Bausteinen.
- **Grammatik, Beschreibung, Komponente** (Stück 11): Die Grammatik
  legt fest, wie jede Beschreibung einer Ebene aussieht; eine
  Beschreibung ist eine Instanz davon für einen Baustein; die Komponente
  der Ebene zeichnet jede Beschreibung. `Group` zeichnet
  `STROKE_GROUP_FORM`, eine `GroupForm<Stroke>`.
- **Die Grammatik liegt bei ihrer Komponente**, wie Props in React:
  `SectionForm` in `Section.tsx`, `GroupForm` und `GroupEntry` in
  `Group.tsx`, `RowForm` in `Row.tsx`, `ControlForm` in `Control.tsx`;
  die Form einer Control-Art in ihrer Datei (`PaintControlForm` in
  `PaintControl.tsx`).
- **Eine Beschreibung heißt wie das, was sie beschreibt, plus ihr Typ:**
  `STROKE_GROUP_FORM`, `LEGEND_SECTION_FORM`, `TITLE_GROUP_FORM` und
  `TITLE_SECTION_FORM`, `SURFACE_GROUP_ENTRIES`,
  `createAxisSectionForm('x')`. Komponenten tragen keinen Suffix
  (`Group`, wie `Button` zu `ButtonProps`).

```ts
type SectionKey<V extends AnyVisual> =
  'container' | 'title' | keyof V['appearance']
```

### 6.2 Die Beschreibungen

```ts
// C: what options and conditions read (FormContext<V> or DashboardContext)
type SectionForm<T, C, K extends string = string> = {
  key: K // SectionKey<V>, bound to its part; dashboard: 'style' | 'page'
  title: string // 'Legend'
  icon: LucideIcon // its tab in the row of parts (6.5)
  eye?: BooleanKeyOf<T> // the eye at the end of the row of parts
  groups: GroupEntry<T, C>[] // in this order (6.4)
  when?: (setup: C['setup']) => boolean // shown only if it is read
}

type GroupEntry<T, C> = {
  title: string // 'Border'
  limits?: Limits | ((value: T, ctx: C) => Limits)
  // other bounds at this place, by key, also of inner blocks:
  // { spacing: { gap: { max: 40 } } }
  when?: (setup: C['setup']) => boolean // the whole group shown only if read
} & (
  | { key: K; form: GroupForm<T[K], C> } // a block of T
  | { form: GroupForm<T, C> } // no key: some keys of T (Layout, a list)
)

type GroupForm<T, C = AnyFormContext> =
  | {
      eye?: BooleanKeyOf<T> // the eye in the group head
      rows: RowForm<K>[] // K: every key of T but the eye
      controls: { [P in K]: ControlForm<T[P], C> } // each once
    }
  | {
      // a block with variants
      by: DiscriminantOf<T> // e.g. 'kind' of MarkEffect
      createVariant: (kind: T[by], previous: T) => T // keeps shared values
      eye?: BooleanKeyOf<T>
      switch: SegmentedControlForm & { label: string } // wide first row
      variants: { [V in T[by]]: { rows; controls } } // without by and eye
    }

type RowForm<K> =
  | [K] // wide
  | [K, K] // pair, a label above each field
  | { label: string; keys: [K, K] } // pair under one label, fields show their icon

type ControlForm<V, C> = ControlKindForm<V, C> & {
  // the kinds: 6.6
  label: string // above the field, else tooltip; only `kind: 'group'` has none
  enabled?: (block, ctx: C) => boolean // else dimmed
  when?: (setup: C['setup']) => boolean // only a wide field or an inner block
}

// the least a form knows about its place; names no visual
type AnyFormContext = { setup: unknown }

// D and T as in VisualDefinition (4.1); each kind names them once:
// type ChartFormContext = FormContext<Chart, ResolvedChartData, ChartTypeDefinition>
type SetupContext<
  D = unknown,
  T extends VisualTypeDefinition = VisualTypeDefinition,
> = {
  // what the Setup tab decides
  data: D // ResolvedChartData, ResolvedCardData; from definition.resolveData
  type: T // ChartTypeDefinition, …
}

type FormContext<
  V extends AnyVisual,
  D = unknown,
  T extends VisualTypeDefinition = VisualTypeDefinition,
> = {
  // a visual's sections
  setup: SetupContext<D, T>
  visual: V
  definition: VisualDefinition<V, D, T> // the blueprint: minSize, …
  style: ResolvedStyle
}

type DashboardContext = {
  // Style and Page: no Setup, no when
  setup: never
  dashboard: Dashboard
  style: ResolvedStyle
}
```

- **Der Compiler prüft, dass das Panel dem Modell folgt.** Fehlt in
  `controls` ein Schlüssel, ist das ein Typfehler. Ein Test je Section
  prüft, dass jeder Schlüssel des Werts genau einmal vorkommt und jedes
  Control in genau einer Zeile steht.
  Bei einem Eintrag ohne `key` (Layout, eine Liste) kann der Compiler
  das nicht wissen, dort prüft es nur der Test.
- **Eine geteilte Form passt überall:** Ohne Angabe liest eine Form nur
  `AnyFormContext` (`GroupForm<Stroke>`), deshalb passt sie in jede
  Section. Wer mehr liest, nennt seinen Kontext.
- **Bausteine mit Varianten** (`MarkEffect`: Shadow oder Glow) haben
  `by`, `createVariant`, `switch` und `variants`. Die Group zeigt zuerst
  die Auswahl der Variante (`switch`: Segmented mit Icon und Label,
  breit), darunter die Zeilen der gewählten.
- **Startwerte kommen aus `create…`**, benannt nach dem, was entsteht:
  `createItem` für das ＋ einer Liste, `createVariant` beim Wechsel einer
  Variante. Was beide Varianten haben, bleibt dabei erhalten (Auge, Blur).
- **Optionen und Bedingungen dürfen den Kontext lesen:**
  `options: (ctx) => ctx.setup.type.dataLabelPlacements`,
  `when: (setup) => setup.data.colorMode === 'categorical'`. So entscheidet
  der Typ, was gelesen wird (Grundregel 5), ohne eigene Komponente.
- **Das Setup blendet aus, das Format dämpft.** `when` liest nur, was
  der Setup-Tab entscheidet (`setup`: Felder, Typ); schon der Typ lässt
  nichts anderes zu. Es verbirgt
  nur, was ganze Zeilen füllt: Section, Group, ein breites Feld oder
  einen inneren Baustein. Ein Feld in einem Paar wird nie verborgen,
  nur gedämpft (`enabled`), z. B. Tick count bei einer Kategorieachse.
  Was ein Wert im Format-Tab ausschließt, ist ebenfalls gedämpft
  (Notation bei Percent). Hat ein Feld nur noch keine Wirkung, ist es
  gedämpft und bleibt bedienbar (`dimmed`): Grain size, solange Grain 0 %
  ist. Weil sich das Setup im Format-Tab nicht
  ändert, springt beim Bearbeiten nichts. Ein Test prüft: Ein Feld mit
  `when` steht allein in seiner Zeile.
- **Varianten** wechseln wie Tabs: Die Auswahl steht oben, darunter
  wechselt der Inhalt.
- **Zeigt eine Group nur ein Feld, ist ihr Kopf das Label.** Sie heißt
  dann wie das Feld („Corner radius“, „Inner radius“). _Unter Vorbehalt;
  nach der Umsetzung ansehen._
- **Eine Section aus nur einem Baustein** (z. B. `title`) hat einen
  Eintrag ohne `key`. Dessen Zeilen stehen direkt unter der Reihe der
  Teile, ohne Kopf.
- **`SURFACE_GROUP_ENTRIES`** (Corner radius, Material, Border, Shadows) teilen
  sich Container, Legende und Tooltip.
- `CONTAINER_SECTION_FORM` und `TITLE_SECTION_FORM` sind für alle Arten gleich
  und liegen in `visuals/`. Im Bauplan stehen sie nicht, weil eine Art aus
  `visuals/` nur den Vertrag importiert; `VisualFormat` stellt sie voran.
- Abweichungen je Stelle (andere Grenzen) stehen in `limits` des
  Eintrags, nicht in einer eigenen Group. Grenzen, die vom Wert
  abhängen (X höchstens Spalten − Breite), sind eine Funktion.
- **Eine geteilte Form, die ihren Ort braucht, ist eine Funktion:**
  `createAxisLabelsGroupForm('x' | 'y' | 'color')` weiß, welches Feld sie
  beschriftet (Zahl oder Datum). `createDateFormatControlForm(getGrain)`
  bekommt gesagt, wo der Time grain steht, und bietet nur passende
  Formate an. Standardtexte brauchen das nicht: Ein Feld auf `null`
  zeigt den aufgelösten Wert als Platzhalter.

### 6.3 Zeichnen und Ändern

```tsx
// editor/InspectorPanel
<FormProvider value={{ controls: CONTROLS }}>
  …
  <VisualFormat
    context={createFormContext(visual, fields, style)}
    onUpdate={(patch) =>
      dispatch({ type: 'visual/update', id: visual.id, patch })}
  />
</FormProvider>

// visuals/VisualFormat: one Section per entry of getVisualSections
<Section context={context} form={LEGEND_SECTION_FORM} part={part} />
```

- Nur `editor/` ruft `dispatch` auf. Darunter gibt es nur `onUpdate`
  und `value`/`onChange`.
- **`Part`** ist ein Wert, wie ihn eine Form bearbeitet: gespeichert
  (`value`, `null` = Auto), wie er gerade gilt (`resolved`), sein
  Standardwert, und wie man ihn ändert (`onChange`). Er weiß auch, ob es an
  seiner Stelle Auto gibt (`canBeAuto`), ob er von Auto kommt (`isAuto`)
  und was auf Auto gälte (`autoValue`); das rechnet nur `autoValue.ts` aus
  (11.7). `createParts` zerlegt einen Baustein in seine
  Teile; ändert sich einer, geht der ganze Baustein nach oben. Auf Auto
  ist das der des Stils plus die Änderung (11.7). Von Hand verdrahtet
  niemand mehr etwas.
- **`getVisualSections`** (`visuals/visualSections.ts`) stellt die Teile
  eines Visuals zusammen und macht aus einer Änderung den Patch. Was
  gerade gilt, sagt der Bauplan mit `resolveAppearance`.
- **`getShownRows`** sagt, welche Zeilen eine Group gerade zeigt: `when`,
  `enabled`, Grenzen, Varianten, und ein Baustein im Baustein mit seinen
  eigenen Zeilen. `Group` und `Row` zeichnen nur noch.
- Alles im Panel kommt aus Formen, auch die Stil-Galerie (Control-Art
  `gallery`). `Group` und `Row` nehmen nie `children`.
- Die Controls wählt eine Tabelle: `CONTROLS` (`kind` → Komponente).
  `Control` liest sie aus einem Context (`FormProvider`, 13), damit
  verschachtelte Formen (Liste in Group, Group im Popover) keinen Kreis
  bilden. Solange in Slice 14 Arten fehlen, zeichnet `Group` sie nicht.
- Über denselben Context kommen die Farben des Farbwählers: die fünf
  Datenfarben des Stils und die Farben, für die Auto an den Marks steht
  (`getDataColors`). `shared/ui` bekommt fertige Farben und kennt weder Stil
  noch Visual.

### 6.4 Sections und Groups

- **Section-Test:** Enthält ein Teil Bausteine mit eigenem Auge oder ＋
  (`Fill`, `Stroke`, Schatten, `Title`), ist es eine Section. Sonst ist
  es eine Group seiner Section.
- Jeder Schlüssel direkt unter einer Section ist ein Baustein mit einer
  `GroupForm`. Geteilte Bausteine und ihre Form liegen in `shared/`,
  die einer Section in deren Ordner, jeweils neben ihrem Typ.
- **Ein Baustein in einem Baustein** (`kind: 'group'`) zeigt seine
  Zeilen in der Group des äußeren, ohne eigenen Kopf.
- **Das Auge** kommt aus `eye`, das ＋ einer Liste aus `kind: 'list'`.
- **Optionen einer Auswahl liegen neben ihrem Typ**
  (`ALIGNMENT_OPTIONS` in `shared/blocks/alignment.ts`, `LINE_STYLE_OPTIONS` in
  `shared/blocks/stroke.ts`), nie in `shared/ui`. Ein Control kennt nur seinen
  Werttyp.
  Es gibt keine `visibility`-Props an Aufrufen.
- **Ein Baustein, eine Group. Die einzige Sammel-Group ist „Layout“:**
  Ort, Größe und Abstände der Section selbst (`position`, `anchor`,
  `size`, `spacing`), in dieser Reihenfolge. Sie ist ein Eintrag ohne
  `key`. Ein Test prüft, dass „Layout“ nur diese Schlüssel enthält und
  dass sie sonst nirgends stehen. Nur Sections mit einer Box haben
  Layout (Container, Legend, Color scale, Tooltip, Page); Marks und
  Achsen haben keine. Die Bausteine in Layout sind nie als Ganzes
  `null`, deshalb hat ihr Kopf keinen Knopf zum Zurücksetzen (11.7).
- **Reihenfolge: erst die Box, dann der Inhalt.** Die Box steht immer
  gleich oben: Layout · Corner radius · Material · Border · Shadows.
  Danach folgt der Inhalt in der Reihenfolge der `SectionForm`, das
  Wichtigste zuerst. In einer Group: erst der Ort (Placement, Rotation),
  dann der Text, dann die Zahlen.

### 6.5 Aussehen

- **Ein Teil zur Zeit:** Unter Setup | Format steht eine Reihe von
  Icons, eine je Section (`icon`, Name als Tooltip), von außen nach
  innen (Container, Title, dann die Sections der Art). Ein Klick zeigt
  darunter die Groups dieses Teils. Sein Name steht nur im Tooltip und
  für Screenreader. Eine Section mit `when` fehlt in der Reihe, wenn das
  Setup sie nicht liest. Die Reihe ist eine Tab-Leiste (Pfeiltasten
  wechseln).

  ```text
  [   Setup   ] [  Format   ]
  ─────────────────────────────  volle Breite
  ▢  T  ◬ (↔) ↕  ≡  ▭   │  👁    Teile, rechts das Auge des gewählten
  ─────────────────────────────
  Title                      👁  Kopf der Group
  Size
  [ Aᴀ                 12 px ]
  ─────────────────────────────
  Labels                     👁
  ```

- **Das Auge des Teils** steht rechts in der Reihe, mit feiner Linie
  davor, und gilt für den gewählten Teil (Tooltip „Hide X axis“ / „Show X
  axis“). Es ist so groß wie die Augen in den Group-Köpfen und steht genau
  über ihnen. Hat er keins, bleibt der Platz leer, damit die Icons nicht
  springen. Es ist kein Tab: Die Pfeiltasten erreichen es nicht.
- **Passen die Icons nicht in die Reihe,** scrollen nur sie waagerecht,
  das Auge bleibt stehen. Kein Scrollbalken; die Icons laufen an der
  Seite weich aus, auf der noch welche folgen. Das gewählte Icon steht
  immer ganz im Bild. In der Standardbreite passen sieben Icons.
- **Die Groups scrollen** unter der Reihe, ebenfalls ohne Scrollbalken,
  damit nichts springt und die Linien durchgehen. Folgt unten noch etwas,
  laufen sie dort weich aus.
- **Welcher Teil offen ist,** merkt sich der Inspector je Art für die
  Sitzung. Das ist Zustand des Inspectors, nicht des Editors; erst ein
  zweiter Weg zur Auswahl (später der Ebenen-Baum) hebt ihn an.
  ```ts
  type ShownSections = Partial<Record<VisualKind, SectionKey>>
  ```
- **Kein Klick am Chart wählt einen Teil:** Klick und Hover gehören dort
  den Daten (Datenauswahl, Legende blendet Reihen aus, Tooltip). Ein
  Klick am Canvas wählt das Visual.
- **Kein Panel-Kopf:** Setup | Format stehen ganz oben, auf einer Höhe
  mit Data | Ask. Welches Visual aktiv ist, zeigt der Canvas. Einklappen
  steht in der Toolbar; Breite und Griff: 10.6.
- **Zwei Stufen im Teil:** Group-Kopf (12 px, kräftig; Auge, ＋,
  Zurücksetzen) und Feld-Label (klein, gedämpft, über dem Feld). Alle in
  normaler Schreibweise.
- **Abstände:** Eine Linie über die ganze Panelbreite trennt die Groups,
  darüber und darunter 12 px. 8 px vom Group-Kopf zum ersten Feld und
  zwischen Zeilen, 4 px vom Label zum Feld.
- **Auto und eigen** (Stück 10): Ein Baustein auf `null` zeigt die
  Werte des Stils gedämpft. Ist er eigen, steht im Kopf ein kleiner Knopf
  zum Zurücksetzen (11.7). Der Kopf selbst sieht immer gleich aus.
- **Ausgeblendet:** Teil: sein Icon in der Reihe gedämpft, seine Groups
  gedämpft und nicht bedienbar; Group: gedämpft, nur der Kopf.
- **Dashboard ohne aktives Visual:** dieselbe Reihe mit den Teilen
  Style (Galerie) und Page (Layout, Background; 6.7).
- **Form und Farbe** aller Felder, Knöpfe und Popover: 10.7.
- Entwurf: Artefakt „Cevyn – Format-Panel Bar-Chart (Entwurf)“,
  Variante 2; Kopf, Auge und Abstände gelten wie hier.

### 6.6 Zeilen und Controls

- **Paar oder breit, nie halb.** Breit nur, wo das Control die Breite
  braucht: Texteingabe, Feld-Slot, Format-Auswahl, Regler,
  Positionsraster, Auswahl eines Listeneintrags.
- **Jedes Feld hat ein kleines Label darüber** (`label` ist Pflicht,
  nur `kind: 'group'` hat keins: Dort haben es die inneren Felder).
  Zwei Ausnahmen:
  - **Eine Group, die nur ein Feld zeigt:** Der Kopf ist das Label (6.2).
    _Unter Vorbehalt; nach der Umsetzung ansehen._
  - **Einträge einer Liste:** Der Kopf der Group ist das Label.
  - **Eine Zeile mit Label** (`{ label, keys }`): Das Label steht über
    dem Paar, die Felder zeigen nur ihr Icon, ihr eigenes `label` wird
    Tooltip und `aria-label`. Nur, wo Icon und Label sonst doppelt
    stünden: Position [X] · [Y], Size [W] · [H], Offset [X] · [Y], dazu
    zwei Segmented mit Icons (Alignment der Card). Ein Test in
    `formRules` prüft, dass beide Felder ein `icon` haben, beim Segmented
    jede Option. Heißt die Group wie ihre einzige Zeile, steht das Label
    nur im Kopf. Das
    `label` sagt, was das Feld ist („X position“, „Width“, „X offset“).
- **Segmented oder Auswahl:** Segmented, wenn die Optionen jetzt und
  künftig ins Feld passen und es kein Auto gibt; im breiten Feld zeigt
  jedes Segment Icon und Label, im Paar nur das Icon (mit Tooltip).
  Sonst eine Auswahl, mit Icon und Label, wo es ein Icon gibt. Ein Wert
  mit `null` bekommt immer eine Auswahl.
- **Auto zeigt im Feld den Wert, der gerade gilt, gedämpft; das Wort
  Auto steht nur im Menü.** Der Button zeigt z. B. `[● Circle ▾]` in
  gedämpfter Schrift, der Tooltip lautet „Auto: Circle“, das
  `aria-label` nennt davor das Feld („Symbol, Auto: Circle“);
  der erste Eintrag im Menü heißt „Auto (Circle)“. Ein eigener Wert,
  auch ein eigenes „Circle“, steht in normaler Schrift. Die Option baut
  `createAutoOption(options, resolved)` in `optionItem.ts`: Icon und
  Name der aufgelösten Option als `icon` und `shortLabel`, „Auto (…)“
  als `label`. Die Optionen sind dafür eine Funktion: Sie bekommt den Kontext
  und den Wert, der auf Auto gälte (11.7), auch wenn gerade ein
  eigener Wert gesetzt ist. Das gilt für
  jede Auswahl mit Auto, z. B. Symbol der Legende und Platzierung der
  Labels. Kennt die Form den geltenden Wert nicht (Zahlenformat, Points),
  steht dort nur „Auto“.
- **Im Feld** stehen hinten die Einheit (px, %, °), vorn das Icon eines
  Zahlenfelds oder Reglers (`icon`, ein `LucideIcon` wie überall im
  Code). Am Zahlenfeld ist das Icon der Griff zum Scrubben, am Regler
  nur ein Erkennungszeichen; ziehen lässt sich dort die Spur. Ohne
  `icon` zeigt das Zahlenfeld einen neutralen Griff, bei Grad das Icon
  der Einheit.
- **Farbfeld:** `[● DFE3EA │ ◐ 100 %]`, eine feine Linie trennt Farbe und
  Deckkraft. Der Farbkreis öffnet das Popover, der Hex-Wert lässt sich
  tippen. Die Deckkraft ist ein Zahlenfeld wie jedes andere: Ihr Icon ◐
  ist der Griff zum Scrubben. Dasselbe gilt am `PaintControl`; ein Verlauf
  zeigt dort seinen Namen statt des Hex-Werts.
- **Farbe auf Auto:** Der Farbkreis zeigt die Farbe, die gerade gilt, der
  Hex-Wert steht gedämpft daneben, Tooltip und `aria-label` lauten „Auto“.
  Gelten mehrere (jede Kategorie hat ihre eigene), ist der Kreis
  mehrfarbig, und statt des Hex-Werts steht „Auto“.
- **Bild-Zeichen sind Icons:** Ein Zeichen wie ↓ ↑ × ◰ ⚙ steht als
  `icon` an der Option oder am Control, nie im Text; Text bleibt für
  Labels, Einheiten und Beispiele des Werts (`1,200 | 1.2K`, `€ EUR`,
  `A–Z`).
- **Buchstaben-Icons** (`LetterX`, `LetterY`, `LetterW`, `LetterH`) und
  `createPathIcon(name, d, strokeWidth)` liegen in `shared/pathIcons.ts`, der
  untersten Schicht, weil `shared/blocks` sie als Wert braucht. Die
  Pfade sehen aus wie Buchstaben, nicht wie Symbole (ein X ist kein ×):
  höher als breit, gleiche Versalhöhe und Grundlinie.
- **Die Icon-Spalte** (20 px) gibt es nur für −, in den Zeilen einer
  Liste; das − steht unter dem ＋ im Kopf. Alle anderen Zeilen nutzen
  die volle Breite, keine Spalte wird freigehalten. Auge und ＋ stehen
  nur im Kopf. Kein ⚙: Ein Klick aufs Feld öffnet sein Popover.
- Keine Einrückung, 8 px Innenrand links und rechts.

**Die Control-Arten**, jede zu einem Werttyp, keine ist ein Sonderfall:

| `kind`      | Control            | bearbeitet                                                                                                                                                                                                                   |
| ----------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `number`    | `NumberControl`    | Zahl mit Einheit, Grenzen und `icon` (Griff)                                                                                                                                                                                 |
| `slider`    | `SliderControl`    | Zahl auf einer Skala (Form, Blur, Winkel), mit `icon` (kein Griff)                                                                                                                                                           |
| `text`      | `TextControl`      | Text; jede Taste wirkt sofort. Leer steht der geltende Text gedämpft da, z. B. der Standardtitel (`toValue` macht aus leer `null`)                                                                                           |
| `toggle`    | `ToggleControl`    | Ja/Nein, außer dem Auge: ein Feld mit Icon vorn und Schalter hinten, an im Akzent; ein Klick irgendwo ins Feld schaltet um                                                                                                   |
| `select`    | `SelectControl`    | einen Wert aus einer Liste, auch einen ganzen Baustein (Sortierung); Untermenüs (Währung)                                                                                                                                    |
| `segmented` | `SegmentedControl` | einen Wert aus wenigen, festen, ohne Auto (Alignment, Style, Notation, Type des Effekts)                                                                                                                                     |
| `color`     | `ColorControl`     | `Color`: ein breites Feld [● Hex │ ◐ Deckkraft]; der Farbkreis öffnet den Farbwähler                                                                                                                                         |
| `paint`     | `PaintControl`     | `Paint`: ein breites Feld [● Hex oder Name │ ◐ Deckkraft]; öffnet das Popover mit Solid · Linear · Radial                                                                                                                    |
| `stops`     | `StopsControl`     | `GradientStop[]`: ein Balken: Stopp wählen, ziehen, Pfeiltasten in 1-%-Schritten, Klick auf eine freie Stelle fügt einen hinzu; darunter die Farbe des gewählten Stopps (`ColorControl`), − entfernt ihn, zwei bleiben immer |
| `anchor`    | `AnchorControl`    | `Anchor`: links das Raster zum Klicken (Radiogruppe), rechts die Auswahl mit Auto zuerst; kein Popover                                                                                                                       |
| `list`      | `ListControl`      | eine Liste; ein Eintrag steht in seiner Zeile oder öffnet seine `GroupForm` im Popover (`show`)                                                                                                                              |
| `gallery`   | `GalleryControl`   | einen Wert aus Optionen mit großer Vorschau, zwei Spalten; eine Radiogruppe (Pfeiltasten wählen, Tab springt weiter)                                                                                                         |
| `group`     | –                  | ein innerer Baustein, Zeilen inline                                                                                                                                                                                          |

**Optionen** aller Arten sind `OptionItem<V>`: ein Wert beliebigen Typs
(`boolean` bei Notation, ein Baustein bei der Sortierung), optional mit
Untermenü (`options`, Währung). Auto ist die Option mit dem Wert `null`.
Ein optionales `labelStyle` (reine Daten) zeigt den Namen anders: In der
Schriftauswahl steht jede Option in ihrem Schnitt.

**Ein Untermenü** öffnet beim Hovern, per Klick oder mit Pfeil rechts;
Pfeil links und Escape schließen es, ein zweites Escape das ganze Menü. Es
steht rechts neben seiner Zeile, im rechten Panel aus Platzmangel links; der
Pfeil in der Zeile zeigt immer nach rechts und heißt „hier kommt mehr“.
Beim Hovern bleibt der Fokus auf der Zeile, und der schräge Weg hinein
schließt es nicht.

**Ist ein Wert ein ganzer Baustein, sagt `getKey`, welche Option aktiv
ist**, z. B. die `id` eines Stils: Nach dem Laden einer Datei ist es nicht
mehr dasselbe Objekt. `GalleryControlForm` verlangt `getKey` immer.
`SelectControlForm` bekommt es unter demselben Namen mit der Sortierung,
der ersten Auswahl über Bausteine: Pflicht, sobald der Wert ein
Baustein ist; einfache Werte vergleicht das Select selbst.

**Passt keine Option zum Wert,** hängt es davon ab, was der Wert ist
(`findOption`): Ein einfacher Wert zählt als Auto, z. B. ein Datumsformat,
das es beim gewählten Time grain nicht gibt. Ein Baustein gilt trotzdem, z. B.
die eigene Palette aus einer geladenen Datei: Das Feld zeigt „Custom“ in
normaler Schrift mit der Vorschau der eigenen Farben. Im Menü steht
„Custom“ nicht, dort ist dann nichts angehakt.

**Formen sind Daten, ohne JSX:** Sie nennen eine Komponente, das Control
zeichnet sie (`icon` einer Option, `Preview` der Galerie).
Ein Select kann ebenso eine `Preview` nennen
(`FunctionComponent<{ value, context }>`), z. B. den Farbstreifen einer
Palette. Button und Optionen zeigen beide Preview und Label; für Auto
(`null`) liest die Preview den Kontext (die Palette des Stils). Eine
Funktionskomponente, weil `ComponentType` den Kontext invariant machte
und eine geteilte Form dann nicht mehr überall passte.

**Eine Liste sagt mit `show`, wo ein Eintrag bearbeitet wird:**
`'inline'` in seiner Zeile (`Paint[]` der Page) oder `'popover'` mit
seiner `GroupForm` (`SurfaceShadow[]`); `'popover'` gibt es nur für
Einträge, die Bausteine sind, nie für Texte oder Zahlen.

**Ein neuer Eintrag steht immer oben,** bei Schatten wie bei Paints: In
beiden Listen liegt der erste vorn. Das macht `ListControl` selbst; mit
`'popover'` öffnet sich das Popover des neuen Eintrags gleich.

**`Menu` ist kein Select:** Ein Select wählt einen Wert (`OptionItem`), ein
Menü führt eine Aktion aus (`MenuItem`: Icon, Label, Kürzel rechts,
`isDisabled`). Die Zeile sieht gleich aus, beide nutzen `Button` mit
`kind="row"`.

**Das Popover rahmt, die Group füllt:**

- `Popover` hat zwei Varianten, benannt nach dem Verhalten: `menu`
  (unter dem Auslöser oder an einem Punkt: Auswahllisten, Filter, Insert,
  Menü; Slice 13) und `details`
  (neben dem Panel; Slice 14).
- Den Inhalt eines `details`-Popovers zeichnet `Group` aus der Form des
  inneren Bausteins. Eine eigene Sorte „Editor“ gibt es nicht.
- **Kein Titel und kein ✕:** Das Feld, das es öffnet, sagt schon, worum es
  geht. Der Name steht im `aria-label`. Es schließt mit Escape, einem
  Klick daneben oder einem zweiten Klick auf den Auslöser.
- **Hat der Inhalt Varianten, ist ihre Auswahl der Kopf** (`switch` der
  `GroupForm`, beim `PaintControl` die Art): bis drei Optionen
  nebeneinander wie die Tabs des Panels, immer mit Icon und Label,
  darunter eine 1-px-Linie über die ganze Breite. Ab vier Optionen wäre es
  eine Auswahl; die gibt es heute nirgends und sie wird erst mit dem ersten
  Fall gebaut. Weil der Kopf einen Wert ändert, ist er eine Radiogruppe und
  keine Tab-Leiste. Im Panel selbst bleibt `switch` ein Segmented
  (`MarkEffect`).
- **Nichts springt beim Wechsel der Variante:** Die Oberkante bleibt stehen,
  solange das Popover offen ist; es wächst nur nach unten. Reicht der Platz
  im Fenster nicht, scrollt der Inhalt unter dem Kopf.

```text
ColorControl          PaintControl                       SurfaceShadow
no head               [■ Solid] [◧ Linear] [◉ Radial]    [◰ Drop] [◱ Inner]
                      ───────────────────────────────    ──────────────────
[● Auto] ● ● ● ● ●    Solid:   color picker              Offset [X] · [Y]
color area            Linear:  Angle / Stops             Blur
hue                   Radial:  Center [X] · [Y]          Color
                               / Radius / Stops
```

- **Die Farbauswahl** (`ColorPicker`) ist überall dieselbe: in einer Zeile
  Auto mit seiner echten Farbe und die fünf Datenfarben des Stils, darunter
  Farbfläche und Farbton. Wo es Auto gibt, steht in 11.7. Hex und Deckkraft
  stehen im Feld, nicht noch einmal im Popover.
- **Eine einfache Farbe zeigt nur die Farbauswahl,** auch kein
  ausgegrautes Linear oder Radial: Der Typ `Color` kann keinen Verlauf.
- **Ein Farbkreis öffnet immer dasselbe Farb-Popover,** auch im
  Schatten-Popover; es steht dann links daneben und verdeckt nichts. Escape
  schließt erst die Farbe, dann den Schatten; ein Klick in die Farbe
  schließt den Schatten nicht. Ein Klick auf ein anderes Feld im äußeren
  Popover schließt die Farbe, das äußere bleibt offen. Die Ausnahme ist das
  Popover des `PaintControl` bei Solid: Dort steht die Farbauswahl direkt
  darin, denn es geht nur um diese eine Farbe.
- **Unter den Stopps** steht nur das normale Farbfeld (`ColorControl`) des
  gewählten Stopps mit −. Sein Farbkreis öffnet das Farb-Popover links
  daneben, wie beim Schatten. Wählt man bei offenem Farb-Popover einen
  anderen Stopp, bleibt es offen und zeigt dessen Farbe: Nur der Balken der
  Stopps schließt es nicht, und das Farbfeld entsteht beim Wechsel nicht
  neu (kein `key` je Stopp).
- **Das Popover des `PaintControl` zeichnet das Control selbst,** ohne
  `GroupForm`: Die Deckkraft steht im Feld, eine Form müsste aber jeden
  Schlüssel genau einmal enthalten.
- **Winkel und Radius** sind breite Regler, wie Corner radius. Der Winkel
  geht von −180° bis 180° und rastet beim Ziehen in 15°-Schritten ein;
  Tippen und Pfeiltasten gehen in 1°-Schritten. Den Schritt beim Ziehen
  nennt die Form eigens; ohne diese Angabe gilt `step` für alles.
- **Icons der Art:** drei gleich große, leicht gerundete Quadrate, voll
  (Solid), mit Verlauf nach rechts (Linear) und von der Mitte (Radial).

**Die Zeilen der geteilten Bausteine:**

| Baustein                     | Zeilen (Label über jedem Feld)                                                                                                    |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `Position`                   | Zeile mit Label: Position [X] · [Y] (in Layout)                                                                                   |
| `Size`                       | Zeile mit Label: Size [W] · [H] (in Layout)                                                                                       |
| `Spacing`                    | Padding · Gap, je mit Label und Icon (in Layout)                                                                                  |
| `Anchor`                     | ein breites `AnchorControl` mit Auto (in Layout)                                                                                  |
| `Shape`                      | ein breiter Regler mit Icon; der Kopf „Corner radius“ ist das Label                                                               |
| `Title`                      | Text (breit) / Alignment · Wrap / Font · Size / Color                                                                             |
| `TextStyle`                  | Font · Size / Color (breit)                                                                                                       |
| `Fill`                       | ein breites `PaintControl`; der Kopf mit Auge ist das Label                                                                       |
| `Paint[]` (Page-Hintergrund) | Einträge: ein breites `PaintControl` −, ohne Label                                                                                |
| `Material`                   | Fill (breit) / Blur (Regler, breit) / Grain · Grain size                                                                          |
| `Stroke`                     | Width · Style / Paint (breit)                                                                                                     |
| `SurfaceShadow[]`            | Einträge [◰ Drop · 12 px] −: Icon und Art, rechts gedämpft der Blur; Popover: Kopf Drop · Inner / Offset [X] · [Y] / Blur / Color |
| `MarkEffect`                 | inline: Type [Shadow \| Glow] (breit, Icon und Label), darunter die Zeilen der Variante; kein Popover                             |
| `NumberFormat`               | Format (breit; Währung im Untermenü) / Decimals · Notation `[1,200 \| 1.2K]` (Notation bei Percent gedämpft) / Prefix · Suffix    |
| `DateFormat`                 | eine breite Auswahl; der Kopf ist das Label                                                                                       |

Alignment und Style (Strichart) sind Segmented mit Icons im Paar. Die
Linienarten haben wenige, dicke Teile, damit sie mit 14 px lesbar sind.
Grain zeigt verstreute Punkte; `Sparkles` steht nur für Ask.

Wo nur eine Farbe erlaubt ist (Text, Schattenfarbe), ist der Typ
`Color`; wo ein `Paint` steht, ist auch ein Verlauf erlaubt. Der Typ
entscheidet, es gibt keine Optionen dafür (Stück 11).

### 6.7 Die Sections

● ist ein Teil mit seinem Icon in der Reihe (6.5). Eine Group je
Zeile, rechts ihre Zeilen (`/` trennt Zeilen, `·` steht zwischen den
Feldern eines Paars). 👁 Auge, beim Teil in der Reihe, bei einer Group
im Kopf, ◐ kann Auto sein; eigen mit Knopf im Kopf (11.7), ＋ Liste, `*` nur, wenn das
Setup es zulässt (`when`). Den Setup-Tab beschreibt 10.2. Die Formen des Dashboards bekommen
`DashboardContext` (6.2); `STYLE_SECTION_FORM` liest nichts daraus und
liegt deshalb in `style/`, unter dem Dashboard.

**Für alle Arten** (`visuals/`):

```text
● Container                 CONTAINER_SECTION_FORM, kein Auge
  Layout          Position / Size / Padding · Gap
  Corner radius   ein Regler
  Material ◐      Fill / Blur / Grain · Grain size
  Border ◐ 👁      Width · Style / Paint
  Shadows ◐ ＋     Einträge [◰ Drop · 12 px] −

● Title 👁                   TITLE_SECTION_FORM, ein Baustein: ohne Group-Kopf
                  Text / Alignment · Wrap / Font · Size / Color
                  Text leer = Standardtitel als Platzhalter
```

- **Grenzen des Containers** kommen aus `getPlaceBounds` und hängen vom
  Wert ab: X höchstens Spalten − Breite, Breite höchstens Spalten − X,
  Mindestgröße aus dem Bauplan (`minSize`, 7.2).
- **Titel:** Size 11–20 px.

**Dashboard ohne aktives Visual:**

```text
● Style                     STYLE_SECTION_FORM, kein Auge, ein Baustein: ohne Group-Kopf
                  [GalleryControl] je Rezept: Vorschau (Page, drei Flächen
                  im Material, Palette, Text, Akzent), darunter der Name;
                  der aktive Stil mit Rahmen; ein Klick wendet ihn an
● Page                      PAGE_SECTION_FORM
  Layout          Padding · Gap
  Background ◐ ＋  Einträge [● Paint] −
```

**Chart**, Reihenfolge der Sections: Container · Title · Marks · X axis
· Y axis · Legend · Color scale · Tooltip.

```text
● Marks                     MARKS_SECTION_FORM, kein Auge; Groups mit when nach MARK_KEYS
  Color           eine Farbe*: [● Hex │ ◐ 100 %]         kein Farbfeld
                  Palette*:    [▮▮▮▮▮ Style ▾]          Kategorie
                  Skala*:      Stops / Min · Max        Zahl
  Shape           bar: Width · Corner radius
  Shape           line: Curve · Points                  beide eine Auswahl
  Shape           point: Symbol · Size / Min size · Max size*
                  Symbol eine Auswahl; Size gedämpft mit Größenfeld
  Inner radius    slice, nur mit hasHole; ein Regler
  Fill 👁          [PaintControl], Auto = Datenfarbe      bar · point · slice
  Line 👁          Width · Style / Paint                 line
  Area 👁          [PaintControl], Auge anfangs aus      line
  Border 👁        Width · Style / Paint                 bar · point · slice
  Effect 👁        Type [Shadow | Glow] / Zeilen der Variante
                  Shadow: Offset / Blur / Color; Glow: Blur
  Labels 👁        Placement / Font · Size / Color
                  / Format* / Decimals · Notation* / Prefix · Suffix*
                  Zahlen nicht bei slice: Kreislabels zeigen den Namen

● X axis 👁, Y axis 👁        createAxisSectionForm('x' | 'y'), nur kartesisch
  Title 👁         Text / Alignment · Wrap / Font · Size / Color
  Labels 👁        Rotation · Tick count / Font · Size / Color
                  / Format* / Decimals · Notation* / Prefix · Suffix* / Date format*
                  createAxisLabelsGroupForm; Zahlen nur bei einer Zahl, Date
                  format nur bei einem Datum; Tick count gedämpft bei Kategorien
  Line 👁          Width · Style / Paint                 Width bis 4 px
  Gridlines 👁     Width · Style / Paint                 Width bis 4 px
  Range*          Min · Max                             nur bei einer Zahl

● Legend 👁                  nur bei colorMode 'categorical'
  Layout          Anchor / Padding · Gap                Gap bis 40 px
  Corner radius   ein Regler
  Material ◐      Fill / Blur / Grain · Grain size
  Border ◐ 👁      Width · Style / Paint
  Shadows ◐ ＋     Einträge [◰ Drop · 12 px] −
  Text            Font · Size / Color
  Items           Symbol · Size                         Symbol eine Auswahl (Auto)

● Color scale 👁             nur bei colorMode 'continuous'
  Layout          Anchor / Length · Thickness
  Corner radius   ein Regler                            des Balkens
  Border 👁        Width · Style / Paint                 des Balkens
  Title 👁         wie X axis › Title
  Labels 👁        createAxisLabelsGroupForm('color')
  Ticks 👁         Width · Style / Paint                 Width bis 4 px

● Tooltip 👁
  Layout          Padding · Gap                         Gap bis 24 px
  Corner radius   ein Regler
  Material ◐      Fill / Blur / Grain · Grain size
  Border ◐ 👁      Width · Style / Paint
  Shadows ◐ ＋     Einträge [◰ Drop · 12 px] −
  Text            Font · Size / Color
  Number format   Format / Decimals · Notation / Prefix · Suffix
```

**Card**, Reihenfolge der Sections: Container · Title · Value.

```text
● Value                     VALUE_SECTION_FORM, kein Auge
  Alignment       [waagerecht] · [senkrecht]            nur Icons, für Wert und Caption
  Text            Font · Size / Color                   Size 16–96 px
  Number format   Format / Decimals · Notation / Prefix · Suffix
  Caption 👁       Text / Font · Size / Color            bricht immer um
```

- **Color** ist eine Group (`marks.color`, `DataColor`). Ihre drei
  Teile (`single`, `palette`, `scale`) füllen je ganze Zeilen, `when`
  liest `colorMode`. Es steht immer genau einer da.
- **Shape** sind vier Einträge (`barShape`, `lineShape`, `pointShape`,
  `sliceShape`), jeder mit `when` nach `MARK_KEYS`.
- **Eine Liste für alle Marks:** Color · Shape · Fill · Line · Area ·
  Border · Effect · Labels. Jede Mark sieht nur ihre Groups.

### 6.8 Was wegfällt

| Heute                                                                                                                                  | Neu                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `ObjectFormatPanel`                                                                                                                    | `InspectorPanel` mit den Tabs `VisualSetup` und `VisualFormat`                               |
| `ObjectFormatElementEntry`                                                                                                             | `SectionForm`                                                                                |
| alle Element-Komponenten (`LegendElement`, `AxisElement`, `ColorScaleElement`, `MarksElement`, `ContainerElement`, `CardValueElement`) | `SectionForm` als Daten, gezeichnet von `Section`                                            |
| alle Groups als Komponenten (`StrokeGroup`, `BorderGroup`, `TextStyleGroup`, …)                                                        | `GroupForm` als Daten, gezeichnet von `Group`                                                |
| `Editor`, `PaintEditor`, `EffectEditor`, Popover-Variante `'editor'`                                                                   | `Popover` (`details`), Inhalt aus der `GroupForm`                                            |
| `PaintRow`, `EffectRow`, `DateFormatRow`, `Row label="…"` (Label links)                                                                | eine `Row`, Labels über den Feldern                                                          |
| `getVisibility`, `FormatVisibility` an Aufrufen                                                                                        | `eye` in der Form                                                                            |
| `groups` (kleine Elemente als Groups ihres Elternteils)                                                                                | Section-Test                                                                                 |
| `ChartFormatElement`, `CardFormatElement`, `ContainerFormatElement`, `ObjectFormatElement`                                             | `SectionKey<V>`                                                                              |
| `ObjectPanelProps`, `ChartFormatProps`                                                                                                 | `Section` zeichnet die Form                                                                  |
| `getObjectFormatElementOptions`, `getObjectParentFormatElement`, `resolveObjectFormatElement`                                          | `sections` im Bauplan                                                                        |
| `revealedGroup`, `data-format-group`, `FormatTarget`                                                                                   | entfallen                                                                                    |
| `isShown`                                                                                                                              | `when` (liest nur das Setup, verbirgt ganze Zeilen)                                          |
| Felder erscheinen oder werden breit je nach Option                                                                                     | Felder bleiben, gedämpft über `enabled`                                                      |
| `NumberFormat.currency`                                                                                                                | die Währung ist `type` (`'EUR'`)                                                             |
| `ColorGroup`                                                                                                                           | Control-Art `color` (`ColorControl`) in anderen Groups                                       |
| Präfix/Suffix im eigenen Popover                                                                                                       | Zeile Prefix · Suffix                                                                        |
| Größe der Farbskala als B × H mit Umrechnung (`colorScaleSize`)                                                                        | Length · Thickness, ohne Umrechnung                                                          |
| kombinierte Auswahl für Gewicht und Stil (`TextFace`, `toFontFaceKey`)                                                                 | ein Wert `fontFace` (Stück 11)                                                               |
| `EncodingsGroup`                                                                                                                       | Zeilen mit `FieldControl`                                                                    |
| `GradientStopsGroup` mit einer Zeile je Stopp (Position, Farbe, Deckkraft, −)                                                          | Balken für die Position, darunter nur die Farbe des gewählten Stopps                         |
| Options-Dateien in `shared/ui` (`alignmentOptions`, `fontFaceOptions`, `effectKindOptions`, `positionOptions`)                         | neben ihrem Typ, im Control oder in der Form                                                 |
| `SOLID_PAINT_OPTIONS`, `toSolidPaintPart`, `paintParts`                                                                                | der Typ entscheidet (`Color` oder `Paint`)                                                   |
| Titel als Group im Container                                                                                                           | Section `title`                                                                              |
| Auswahlliste im Panel-Kopf, „Chart format“/„Card format“                                                                               | Teile als Icon-Reihe, kein Panel-Kopf                                                        |
| Überschriften in Großbuchstaben (O20), `is-subgroup`                                                                                   | drei Schriftstufen, normale Schreibweise                                                     |
| Zeilen mit drei Controls (`has-lead`), halbe Zeilen                                                                                    | Paar oder breit                                                                              |
| ⚙ in der Icon-Spalte, 24 px Icon-Spalte, 12 px Innenrand                                                                               | Popover über das Feld, 20 px, 8 px                                                           |
| Editor-Zustand direkt in Visual-Komponenten                                                                                            | `onUpdate`, `VisualContext`                                                                  |
| `LayoutGroup` für alles mit Maßen (Container, Legende, Tooltip, Farbskala, „Layout“ in den Labels mit Tick count und Rotation)         | Group „Layout“ nur für die Box einer Section; Tick count und Rotation in Labels              |
| `MARK_GROUP_ORDER`, `chartTypeMarkGroups`                                                                                              | eine Liste in `MARKS_SECTION_FORM`, jede Group mit `when` nach `MARK_KEYS`                   |
| Props `dateAxis`, `defaultTitle`, `group="xAxisLabels"` an Aufrufen                                                                    | `createAxisLabelsGroupForm(channel)`; Standardtitel als Platzhalter aus dem aufgelösten Wert |
| Group „Points“ mit Auge an der Linie                                                                                                   | Points (Auto · Show · Hide) in der Group Shape                                               |
| Size oder Min/Max beim Scatter je nach Feld ausgetauscht                                                                               | Size bleibt (gedämpft mit Größenfeld), Min · Max nur mit Größenfeld                          |

## 7. Stück 6: Canvas

### 7.1 Aufbau

```text
CanvasPanel                 editor/      the page, with no title row
└─ DashboardGrid            editor/      grid, drag preview, empty click
   └─ GridItem              editor/      place in the grid, activate, keys
      ├─ VisualView         visuals/     what viewers see
      │  ├─ VisualTitle     visuals/     editable only with onChange
      │  └─ Content         per kind
      ├─ FieldDropOverlay   visuals/     one drop box per field slot
      └─ (active) VisualHandles                editor/
VisualMenu                  editor/      ⋯ next to the active visual, and its menu
FieldDragOverlay            editor/      the FieldChip under the pointer
```

- `VisualView` zeichnet nur und kennt weder Aktivierung noch Griffe. Sie
  dient später unverändert für eine Ansicht ohne Bearbeitung und für den
  Bild-Export.
- Bearbeiten liegt in `editor/`.
- Die Page hat keine Titelzeile, Visuals reichen bis ganz oben. Der
  Name des Dashboards steht in der `EditorToolbar` (10.6).
- Die Page füllt den Raum zwischen den Panels, ohne Rahmen, Rundung und
  Schatten, auch ohne inneren. Von den Panels trennen sie nur ihr Farbton
  und deren Linie; Kante und Schatten kommen erst mit einer festen
  Seitengröße.
- Eine leere Page zeigt einen Hinweis mit beschriftetem Knopf zum Anlegen.
- `FieldChip` (in `datasets/`) ist eine Komponente für die Feldliste
  und für `FieldDragOverlay`.

### 7.2 Platz im Raster

```ts
// visuals/place.ts
const DASHBOARD_GRID = { columns: 60, rowHeight: 8 } // was 24 × 16 px
findFreePlace(visuals: Visual[], size: Size): Place
movePlace(place: Place, delta: Position): Place
resizePlace(place: Place, delta: Position, edges: ResizeEdges,
  minSize: Size): Place
getPlaceBounds(place: Place, minSize: Size): PlaceBounds
findNeighborVisualId(visuals: Visual[], id: string): string | null
```

Die Rechnungen liegen in `visuals/`, weil `createVisual` und
`copyVisual` sie brauchen.

- **Feiner als heute:** Bei einer Page von 870 px ist ein Schritt rund
  15 px breit (heute 36) und 8 px hoch (heute 24). 60 Spalten lassen sich
  durch 2, 3, 4, 5 und 6 teilen, auch für fünf gleich breite Cards. Ein
  Raster bleibt es: Kanten treffen sich, und die Breite folgt der Page.
- **Der Abstand steckt nicht im Raster:** Das CSS-Grid hat kein `gap`.
  Jedes `GridItem` hält auf jeder Seite die Hälfte von
  `page.spacing.gap` ein, das Raster gleicht sie am Rand mit negativem
  `margin` aus; `page.spacing.padding` gilt damit genau. Ein größerer
  Abstand macht Visuals nicht höher als ihren Platz und das Raster nicht
  breiter als die Page.
- **Größen im Bauplan** (Breite × Höhe) wachsen mit, Spalten mal 2,5 und
  Zeilen mal 3. Beim Abstand von 8 px bleiben sie auf den Pixel gleich:

  | Art   | `defaultSize`     | `minSize`        |
  | ----- | ----------------- | ---------------- |
  | Chart | 30 × 42 (12 × 14) | 15 × 30 (6 × 10) |
  | Card  | 15 × 16           | 10 × 15 (4 × 5)  |

### 7.3 Inhalt

```ts
type VisualContentProps<V extends AnyVisual> = {
  visual: V
  onSelectData: (selection: DataSelection | null) => void
}

// visuals/: read-only environment, provided by editor/
const VisualContext = createContext<{
  datasets: Dataset[]; style: ResolvedStyle; selection: DataSelection | null
}>(…)
```

### 7.4 Feld-Slots

```ts
type FieldSlot<V extends AnyVisual> = {
  key: string // e.g. 'x', 'color'; card: 'field'
  label: string
  fieldName: string | null // the field it holds now
  fit: (field: DataField) => 'recommended' | 'supported' | 'invalid'
  settings: (keyof V['data'])[] // shown under the slot, e.g. ['aggregation']
}
```

Feld-Slots sind auf der Datenseite, was Sections auf der Optikseite
sind:

```text
appearance  → sections     → Format tab (one Section each)
data        → field slots  → Setup tab (one FieldControl each)
                             and canvas (one drop box each)
```

Setup-Tab und Canvas lesen dieselbe Liste und setzen über dieselbe
Funktion (`setField`).

- `getFieldSlots(visual, data)` bekommt die aufgelösten Daten (`D`),
  denn `settings` hängen vom Feldtyp ab: Time grain nur bei einem
  Datum, Aggregation nur, wenn mehr als `count` geht. Der Aufrufer löst
  einmal auf, für Slots und Panel.
- `fit` prüft nur die Rollen, `setField` ändert nur `encoding` (beim
  Entfernen fällt der Schlüssel weg). Den Datensatz kennen beide nicht
  (10.3, 18).

### 7.5 Ziehen

```ts
type DragPayload =
  | { kind: 'field'; field: DataField }
  | { kind: 'place'; id: string; mode: 'move' | ResizeDirection }
```

- Feld ablegen: `setField` liefert einen Patch, dann `activeVisual/set`
  und `visual/update`.
- Verschieben und Größe: Vorschau lokal im Raster, beim Loslassen ein
  `visual/update`.
- **Ohne Griff:** Ein Visual lässt sich überall anfassen. Ab 5 px Bewegung
  ist es Ziehen, darunter ein Klick (`MouseSensor` mit `distance: 5`).
  Nach dem Ziehen kommt kein Klick im Chart an. Ausnahmen:
  - Kanten und Ecken des aktiven Visuals ändern die Größe; die Ecken sind
    kleine Quadrate mitten auf dem Rahmen. Der Rahmen hat immer gerade
    Ecken, auch um ein gerundetes Visual: Er zeigt dessen Platz.
  - Ein Textfeld markiert Text.
  - Beim Scatter gehört die ganze Zeichenfläche von ECharts dem Chart,
    samt Achsenbeschriftung: Dort wählt Ziehen einen Bereich. Verschieben
    geht über Titel, Achsentitel, Legende, Farbskala und Innenrand. Das
    ergibt sich von selbst: ECharts ruft dort bei `mousedown`
    `preventDefault` auf, und der `MouseSensor` überspringt solche
    Ereignisse. Der `PointerSensor` käme mit `pointerdown` davor.
- Rechtsklick und Ctrl-Klick beginnen weder Ziehen noch Bereichsauswahl.
- Am oberen und unteren Rand scrollt die Page beim Ziehen mit.
- Wer ein inaktives Visual zieht, aktiviert es dabei.
- **Mauszeiger der Griffe:** beide Richtungen, an der Grenze nur die
  mögliche, auch an Ecken und beim Ziehen (`getResizeCursor`, 10.6).

### 7.6 Verhalten

Klick oder Fokus aktiviert, Klick auf leere Fläche deaktiviert.
Pfeiltasten verschieben, Shift + Pfeiltasten ändern die Größe. Escape
leert zuerst die Datenauswahl, dann die Aktivierung. Ein neues Visual
scrollt ins Bild; beim Öffnen eines Dashboards springt nichts (#27, #28).

- **⋯-Knopf** (`VisualMenu`): steht außerhalb des aktiven Visuals über der
  oberen rechten Ecke. Ist dort im sichtbaren Teil der Page kein Platz,
  steht er darunter, sonst innen unten rechts. Er verschwindet beim
  Ziehen, bei Größenänderung und beim Bearbeiten des Titels.
- **Rechtsklick** auf ein Visual aktiviert es und öffnet dasselbe Menü am
  Zeiger; in Textfeldern bleibt das Menü des Browsers.
- **Das Menü** zeigt Befehle: Icon, Label und Kürzel kommen aus
  `EditorCommand`. Vorerst nur Duplicate und Delete.
- **Fokus:** Nach Delete liegt er auf dem Nachbarn, nach Duplicate auf der
  Kopie, auch wenn der Befehl aus dem Menü kam. Beide Kürzel gelten nur mit
  Fokus im Canvas (`CommandScope`) und einmal je Tastendruck: Eine
  gehaltene Taste liefe sonst beim Nachbarn weiter. Schließt sich das Menü
  ohne Aktion per Escape, geht der Fokus zum Visual zurück. Tab lässt den
  ⋯-Knopf aus, per Tastatur gibt es die Kürzel.
- **Titel bearbeiten:** Ein Klick auf den Titel des aktiven Visuals genügt;
  der erste Klick auf ein inaktives aktiviert es nur. Der Name in der
  Toolbar braucht immer nur einen Klick. Gleiche Schrift, gleiche Stelle,
  nichts springt: Beim Hovern und beim Bearbeiten steht derselbe Rahmen um
  das Feld, der Hintergrund bleibt durchsichtig.
- **Farbe:** Was zum Bearbeiten gehört, ist in jedem Stil blau
  (`--color-selection`, 11.9): die Markierung des aktiven Visuals, der
  Rahmen beim Bearbeiten von Titel und Name, die Griffe. Unter dem
  Mauszeiger trägt ein Visual denselben Rahmen mit 35 %. Der Akzent des
  Stils bleibt für Inhalt, auch für die Bereichsauswahl im Scatter.

### 7.7 Was wegfällt

| Heute                                                                                                                                        | Neu                                                     |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `ObjectFrame`                                                                                                                                | `VisualView`, `GridItem`, `VisualHandles`, `VisualMenu` |
| Format-Klick: Hover- und Fokusrahmen, Label am Mauszeiger, `formatRegionLabels`, `dataActionElements`, `useIsFormatKeyHeld`, `isFormatClick` | entfällt                                                |
| `elementRect.ts`, `measureFocusRects`, `createFormatHintFromEvent`, `getElementRect`, `data-format-element`, `ElementRect`                   | entfällt                                                |
| `onFormatHint`, `onFormatFocus`, `formattedElement`                                                                                          | entfällt                                                |
| `ObjectContentProps`                                                                                                                         | `VisualContentProps` + `VisualContext`                  |
| `ObjectTitle`                                                                                                                                | `VisualTitle`                                           |
| `ObjectPlace`, `ContainerPlace`, `ObjectPosition`, `GridDelta`                                                                               | `Place`, `Position`                                     |
| `chartLayout.ts`, `CHART_GRID`                                                                                                               | `visuals/place.ts`, `DASHBOARD_GRID`                    |
| `ChartGrid.tsx` (exportiert `ObjectGrid`)                                                                                                    | `DashboardGrid`                                         |
| `ObjectDropOverlay`, `ObjectDropSlot`, `ObjectDropTarget`                                                                                    | `FieldDropOverlay`, `FieldSlot`, `DropTarget`           |
| `getDropSlots`/`dropField`, `setEncodingField`, `getSemanticCompatibility`, `getCompatibleFields`, `CompatibilityLevel`                      | `getFieldSlots`, `setField`, `fit`                      |
| `chartDropSlots.ts`, `cardDropSlots.ts`                                                                                                      | je Art eine Datei für die Feld-Slots                    |
| `DragPreviewOverlay` mit nachgebautem Chip, `DraggableFieldChip`                                                                             | `FieldDragOverlay`, `FieldChip`                         |
| `object-layout`, `ObjectLayoutMode`                                                                                                          | `place`, `PlaceMode`                                    |
| Befehle `object.duplicate`, `object.delete`                                                                                                  | `visual.duplicate`, `visual.delete`                     |
| CSS `chart-item`, `chart-grid`, `chart-layout-handle`, `--chart-canvas-inset`                                                                | `visual-…`, `dashboard-grid`, `--visual-padding`        |

## 8. Stück 7: Chart

### 8.1 Daten

```ts
type ChartData = {
  datasetId: string | null // the dataset it reads
  encoding: { x?: string; y?: string; color?: string; size?: string }
  aggregation: Aggregation
  colorAggregation: Aggregation // when the color field is a measure
  timeGrain: TimeGrain | null // null = from the date range
  sort: { by: 'value' | 'category'; direction: SortDirection }
  limit: { from: 'top' | 'bottom'; count: number } | null // null = all
}
```

- Ein Farbkanal: `series` geht in `color` auf. Der Feldtyp entscheidet
  zwischen Kategorie und Skala (Vega-Lite). Die Backend-Abfrage behält
  `series` und `color`; welches gefüllt wird, folgt aus dem Feldtyp.
- `kind` nur für verschiedene Formen, daher `limit.from`.

### 8.2 Charttypen

```ts
type ChartTypeDefinition = VisualTypeDefinition & {
  coordinates: ChartCoordinates // 'cartesian' | 'radial'
  dataMode: ChartDataMode // 'aggregated' | 'points'
  mark: ChartMark // 'bar' | 'line' | 'point' | 'slice'
  hasHole: boolean
  encodings: EncodingDefinition[] // become the field slots
  dataLabelPlacements: DataLabelPlacement[] // first = default
  dataLabelsOnCreate: boolean // pie, donut: true; others: false
  tooltipTrigger: TooltipTrigger // 'item' | 'axis'
}
```

- `dataLabelsOnCreate`: Ein neuer Kreis zeigt seine Anteile als Labels
  (wie Power BI), alle anderen Typen nicht. Nur beim Anlegen gelesen
  (`createAppearance`, 2.2); beim Typwechsel bleibt alles (8.4).

- Erlaubte Aggregationen folgen aus `dataMode` (`aggregated`: alle,
  `points`: keine).
- **Die Slots heißen wie die Sections im Format-Tab** (Stück 11):
  kartesisch X axis · Y axis · Color, bei Scatter dazu Size; Kreis
  Category · Value, ohne Color (die Kategorie färbt). Heute heißen sie
  beim Bar-Chart Category · Value · Series · Color.
- **Color nimmt, was heute geht:** Bar eine Dimension (empfohlen) oder
  eine Kennzahl (Skala); Line nur eine Dimension (Skala für Line: #69);
  Scatter eine Dimension, eine Kennzahl oder ein Datum (Skala, 8.3).
- Prüfung (ESLint): kein Vergleich mit Charttyp-Namen im Code; die
  ECharts-Ausgabe `type: 'bar'` ist erlaubt.

### 8.3 Daten auflösen

```ts
type ResolvedChartData = {
  type: ChartTypeDefinition
  fields: Partial<Record<EncodingKey, DataField>> // only the type's encodings
  valueField: DataField | undefined
  aggregation: Aggregation | null // null for points
  aggregations: Aggregation[] // getAggregations(valueField); empty for points
  colorMode: ColorMode // 'constant' | 'categorical' | 'continuous'
  colorAggregation: Aggregation | null
  timeGrain: TimeGrain | null
  order: { sort: ChartData['sort']; limit: ChartData['limit'] } | null
  missing: EncodingDefinition[]
}

// reads only type and data, so a Chart fits as it is (like AnyVisual);
// the chart's resolveData in its blueprint (4.1)
function resolveChartData(
  chart: { type: ChartType; data: ChartData },
  fields: DataField[],
): ResolvedChartData
```

- `ChartData` ist die Einstellung, `ResolvedChartData` das, was daraus
  gerade gilt (wie `StyleRecipe` und `ResolvedStyle`). Abfrage,
  ECharts, Standardtitel und Panel-Hinweise lesen nur das Aufgelöste.
- **Eine Regel für Aggregationen** (Stück 11): `getAggregations(field)`
  in `queries/aggregations.ts` (Kennzahl: alle, sonst nur `count`).
  `resolveChartData` und `resolveCardData` rufen sie; heute steht sie
  doppelt (`isCountOnly`, `getCardAggregations`). Das Ergebnis steht als
  `aggregations` im Aufgelösten; `AGGREGATION_CONTROL_FORM` liest es
  dort über einen strukturellen Kontext und kennt den Vertrag nicht.
- **`colorAggregation` hat feste Optionen**
  (`MEASURE_AGGREGATION_CONTROL_FORM`, `queries/aggregations.ts`): Es
  steht nur bei `continuous` und `aggregated` unter Color, und dann ist
  jede Aggregation erlaubt.
- **`colorMode`:** `continuous`, wenn das Farbfeld eine Kennzahl ist
  oder ein Datum bei `dataMode: 'points'`; `constant` ohne Farbfeld;
  sonst `categorical`. Radiale Charts sind immer `categorical`.

### 8.4 Optik

```ts
type ChartAppearance = {
  marks: MarksAppearance
  xAxis: AxisAppearance
  yAxis: AxisAppearance
  legend: LegendAppearance
  colorScale: ColorScaleAppearance
  tooltip: TooltipAppearance
}

type MarksAppearance = {
  color: DataColor
  fill: Fill // bar · slice · point
  border: Stroke // bar · slice · point
  line: Stroke // line
  area: Fill // line
  effect: MarkEffect
  barShape: { width: number; borderRadius: number }
  pointShape: {
    symbol: ChartSymbol // 'circle' | 'rect' | 'triangle' | 'diamond'
    size: number
    sizeRange: { min: number; max: number }
  }
  lineShape: { curve: LineCurve; points: boolean | null } // LineCurve: 'straight' | 'smooth'
  // points null: only while there are few enough (stays null, 11.5)
  sliceShape: { innerRadius: number } // read only with hasHole
  labels: DataLabels
}

type DataColor = {
  single: Color // hex null = first palette color
  palette: string[] | null // one hex per category; null = the style's
  scale: { stops: GradientStop[]; min: number | null; max: number | null }
}

type DataLabels = {
  visible: boolean
  placement: DataLabelPlacement | null // 'top' | 'right' | 'inside'; null = type default
  textStyle: TextStyle
  numberFormat: NumberFormat
}

type AxisAppearance = {
  visible: boolean
  title: Title
  labels: AxisLabels
  line: Stroke
  gridLines: Stroke
  range: { min: number | null; max: number | null }
}

type AxisLabels = {
  // both axes and the color scale
  visible: boolean
  textStyle: TextStyle
  numberFormat: NumberFormat
  dateFormat: DateFormat
  rotation: number
  tickCount: number | null
}

type LegendAppearance = Surface & {
  visible: boolean
  anchor: Anchor | null // null = type decides
  spacing: Spacing
  textStyle: TextStyle
  items: {
    symbol: LegendSymbol | null // ChartSymbol | 'line'; null = from the marks
    size: number
  }
  // too many entries: the legend scrolls by itself; a hidden entry takes
  // the style's inactive color (Stück 11)
}

type ColorScaleAppearance = {
  visible: boolean
  anchor: Anchor | null
  size: { length: number; thickness: number }
  shape: Shape
  border: Stroke
  title: Title
  labels: AxisLabels
  ticks: Stroke
}

type TooltipAppearance = Surface & {
  visible: boolean
  spacing: Spacing
  textStyle: TextStyle
  numberFormat: NumberFormat
}
```

Container und Title fehlen in `ChartAppearance` mit Absicht: Sie liegen
in `VisualBase`, Chart und Card teilen sie; ihre Sections kommen in
Slice 11. Die Symbole (`ChartSymbol`, `CHART_SYMBOL_OPTIONS`) liegen in
`charts/appearance/symbol.ts`, denn Punkte und Legende teilen sie; die
Legende hängt so nicht von den Marks ab. `'line'` gibt es nur in der
Legende, z. B. bei einem Line-Chart.

| `mark`  | liest                                                           |
| ------- | --------------------------------------------------------------- |
| `bar`   | color, fill, border, effect, barShape, labels                   |
| `line`  | color, line, area, effect, lineShape, labels                    |
| `point` | color, fill, border, effect, pointShape, labels                 |
| `slice` | color, fill, border, effect, sliceShape (mit `hasHole`), labels |

Jeder Baustein wird ganz gelesen oder gar nicht. Beim Typwechsel bleibt
alles gespeichert. Im Code ist die Tabelle die Konstante `MARK_KEYS`
(`Record<ChartMark, (keyof MarksAppearance)[]>`). Jede Group
in `MARKS_SECTION_FORM` hat `when`: Sie erscheint nur, wenn `mark` ihren
Schlüssel liest (`BAR_SHAPE_GROUP_FORM`, `LINE_SHAPE_GROUP_FORM` usw.).

### 8.5 Zeichnen

```tsx
function ChartContent({ visual: chart, onSelectData }) {
  const { datasets, selection, style } = use(VisualContext)
  const dataset = datasets.find(({ id }) => id === chart.data.datasetId)
  const data = useMemo(() => resolveChartData(chart, dataset?.fields ?? []))
  const appearance = useMemo(() => resolveChartAppearance(chart, data, style))
  const result = useChartResult(dataset, data, selection) // stable object
  const { option, legend, tooltip } = useMemo(() =>
    createEChartOption({
      data,
      appearance,
      result,
      selection,
      style,
      animate, // off while the system reduces motion
      visualId: chart.id, // source of a selection
      hiddenNames, // legend entries switched off
    }),
  )
  return (
    <div className="chart-content">
      {renderAxisTitle('y')}
      <EChart
        option={option}
        brush={brush} // { coordRange } | null, only with dataMode 'points'
        emphasis={emphasis} // legend entry under the pointer
        isLoading={result.isLoading}
        renderTooltip={renderTooltip} // tooltip(params) in ChartTooltip
        onItemClick={selectFromEvent} // raw ECharts events …
        onBrushEnd={selectFromBrush}
        onBackgroundClick={() => onSelectData(null)}
      />
      {renderAxisTitle('x')}
      <ChartLegend entries={legend} appearance={appearance.legend} />
      <ChartColorScale
        appearance={appearance.colorScale}
        data={data}
        result={result}
      />
    </div>
  )
}
```

1. **Auflösen:** `resolveChartData` und `resolveChartAppearance`
   (macht jedes `null` aus Typ und Stil zu einem Wert; das Panel zeigt
   damit, was Auto gerade heißt, 6.6).
2. **Abfragen:** ein Hook für alle Abfragen, Eingabe ist
   `ResolvedChartData`.
3. **Option bauen:** reine Funktionen, je Section eine. Den Datenteil
   der Option (`PlotOption`: Serien, Achsen, Farbskala) baut `createPlot`;
   es wählt nach `dataMode` und `coordinates` zwischen
   `createAggregatedCartesianPlot` (Bar, Line),
   `createAggregatedRadialPlot` (Pie, Donut) und
   `createPointsCartesianPlot` (Scatter). Innerhalb entscheidet `mark`.
4. **Zeichnen:** `EChart` ist eine dünne Hülle um ECharts und meldet
   rohe Ereignisse. `ChartContent` macht daraus mit
   `createSelectionFromEvent` eine Datenauswahl (gleiche Auswahl
   noch einmal: `null`) und meldet sie über `onSelectData`. Fehlen
   Felder oder scheitert die Abfrage, zeichnet `ChartContent` statt
   `EChart` einen leeren Zustand („Drop a field on X and Y“) oder den
   Fehler („Chart unavailable“).

- **Tooltip:** Der Formatter gibt einen DOM-Knoten zurück. Darin
  zeichnet eine React-Root je Chart mit `flushSync` die Fläche
  (`SurfaceLayers`) und die Zeilen, bevor ECharts den Knoten misst. Die
  Root entsteht und vergeht mit der ECharts-Instanz (`unmount()` in
  `queueMicrotask`). Die Option zeichnet keine eigene Fläche:
  `padding: 0`, `borderWidth: 0`, `backgroundColor: 'transparent'`,
  kein Schatten. `EChart` setzt den Formatter selbst, `ChartContent`
  gibt mit `renderTooltip` nur den Inhalt. Nach `setOption` frischt
  ECharts einen offenen Tooltip erst in einem Timeout auf, also ruft
  kein Effekt den Formatter synchron.
- **Labels außen am Pie:** Sichtbar und außen heißt `position: 'outer'`
  (nur damit greift `alignTo`), `alignTo: 'labelLine'`,
  `labelLayout: { hideOverlap: true }` und `minShowLabelAngle: 6`. Die
  Linien zu den Labels
  sind kurz (`labelLine: { length: 6, length2: 6 }`): Mit den
  Standardlängen schiebt `alignTo` alle Labels so weit nach außen, dass bei
  240 × 180 nur „…“ bleibt.
- **Größe des Pie:** Er füllt 90 % seines Platzes. Labels außen halten
  links und rechts feste Ränder frei (bei 12 px Schrift 39 px), oben und
  unten nichts. Blieben dem Pie dadurch weniger als 100 px, blendet eine
  `media`-Regel von ECharts die Labels samt Rändern aus.
- **Titel im Chart:** Achsentitel und der Titel der Farbskala sind HTML
  (`charts/appearance/PartTitle.tsx`), ECharts zeichnet keine `name`.
  Alle Titel übersetzen `Title` mit `getTitleCss` (`shared/blocks/title.ts`)
  nach CSS: ohne `wrap` eine Zeile mit „…“, mit `wrap` umbrochen, auch
  in langen Wörtern. Senkrecht liest man von unten nach oben, `start` ist
  unten. Ein leerer Text, `visible: false` oder eine ausgeblendete Achse
  zeichnet keinen Titel; radiale Charts haben keine Achsentitel.
- **Raster des Charts:** Die Achsentitel haben eigene Bereiche neben dem
  Plot, Legende und Farbskala stehen außen:
  `'. . top .' 'left y-axis plot right' '. . x-axis .' '. . bottom .'`.
  Ein umgebrochener Titel schiebt so den Plot, statt über die Labels zu
  laufen. `BASE_GRID` hält nur noch Platz für die Labels; Achsentitel,
  Legende und Farbskala richten sich mit `getPlotInsets` am Plot aus.
  Oben sind das 12 px; stehen Datenlabels über den Marks, kommt ihre
  Schriftgröße dazu, denn ein Balken kann bis ans Ende der Achse reichen.

Die Option-Funktionen liegen in `charts/echarts/`, eine je Baustein
oder Section und unabhängig vom Charttyp (`createFillOption`,
`createAxesOptions`). Was von `dataMode`, `coordinates` oder `mark`
abhängt oder Serien baut, liegt in `charts/echarts/plot/` und ruft die
flachen Funktionen auf. In `appearance/<section>/` liegen nur Modell,
Form und eigene React-Teile mit ihren Helfern (`ChartLegend`,
`ChartColorScale` mit `getColorScaleRange` und `getColorScaleTicks`).

### 8.6 Was wegfällt

| Heute                                                                                                                                                                                | Neu                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `encoding.series`                                                                                                                                                                    | `encoding.color` mit Kategoriefeld                                                          |
| `isCountOnly`, `getCardAggregations` (dieselbe Regel zweimal)                                                                                                                        | `getAggregations` in `queries/aggregations.ts`                                              |
| `limit.kind`                                                                                                                                                                         | `limit.from`                                                                                |
| `ChartDefinition.type`, `defaultAggregation`, `supportedAggregations`                                                                                                                | entfallen                                                                                   |
| 8 Abfragen nach Typnamen, `isPointsChartType`, `isRadialChartType`                                                                                                                   | `mark`, `hasHole`, `dataMode`, `coordinates`                                                |
| `getEffectiveAggregation`, `getValueField`, `isCountOnly`, `getEffectiveTimeGrain`, `getEffectiveCategoryOrder`, `getColorEncodingMode`, `hasAggregatedColor`, `getMissingEncodings` | `resolveChartData` (Tests ziehen um, Fälle bleiben)                                         |
| `ChartCategoryOrder`                                                                                                                                                                 | `order`                                                                                     |
| `bar`, `line`, `pie`, `scatter` als Optik je Typ in jedem Chart                                                                                                                      | `marks`                                                                                     |
| `dataColor`, `DataPalette` (`kind: 'palette'`), `DataColorScale`                                                                                                                     | `marks.color` (`single`, `palette`, `scale`)                                                |
| `ChartInteractionSpec`, `interaction`                                                                                                                                                | Tooltip: `visible`, `numberFormat`; `delay` entfällt (Idee)                                 |
| `smooth: boolean`, `LineCurve` nur im Panel                                                                                                                                          | `lineShape.curve: LineCurve` im Modell, ohne Umrechnung; weitere Arten kommen als Wert dazu |
| `dataLabels` als eigener Schlüssel, `position`                                                                                                                                       | `marks.labels`, `placement`                                                                 |
| `min`/`max` direkt in der Achse                                                                                                                                                      | `range`                                                                                     |
| `AxisLabelsAppearance` mit `valueType`, `ColorScaleLabelsAppearance`                                                                                                                 | `AxisLabels`; `valueType` aus dem Feld                                                      |
| `colorScale.bar`, `colorScale.position`                                                                                                                                              | flach: `size`, `shape`, `border`, `anchor`                                                  |
| `legend.layout`, `legend.position`, `itemWidth`, `itemHeight: 14`                                                                                                                    | `spacing`, `anchor`, `items` (feste Höhe als Konstante)                                     |
| `tooltip.layout`                                                                                                                                                                     | `spacing`                                                                                   |
| `symbol` mit `'auto'`, `LinePoints`                                                                                                                                                  | `null` für Auto, `points: boolean \| null`                                                  |
| `overflow`, `inactiveColor` der Legende                                                                                                                                              | entfallen: scrollt von selbst, Farbe aus dem Stil                                           |
| `ScatterSizeRange`                                                                                                                                                                   | in `pointShape`                                                                             |
| `createDefaultChartSpec(type, style)` mit Typabfragen                                                                                                                                | `defaultAppearance`, `resolveChartAppearance`                                               |
| `EChartCanvas` (abfragen, rechnen, zeichnen, Format-Klick)                                                                                                                           | vier Schritte                                                                               |
| `ChartItem.tsx`, `ChartContentContext` mit `spec`, `chartContentBuilders` nach Typnamen                                                                                              | `ChartContent.tsx`, Eingaben `data`/`appearance`/`result`, Auswahl nach Eigenschaften       |

## 9. Stück 8: Card

### 9.1 Modell

```ts
type CardType = 'singleValue'

type CardData = {
  datasetId: string | null // the dataset it reads
  field: string | null // null = count rows
  aggregation: Aggregation
}

type CardAppearance = {
  value: CardValue // the only section
}

type CardValue = {
  alignment: Alignment // of the value and its caption
  verticalAlignment: Alignment // start = top; the title does not move
  textStyle: TextStyle
  numberFormat: NumberFormat
  caption: CardCaption // the line below the value, a group of the section Value
}

type CardCaption = Pick<Title, 'text' | 'textStyle' | 'visible'>
```

- Teile im Panel: Container, Title, Value (6.7).
- **Caption** ist die Zeile unter dem Wert und sagt, was die Zahl ist. Sie
  ist ein `Title`: eigener Text, oder `null` für den Standard aus den
  Daten. `TITLE_GROUP_FORM` und `getTitleCss` gelten auch hier; einen
  eigenen Typ, eine eigene Form und eine Wahl zwischen Modi gibt es nicht.
- **Eine aktive Auswahl steht immer davor**, auch vor eigenem Text: Sonst
  wäre die Zahl gefiltert, ohne dass man es sieht. Die Reihenfolge ist
  die des Tooltips; ein Bereich heißt nur „Filtered“.

  | `caption.text`      | ohne Auswahl      | mit Auswahl                 |
  | ------------------- | ----------------- | --------------------------- |
  | `null`              | Sum of revenue    | Germany · Sum of revenue    |
  | „Excluding returns“ | Excluding returns | Germany · Excluding returns |

- **Titel und Caption sagen nicht dasselbe:** Der Standard-Titel der Card
  ist nur der Feldname („revenue“, ohne Feld „Rows“), die Caption nennt
  die Aggregation („Sum of revenue“, ohne Feld „Count of rows“).
- **Text der Caption:** `getCardCaption(text, data, selection)` setzt die
  Auswahl davor, auch „Filtered“; `getDefaultCardCaption` liefert nur den
  Standard. Beide stehen in `getCardTitle.ts`.
- **Wert und Caption stehen zusammen**, waagerecht und senkrecht
  ausgerichtet im Platz unter dem Titel, anfangs oben links. Der Titel
  bewegt sich nicht mit. Die Größe ändert sich nie von selbst; passt der
  Inhalt nicht, bleibt sein Anfang sichtbar.
- **Platz der Caption:** Solange sie sichtbar ist, behält sie mindestens
  eine Zeile, damit der Wert nicht springt. Eine lange Caption bricht
  immer um.
- **Vorgaben:** `aggregation` ist `sum`, wie beim Chart: `setField` fasst
  sie nicht an, mit `count` hieße eine Kennzahl nach dem Ablegen „Count of
  revenue“. Ohne Feld und für Kategorien gilt beim Auflösen `count`.
  `numberFormat.compact` ist `true`, wie an den Labels der Farbskala;
  Dezimalen, Präfix, Suffix und Notation wirken auch auf Auto.
- **Auto im Zahlenformat** heißt an den Labels der Marks und im Tooltip:
  wie die Y-Achse, und nur für das, was `null` ist, also Format und
  Dezimalen. Notation, Präfix und Suffix kennen kein Auto und gelten immer
  selbst.
- **Die Caption bleibt eine Group von Value** (Section-Test, 6.4). Erst
  ein Teil mit eigenem Auge oder ＋ (z. B. ein Hintergrund) macht sie zur
  Section, dann mit Migration über `Dashboard.version`.

### 9.2 Auflösen, Slot, Zeichnen

```ts
type ResolvedCardData = {
  field: DataField | undefined
  aggregation: Aggregation // 'count' when not a measure
  aggregations: Aggregation[] // all for a measure, else count
}
function resolveCardData(card: Card, fields: DataField[]): ResolvedCardData // resolveData (4.1)

getFieldSlots: (card, data) => [
  {
    key: 'field',
    label: 'Value',
    fieldName: card.data.field,
    fit, // measure: recommended, anything else: supported (it can be counted)
    settings: data.aggregations.length > 1 ? ['aggregation'] : [],
  },
]
setField: (card, _slot, field) => ({ data: { field: field?.name ?? null } }) // aggregation untouched
```

- `setField` setzt nur das Feld; `count` entsteht beim Auflösen.
- Zeichnen: auflösen, abfragen (`useCardResult`, wie `useChartResult`),
  HTML. `resolveCardAppearance(card, style)` löst die Farben aus dem Stil
  auf (Stück 10); vom Typ hängt nichts ab.
- **Umgebung:** `useVisualEnvironment(datasetId)` (`visuals/definition/`)
  liest den `VisualContext` und liefert `{ dataset, selection, style }`,
  für Chart und Card. Ohne Context wirft er einen Fehler.
- **Zustände:** Scheitert die Abfrage, zeigt die Card „Card unavailable“
  wie der Chart. Ohne Datensatz oder ohne Wert steht „–“.
- Mehrzeilige Karten: jetzt kein Listenmodell. Kommt die Funktion,
  wird sie über `Dashboard.version` migriert.

### 9.3 Was wegfällt

| Heute                                                                                | Neu                                                         |
| ------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| `CardInstance`, `CardTemplate`, `CardSpec`, `CardDataSpec`, `CardAppearanceSpec`     | `Card`, `CardData`, `CardAppearance`                        |
| `value` und `selectionLabel` als zwei Elemente                                       | Section `value` mit Group `caption`                         |
| `Omit<TextStyle, 'textAlign'>`                                                       | `TextStyle`                                                 |
| `CardFormatElement`, `CardAction`, `CardActions`, `createCardActions`, `cardReducer` | entfallen                                                   |
| `dropCardField` (schreibt Aggregation um)                                            | `setField`                                                  |
| `getCardAggregations`                                                                | `resolveCardData`                                           |
| `createCardInstance`                                                                 | `defaultData`, `defaultAppearance`                          |
| `numberFormat.style === 'auto'` heißt kompakt                                        | `compact: true` in `DEFAULT_CARD_APPEARANCE`                |
| `CardItem.tsx`, `CardValueElement`, `CardSelectionGroup`                             | `CardContent.tsx`, `VALUE_SECTION_FORM`, `TITLE_GROUP_FORM` |
| `getCardTitle.ts`                                                                    | `getDefaultTitle` im Bauplan, dazu `getCardCaption`         |

## 10. Stück 9: Panels und Ask Cevyn

### 10.1 Aufteilung der Oberfläche

```text
left: Data panel                canvas                       right: Inspector
[ Data ] [ Ask ]                toolbar: ＋                   [ Setup ]  [ Format ]
▾ Sales.csv                     → VisualPicker (popover):     Setup  → field slots + settings
  ▾ Measures                      Charts: icon buttons        Format → row of parts with the eye,
      # Revenue                   Cards:  icon buttons                 groups of one part
  ▸ Dimensions
▸ Customers.xlsx
```

- **Links, `NavigatorPanel`:** Tabs Data (`DatasetTree`) und Ask
  (`Assistant`); später kommt der Ebenen-Baum dazu. Wie links und rechts
  in Xcode: Navigator und Inspector.
- **Tab Data:** woher die Daten kommen. Ein Baum mit
  Datensatz, Gruppe (`fieldGroups`: Measures, Dimensions, Time,
  Identifiers) und Feld. Felder lassen sich aus dem Baum ziehen. Der
  Upload ist ein Knopf im Panel-Kopf.
- **Toolbar, ＋:** nur das Icon mit Tooltip „Insert visual“; es öffnet ein
  kompaktes Popover mit `VisualPicker`:
  je Art eine kleine Überschrift, darunter die Typen als `IconButton`
  mit Tooltip (Label aus `VisualTypeDefinition`). Keine Kacheln, keine
  Suche. Details in der Umsetzung.
- **Rechts, `InspectorPanel`:** das aktive Visual mit den Tabs **Setup**
  (bearbeitet `data`) und **Format** (bearbeitet `appearance`). Beide Tabs
  stehen immer da, ganz oben ohne Kopf darüber, und der gewählte bleibt
  gewählt. Ohne aktives Visual zeigt Format das Dashboard (Style, Page)
  und Setup den Hinweis „Select a visual to choose its fields.“.
- Eine geteilte Komponente `TreeView` (in `shared/ui`) für den Tab
  Data und den späteren Ebenen-Baum.
- **Workspace** heißt ein Bereich der Navigationsleiste:
  `WorkspaceId = 'dashboards' | 'datasets'`, Komponenten
  `DashboardsWorkspace` (Navigator, Canvas, Inspector aus `editor/`) und
  `DatasetsWorkspace` (`DataProfile`, `DataTable` aus `datasets/`), beide
  in `app/workspaces/`. Beide heißen nach dem, woran man arbeitet; später
  zeigt jeder eine Liste seiner Dokumente (Stück 11).

### 10.2 Der Setup-Tab

```ts
// in the blueprint
slotSettings: { [K in keyof V['data']]?: ControlForm<V['data'][K], FormContext<V>> }
setup: GroupEntry<V['data']>[]   // groups after the fields (chart: Order)

// from getFieldSlots(visual, data): which settings a slot shows now
type FieldSlot<V> = { …; settings: (keyof V['data'])[] }   // e.g. ['aggregation']
```

```text
Setup (Bar)
  Fields                   Sales.csv   ← dataset of the visual, display only
    X axis
    [📅 Order date         ×]
    Time grain                         ← only with a date
    [Month ▾]                          ← Auto, muted (6.6)
    Y axis
    [# Revenue             ×]
    Aggregation                        ← only with a measure
    [Sum ▾]
    Color
    [Drop a field here     ]
  Order                                ← only for aggregated types
    Sort           Show
    [Value ↓ ▾]    [All ▾]

Setup (Card)
  Fields                   Sales.csv
    Value
    [# Revenue             ×]
    Aggregation                        ← missing when only count is possible
    [Sum ▾]
```

- **Was ein Feld zusammenfasst, steht unter seinem Slot** (wie Tableau
  und Power BI): Aggregation unter der Kennzahl, `colorAggregation`
  unter Color, Time grain unter dem Datum. Welche Einstellungen ein Slot
  gerade zeigt, sagt `getFieldSlots` (`settings`); das Control dazu
  kommt aus `slotSettings`.
- Die Feld-Slots sind für alle Arten gleich, kommen aus
  `getFieldSlots`, sind nach `fit` sortiert und nehmen abgelegte Felder
  an. Ablegen hier und auf dem Canvas geht über `setField`.
- `VisualSetup` setzt je Slot einen `FieldControl` (visuals/) ein, keine
  Control-Art (13); darunter die Einstellungen über `Control`.
- Jeder Feld-Slot ist eine breite Zeile, damit lange Spaltennamen
  ganz zu lesen sind. Der Kopf „Fields“ zeigt rechts gedämpft den
  Datensatz des Visuals.
- Die Felder stehen oben. Was sie ein- oder ausblenden, steht darunter;
  so springt nichts über dem, was man gerade bearbeitet.
- „Sort“ und „Show“ sind je eine Auswahl über einen ganzen Baustein
  (`sort`, `limit`).
- Ein Test prüft: Jeder Schlüssel von `data` wird genau einmal
  bearbeitet, durch einen Slot, `slotSettings` oder eine Group in
  `setup`. `datasetId` ändert sich nur durch Ablegen (10.3).

### 10.3 Mehrere Datensätze

```ts
// roles applied, so derived; only the overrides are stored (#29)
type Dataset = { id: string; name: string; fields: DataField[] }

type ChartData = { datasetId: string | null; … }
type CardData = { datasetId: string | null; … }

type Dashboard = {
  …
  datasetIds: string[]   // the datasets added to this dashboard
}
```

- Die Quelle steht in `data` (wie bei Vega-Lite).
- Ein Visual liest genau einen Datensatz; Verknüpfungen gibt es nicht.
- Feld-Slots passen nur zu Feldern des eigenen Datensatzes. Ein Feld
  aus einem anderen Datensatz auf einem leeren Visual wechselt dessen
  Datensatz; hat das Visual schon Felder, ist der Slot `invalid`. Das
  kommt mit dem Ziehen in Slice 15; bis dahin prüft `fit` nur die
  Rollen (7.4, 18).
- `createVisual` nimmt den Datensatz des abgelegten Felds oder den
  ersten des Dashboards. Ein Upload fügt zu `datasetIds` hinzu.
- `VisualContext` liefert alle Datensätze; `resolve…Data` nimmt den des
  Visuals.
- Überschriebene Feldrollen (`semanticRoleOverrides`) gehören zum
  Datensatz, nicht zum Dashboard (mit der Persistenz klären).

### 10.4 Ask Cevyn

```ts
// intent level, the same names as the editor actions
type AssistantAction =
  | {
      type: 'visual/create'
      kind: VisualKind
      visualType: string
      data?: Partial<VisualData>
    }
  | {
      type: 'visual/update'
      id: string
      visualType?: string
      title?: string
      data?: Partial<VisualData>
    }
  | { type: 'visual/remove'; id: string }
```

- Ein Wortschatz für alle Arten; Ask Cevyn kann auch Cards anlegen.
- `visual/create` geht über `createVisual`; der Titel wird ein Patch
  auf `title`. Optik kommt später (Alpha-Slice 7, 16.6) als `appearance`.
- Geprüft wird über den Bauplan: Typ in `types`, Felder vorhanden,
  nach dem Patch kein Slot `invalid` (`fit`).
- Kontext an das Backend: Visuals (`id`, `kind`, `type`, `title`,
  `data`) und Regeln je Typ aus `typeDefinitions` und `getFieldSlots`.
- Das Backend zieht mit: gleiche Aktionen, `series` geht in `color`
  auf, ohne `'none'`, `Aggregation` als Name.
- Ask Cevyn zieht als Tab „Ask“ ins linke Panel, wie heute, ohne
  Verlauf. Den Verlauf bringt der Slice „Ask Cevyn ausbauen“ (16.6).
- Code-Namen beschreiben die Funktion, nicht die Marke: `AssistantAction`,
  `Assistant` (Tab), `useAssistant`, `parseAssistantActions`; im Backend
  ebenso. Angezeigt wird der Name aus `APP_NAME` und `ASSISTANT_NAME` in
  `shared/config.ts` (16.6).

### 10.5 Was wegfällt

| Heute                                                                              | Neu                                                                               |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `BuildPanel` (Picker, Datensatz, Felder, Objektdaten in einer Spalte)              | `NavigatorPanel` links, `VisualPicker` im Insert-Popover, `InspectorPanel` rechts |
| `ObjectPicker`, `ObjectOptionTile` (Kacheln)                                       | `VisualPicker` mit `IconButton`                                                   |
| `FieldList` (flach mit Gruppen), `DatasetTile`                                     | `DatasetTree` mit `TreeView` im Tab Data, Upload im Panel-Kopf                    |
| `renderData`                                                                       | `setup` im Bauplan                                                                |
| `renderChartData` (`chartData.tsx`)                                                | `setup` im Bauplan (Daten)                                                        |
| `EncodingsGroup`                                                                   | Zeilen mit `FieldControl` (geteilt)                                               |
| Aggregation der Card in der Section Value (Group „Function“)                       | unter dem Slot der Card (`slotSettings`)                                          |
| `AggregationGroup`, Zeitraster in `EncodingsGroup`                                 | unter dem Slot (`slotSettings`, `FieldSlot.settings`)                             |
| `AskCevynBar` unten auf dem Canvas                                                 | `Assistant` im Tab Ask des `NavigatorPanel`                                       |
| 6 Cevyn-Aktionen `chart/…`                                                         | `visual/create`, `visual/update`, `visual/remove`                                 |
| `createChart` (an `createObject` vorbei), `setChartTitle` mit `createDefaultTitle` | `createVisual`, Patch auf `title`                                                 |
| `validateCevynAction` je Chart                                                     | Prüfung über den Bauplan                                                          |
| `AiChartContext`, `AiChartRule`, `AiEncodingRule`                                  | `AiVisualContext`, `AiTypeRule`                                                   |
| aktiver Datensatz im App-Zustand                                                   | `data.datasetId`, `dashboard.datasetIds`                                          |
| Arbeitsbereich „Data“, `datasets/DataPanel.tsx`, `WorkspaceView`                   | „Datasets“, `DatasetsWorkspace`, `WorkspaceId`                                    |
| Arbeitsbereich „Visualize“ (`'visualize'`)                                         | „Dashboards“, `DashboardsWorkspace`                                               |
| Befehle `layout.toggleBuildPanel`, `layout.toggleFormatPanel`                      | `layout.toggleNavigator`, `layout.toggleInspector`                                |
| Knopf „Calculated field“ (deaktiviert)                                             | entfällt, Idee als `idea`-Issue                                                   |

Ebenen-Baum und Verlauf von Ask Cevyn bleiben eigene Slices für später.

### 10.6 Die Schale

`App` setzt nur zusammen. Jeder Zustand und jeder Provider liegt so nah
wie möglich bei denen, die ihn nutzen; was viele Ebenen brauchen, kommt
aus einem Context. Panels holen den Editor-Zustand über `useEditor()`
und bekommen als Props nur, was ihren Platz bestimmt.

```text
App           DatasetsProvider   beide Workspaces brauchen Datensätze
 Dashboards   EditorProvider     Dokument, Sitzung, Undo
              EditorDnd          nur hier wird gezogen
              VisualProvider     Datensätze, Stil, Datenauswahl; für Canvas und Inspector
  Inspector   FormProvider       Controls und Farbvorgaben des Stils
```

```tsx
// app/App.tsx: composition only
const [workspace, setWorkspace] = useState<WorkspaceId>('dashboards')
<DatasetsProvider>
  <div className="app">
    <NavigationRail active={workspace} onChange={setWorkspace} />
    <Activity mode={workspace === 'dashboards' ? 'visible' : 'hidden'}>
      <EditorProvider><ErrorBoundary><DashboardsWorkspace /></ErrorBoundary></EditorProvider>
    </Activity>
    <Activity mode={workspace === 'datasets' ? 'visible' : 'hidden'}>
      <ErrorBoundary><DatasetsWorkspace /></ErrorBoundary>
    </Activity>
  </div>
</DatasetsProvider>

// app/workspaces/DashboardsWorkspace.tsx
const layout = useWorkspaceLayout()          // width and collapse of the panels
const commands = useEditorCommands(layout)   // undo, delete, panels
useCommandShortcuts(commands)
<EditorDnd>
  <Workspace toolbar={<EditorToolbar commands={commands} />}>
    <NavigatorPanel layout={layout.navigator} />
    <VisualProvider>
      <CanvasPanel commands={commands} />
      <InspectorPanel layout={layout.inspector} />
    </VisualProvider>
  </Workspace>
</EditorDnd>
```

- **Workspaces in `<Activity>`** (React 19.2): Der versteckte Workspace
  behält seinen Zustand, auch das Dashboard; seine Effects und
  Tastenkürzel ruhen.
- **Error Boundaries** je Workspace und je Visual (`ErrorBoundary` in
  `shared/ui/display/`, eine kleine eigene Komponente): Ein kaputter
  Chart zeigt eine Fehlerkachel statt einer leeren Seite. Der
  `EditorProvider` steht außerhalb der Boundary: Stürzt die Oberfläche ab,
  bleiben das ungespeicherte Dashboard und Undo erhalten, „Try again“
  zeichnet nur neu.
- **Die Farbvorgaben des Stils** reicht der `FormProvider` mit den
  Controls; er sitzt im `InspectorPanel`.
- **`EditorDnd`** in `editor/` hält `DndContext`, Sensoren, das Ablegen
  und das Overlay; nur der Dashboards-Workspace nutzt ihn.
- **Die `NavigationRail` ist die oberste Ebene:** oben das Kurzzeichen,
  dann die Workspaces, unten der Theme-Schalter. Eine `TopBar` gibt es
  nicht.
- **Jeder Workspace hat seine eigene Toolbar** über die ganze Breite. Den
  Rahmen (links, Mitte, rechts) gibt `Toolbar` in `shared/ui/display/`.
  Darin steht nur, was für das ganze Dokument gilt; Duplizieren und
  Löschen bleiben am Visual.
  - `EditorToolbar` (`editor/`): Navigator ein/aus, ＋ („Insert visual“), Undo, Redo ·
    Name des Dashboards, direkt editierbar · Inspector ein/aus. Umbenennen
    ist ein Undo-Schritt; ein leerer Name behält den alten.
  - Datasets: Liste ein/aus, Upload · Dateiname · Suche.
- **Einklapp-Knöpfe stehen in der Toolbar**, nicht im Panel: Sie bleiben
  sichtbar und an derselben Stelle, wenn das Panel zu ist. Sie sind nie
  hinterlegt; der Tooltip sagt, was der Klick tut („Hide navigator“). Ein
  eingeklapptes Panel ist ganz weg, ohne Rest-Streifen. Es ist versteckt
  (`<Activity>`), nicht abgebaut, und behält Breite und Zustand.
- **Panelbreite:** Navigator und Inspector sind ziehbar, 228–360 px;
  Standard sind 240 px (Navigator) und 264 px (Inspector).
  - **Jeder Griff ändert nur sein eigenes Panel.** Das andere behält seine
    Breite, nur der Canvas gleicht aus.
  - Der Griff sitzt einmal in `Panel` (`shared/ui/display/`), an der Kante
    zum Canvas. Ein Doppelklick setzt die Standardbreite zurück.
  - Per Tastatur (`role="separator"`): ← und → bewegen den Griff mit dem
    Fokus um 8 px, Pos1 und Ende gehen zur kleinsten und größten Breite.
    → macht den Navigator breiter, am Griff des Inspectors den Inspector
    schmaler.
  - **Mauszeiger:** `ew-resize`; an der Grenze nur noch die mögliche
    Richtung (`e-resize` oder `w-resize`), auch während des Ziehens. Die
    Regel ist eine reine Funktion (`getResizeCursor`); die Griffe der
    Visuals folgen ihr ab Slice 13.
  - Die Breite liegt in `useWorkspaceLayout`, nicht im Dashboard: kein
    Undo-Schritt, nicht gespeichert, sie gilt für die Sitzung.
- **`Tabs`** für Data | Ask und Setup | Format sind der Kopf
  des Panels: gleich breit, darunter eine 1-px-Linie über die ganze
  Breite. Nur der aktive Tab hat eine Fläche, eine Schiene dahinter gibt
  es nicht. So unterscheiden sie sich vom `SegmentedControl`: Tabs wechseln
  die Ansicht, ein `SegmentedControl` ändert einen Wert.
  - Jeder Tab hat links vom Label ein Icon (14 px): Data `Table2`, Ask
    `Sparkles` (Platzhalter bis zum eigenen Zeichen, #132), Setup `Blocks`,
    Format `Paintbrush`. Das Label bleibt sichtbar.
  - Der verdeckte Tab bleibt in `<Activity>` erhalten.
  - Beide Panels beginnen mit ihren Tabs, auf einer Höhe.
  - Die Reihe der Teile (6.5) ist dieselbe Komponente nur mit Icons und
    einem Platz für das Auge am Ende. Weil `visuals/` sie braucht, liegt
    `Tabs` ab Slice 14 in `shared/ui/primitives/`.
- **Form und Farben** der Schale und ihrer Controls: 10.7.
- **Flächen der Schale:** `--color-background` ist der Grundton von Rail,
  Toolbar und Panels. Page und Visuals bekommen ihren Ton aus dem Stil;
  innerhalb der Page setzt `styleToTokens` `--color-background` auf ihre
  Farbe. Das neue Frontend hat seine eigenen Farben, die alten Werte
  liegen als Kopie von `themes.css` in `legacy/`. Die Panels haben innen
  auf allen Seiten 8 px Abstand (`--space-2`); im Format-Tab bringt ihn
  jede Group mit, damit ihre Linie bis zum Rand läuft (6.5).
- **Fest und schwebend:** Rail, Toolbar und Panels sind fest; sie trennen
  sich nur über Flächenton und 1-px-Linie. Was schwebt (`Popover`, Menü,
  Select, Tooltip der App, ⋯-Knopf), ist deckend und etwas heller als die
  Schale: `--color-surface-overlay`, 1-px-Rand in `--color-border-subtle`,
  weicher Schatten (`--shadow-sm`). Kein Verlauf, kein `backdrop-filter`;
  Glas gibt es nur als Material eines Visuals (11.3). Der ⋯-Knopf und sein
  Menü tragen die Farben der App, nicht die des Stils (11.9).
- **Gewicht der Knöpfe:** Leisten nutzen `ghost`, einzelne wichtige
  Aktionen `accent`. So trägt der ⋯-Knopf Fläche, Rand und Icon in Blau
  statt des grauen Randes; das gilt vorläufig bis Slice 18.
- **Befehle liegen in `editor/commands/`** (`commands.ts`,
  `CommandButton`, `useEditorCommands`, `useCommandShortcuts`), nicht in
  `app/`: `EditorToolbar` und `VisualMenu` nutzen sie, und `editor/`
  darf `app/` nicht importieren. `useWorkspaceLayout` liegt deshalb auch
  in `editor/`.
- **Layout:** in `App` ein CSS-Grid aus Rail und Workspace. Den Rahmen
  beider Workspaces gibt `Workspace` (`app/workspaces/`): oben die Toolbar,
  darunter eine Flex-Zeile. Jedes Panel bringt seine Breite mit, der Inhalt
  nimmt den Rest.
- **Zustand der Schale:** der aktive Workspace als `useState` in `App`,
  `WorkspaceId` bei der `NavigationRail`; `useWorkspaceLayout` regelt nur
  die Panels des Dashboards-Workspace (Breite, eingeklappt).

| Heute                                                    | Neu                                 |
| -------------------------------------------------------- | ----------------------------------- |
| `App` mit allen Hooks und Props (233 Zeilen)             | `App` setzt nur zusammen            |
| `SharedColorPresets` um die ganze App                    | `FormProvider` im `InspectorPanel`  |
| `DndContext` um die ganze App                            | `EditorDnd` im Dashboards-Workspace |
| `useWorkspaceDnd`                                        | `EditorDnd`                         |
| Workspaces mit dem Attribut `hidden`                     | `<Activity>`                        |
| `TopBar` mit Marke und Theme-Schalter                    | beides in der `NavigationRail`      |
| Undo, Redo und Einklappen im Kopf des `CanvasPanel`      | `EditorToolbar`                     |
| Name des Dashboards als Titelzeile der Page              | in der `EditorToolbar`              |
| Wrapper `app-body`, Klassen als zusammengesetzter String | ein Grid in `App`                   |
| Datensätze als Props aus `App`                           | `DatasetsProvider`, `useDatasets()` |

### 10.7 Form und Farben der App

Gilt für Schale, Panels und Popover, nicht für den Inhalt der Page: Den
bestimmt der Stil (11). Entschieden am 31.12.2026, umgesetzt am Anfang von
Slice 14.

**Form.** Es gibt zwei Formen, die dritte folgt aus ihnen:

| Was                        | Form                    | Beispiele                                                               |
| -------------------------- | ----------------------- | ----------------------------------------------------------------------- |
| ein Icon allein            | Kreis                   | Rail, ＋, Undo, ⋯, Icon-Reihe der Teile, Farbkreis, Griff eines Reglers |
| mit Text oder Wert         | 10 px (`--radius-sm`)   | Tabs, Felder, Auswahl, Knöpfe mit Text, Popover, Menü                   |
| liegt in etwas mit Abstand | außen minus den Abstand | aktives Segment (10 − 2 = 8 px), Zeile im Menü (10 − 4 = 6 px)          |

- Segmente mit Icons (Alignment) sind Teile eines Felds, keine eigenen
  Knöpfe: Sie bekommen die dritte Form, keinen Kreis.
- Visuals behalten ihre eigene Rundung (8 px, einstellbar).

**Felder** sind ruhige Flächen: `--color-surface-default`, kein sichtbarer
Rahmen, unter dem Mauszeiger `--color-surface-hover`. Mit Fokus oder
offenem Popover bekommen sie eine 1-px-Linie im Akzent; ihr Platz ist immer
frei, damit nichts springt. Höhe 28 px, Schrift 12 px, Einheit hinten.

**Farben.**

- **Grau heißt bedienen:** Felder, Tabs, Segmente und Hover sind Stufen der
  Schale.
- **Blau heißt „hier bist du“ oder „das ist dein Wert“:** Fokus, gefüllter
  Teil eines Reglers, Schalter an, gewählter Stopp oder Farbkreis, das
  aktive Visual. Group-Köpfe sind nie blau, auch nicht an einem eigenen
  Baustein (11.7). Es gibt nur ein Blau je Theme.
- **Kein Leuchten, kein Verlauf, kein Glas.**

**Tokens** in `themes.css`. Von Hand gesetzt sind 13 je Theme:

| Token                     | dunkel                       | hell                      |
| ------------------------- | ---------------------------- | ------------------------- |
| `--color-background`      | `#1b1c20`                    | `#f7f8fa`                 |
| `--color-surface-default` | `rgba(255, 255, 255, 0.065)` | `rgba(47, 72, 103, 0.12)` |
| `--color-surface-hover`   | `rgba(255, 255, 255, 0.09)`  | `rgba(47, 72, 103, 0.16)` |
| `--color-surface-active`  | `rgba(255, 255, 255, 0.12)`  | `rgba(47, 72, 103, 0.2)`  |
| `--color-surface-overlay` | `#292b30`                    | `#ffffff`                 |
| `--color-text-primary`    | `#dfe3ea`                    | `#27303f`                 |
| `--color-text-secondary`  | wie bisher                   | wie bisher                |
| `--color-border-subtle`   | wie bisher                   | wie bisher                |
| `--color-border-default`  | wie bisher                   | wie bisher                |
| `--color-accent`          | `#4c9dff`                    | `#0a6fd0`                 |
| `--color-danger`          | wie bisher                   | wie bisher                |
| `--color-scrollbar`       | wie bisher                   | wie bisher                |
| `--shadow-sm`             | wie bisher                   | wie bisher                |

- **Berechnet, einmal für beide Themes** (`color-mix` oder `var`):
  `--color-selection` (der Akzent der App), `--color-accent-soft`,
  `--color-border-accent`, `--color-danger-soft`, `--color-border-danger`,
  `--color-scrollbar-hover`.
  Sie werden an `:root` ausgerechnet und folgen dem Akzent der Page nicht
  von selbst; `styleToTokens` setzt sie dort deshalb weiter (11.9).
- **Für beide Themes gleich,** in `tokens.css`: `--color-control-handle`
  (`#ffffff`).
- **Entfällt:** `--color-text-disabled` und `--color-text-inverse` (kein
  Nutzer; Gesperrtes ist durchscheinend), `--color-surface-subtle` (wird
  `--color-surface-default`), `--color-border-strong` (wird
  `--color-border-default`), `--color-accent-hover` (wird
  `--color-accent`), `--shadow-accent` und `--glass-highlight` (alter
  Glas-Look).
- Betroffen sind auch `styleToTokens` (11.9) und die Dateien, die einen
  dieser Tokens lesen: `base.css`, `Button.css`, `Chip.css`,
  `TextInput.css`, `EditableText.css`, `EmptyState.css`.

**Und `legacy/`:** Es hat eigene Farben, teilt sich aber noch die CSS der
Bausteine. Ändert sich dort das Aussehen, bekommt `legacy/` vorher eine
Kopie der alten Datei, wie bei `EditableText.css`; die alte Smoke-Suite
bleibt grün. `glass.css` nutzt nur noch `legacy/` und zieht ganz dorthin.
Klassennamen bleiben bis Slice 17, weil beide dieselben
Komponenten nutzen; `.pill` bekommt erst dann einen passenden Namen.

**Reihenfolge in Slice 14:** zuerst Tokens, Form und ein einziges
Zahlenfeld, dann eine Pause: Der Nutzer sieht es sich in beiden Themes an.
Erst danach folgen die übrigen Controls.

## 11. Stück 10: Stil

### 11.1 Verweis statt Kopie

```ts
type Dashboard = {
  …
  style: StyleRecipe                  // the one style
  page: DashboardPage                 // background null = the style's
}
```

- Der Stil steht einmal im Dashboard. Visuals verweisen mit `null` auf
  ihn und kopieren nichts.
- `null` heißt „wie im Stil“: an einem ganzen Baustein (`material`,
  `border`, `shadows`, Page-Hintergrund, Palette) oder an einer Farbe
  (`hex: null`).
- `hex: null` an Fill, Line und Area der Marks heißt Datenfarbe.
  Überall sonst heißt es die Farbe des Stils für diese Stelle (Text,
  Achse, Gitterlinie, Rand, auch der Rand der Marks, inaktiv).
- In einer Fläche (Füllung, Rand, Schatten) kommt `hex: null` nicht vor:
  Dort ist der ganze Baustein `null`, und das Panel bietet es nicht an.
  Steht es doch in einer Datei oder kommt es von Ask Cevyn, zeichnet CSS
  `currentColor`, die Textfarbe.
- Was nicht vom Stil kommt, hat einen festen Standard: Form, Abstände,
  Schriftgrößen.

### 11.2 Was ein Stil ist

```ts
type StyleRecipe = {
  // stored in the dashboard
  id: string // 'midnight'; the gallery marks the active one by id
  name: string // 'Midnight'
  scheme: 'dark' | 'light'
  accent: string // hex
  surface: string // hex, the color of every sheet
  material: MaterialPreset
  page: { base: string; glows: PageGlow[] }
}
type MaterialPreset = 'solid' | 'frosted' | 'glass' // named values of a Material

type ResolvedStyle = {
  // computed from the recipe, never stored
  colors: StyleColors // text, textMuted, accent, axis, gridLine,
  // border, inactive
  palette: string[]
  dimmedOpacity: number
  page: Paint[]
  surfaces: Record<SurfacePlace, StyleSurface>
}
type SurfacePlace = 'container' | 'legend' | 'tooltip'
type StyleSurface = {
  material: Material
  border: Stroke
  shadows: SurfaceShadow[]
}
```

- `resolveStyle(recipe)` baut alle Werte. Die Detailarbeit je Material
  liegt einmal in `styleSurfaces.ts` (`createStyleSurfaces`).
- Ein Stil wählt ein Material und dazu passende Ränder und Schatten je
  Stelle. Die Legende bekommt keine Scheibe (Fill mit Deckkraft 0).
- Die Galerie zeigt die Rezepte (`GalleryControl` in `STYLE_SECTION_FORM`,
  6.7). Ihre Vorschau (`StylePreview`) liest `ResolvedStyle` wie das
  Dashboard. Aktiv ist das Rezept mit der `id` des Dashboard-Stils
  (`getKey`, 6.6); ein angepasster Stil bekommt später eine neue `id`.

### 11.3 Fläche und Material

Das Bild: eine getönte Glasscheibe mit runden Ecken.

| In der Welt                           | Im Modell        | gehört zum Material |
| ------------------------------------- | ---------------- | ------------------- |
| die Scheibe, auf der der Inhalt liegt | `Surface`        | –                   |
| ihre Form                             | `shape`          | nein                |
| ihre Farbe                            | `material.fill`  | ja                  |
| wie verschwommen man durchschaut      | `material.blur`  | ja                  |
| wie rau sie ist                       | `material.grain` | ja                  |
| ihre Kante                            | `border`         | nein                |
| das Licht um sie herum                | `shadows`        | nein                |

```ts
type Surface = {
  shape: Shape
  material: Material | null
  border: Stroke | null
  shadows: SurfaceShadow[] | null
}
type Material = { fill: Paint; blur: number; grain: Grain }
type Grain = { opacity: number; size: number }
type SurfaceShadow = Shadow & ({ type: 'drop' } | { type: 'inner' })
```

(Bausteine in 5.1, Kombination in 5.2.)

- „Glass“ ist ein Material: bestimmte Werte für `fill`, `blur` und
  `grain` (`MaterialPreset`).
- `SurfaceShadow` braucht `type`, weil `Shadow` auch an Marks vorkommt
  und ECharts keinen Innenschatten zeichnet (Grundregel 3). Es ist eine
  Union mit gleichen Werten, damit die Auswahl Drop · Inner der `switch`
  der `GroupForm` ist (6.6). Beide Varianten nutzen dieselben Zeilen aus
  `SHADOW_GROUP_FORM`; beim Wechsel bleiben die eigenen Werte.
- Gleiche Namen in Code und UI: Material (Fill, Blur, Grain mit Opacity
  und Size), Shadows (Drop, Inner; Offset X/Y, Blur, Color). `blur` ist
  überall ein Radius in px: am Material, am Schatten und am Glow.
- Die Page ist keine Scheibe, sondern das Blatt dahinter. Sie behält
  `background: Paint[]` für Grundfarbe und Lichtflecken.

### 11.4 Anlegen ohne Stil

```ts
function createContainer(place: Place): VisualContainer
// { ...place, spacing: DEFAULT_SPACING, shape: DEFAULT_SHAPE,
//   material: null, border: null, shadows: null }
```

- `createVisual(kind, type, data, place)` nimmt keinen Stil (2.2).
  `defaultAppearance` ist eine Konstante im Bauplan, `DEFAULT_TITLE` ist
  der Titel jedes neuen Visuals.
- Ein neues Visual sieht trotzdem sofort richtig aus, weil es beim
  Zeichnen aufgelöst wird.

### 11.5 Auflösen je Stelle

| Funktion                                     | löst auf                                                            | liegt in                                      |
| -------------------------------------------- | ------------------------------------------------------------------- | --------------------------------------------- |
| `resolveStyle(recipe)`                       | Rezept → `ResolvedStyle`                                            | `style/resolveStyle.ts`                       |
| `resolvePage(page, style)`                   | Hintergrund                                                         | `dashboard/page.ts`                           |
| `resolveSurface(surface, place, style)`      | `material`, `border`, `shadows`                                     | `style/resolveSurface.ts`                     |
| `resolveContainer(container, style)`         | die Fläche (über `resolveSurface`)                                  | `visuals/container.ts`                        |
| `resolveTitle(title, defaultText, style)`    | Text, Farbe                                                         | `visuals/titleSection.ts`                     |
| `resolveChartAppearance(chart, data, style)` | Typ-`null` (8.5) und Stil-`null`: Achsen, Legende, Tooltip, Palette | `charts/appearance/resolveChartAppearance.ts` |
| `resolveCardAppearance(card, style)`         | Textfarben                                                          | `cards/appearance/resolveCardAppearance.ts`   |

- Welche Stilfarbe an welche Stelle gehört, zieht 1:1 aus den heutigen
  `create…`-Funktionen in die Resolver. Ausnahme: Die Caption der Card
  nimmt `textMuted` statt `accent`, weil sie jetzt dauerhaft die Zahl
  erklärt und nicht mehr nur eine Auswahl nennt.
- Eine Farbe ohne `hex` füllen `fillColor`, `fillTextStyle` und
  `fillTitle`, je Funktion bei ihrem Baustein in `shared/blocks/`.
- Aufgelöste Werte haben denselben Typ wie gespeicherte. Nach dem
  Auflösen ist kein `null` aus dem Stil übrig. Ein Test je Resolver
  prüft das mit einem frisch angelegten Visual und `getNullPaths`
  (`style/getNullPaths.ts`, nur für Tests).
- Bleibende `null` haben eine feste Bedeutung beim Zeichnen: `hex` an
  Fill, Line und Area der Marks heißt Datenfarbe, `range` und `tickCount` überlässt ECharts,
  `limit` heißt alle, `points` heißt „nur bei wenigen Punkten“ (hängt
  von der Zahl der Daten ab).
- Begründung: Eigene `Resolved…`-Typen würden jeden Baustein
  verdoppeln. `ResolvedChartData` ist kein Gegenbeispiel, weil dort
  neue Inhalte entstehen (Felder statt Namen).
- Das Panel nutzt dieselben Resolver, um Auto-Werte gedämpft zu zeigen
  (11.7). Ein leerer Titel zeigt so den Standardtitel als Platzhalter, auch
  an Achsen und Farbskala (`getDefaultAxisTitle`,
  `getDefaultColorScaleTitle`).

### 11.6 Stil anwenden

```ts
dispatch({ type: 'dashboard/update', patch: { style: recipe } })
```

- Eine Aktion, ein Undo-Schritt.
- Alles auf `null` zieht mit: Material, Rand, Schatten, Texte, Achsen,
  Datenfarben, Page. Was jemand gesetzt hat, bleibt; ein eigener Wert
  schlägt den geerbten (wie in CSS).

### 11.7 Panel: Auto und eigen

- **Auto:** Ein Baustein auf `null` zeigt die Werte des Stils gedämpft. Auch
  der gefüllte Teil eines Reglers ist dann grau: Blau heißt „dein Wert“
  (10.7).
- **Eigen:** Die erste Änderung schreibt den ganzen Baustein (die Werte
  des Stils plus die Änderung). Ab dann ist er eigen, und seine Werte
  stehen in normaler Schrift.
- **Der Group-Kopf sieht immer gleich aus** und ist nicht klickbar.
- **Zurück auf Auto:** Ist der Baustein eigen, steht rechts im Kopf, links
  neben dem Auge, ein kleiner grauer Knopf (`RotateCcw`, `xs`) mit dem
  Tooltip „Reset to Auto“. Ein Klick setzt `null`, immer als eigener
  Undo-Schritt (3.4).
  Auf Auto ist der Knopf nicht da; das Auge verschiebt sich nie.
- **Listen** (`shadows`, Page-Hintergrund) sind als Ganzes Auto oder
  eigen.
- **Wo es Auto gibt, sagen die Standardwerte:** genau dort, wo der
  Standardwert `null` ist (`defaultAppearance`, `createContainer`,
  `DEFAULT_TITLE`, `DEFAULT_DASHBOARD`). Die Formen sagen nichts dazu, weil
  dieselbe Form an verschiedenen Orten steht: `STROKE_GROUP_FORM` am
  Container (Auto möglich) und an der Farbskala (nie als Ganzes Auto). Zwei
  Stellen haben keinen eigenen Standardwert:
  - **Ein Stopp** bietet Auto, wenn die Standardfarbe seiner `Paint` `null`
    ist (Fill, Linien, Rahmen von Marks und Achsen), sonst nicht (Farbskala,
    Material).
  - **Einträge einer Liste** (Schatten, Paints der Page) haben nie Auto.
- **Was auf Auto gälte:** dasselbe Visual aufgelöst, nur diese eine Stelle
  auf `null`. So nennt das Menü auch dann den richtigen Wert, wenn gerade
  ein eigener gesetzt ist: Bar mit eigenem Symbol Circle → „Auto (Square)“.
- Beide Regeln stehen an einer Stelle, mit Tests
  (`shared/ui/form/autoValue.ts`), nicht in den Controls.
- **Farben:** Der Farbwähler bietet „Auto“ zuerst (`hex: null`), mit der
  Farbe, die dann gilt. Die Datenfarben des Stils daneben sind feste Werte. Bei
  der Palette heißt „Style“ `palette: null`.

```text
Layout                                ← never Auto
  X            Y
  [0]          [0]
  Width        Height
  [12]         [14]
  Padding      Gap
  [12 px]      [8 px]
Corner radius
  [────●──── 8 px]
Material                          ↺   ← own: reset button; on Auto none
  Fill
  [● 202226 │ ◐ 70 %]                 ← Auto: dimmed, real color
  Blur
  [────●──── 32 px]
  Grain        Grain size
  [4 %]        [2 px]
Border                            👁
  Width        Style
  [1 px]       [─ ┄ ┈]
  Paint
  [● 94A3B8 │ ◐ 100 %]
Shadows                           ＋
  [◰ Drop · 12 px]                −   ← popover: head Drop · Inner, X · Y, Blur, Color
```

### 11.8 Flächen zeichnen

- **Eine Zeichnung für alle Flächen.** Container, Legende und Tooltip
  werden mit denselben CSS-Ebenen gezeichnet (`SurfaceLayers`,
  Reihenfolge wie heute). Der Tooltip-Formatter gibt einen DOM-Knoten
  zurück (das kann ECharts), in den React dieselbe Komponente zeichnet.
  Jede Fläche kann damit alles, auch Verlaufsrand und Körnung.
- **Zwei Effekt-Bausteine bleiben getrennt:**
  - `MarkEffect`: ein Effekt mit Auge, Shadow oder Glow, gezeichnet von
    ECharts.
  - `SurfaceShadow[]`: eine Liste, gezeichnet von CSS.

  Sie haben verschiedene Zeichner und verschiedene Möglichkeiten.

### 11.9 Tokens der Seite

```ts
// style/
function styleToTokens(style: ResolvedStyle): CSSProperties
```

- Die Dashboard-Seite setzt die semantischen Tokens der App neu
  (`--color-text-…`, `--color-accent`, `--color-accent-soft`,
  `--color-border-…`, `--color-surface-…`, `--color-background`), nach der
  kürzeren Liste aus 10.7.
- Alle Werte folgen aus `ResolvedStyle`, keiner aus dem Theme der App:
  Ränder sind Anteile von `border`, Hover und aktiv Anteile von `text`,
  `--color-surface-overlay` ist die Füllung des Tooltips,
  `--color-background` ist die Grundfarbe der Page.
- `--color-selection` folgt nur dem `scheme` des Stils, nicht seinem
  Akzent: `#4c9dff` auf dunklem, `#0a6fd0` auf hellem Grund. In der
  Schale ist es der Akzent der App (10.7), mit denselben Werten.
- Controls lesen nur diese Tokens. Ein Control sieht damit im Panel aus
  wie die App und auf der Seite wie der Stil (verschachteltes Theming
  wie bei Radix Themes).
- Das ersetzt `--canvas-text` und `--canvas-text-muted`. Es ersetzt
  auch den Plan „Bausteine im Stil des Rahmens“ (`--control-*`) in
  `ARCHITECTURE.md`; die Datei wird nach dem Umbau angepasst.

### 11.10 Was wegfällt

| Heute                                                                                                                                 | Neu                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `createApplyStyleActions`, `applyDashboardStyle.ts`, `restyle` im Bauplan, `takeStyleColors`                                          | ein `dashboard/update` mit `style`; `null` folgt dem Stil           |
| Stilfarben als Kopie in jedem Visual (`createColorValue(style.colors.…)` in `createChartInstance`, `createCardInstance`, `object.ts`) | `hex: null`, aufgelöst je Stelle                                    |
| `createDefaultContainer(style)`, `createDefaultTitle(style)`                                                                          | `createContainer(place)`, `DEFAULT_TITLE`                           |
| `ResolvedStyle.container`, `ResolvedStyle.tooltip`, `createBoxSurface`, `createTooltip`                                               | `ResolvedStyle.surfaces`                                            |
| `createMaterialContainer`, `StyleMaterial`, `StyleContainer`                                                                          | `createStyleSurfaces`, `MaterialPreset`, `StyleSurface`             |
| Canvas als Kopie beim Anwenden (`createCanvas`), `DashboardCanvas`, `CanvasGlow`                                                      | `page.background: null`, `resolvePage`, `DashboardPage`, `PageGlow` |
| `SurfaceEffect` (`shadow`, `innerShadow`, `backgroundBlur`, `noise`), `getSurfaceEffects`, `SINGLE_EFFECTS`, `AnyEffect`              | `Material` (`fill`, `blur`, `grain`), `SurfaceShadow`               |
| `background: Fill[]` an Container, Legende, Tooltip                                                                                   | `material.fill`                                                     |
| `SURFACE_CAPABILITIES`, `SurfaceRenderer`                                                                                             | eine Zeichnung für alle Flächen                                     |
| Palette als Kopie, Palette „Style“ als Liste                                                                                          | `palette: null`                                                     |
| `EFFECT_KIND_OPTIONS` mit fünf Arten                                                                                                  | Marks: Shadow, Glow; Flächen: Drop, Inner                           |
| „Noise“, „Intensity“ bei Grain und Glow                                                                                               | „Grain“, „Opacity“, „Blur“                                          |
| `--canvas-text`, `--canvas-text-muted`, geplante `--control-*`                                                                        | `styleToTokens`                                                     |
| `StyleGallery` mit eigenen Knöpfen (`aria-pressed`), aktiv über `name`                                                                | `GalleryControl` (Radiogruppe) mit `StylePreview`, aktiv über `id`  |

### 11.11 Angepasst in früheren Stücken

- **Grundregel 2:** `null` heißt abgeleitet, aus dem Typ oder aus dem
  Stil.
- **Stücke 1 und 3:** `createVisual` ohne Stil, `defaultAppearance`
  statt des alten `createAppearance(style)`, `DEFAULT_TITLE`; das neue
  `createAppearance(type)` setzt nur Augen nach dem Typ (2.2).
- **Stück 2:**
  - `page.background` kann `null` sein (aus `canvas` wird `page`, Stück 11).
  - Der Stilwechsel ist eine Aktion, kein Stapel.
- **Stück 4:**
  - Neue Bausteine `Material`, `Grain`, `SurfaceShadow`.
  - Neue `Surface`.
  - `SurfaceEffect` entfällt.
- **Stück 5:**
  - Reihenfolge: die Fläche vor dem Text.
  - Zeilen für Material, Schatten und Mark-Effekt.
- **Stück 7:**
  - `palette` kann `null` sein.
  - `resolveChartAppearance` bekommt den Stil.
- **Stück 8:** Die Card bekommt `resolveCardAppearance` für die
  Stilfarben.

## 12. Neue Wirkungen und Verhaltensänderungen

Jede neue Wirkung wird an genau einer Stelle umgesetzt (im Umrechner
nach CSS bzw. ECharts).

| Was                                    | Wirkung                                                                                                                                     |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Auge an `Fill`, `Stroke`, `MarkEffect` | hohle Balken, Kreise, Punkte; Linienchart ohne Linie; Effekt aus                                                                            |
| `Title.alignment` überall              | über `getTitleCss`, für alle Titel: Achsen, Farbskala, Visual                                                                               |
| `TextStyle.color` mit Deckkraft        | Text mit Deckkraft in CSS und ECharts                                                                                                       |
| `container.spacing.gap`                | Abstand zwischen Titel und Inhalt (heute fest im CSS)                                                                                       |
| Raster des Dashboards                  | 60 Spalten und Zeilen von 8 px statt 24 und 16 px; der Abstand liegt am Visual, nicht im Raster (7.2)                                       |
| `dashboard.page.spacing.padding`       | Innenrand des Rasters (heute fest im CSS)                                                                                                   |
| Auge an `AxisLabels`                   | Achsen-Labels ausblenden (`axisLabel.show`)                                                                                                 |
| `AxisLabels` an der Farbskala          | Drehung und Datumsformat an der Skala                                                                                                       |
| Datumsfeld auf Farbe bei Scatter       | fortlaufende Skala statt Kategorien                                                                                                         |
| Datenlabels                            | Pie und Donut starten mit Labels, alle anderen ohne (`dataLabelsOnCreate`)                                                                  |
| Undo bei Aggregation                   | jeder Wechsel ein eigener Schritt                                                                                                           |
| Card: Feld ablegen                     | Aggregation bleibt gespeichert, `count` beim Lesen                                                                                          |
| Stilwechsel                            | eigene Werte bleiben (heute überschreibt der Stil alles)                                                                                    |
| Tooltip                                | Fläche wie der Container, mit Körnung und Verlaufsrand; eigene Werte bleiben beim Stilwechsel                                               |
| Controls auf der Dashboard-Seite       | folgen dem Stil über `styleToTokens`                                                                                                        |
| Format-Panel                           | ein kleines Label über jedem Feld; Präfix/Suffix und Länge/Dicke der Farbskala direkt in einer Zeile                                        |
| Legende                                | Symbol und Größe der Einträge sind im Panel einstellbar (heute nur im Modell)                                                               |
| Setup                                  | jeder Feld-Slot eine breite Zeile mit Label                                                                                                 |
| Achsen                                 | Min · Max (`range`) im Panel einstellbar (heute nur im Modell)                                                                              |
| Tooltip                                | keine Verzögerung mehr im Modell (war immer 0)                                                                                              |
| Format-Panel                           | was das Setup ausschließt, fehlt; was ein Wert ausschließt, ist gedämpft                                                                    |
| Card                                   | Zeile unter dem Wert nennt die Aggregation oder einen eigenen Text, davor die Auswahl; Titel ohne Aggregation; beide Zeilen mit Ausrichtung |
| Setup                                  | Aggregation und Zeitraster unter ihrem Slot; der Kopf „Fields“ zeigt den Datensatz                                                          |
| Kompakte Zahlen                        | erst ab einem Betrag von 1.000: 78.104 bleibt 78.1 statt 78, mit USD $78.10; auch an der Farbskala                                          |

## 13. Wo was liegt

Stück 11, Schritt 4. Der Baum bleibt bis zum Ende des Umbaus hier; die
allgemeinen Ordnerregeln und die Prüfungen stehen in `DEVELOPMENT.md`
§21 (15.1).

```text
src/
  app/                Schale: App, NavigationRail
    workspaces/       DashboardsWorkspace, DatasetsWorkspace: setzen Teile zusammen
  editor/             Bearbeiten: Sitzung (aktiv, Datenauswahl, Undo), Canvas,
                      EditorToolbar, Befehle (commands/),
                      NavigatorPanel, InspectorPanel, DashboardFormat, Drag-and-drop
  ai/                 Ask Cevyn: Tab Assistant, useAssistant, API, AssistantActions
  dashboard/          das Dokument: Dashboard, DashboardPage, Aktionen, Reducer,
                      PAGE_SECTION_FORM, resolvePage; Migrationen mit der Persistenz
  visuals/            was alle Visuals teilen: Registry, Visual (= Chart | Card),
                      createVisual, updateVisual, copyVisual, VisualView,
                      VisualTitle, VisualSetup, VisualFormat, VisualPicker,
                      FieldControl, FieldDropOverlay, CONTAINER_SECTION_FORM,
                      TITLE_SECTION_FORM, place.ts
  charts/  cards/     die Arten, innen wie das Modell (siehe unten)
  visuals/definition/ was eine Art umsetzt: VisualDefinition, VisualBase,
                      VisualContainer, FieldSlot, FormContext,
                      VisualContentProps, VisualContext,
                      useVisualEnvironment
  datasets/           Datensätze: Typen, API, Felder und Rollen, DatasetsProvider,
                      DatasetTree, FieldChip, DataProfile
    table/            die Datentabelle zum Erkunden, kein Visual; geplant
                      als eigene Schicht über queries (Slice 16)
  queries/            Aggregation, QueryFilter, Datenauswahl
  style/              Stil: Rezepte, resolveStyle, styleSurfaces, resolveSurface,
                      StylePreview, STYLE_SECTION_FORM, styleToTokens
  shared/
    pathIcons.ts      createPathIcon, Buchstaben-Icons; unterste Schicht, auch für blocks/
    mergePatch.ts     Patch in einen Wert mischen; gleicher Inhalt = dasselbe Objekt
    blocks/           je Baustein eine Datei: Typ, Standard, Optionen,
                      CSS-Umrechner und seine Beschreibung (STROKE_GROUP_FORM)
    format/           Werte als Text: formatNumber, formatDate
    api/              client, schema, useQuery
    ui/               Designsystem: kennt Bausteine, keine Visuals, Arten, Datensätze
      theme/          App-CSS
      primitives/     bedienbar: Button, IconButton, Chip, Input, NumberInput, TextInput,
                      EditableText, SelectButton, SelectMenu, SwatchButton, Popover, Menu, Tabs, TreeView
      display/        zeigt oder rahmt nur: EmptyState, ErrorBoundary, IconBadge,
                      OptionLabel, Panel, SurfaceLayers, SurfaceBorder
      form/           die Ebenen: Section.tsx, Group.tsx, Row.tsx, Control.tsx,
                      je Datei Komponente + ihre Grammatik; FormHead, VisibilityControl,
                      createParts, getShownRows
      controls/       die Control-Arten, je Datei Komponente + ihre Form
```

- **Schichten:** Reihenfolge und Ausnahmen stehen in `DEVELOPMENT.md`
  §21 (Schichten); Schritt 5 macht daraus eine Prüfung.
- **In `shared/ui` liegt nur, was mindestens zwei Bereiche nutzen oder
  was Material der Controls ist.** Was nur ein Bereich braucht, liegt bei
  ihm: `MiniHistogram` und `Tile` ziehen nach `datasets/` (das
  Datasets-Stück entscheidet über sie). `TreeView` bleibt geteilt (Tab
  Data, später der Ebenen-Baum). `containers/` und `tiles/` entfallen.
- **`FieldControl` ist keine Control-Art.** Er kennt `FieldSlot` und
  `DataField`, die über `shared/` liegen; `VisualSetup` setzt ihn je Slot
  aus `getFieldSlots` direkt ein.
- **`Section` hat keinen Kopf**, ihr Name und ihr Auge stehen in der Reihe
  der Teile (6.5). Es gibt kein `Collapsible`.
  `DataProfile` nimmt bis zum Datasets-Stück `<details>` statt `Group`.
- **Die Control-Tabelle** (`kind` → Komponente) reicht ein Context von
  oben (`FormProvider`). Sonst wäre die Rekursion ein Kreis zur
  Laufzeit: `Group` → `Control` → `ListControl` → `Group`. So zeichnen
  auch andere Formular-Systeme (JSON Forms) verschachtelte Formen.
- **`dashboard/`:** Ask Cevyn und der Editor brauchen beide die
  Aktionen. Lägen sie im Editor, wäre `ai/` ↔ `editor/` ein Kreis.
- **`visuals/definition/`** ist der Vertrag der Arten (wie bei
  Plugin-Systemen). Er kennt nur `AnyVisual`, nie `Visual` (2.1). Die Arten importieren aus `visuals/` nur ihn; alles
  andere in `visuals/` liegt über den Arten und darf die Registry fragen.
- **Workspaces** sind Sache der App: Sie setzen die Teile eines Bereichs
  zusammen, die Bereiche wissen nichts von der Navigationsleiste.
- **Eine Art ist innen gebaut wie ihr Modell**, nicht wie die Tabs:

  ```text
  charts/
    chartDefinition.ts       Chart = { data, appearance }, Standardwerte, Bauplan
    chartTypeDefinitions.ts  chartIcons.ts
    ChartContent.tsx  EChart.tsx  getNumericDomain.ts  usePrefersReducedMotion.ts
    data/          chartFieldSlots.ts  order.ts  resolveChartData.ts
                   createChartQuery.ts  chartsApi.ts  useChartResult.ts  getChartTitle.ts
    appearance/    resolveChartAppearance.ts
      marks/  axes/  legend/  colorScale/  tooltip/   je Section ein Ordner
    echarts/       der Adapter, darin plot/
  cards/
    cardDefinition.ts  CardContent.tsx
    data/          cardFieldSlots.ts  resolveCardData.ts  useCardResult.ts
                   cardsApi.ts  getCardTitle.ts
    appearance/    resolveCardAppearance.ts
      value/       value.ts
  ```

  `visuals/VisualSetup` zeichnet `data/` jeder Art, `visuals/VisualFormat`
  ihre Sections aus `appearance/`. `visuals/` selbst hat keinen
  Datenteil.

- **Kein `types.ts`.** Ein Typ liegt in der Datei, die ihn festlegt:
  neben seinen Standardwerten, seiner Form oder der Funktion, die ihn
  erzeugt (`Chart` in `chartDefinition.ts`, `LegendAppearance` in
  `legend/legend.ts`, `DashboardAction` in `dashboardReducer.ts`,
  `ResolvedStyle` in `resolveStyle.ts`). `visuals/definition/visualDefinition.ts`
  ist der Vertrag, `visuals/visual.ts` hält `Visual` mit seinen
  Funktionen. Ausnahmen: `shared/api/schema.ts` (erzeugt) und
  `datasets/` bis zu seinem Stück.
- **Was zwei Arten gleich tun, liegt einmal darunter** (`visuals/`,
  `queries/`, `shared/`); die Art liefert nur, was bei ihr anders ist.
  Allgemeiner Code (`visuals/`, `dashboard/`, `ai/`, `editor/`)
  vergleicht nie `kind` mit einem Namen, er fragt die Registry.
  `jscpd` meldet Kopien als Fehler (Schritt 5).
- **Formen neben ihrem Typ, auch für Controls:** `AGGREGATION_CONTROL_FORM`
  in `queries/aggregations.ts`, `TIME_GRAIN_CONTROL_FORM` in
  `shared/blocks/timeGrain.ts`, `ORDER_GROUP_FORM` in `charts/data/order.ts`.
- **Ein Baustein in `shared/blocks/`** ist ein Typ mit eigener Form
  oder einer, der an mehreren Stellen vorkommt. Teil-Typen, die nur in
  einem Baustein vorkommen, bleiben bei ihm (`Side` bei `Anchor`,
  `GradientStop` bei `Paint`, `Grain` bei `Material`, `LineStyle` bei
  `Stroke`, `FontFace` bei `TextStyle`, `CurrencyCode` bei `NumberFormat`).
- **Jede Datei des Zielbilds mit ihren Symbolen** steht im Anhang des
  Inventars („Zielbild“). Die Probe von Schritt 4 läuft per Skript: Jedes
  bleibende und jedes neue Symbol hat genau eine Datei, jede Datei liegt
  im Baum, kein Symbol liegt in zwei Dateien (787 Symbole).
- **Spätere Arten** liegen flach neben den anderen: `tables/` (Table-
  Visual), `slicers/` (Slicer, ROADMAP). Ihr Inhalt liegt in ihrem
  Ordner und baut auf `shared/ui` (Controls, ein Raster), wie
  `charts/` auf ECharts baut. Nutzen zwei Stellen dasselbe Raster, zieht
  dessen fachfreier Teil nach `shared/ui`.

| Heute                    | Neu                                    |
| ------------------------ | -------------------------------------- |
| `objects/`               | `visuals/`, `visuals/definition/`      |
| `workspace/`             | `editor/`, `dashboard/`                |
| `actions/`, `ai/`        | `ai/`                                  |
| `dashboardStyle/`        | `style/`                               |
| `styles/`                | `shared/ui/theme/`                     |
| `table/`                 | `datasets/table/`                      |
| `datasets/DataPanel.tsx` | `app/workspaces/DatasetsWorkspace.tsx` |

### 13.1 Prüfungen (Schritt 5)

Welche Werkzeuge was sichern, steht in `DEVELOPMENT.md` §21 (Prüfungen).
Seit Slice 2 laufen sie streng in `scripts/check.sh`, ohne `legacy/`:

- **Grenzen und Probe** stehen in `frontend/eslint.config.js`: die
  Schichten als Liste `LAYERS`, die Probe als Regeln mit
  `no-restricted-syntax` statt als eigenes Skript. Eine Datei außerhalb
  der Schichten ist ein Fehler.
- **`legacy/`:** Neuer Code importiert nie daraus, auch CSS nicht. Die
  Ausnahme für `main.tsx` (`allowImports('entry', ['legacy'])`) und die
  Ausnahmen in `knip.json`, `.jscpd.json` und `check:cycles` entfallen in
  Slice 17.
- **Basis nur für `legacy/`:** `legacy/` zählt für `knip` als Nutzer.
  Was nur dort gebraucht wurde, meldet `knip` ab Slice 17.
- **Ungenutztes CSS, ab Slice 17:** Kein Werkzeug sieht heute CSS-Klassen
  oder Tokens, die niemand mehr nutzt. Mit dem Löschen von `legacy/` kommt
  ein kleines Skript in `scripts/check.sh`, das beide meldet; vorher zählte
  alles mit, was nur das alte Frontend braucht. Zusammengesetzte Namen
  (`is-${kind}`) erkennt es am festen Anfang.
- **Vorbau:** Baut ein Slice Code, dessen Verbraucher später kommt, trägt
  er den Ordner als `entry` in `knip.json` ein (zusammen mit
  `src/main.tsx`). Der Slice, der ihn anschließt, streicht ihn;
  spätestens in Slice 17 ist die Liste leer.
- **Tests der Bausteine:** Die Schichten ordnen, was in der App läuft,
  Tests gehören nicht dazu. Nur `*.test.ts` in `shared/blocks/` dürfen
  deshalb `shared/ui/form/formRules` importieren, sonst nichts aus
  `shared/ui`. Die Formen aller Bausteine prüft `blockForms.test.ts`.
- **Beispiele in Optionen** („Mar 2025“, „1.2K“) stehen als fester Text
  in `shared/blocks/`, weil `format` darüber liegt. Ein Test in
  `shared/format/` vergleicht sie mit der echten Ausgabe.

**Die Probe** prüft:

- kein `types.ts` (Ausnahme `datasets/` bis zu seinem Stück);
- kein Vergleich von `kind` mit einem Art-Namen außerhalb der Registry
  (`visuals/registry.ts`) und der Arten;
- kein Vergleich von `type` mit Charttyp-Namen außerhalb von
  `chartTypeDefinitions.ts` (8.2); eine neue Art oder ein neuer Charttyp
  kommt in die Namenslisten der Config;
- Beschreibungen heißen `…_SECTION_FORM`, `…_GROUP_FORM`,
  `…_CONTROL_FORM`, `…_GROUP_ENTRIES`.

**Die Form-Tests** (je Section und Baustein) nutzen
`getGroupFormIssues` und `getSectionFormIssues` aus
`shared/ui/form/formRules.ts` und prüfen: Jeder Schlüssel
kommt genau einmal vor (6.4); „Layout“ enthält nur `position`, `anchor`,
`size`, `spacing` (6.4); ein Feld mit `when` und ein innerer Baustein
stehen allein in ihrer Zeile (6.2); `switch` bietet jede Variante genau
einmal an; jeder Resolver lässt kein `null` aus dem Stil übrig (11.5).

**Aus der alten Config fällt weg:** `eslint.boundaries.config.js`, die
Schichten von `shared/ui` nach Ordnern (`primitives` → `controls` →
`rows` → `groups` → `containers`), `editorFrame`, `editors`, `uiViews`,
`orchestration`, `table` als Art.

**Schluss-Probe des Plans** (per Skript, Stand 15.12.2026): alle
870 Symbole und 341 Dateien mit Urteil und Zielpfad; 718 bleibende und
neue Symbole in genau einer Datei, keine Datei außerhalb des Baums;
alle Namen in den Spalten „Heute“ gibt es im Code; die Schichtfolge hat
keinen Kreis.

## 14. Format-Klick (gelöscht)

Formatieren per Klick auf den Canvas entfällt ganz. Kommt es zurück,
meldet ein Klickziel einfach seinen `SectionKey`. Steht in Abschnitt 17.

## 15. Stück 12: Regeln, Begriffe und Docs

### 15.1 Eine Quelle für die Regeln

Ab dem Doku-PR zu Beginn des Umbaus (15.5) stehen die Regeln für neuen
Code an genau einer Stelle: `DEVELOPMENT.md` §21, zusammen mit den
Namen, den Begriffen und den Prüfungen.

- **Dorthin ziehen aus diesem Plan:** die Grundregeln (Abschnitt 1), die
  Ordnerregeln aus 13, die Prüfungen aus 13.1 und die Begriffe (15.3).
  Hier bleibt an ihrer Stelle ein Verweis.
- **Hier bleibt das Zielbild:** Typen, Formen, Sections, Baum, die
  Tabellen „Heute → Neu“ und das Inventar. Die Panel-Regeln (6.2, 6.4)
  bleiben ebenfalls hier, bis es das Panel gibt. Am Ende des Umbaus
  zieht das Zielbild nach `ARCHITECTURE.md` und `DESIGN_SYSTEM.md`, und
  dieser Plan wird gelöscht.
- **Die Regeln gelten für neuen Code.** Der Bestand wird nicht
  angepasst, sondern ersetzt (Stück 13).

### 15.2 Das neue §21

Steht in `DEVELOPMENT.md` §21: Prinzipien S1–S6, C1–C11, P1; Modell
M1–M9; Schichten; Namen; Prüfungen. Die Nummern sind neu vergeben.

### 15.3 Begriffe

Das Glossar steht in `DEVELOPMENT.md` §21 (Begriffe).

### 15.4 `DEVELOPMENT.md` §1–20

Alles, was nicht mehr gilt, fällt weg; was an zwei Stellen steht, bleibt
an einer.

| Abschnitt                               | wird                                                                                           | Grund                                                                                                                                                                   |
| --------------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 Ziel                                  | bleibt, zwei Zeilen                                                                            | –                                                                                                                                                                       |
| 2 Line Length                           | bleibt, zwei Zeilen: Prettier 80, Ruff 79 setzen sie                                           | –                                                                                                                                                                       |
| 3 Language                              | bleibt kurz, ohne Beispiele (ChartSpec, Build Panel, Data Engine)                              | die Begriffe stehen im Glossar                                                                                                                                          |
| 4–7 Scope, Erlaubnis, erst lesen, Reuse | ziehen als harte Regeln nach `AGENTS.md`                                                       | stehen heute doppelt                                                                                                                                                    |
| 8, 9 Frontend, Backend                  | Stack ein Satz in `AGENTS.md`; `.env` bleibt als „Lokal starten“                               | Rest steht in M, C und `ARCHITECTURE.md`                                                                                                                                |
| 10 Types                                | entfällt                                                                                       | C1, M3, S5                                                                                                                                                              |
| 11 CSS                                  | entfällt                                                                                       | C11; `styles/` heißt `shared/ui/theme/`                                                                                                                                 |
| 12 Icons                                | bleibt, zwei Zeilen                                                                            | –                                                                                                                                                                       |
| 13 Verification                         | bleibt gekürzt: `check.sh`, API-Typen, Tests, Smoke                                            | „Strukturberichte melden nur“, Zahlen in ROADMAP 3.14 und Lösch-Scan entfallen; Smoke ohne Untergruppen und Data View                                                   |
| 14, 15 Abschluss, Doku-Check            | ein Abschnitt „Fertig heißt“, fünf Zeilen                                                      | welche Doc wann: Karte in `AGENTS.md`                                                                                                                                   |
| 16 Git Checkpoints                      | bleibt, dazu der Ablauf je Slice: Branch, PR, Merge-Commit (16.1); `AGENTS.md` verweist darauf | stand doppelt; der PR-Ablauf fehlte                                                                                                                                     |
| 17 Kommunikation                        | bleibt gekürzt                                                                                 | –                                                                                                                                                                       |
| 18 Slices und Übergaben                 | bleibt gekürzt                                                                                 | Graphify-Zeile entfällt; die Übergabe nennt keinen erledigten Stand (der steht in Git) und hält fest, dass der Nutzer den Code eintippt; Beispielpfade aus dem Zielbild |
| 19 Code Structure                       | bleibt, neue Beispiele                                                                         | `objects/object.ts` → `charts/chartDefinition.ts`; JSDoc-Beispiel ohne Format-Stift                                                                                     |
| 20 Issues und Labels                    | bleibt                                                                                         | `area:datasets` statt `area:data`                                                                                                                                       |

### 15.5 Die Docs: Aufgabe, Größe, Zeitpunkt

Jede Doc hat eine Aufgabe und eine Größe. Sie beschreibt den Stand,
nicht den Weg dorthin; Erledigtes steht in Git, PRs und geschlossenen
Issues. Jede Tatsache steht an einer Stelle, die anderen verweisen.
Was ein Werkzeug prüft, braucht keine Prosa.

| Datei               | Aufgabe                                                                 | max. Zeilen |
| ------------------- | ----------------------------------------------------------------------- | ----------- |
| `AGENTS.md`         | Einstieg: harte Regeln, Befehle, Karte der Docs                         | 150         |
| `DEVELOPMENT.md`    | wie man arbeitet: Ablauf, Prüfungen, Git, Issues, §21                   | 400         |
| `ARCHITECTURE.md`   | wie das System gebaut ist: Modell, Datenfluss, Schichten, Stil, Backend | 400         |
| `DESIGN_SYSTEM.md`  | wie die Oberfläche aussieht: Tokens, Panel-Regeln, Icons                | 300         |
| `PRODUCT_VISION.md` | warum und für wen                                                       | 150         |
| `ROADMAP.md`        | aktueller Slice und die nächsten, je zwei bis drei Zeilen               | 100         |
| `ORCHESTRATION.md`  | Rolle des Orchestrators, ohne offene Fäden                              | 80          |

Zusammen etwa 1.600 statt rund 9.400 Zeilen. `scripts/check.sh` prüft
die Größen (P1).

**Schritt 1, der Doku-PR vor dem ersten Code:**

- neu geschrieben: `AGENTS.md` (15.6), `DEVELOPMENT.md` (15.2–15.4),
  `ROADMAP.md` (aus Stück 13), `PRODUCT_VISION.md`, `ORCHESTRATION.md`;
- entfallen: `COMPONENTS.md`, `design-findings.md` (was nach dem neuen
  Konzept noch gilt, wird ein `design`-Issue), der Skill
  `.claude/skills/deletion-scan/`;
- `ARCHITECTURE.md` und `DESIGN_SYSTEM.md` bekommen oben nur den
  Hinweis „veraltet; das Zielbild steht in `FOUNDATION.md`“;
- in diesem Plan werden Abschnitt 1, die Regeln aus 13 und 13.1 und
  15.2–15.3 zu Verweisen auf §21;
- je Zeile aus Abschnitt 17 ein `idea`-Issue; die offene „leere
  Kategorie“ des alten Glossars wird ein `tech-debt`-Issue;
- die Links in `README.md` passen zu den Docs.

**Schritt 2, am Ende des Umbaus:** `ARCHITECTURE.md` und
`DESIGN_SYSTEM.md` werden aus dem fertigen Code neu geschrieben, mit
dem Zielbild aus diesem Plan als Vorlage. Danach werden `FOUNDATION.md`
und `FOUNDATION_INVENTORY.md` gelöscht.

### 15.6 Gerüst von `AGENTS.md`

`AGENTS.md` ist die einzige Datei, die jeder Agent sicher liest (Claude
Code ohne `CLAUDE.md`, Codex). Sie enthält, was in jeder Aufgabe gilt,
und verweist für alles andere.

```text
# Cevyn – Agent Instructions
Cevyn in zwei Sätzen. Stack: React, TypeScript, Vite, ECharts, dnd-kit ·
FastAPI, Polars, uv. Ordner: frontend/, backend/, docs/, scripts/.

## Harte Regeln
 1. Code nur auf ausdrücklichen Auftrag; Diskussion ist keine Erlaubnis.
 2. Anwendungscode tippt der Nutzer selbst: der Agent zeigt Codeblöcke
    (DEVELOPMENT §18) und ändert keine Code-Dateien.
 3. Erst lesen, dann planen: Bestehendes suchen und erweitern (C6).
 4. Nur die Aufgabe; was außerhalb liegt, wird ein Issue.
 5. Neuer Code folgt DEVELOPMENT §21; scripts/check.sh ist vor dem
    Abschluss grün.
 6. Docs beschreiben nur Umgesetztes; Geplantes heißt geplant.
 7. Nie committen oder pushen ohne Auftrag; Checkpoint vorschlagen
    (DEVELOPMENT §16).
 8. Öffentliches Repo: keine Secrets, keine persönlichen oder
    beruflichen Screenshots.
 9. Docs Deutsch; Code, Kommentare und Commits Englisch.
10. Backend nur mit uv (uv add, uv run), nie pip; polars bleibt < 2.

## Befehle          check.sh und Varianten, api:types, App starten
## Docs             Tabelle: Datei · Aufgabe · max. Zeilen · ändern, wenn
## Issues           Typ, Bereich, Priorität; Regeln in DEVELOPMENT §20
## Während des Umbaus
FOUNDATION.md ist das Zielbild; ARCHITECTURE.md und DESIGN_SYSTEM.md
sind veraltet. Der Abschnitt entfällt am Ende des Umbaus.
```

### 15.7 Was wegfällt

| Heute                                                                                                                               | Neu                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Ebenen Container, Element, Group, Row, Control, Primitive; Endungen `…Element`, `…Editor`; Basis `Editor`                           | Tab, Section, Group, Row, Control aus Formen (6.1)          |
| `getVisibility`, eigene Zeilen als `children`, Untergruppen, Group-Varianten, „Hülle nur mit Fachwissen“, „Kleine Group im Element“ | Formen; `Group` zeichnet (6.3)                              |
| „Ein Popover beginnt eine neue Hierarchie“, Grenztyp `editors`                                                                      | `details`-Popover zeichnet `Group` aus der Form (6.6)       |
| Ausnahmen-Liste (`ObjectFrame`, `ObjectPicker`, `StyleGallery` …)                                                                   | `gallery`-Control, Rollenwörter                             |
| S1 „Domäne zuerst“ mit der Liste der alten Ordner                                                                                   | Schichten (13)                                              |
| S6 mit `objectDefinitions`                                                                                                          | M6, S6                                                      |
| M3 „Spec wie das Panel“                                                                                                             | Sections aus `appearance` (6.1), Sammelgroup „Layout“ (6.4) |
| Glossar: Element, Details, Objekt, Workspace als Arbeitsumgebung, Style-Rezept, Präfix `Object…`                                    | Section, Popover `details`, Visual, Editor, Stil, `Visual…` |
| Berichte, die nur melden; Zahlen in ROADMAP 3.14                                                                                    | Prüfungen scheitern in `check.sh`                           |
| `check:boundaries` mit eigener Config                                                                                               | Grenzen in `eslint.config.js` (13.1)                        |
| Skill `deletion-scan`                                                                                                               | der Umbau löscht nach Plan                                  |
| `COMPONENTS.md`, `design-findings.md`                                                                                               | Ordnerregeln und Namen; `design`-Issues                     |
| §4–7, §10, §11, §14, §15 von `DEVELOPMENT.md`, Graphify-Zeile                                                                       | `AGENTS.md`, §21                                            |
| Cascade Layers je Ebene (ROADMAP 3.14, Teil 10)                                                                                     | C11; die Komponenten werden neu geschrieben                 |
| Label `accessibility` (unbenutzt)                                                                                                   | gelöscht                                                    |

## 16. Stück 13: Reihenfolge der Umsetzung

### 16.1 Grundsätze (Paket 1)

- **Das Inventar wird zu Beginn des Umbaus eingefroren.** Es ist ein
  Schnappschuss des alten Codes; neu erzeugen ergäbe während des Umbaus
  keinen Sinn, und die Urteile stünden sonst zweimal (Plan und Skripte).
  Der Doku-PR ersetzt seinen Kopf:

  ```text
  Stand bei Umbau-Start, von Hand gepflegt.
  Bei Widerspruch gilt FOUNDATION.md.
  ```

  - Ändert sich der Plan, ändert ein Doku-Commit Plan und betroffene
    Inventar-Zeilen gemeinsam (Zeile und Anhang „Zielbild“).
  - Das Inventar zeigt keinen Fortschritt; der steht in Roadmap und PRs.
  - Bis zum Start bleibt der Anwendungscode unverändert.
  - Entfällt: „Erzeugt aus dem Code … Nicht von Hand bearbeiten“; die
    Hilfsskripte kommen nicht ins Repo.

- **`main` bleibt nach jedem Slice grün und lauffähig.** Ein Slice ist
  ein Chat, ein Branch (`slice/<n>-<name>`) und ein PR; der Nutzer merged
  mit Merge-Commit (`DEVELOPMENT.md` §16); `scripts/check.sh` ist grün, die App startet.
  Kein langer Umbau-Branch.
- **Neu wird daneben aufgebaut, das Alte nicht umgebaut:**

  ```text
  src/legacy/…   altes Frontend: eingefroren, ungeprüft
  src/charts/…   neues Frontend am Zielort: streng geprüft
  main.tsx       mit ?next das neue Frontend, sonst das alte
  ```

  - Das alte Frontend zieht einmal nach `legacy/` (per Skript, Importe
    mit). Was sich laut Plan gar nicht ändert und von beiden genutzt
    wird, zieht gleich an seinen Zielort; `legacy/` importiert es von
    dort. Geteilte Dateien ändern sich danach nur ergänzend; ändert sich
    ihre Form, entsteht die neue Datei am Zielort und die alte bleibt in
    `legacy/`.
  - Neuer Code importiert nie aus `legacy/` (Grenzprüfung). Zwischen Alt
    und Neu gibt es keinen Adapter.
  - Das Backend ändert sich bis zum Umschalten nur ergänzend; was das
    alte Frontend bricht, kommt erst im Umschalt-Slice.
  - Alle Prüfungen laufen streng, nur `legacy/` ist ausgenommen; eine
    Liste mit `--suppress-all` ist dann voraussichtlich nicht nötig.
  - Am Ende: Schalter weg, `legacy/` gelöscht, Prüfungen über ganz `src/`.

- **Smoke-Bilder:** Die alte Suite läuft unverändert weiter, solange es
  `legacy/` gibt; das alte Frontend ändert sich nicht, also bleibt sie
  grün und schützt die geteilten Dateien. Alte Bilder werden nie
  aktualisiert, nur gelöscht (mit `legacy/`). Das neue Frontend prüfen
  bis dahin Form- und Unit-Tests und je Slice eine kurze Klickliste im
  Browser; eine neue Suite mit neuen Bildern kommt am Ende.
- **Entfällt:** das alte Panel Stück für Stück umbauen; Adapter zwischen
  altem und neuem Modell; Listen alter Ordner in der Prüf-Konfiguration;
  alte Referenzbilder nachziehen.

### 16.2 Die Slices (Paket 2)

Das Modell entsteht von unten nach oben und wird durch Tests geprüft,
die Oberfläche dort, wo man sie sieht. Formen entstehen mit ihren Typen
(S4), deshalb zeigt das Format-Panel in Slice 14 alle Sections auf
einmal. Kein dünner Durchstich: Er hieße, Typen halb anzulegen (M3).

| #   | Slice                   | Inhalt                                                                                                                                                                                                                                                                                                                                                                                                                                  | Dateien       | geprüft durch                                       |
| --- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | --------------------------------------------------- |
| 0   | Doku                    | 15.5, Schritt 1; Inventar-Kopf (16.1); Issues                                                                                                                                                                                                                                                                                                                                                                                           | –             | Lesen                                               |
| 1   | Umzug                   | altes Frontend nach `legacy/`, Schalter `?next`, die unveränderte Basis am Zielort                                                                                                                                                                                                                                                                                                                                                      | 43            | alte Smoke-Suite, pixelgleich                       |
| 2   | Prüfungen               | 13.1 und 15.2: Grenzen mit `legacy`, Kreise, Kopien, Ungenutztes, Probe, `lint-imports`, Doc-Größen (ohne `ARCHITECTURE.md` und `DESIGN_SYSTEM.md` bis Slice 20)                                                                                                                                                                                                                                                                        | Konfiguration | `check.sh` streng                                   |
| 3   | Grammatik               | `shared/ui/form/`, Formen der Control-Arten (nur Typen), `colorPresets`, Form-Test-Helfer (`formRules`); aus `shared/blocks/` `color` und die Typen von `paint`, `anchor`, `alignment`                                                                                                                                                                                                                                                  | 24            | Tests des Helfers, Typ-Test                         |
| 4   | Bausteine               | `shared/blocks/` mit ihren Formen, `shared/format/`                                                                                                                                                                                                                                                                                                                                                                                     | 24            | Form- und Unit-Tests                                |
| 5   | Stil                    | `style/`, `StylePreview`, Flächen-Zeichnung (`SurfaceLayers`, `SurfaceBorder`)                                                                                                                                                                                                                                                                                                                                                          | 11            | kein `null` übrig (11.5)                            |
| 6   | Daten und Vertrag       | Kern von `datasets/`, `queries/`, `visuals/definition/`; `shared/blocks/place.ts`                                                                                                                                                                                                                                                                                                                                                       | 13            | Unit-Tests                                          |
| 7   | Chart: Modell und Daten | `chartTypeDefinitions`, `ChartData`, `charts/data/` ohne Feld-Slots; `getKey` im Select                                                                                                                                                                                                                                                                                                                                                 | 12            | Unit-Tests                                          |
| 8   | Chart: Optik            | vorab die Grammatik (6.5, 6.6): `icon` an Zahlenfeld, Regler und Section, Zeile mit Label; Formen von Position, Size, Shadow, Effekt und Stil nachziehen, `shared/pathIcons.ts`, Icons an `SORT_OPTIONS`; dann `charts/appearance/`: Typen, Formen, Auflösen; `Chart`, `ChartAppearance`, `ChartFormContext`, `dataLabelsOnCreate`, `chartFieldSlots`, `getFieldSlots(visual, data)`, `charts/appearance/symbol.ts`, `createAutoOption` | 24            | Form-Tests, Auflösen                                |
| 9   | Chart: Zeichnen         | `charts/echarts/`, `ChartContent`, `EChart`, Legende, Farbskala, Titel im Chart (`PartTitle`, `getTitleCss`); das Objekt `chartDefinition`                                                                                                                                                                                                                                                                                              | 49            | Unit-Tests                                          |
| 10  | Card                    | `cards/`; Gemeinsames von Chart und Card eine Schicht tiefer (`fill…`, `getNullPaths`, `useVisualEnvironment`)                                                                                                                                                                                                                                                                                                                          | 17            | Form- und Unit-Tests                                |
| 11  | Visual und Dashboard    | Registry, `visual.ts`, Container, Titel, `place` mit dem feineren Raster und den Größen aus 7.2, `dashboard/`, `shared/mergePatch.ts`                                                                                                                                                                                                                                                                                                   | 14            | Reducer-Tests                                       |
| 12  | Schale                  | `app/` nach 10.6 und Zielbild #132 (`Activity`, `ErrorBoundary`, Rail als oberste Ebene), `Toolbar`, `EditorToolbar` mit Undo, Redo, Einklapp-Knöpfen und dem Namen des Dashboards, `Tabs`, `editor/commands/` (Verlauf und Panels), Editor-Zustand und Undo, Navigator und Inspector als Rahmen mit ziehbarer Breite, `DatasetsWorkspace` als Rahmen mit Toolbar                                                                       | 34            | Klickliste                                          |
| 13  | Canvas                  | Raster, `GridItem`, Griffe, `VisualView`, `VisualTitle`, Page ohne Titelzeile und Rahmen (7.1); `Popover` (`menu`), ＋ mit Picker in der `EditorToolbar`; `EditorDnd` zum Verschieben ohne Griff (7.5); `Menu`, `VisualMenu` und die Befehle am Visual (duplizieren, löschen; 7.6); Beispiel-Dashboard unter `?next&example=<stil>` (`app/exampleDashboard.ts`, bis Slice 15); der Inspector zeigt immer Setup und Format (10.1)        | 21            | Klickliste                                          |
| 14  | Format-Panel            | zuerst Form und Farben der App mit einem Zahlenfeld (10.7), Pause zum Ansehen; dann Reihe der Teile und Komponenten von `Section`, `Group`, `Row`, `Control`, alle Controls, `CONTROLS`, `FormProvider` mit Farbvorgaben, `Popover` (`details`) mit Kopf, `ColorPicker`, `SelectMenu`, `VisualFormat`, `DashboardFormat`; #44, #58                                                                                                      | 21            | Klickliste                                          |
| 15  | Setup und Daten         | Tab „Data“, `TreeView`, Setup-Tab, `FieldControl`, Felder ziehen (`EditorDnd`); Beispiel-Dashboard gelöscht                                                                                                                                                                                                                                                                                                                             | 11            | Klickliste                                          |
| 16  | Datasets-Workspace      | Profil, Kacheln, `datasets/table/`, Inhalt des `DatasetsWorkspace`                                                                                                                                                                                                                                                                                                                                                                      | 31            | Klickliste                                          |
| 17  | Umschalten              | `ai/` und Backend (Aktionen, `Aggregation` ohne `'none'`, Code-Namen ohne Marke, `APP_NAME` und `ASSISTANT_NAME`); Schalter weg, `legacy/` und alte Smoke-Suite gelöscht; Prüfung auf ungenutztes CSS (13.1)                                                                                                                                                                                                                            | 8 + Backend   | Klickliste 12–16 einmal, Prüfungen über ganz `src/` |
| 18  | Design                  | Grundlagen und Canvas-Dichte nach Zielbild #132: Tokens für Schrift und Abstände, Feinschliff der Flächentöne; die Dashboard-Stile gemeinsam durchgehen (18); Plot-Ränder nach Bedarf; #33, #37                                                                                                                                                                                                                                         | –             | Klickliste, vorher und nachher gemessen             |
| 19  | Neue Smoke-Suite        | Szenarien der alten Suite auf die neue Oberfläche, neue Bilder                                                                                                                                                                                                                                                                                                                                                                          | –             | die Suite selbst                                    |
| 20  | Docs Schritt 2          | 15.5, Schritt 2                                                                                                                                                                                                                                                                                                                                                                                                                         | –             | Lesen                                               |

- Welche Zieldatei in welchen Slice gehört, sagt die Spalte „Slice“ im
  Anhang des Inventars. Die Dateien der Grammatik entstehen in Slice 3
  mit ihren Typen und bekommen in Slice 14 ihre Komponente („3 / 14“);
  `paint`, `anchor` und `alignment` bekommen in Slice 4 ihren Rest
  („3 / 4“);
  `EditorDnd` entsteht in Slice 13 und lernt in 15 das Ziehen von Feldern.
- Slice 14 kommt in zwei PRs. Teil 1 (#144): Form und Farben, Reihe der
  Teile, `Section`, `Group`, `Row`, `Control` und die Arten `number`,
  `slider`, `text`, `toggle`, `segmented` und `select`. Teil 2: Auto und
  eigen am Group-Kopf, `color`, `paint`, `stops`, `list`, `anchor`,
  `gallery` und `DashboardFormat`. Der Plan für Teil 2 steht in der
  Beschreibung von #144.
- Bis Slice 15 haben nur die Charts des Beispiel-Dashboards Daten: sechs
  Visuals aus dem Datensatz `demo` (zwei Cards, Line, Bar mit Legende,
  Donut, Scatter mit Farbskala), angelegt über `createVisual`. Mit ihm
  prüfen Slice 13 und 14 Achsen, Legende und Farbskala.
- `chartDefinition.ts` wächst über drei Slices („7 / 8 / 9“): Slice 7
  `ChartData`, Slice 8 `Chart`, `ChartAppearance`, `ChartFormContext` und
  `DEFAULT_CHART_APPEARANCE`, Slice 9 das Objekt
  mit `Content`. Bis dahin nimmt `resolveChartData` nur `type` und
  `data` (8.3).
- Aus Slice 18 vorgezogen nach Slice 13: Ein neues Visual hat 8 px
  Rundung (`DEFAULT_SHAPE`) und 8 px Innenrand (`DEFAULT_SPACING`). Rundung
  und Innenrand hängen nicht voneinander ab; bei 8 px Innenrand schneidet
  auch die größte Rundung (32 px) keinen Text ab.
  Der Rand der Page ist gleich dem Abstand der Visuals (8 px,
  `DEFAULT_DASHBOARD`); die Scrollleiste liegt darin.
  Der Titel hat 13 px, die Caption der Card 12 px, ihr Wert ist
  `semibold`. Der Text der Stile ist weicher: `#DFE3EA` auf dunklem,
  `#27303F` auf hellem Grund.
- Der Abstand zwischen Titel und Inhalt bleibt bei 4 px
  (`DEFAULT_SPACING.gap`), in Slice 13 angesehen.
- Ask Cevyn kommt in Slice 17: Das Backend kann nicht ohne Wegwerf-Code
  beide Wortschätze bedienen.
- Design kommt nach dem Umschalten, weil beide Frontends sich `tokens.css`
  (Schrift, Abstände, Rundung) und die CSS der Bausteine teilen und die
  alte Suite sonst rot würde. Für die Farben gilt das nicht mehr, sie sind
  seit Slice 12 getrennt. Form und Felder kommen schon mit Slice 14 (10.7),
  weil das Format-Panel darauf aufbaut. Design kommt vor der neuen Suite,
  damit Referenzbilder und `DESIGN_SYSTEM.md` nur einmal entstehen.
- Slice 1 zieht nur Dateien an ihren Zielort, die sich laut Inventar gar
  nicht ändern und nur Unverändertes importieren (Theme-CSS, Primitives,
  Display, API-Client, kleine Helfer); CSS zieht mit seiner Komponente.
  Alles andere zieht nach `legacy/`.

### 16.3 Ablauf je Slice (Paket 3)

1. **Abgleich:** Der Agent liest nur, was sein Slice braucht: seine
   Zeile in 16.2, die dort genannten Plan-Abschnitte und die
   Inventar-Zeilen seines Slices (Suche nach der Spalte „Slice“), nie
   Plan und Inventar ganz. Er vergleicht mit dem Code und meldet Lücken,
   bevor er Code zeigt. Was den Plan ändert, kommt zuerst in den Plan (18).
2. **Übernehmen statt abtippen:** Ist eine Zieldatei eine alte Datei mit
   kleinen Änderungen, zeigt der Agent zuerst einen Kopier-Befehl aus
   `legacy/` und dann nur die Änderungen. Neue und stark geänderte
   Dateien tippt der Nutzer ganz.
3. **Code und Tests zusammen.**
4. **`scripts/check.sh`** ist vor jedem Commit grün, `--smoke` einmal am
   Ende des PRs; die alte Suite bleibt grün, solange es `legacy/` gibt.
5. **Klickliste** ab Slice 12, unter `?next`, die Konsole ohne Fehler.
6. **`ROADMAP.md`** nachgeführt, ein PR, der Nutzer merged.

### 16.4 Klicklisten

| #   | Punkte                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11  | Unit-Test im Reducer: Ein Patch an Container oder Titel lässt `data` und `appearance` dieselben Objekte; `place`: fünf Cards zu je 12 Spalten passen in eine Zeile                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 12  | Schale öffnet unter `?next`; Navigationsleiste wechselt die Workspaces, jeder mit eigener Toolbar; Panels über die Toolbar ein- und ausklappen, ohne Rest-Streifen, die Breite bleibt gemerkt; Panels ziehen (228–360 px), jeder Griff ändert nur sein eigenes Panel, nur der Canvas gleicht aus; Doppelklick auf den Griff setzt die Standardbreite, mit Fokus ← → Pos1 Ende; Mauszeiger am Griff `ew-resize`, an der Grenze nur die mögliche Richtung, auch beim Ziehen; Theme-Schalter in der Rail, hell und dunkel; Data und Ask per Pfeiltasten; Dashboard-Name in der Toolbar ändern, ein leerer Name behält den alten; Undo und Redo des Namens über Knopf und Tastenkürzel, die Panelbreite macht keinen Schritt; nach einem Absturz ist der Name mit „Try again“ noch da                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 13  | leere Page: Hinweis mit Knopf; Chart und Card über ＋ anlegen, Tooltip nennt den Typ; `?next&example=…` in allen fünf Stilen: Page neben den Panels; Page füllt den Raum, auch mit eingeklappten Panels; Charts wachsen beim Ziehen der Panels flüssig mit; Setup und Format per Pfeiltasten, beide auch ohne aktives Visual; Popover von ＋ deckend und heller als die Schale; überall anfassen und verschieben, danach kein Klick im Chart; Größe an Kanten und Ecken; ⋯ über, unter oder im Visual, weg beim Ziehen und beim Bearbeiten des Titels; Rechtsklick öffnet dasselbe Menü, im Textfeld das des Browsers; duplizieren und löschen über Menü und Kürzel, danach geht das nächste Kürzel; ⌫ im Inspector löscht nichts; Mauszeiger an den Griffen der Visuals: beide Richtungen, an der Grenze nur die mögliche, auch beim Ziehen; ansehen: Schritt des Rasters beim Ziehen und mit den Pfeiltasten; größerer Abstand lässt Raster und Page gleich breit; Undo und Redo; Titel direkt bearbeiten, nichts springt; Tooltip an Bar, Pie und Scatter; Klick auf Balken und freie Fläche; Bereich im Scatter ziehen, verschieben über Titel und Rand; Legende aus- und einblenden; Donut flacher und schmal ziehen, schmal weichen die Labels; Achsentitel mit Umbruch |
| 14  | jeden Teil über die Reihe wählen, auch per Pfeiltasten; Werte ändern wirken; Scrubben am Icon; Auge blendet Teil und Group aus; Auto und eigen, zurück mit dem Knopf im Kopf; Alignment der Card; Zahlenformat der Labels; Währung im Untermenü: beim Hovern, schräg hinein, Escape; Points auf Auto bei langer Linie mit Auswahl; Positionsraster; Felder und Tabs in beiden Themes: Form, ein Blau, kein Leuchten; Deckkraft am Icon scrubben; Popover von Farbe, Füllung und Schatten: Art wechseln, der Kopf bleibt stehen; Farbe aus dem Schatten heraus öffnen, Escape schließt erst die Farbe; Stopp hinzufügen, ziehen, entfernen, bei offener Farbe einen anderen wählen; Winkel rastet ein; Setup und Format auf einer Höhe mit Data und Ask; Auge des Teils in der Reihe; Panel bei 228 px: Icons scrollen, das gewählte ist ganz zu sehen; Rand der Page 0 px mit Scrollleiste; Page und Stil-Galerie; Stil wechseln; Scatter ohne Titel, Achsentitel und Legende: Reicht der Innenrand zum Anfassen?; ansehen: Groups mit nur einem Feld, z. B. Alignment der Card und Corner radius (6.6); starker Glow am Donut, nichts abgeschnitten                                                                                                                          |
| 15  | Felder in Slots ziehen und im Setup wählen; Aggregation und Zeitraster; Typ wechseln; Datenauswahl filtert die anderen Visuals; Achsen, Legende, Farbskala mit Daten                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 16  | Profil, Tabelle, Filter, Upload eines Datensatzes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 17  | Ask Cevyn legt Visuals an und ändert sie; die Punkte von 12–16 einmal ohne `?next`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 18  | Anteil des Canvas am Fenster und des Plots an einem Chart von 320 × 200 px, vorher und nachher; hell und dunkel; lange Achsen-Labels bleiben im Plot; Charts in Inter                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

### 16.5 Was wo gelöscht wird

| Slice    | gelöscht                                                                                                                                                                                                                           |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0        | `COMPONENTS.md`, `design-findings.md`, Skill `deletion-scan`                                                                                                                                                                       |
| 1        | nichts; alles zieht um                                                                                                                                                                                                             |
| 2        | `eslint.boundaries.config.js`, `check:boundaries`, `\|\| true` und `--no-exit-code` in den Skripten                                                                                                                                |
| 3–14, 16 | nichts; `legacy/` bleibt eingefroren (14: `glass.css` zieht dorthin, `IconButton.css` als Kopie)                                                                                                                                   |
| 15       | `app/exampleDashboard.ts` und sein Startzustand in `App` und `EditorProvider`; sonst nichts                                                                                                                                        |
| 17       | `src/legacy/` mit `glass.css`, `--blur-…` und `--glass-saturation` in `tokens.css`, die alte Smoke-Suite mit ihren Bildern, der Schalter, die Ausnahmen für `legacy/` in den Prüfungen, im Backend `'none'` und die alten Aktionen |
| 20       | `FOUNDATION.md`, `FOUNDATION_INVENTORY.md`, in `AGENTS.md` „Während des Umbaus“, die Ausnahme von `ARCHITECTURE.md` und `DESIGN_SYSTEM.md` bei den Doc-Größen                                                                      |

### 16.6 Die Roadmap (Paket 4)

Die neue `ROADMAP.md` entsteht im Doku-PR (Slice 0). Die Liste der
Umbau-Slices steht nur hier in 16.2; die Roadmap nennt den aktuellen.

```text
Zweck      3 Zeilen: was als Nächstes kommt; Erledigtes steht in Git
Stand      3–4 Zeilen
Jetzt      Umbau: aktueller Slice; Reihenfolge und Inhalt in FOUNDATION 16.2
Danach     Alpha: die Slices unten, je 2–3 Zeilen
Später     Verweis auf den Milestone „MVP“ und die Issues
```

| bisher                            | wird                                                                                                                  |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 3.14 Refactoring                  | dieser Plan                                                                                                           |
| 3.15 Design-Richtlinien           | Format-Panel durch den Umbau erledigt; Grundlagen und Canvas als Slice 18                                             |
| 3.16 Build Panel                  | durch den Umbau erledigt; es bleibt der Ebenen-Baum                                                                   |
| 3.17 Daten für Panel und Canvas   | bleibt                                                                                                                |
| 3.18 Table-Objekt                 | bleibt, als Art `tables/`                                                                                             |
| 3.19 Tooltip-Felder               | bleibt                                                                                                                |
| 3.20 Datenansicht                 | Alpha-Slice „Datasets“ (unten, 4), das eigene Stück nach dem Fundament                                                |
| 3.21 Dashboard-Einstellungen      | Hintergrund und Abstände der Page erledigt; bleiben Dokumentname und Textobjekt, Seitengröße, Locale, Cross-Highlight |
| 3.22 Ask Cevyn ausbauen           | Cards erledigt (ein Wortschatz); der Rest bleibt                                                                      |
| 3.23 Unabhängigkeit vom App-Namen | Code-Namen in Slice 17; die Wahl des Namens wird ein Issue                                                            |
| 3.24 Persistenz                   | bleibt; `Dashboard.version` und Migrationen vorbereitet                                                               |
| 3.25 Alpha-Infrastruktur          | bleibt; die CI ruft `scripts/check.sh`                                                                                |
| 4 Nach dem Alpha                  | Issues (Milestone „MVP“); der Slicer mit seinen Beschlüssen                                                           |
| 5 MVP-Definition                  | `PRODUCT_VISION.md`                                                                                                   |
| 6 Erreicht                        | entfällt (Git)                                                                                                        |

**Alpha nach dem Umbau, in dieser Reihenfolge:**

1. Daten für Panel und Canvas: geteilter Abfrage-Cache, abgeleitete Werte
   im Panel; Table und Tooltip nutzen ihn.
2. Table.
3. Tooltip-Felder: dieselbe Feldliste wie die Table.
4. Datasets: der Workspace mit der Tabellen-Komponente der Table.
5. Dashboard-Einstellungen.
6. Ebenen-Baum: zeigt dann auch die Textobjekte.
7. Ask Cevyn ausbauen: kann nur, was es als Aktion gibt.
8. Persistenz: nach allen Formänderungen am Modell, auch #11.
9. Alpha-Infrastruktur und Vollbild.

**Issues:**

- Der Umbau schließt per `Fixes #…`: #35 (Slice 12, `Activity`), #27
  und #28 (Slice 13), #44 und #58 (Slice 14), #40 (Slice 16, strenge
  Prüfung), #12 und #49 (Slice 17), #33 und #37 (Slice 18).
- Der Doku-PR schließt #8 (den Format-Modus gibt es nicht mehr) und #10
  (Vitest läuft, jeder Slice bringt Tests) und legt Issues an: je Thema
  aus „Nach dem Alpha“ und die Wahl des App-Namens.

## 17. Ideen für später

Was beim Planen auffällt, aber nicht in den Umbau gehört. Beim Merge
wird jede Zeile ein Issue mit dem Label `idea`. Beim Planen aller
Beschreibungen (Stück 11) kommt Fall für Fall dazu, was fehlt.

| Idee                                                                                                                                      | Woher                        |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Formatieren per Klick auf den Canvas (meldet seinen `SectionKey`)                                                                         | Stück 6                      |
| Knopf „Calculated field“ im Tab Data                                                                                                      | Stück 9                      |
| Titel der Legende (Text, Schrift) als eigene Group                                                                                        | Stück 11                     |
| Präsentationsmodus und Export der Page (`DashboardView`)                                                                                  | Stück 11                     |
| Radius je Ecke                                                                                                                            | Stück 11, Corner radius      |
| Router: eine URL je Workspace und Dokument, sobald es eine Liste der Dashboards gibt (Persistenz)                                         | Stück 13, Schale (10.6)      |
| Schriftart wählbar (heute nur die Schrift des Themes)                                                                                     | Stück 11, Text               |
| Negative Zahlen in Rot oder in Klammern                                                                                                   | Stück 11, Number format      |
| „Spread“ beim Schatten                                                                                                                    | Stück 11, Shadow             |
| Untertitel unter dem Titel                                                                                                                | Stück 11, Title              |
| Trennlinie zwischen Titel und Inhalt                                                                                                      | Stück 11, Container          |
| Bild als Füllung (eine weitere Art von `Paint`)                                                                                           | Stück 11, Container und Page |
| Seitenformat (16:9, A4) für Export und Präsentation                                                                                       | Stück 11, Page               |
| Inhalt der Datenlabels wählbar (Name, Wert, Anteil); ein Kreis zeigt heute nur den Namen                                                  | Stück 11, Marks              |
| Farbe je Kategorie einzeln ändern (nach Kategoriewert, nicht nach Reihenfolge)                                                            | Stück 11, Marks              |
| Mitte einer Farbskala (divergierend)                                                                                                      | Stück 11, Marks              |
| Abstand und runde Ecken bei Kreissegmenten                                                                                                | Stück 11, Marks              |
| Stufenlinie (neuer Wert von `LineCurve`); Symbol und Größe der Linienpunkte                                                               | Stück 11, Marks              |
| Logarithmische und umgekehrte Achse                                                                                                       | Stück 11, Achsen             |
| Referenzlinien (Konstante, Mittelwert) als eigene Section                                                                                 | Stück 11, Chart              |
| Hintergrund für Datenlabels; macht die Labels zur Section, Migration über `Dashboard.version`                                             | Stück 11, Marks              |
| Verzögerung des Tooltips einstellbar                                                                                                      | Stück 11, Tooltip            |
| Vergleichswert in der Card (Vorperiode, Ziel, Trendpfeil)                                                                                 | Stück 11, Card               |
| Hilfslinien beim Ziehen, die an Kanten anderer Visuals einrasten                                                                          | Stück 6, Raster (7.2)        |
| Trend in der Card (Linie oder Balken) als eigene Section mit Auge, dazu ein zweiter Feld-Slot für ein Datum; der Typ bleibt `singleValue` | Stück 11, Card               |
| Filter je Visual im Setup                                                                                                                 | Stück 11, Setup              |
| Filter für das ganze Dashboard im Setup-Tab, solange kein Visual aktiv ist                                                                | Slice 13                     |
| Sortieren nach einem anderen Feld                                                                                                         | Stück 11, Setup              |
| Stil anpassen (Akzent, Fläche, Material, Hintergrund) als eigener Stil                                                                    | Stück 11, Style              |
| Eigene Stile speichern und in anderen Dashboards nutzen                                                                                   | Stück 11, Style              |
| Stil als Datei exportieren und importieren (wie Themes in Power BI)                                                                       | Stück 11, Style              |
| „Alles auf den Stil zurücksetzen“: jeder eigene Wert wieder Auto                                                                          | Stück 11, Style              |

## 18. Offen

- **Stück 11 (entschieden): Inventar, Beschreibungen, Ordner.**
  - Inventar aller Typen und exportierten Symbole:
    `FOUNDATION_INVENTORY.md`; alle 341 Dateien und 870 Symbole haben
    ein Urteil.
  - Alle `SectionForm`s und `GroupForm`s Zeile für Zeile: fertig, in
    6.7 und 10.2.
  - Ordnerbaum (Abschnitt 13): fertig. Jede heutige Datei hat ihren
    Zielpfad, jedes Symbol seine Datei (Anhang „Zielbild“ im Inventar).
  - Prüfungen und Schluss-Probe (13.1): fertig.
- **Stück 12 (entschieden): Regeln, Begriffe und Docs** (Abschnitt 15).
- **Stück 13 (entschieden): Reihenfolge der Umsetzung** (Abschnitt 16),
  mit der Schale (10.6) und der Roadmap (16.6).
- **Datensatz beim Ablegen (10.3), mit Slice 15:** `FieldSlot.fit` und
  `setField` erfahren den Datensatz des Felds nicht (`DataField` hat
  keine `datasetId`). Slice 7 legt nur `datasetId` in `ChartData` an;
  „anderer Datensatz → `invalid`“ und der Wechsel auf einem leeren
  Visual kommen mit dem Ziehen von Feldern und ändern dann den Vertrag.
- **Datenauswahl aus einem anderen Datensatz, mit Slice 15:** Chart und
  Card schicken die Filter der Auswahl mit; fehlt ein Feld in ihrem
  Datensatz, lehnt das Backend ab. Der Chart verschweigt das, die Card
  zeigte „Card unavailable“. Eine solche Auswahl soll auf das Visual
  nicht wirken: kein Fehler und keine Auswahl in der Caption.
- **Gespeichertes Feld fehlt im Datensatz, mit Slice 15:** Der Chart sagt,
  was fehlt; die Card zählt dann die Zeilen („Count of rows“), obwohl ein
  Feld gewählt ist. Sie soll es ebenso sagen.
- **Auto im `AnchorControl`, mit Slice 14:** Die Auswahl mit Auto baut das
  Control selbst, nicht die Form; den Anker, der dann gälte, bekommt es
  als `autoValue` (11.7).
- **Titel mit Umbruch bearbeiten, mit Slice 14:** `EditableText` bearbeitet
  einzeilig. Ein Titel mit `wrap` wird umbrochen gezeigt, spränge beim
  Bearbeiten aber auf eine Zeile. Mehrzeilig wird das Feld mit dem Schalter
  im Format-Panel.
- **Vorgabe der Farbskala, mit Slice 18:** Der Verlauf `#FE0314` nach
  `#00FA2E` (aus legacy) ist bei Rot-Grün-Schwäche kaum zu lesen.
- **Senkrechte Gitterlinien, mit Slice 18:** bei Bar und Line von
  vornherein aus, beim Scatter an.
- **Indigo im hellen Verlauf, mit Slice 18:** Der gedämpfte Text und die
  Datenfarben sind dort zu schwach (Achsenlabels rund 4,2 : 1, die grüne
  Linie stellenweise unter 2,5 : 1). Statt ihn abzuschwächen, kann ein
  anderer Stil ihn ersetzen. Entwürfe, noch nicht entschieden: „Ember“
  (warmes Dunkelbraun, Favorit, weil ein warmer dunkler Stil fehlt; Page
  `#1D1513` mit Lichtern `#5A3120` oben rechts und `#3A2320` unten links,
  Fläche `#342824`, Akzent `#E2A06A`), „Pine“ (Tannengrün), „Plum“
  (gedämpftes Violett mit Glas).
- **Rechter Rand im Plot, mit Slice 18:** heute fest 32 px, künftig nur so
  breit wie nötig.
- **Alle Stile und das Blau der Auswahl, mit Slice 18:** Die fünf Stile
  werden gemeinsam durchgesehen. Das Blau des aktiven Visuals und des
  ⋯-Knopfs (7.6, 10.6) ist bis dahin vorläufig und kann wegfallen.
- **Laufende Anfragen in `<Activity>`, mit Slice 16 und 17:** Ein
  verstecktes `<Activity>` räumt seine Effects auf. Bricht ein Effect dabei
  eine Anfrage ab, endet sie beim Wechsel des Tabs oder Workspace und beim
  Einklappen. Eine laufende Antwort von Ask Cevyn (17) und ein laufender
  Upload im Datasets-Workspace (16) sollen das überleben.
- **Zurück aus dem Datasets-Workspace, mit Slice 16:** `<Activity>` startet
  die Effects neu, und `GridItem` holt dann den Fokus auf das aktive Visual
  und scrollt es ins Bild. Die Page soll an ihrer Stelle bleiben und der
  Fokus in der Leiste.
- **Nach dem Fundament: der Workspace „Datasets“** als eigenes Stück
  (Liste, Profil, Tabelle, Upload, Feldrollen). Das Fundament legt nur
  die Orte seiner Dateien und die Schnittstelle zu den Visuals fest
  (`DataField`, Rollen, `fit`, `DatasetTree`).
