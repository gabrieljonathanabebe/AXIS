# Cevyn – Fundament: Inventar

Anhang zu `FOUNDATION.md`, Stück 11. Jede Datei und jedes Symbol des
heutigen Frontends mit genau einem Urteil. **Geplant, nicht umgesetzt.**

- Erzeugt aus dem Code (TypeScript-Parser), den Tabellen „Was wegfällt“
  und den Urteilen aus Stück 11. Nicht von Hand bearbeiten.
- Ein eigenes Urteil bekommen alle Typen und alle exportierten Symbole.
  Interne Hilfsfunktionen und Tests folgen ihrer Datei.
- Urteile: **bleibt** · **umbenannt** · **zieht um** · **ersetzt** ·
  **aufgeteilt** · **geht auf** · **entfällt** · *offen*.
- Quelle: *Tabelle* = aus einer Tabelle „Was wegfällt“, sonst Stück 11.

## Stand

| Bereich | Dateien entschieden | Symbole entschieden |
|---|---|---|
| `(src)` | 2 / 2 | 0 / 0 |
| `actions` | 4 / 4 | 9 / 9 |
| `ai` | 4 / 4 | 6 / 6 |
| `app` | 12 / 12 | 19 / 19 |
| `cards` | 15 / 15 | 29 / 29 |
| `charts` | 91 / 91 | 249 / 250 |
| `dashboardStyle` | 8 / 8 | 19 / 19 |
| `datasets` | 17 / 17 | 39 / 39 |
| `objects` | 13 / 13 | 69 / 76 |
| `queries` | 5 / 5 | 13 / 13 |
| `shared` | 29 / 134 | 189 / 345 |
| `styles` | 6 / 6 | 0 / 0 |
| `table` | 14 / 14 | 23 / 23 |
| `workspace` | 16 / 16 | 42 / 42 |
| **gesamt** | **236 / 341** | **706 / 870** |

## `actions/`

**`parseCevynActions.ts`** – **bleibt** → neue Aktionen `visual/create`, `visual/update`, `visual/remove` (S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `PropertyRule` | Typ, intern | bleibt | neue Aktionen `visual/create`, `visual/update`, `visual/remove` | S9 | manuell |
| `ActionShapes` | Typ, intern | bleibt | neue Aktionen `visual/create`, `visual/update`, `visual/remove` | S9 | manuell |
| `parseCevynActions` | Funktion | bleibt | neue Aktionen `visual/create`, `visual/update`, `visual/remove` | S9 | manuell |

**`translateCevynActions.ts`** – **bleibt** → über `createVisual` und `visual/update` (S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createChart` | Funktion, intern | ersetzt | `createVisual`, Patch auf `title` | S9 | Tabelle |
| `setChartTitle` | Funktion, intern | ersetzt | `createVisual`, Patch auf `title` | S9 | Tabelle |
| `translateCevynActions` | Funktion | bleibt | über `createVisual` und `visual/update` | S9 | manuell |

**`types.ts`** – **bleibt** → neue Aktionen `visual/create`, `visual/update`, `visual/remove` (S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CevynAction` | Typ | bleibt | neue Aktionen `visual/create`, `visual/update`, `visual/remove` | S9 | manuell |
| `CevynActionError` | Typ | bleibt | neue Aktionen `visual/create`, `visual/update`, `visual/remove` | S9 | manuell |
| `CevynActionParseResult` | Typ | bleibt | neue Aktionen `visual/create`, `visual/update`, `visual/remove` | S9 | manuell |
| `CevynActionResult` | Typ | bleibt | neue Aktionen `visual/create`, `visual/update`, `visual/remove` | S9 | manuell |

**`validateCevynAction.ts`** – **bleibt** → Prüfung über den Bauplan (S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `validateCevynAction` | Funktion | bleibt | Prüfung über den Bauplan: `types`, Felder, `fit` | S9 | manuell |

## `ai/`

**`AskCevynBar.css`** – **umbenannt** → `AskCevyn.css` (S9, S11)

**`AskCevynBar.tsx`** – **umbenannt** → `AskCevyn.tsx`: Tab Ask im `NavigatorPanel` (S9, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `AskCevynBarProps` | Typ, intern | umbenannt | `AskCevynProps` | S11 | manuell |
| `AskCevynBar` | Komponente | umbenannt | `AskCevyn` (Tab „Ask“) | S9, S11 | manuell |

**`aiApi.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `postAiCommand` | Funktion | bleibt |  |  | manuell |

**`useAskCevyn.ts`** – **bleibt** → Kontext: Visuals und Regeln je Typ (S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `UseAskCevynParams` | Typ, intern | bleibt | Kontext aus Visuals und Bauplan | S9 | manuell |
| `AskCevynState` | Typ | bleibt | Kontext aus Visuals und Bauplan | S9 | manuell |
| `useAskCevyn` | Hook | bleibt | Kontext aus Visuals und Bauplan | S9 | manuell |

## `app/`

**`App.css`** – **bleibt**

**`App.tsx`** – **bleibt** → ohne Format-Element-Logik; `VisualizeWorkspace` und `DatasetsWorkspace` (S5, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `App` | Komponente | bleibt |  |  | manuell |

**`CommandButton.tsx`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CommandButtonProps` | Typ, intern | bleibt |  |  | manuell |
| `CommandButton` | Komponente | bleibt |  |  | manuell |

**`NavigationRail.css`** – **bleibt**

**`NavigationRail.tsx`** – **bleibt** → wechselt die Workspaces (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `NavigationRailProps` | Typ, intern | bleibt |  |  | manuell |
| `NavigationRailItem` | Typ, intern | bleibt |  |  | manuell |
| `NavigationRail` | Komponente | bleibt |  |  | manuell |

**`TopBar.css`** – **bleibt**

**`TopBar.tsx`** – **bleibt** → nutzt `useDocumentTheme` aus `app/` (S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `TopBar` | Komponente | bleibt |  |  | manuell |

**`formatShortcut.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `formatShortcut` | Funktion | bleibt |  |  | manuell |

**`types.ts`** – **bleibt** → Editor-Befehle `visual.*`, `WorkspaceId` (S6, S9, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CommandScope` | Typ, intern | bleibt | `'global' \| 'visual'` | S11 | manuell |
| `CommandShortcut` | Typ | bleibt |  |  | manuell |
| `WorkspaceCommandId` | Typ, intern | umbenannt | `EditorCommandId`: `visual.delete`, `visual.duplicate`, `visual.format`, `layout.toggleNavigator`, `layout.toggleInspector` | S6, S9, S11 | manuell |
| `WorkspaceCommand` | Typ | umbenannt | `EditorCommand` | S11 | manuell |
| `WorkspaceCommands` | Typ | umbenannt | `EditorCommands` | S11 | manuell |
| `WorkspaceView` | Typ | umbenannt | `WorkspaceId`: `'visualize' \| 'datasets'` | S9, S11 | manuell |

**`useCommandShortcuts.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useCommandShortcuts` | Hook | bleibt |  |  | manuell |

**`useWorkspaceCommands.ts`** – **umbenannt** → `useEditorCommands.ts` (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `UseWorkspaceCommandsParams` | Typ, intern | umbenannt | `UseEditorCommandsParams` | S11 | manuell |
| `useWorkspaceCommands` | Hook | umbenannt | `useEditorCommands` | S11 | manuell |

**`useWorkspaceLayout.ts`** – **bleibt** → aktiver Workspace und eingeklappte Panels (S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useWorkspaceLayoutResults` | Typ, intern | umbenannt | `UseWorkspaceLayoutResult` (Typen in PascalCase) | S11 | manuell |
| `useWorkspaceLayout` | Hook | bleibt |  |  | manuell |

## `cards/`

**`CardItem.css`** – **umbenannt** → `CardContent.css` (S8)

**`CardItem.tsx`** – **umbenannt** → `CardContent.tsx` (S8)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CardContent` | Komponente | bleibt | auflösen, abfragen, HTML | S8 | manuell |

**`CardSelectionGroup.tsx`** – **ersetzt** → `SELECTION_LABEL_GROUP` (Daten) (S8, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CardSelectionGroupProps` | Typ, intern | entfällt | `Group` verdrahtet | S11 | manuell |
| `CardSelectionGroup` | Komponente | ersetzt | `SELECTION_LABEL_GROUP` | S11 | manuell |

**`CardValueElement.tsx`** – **ersetzt** → `VALUE_SECTION` (Daten) (S8, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CardValueElementProps` | Typ, intern | entfällt | `Section` zeichnet die Form | S11 | manuell |
| `CardValueElement` | Komponente | ersetzt | `VALUE_SECTION` | S11 | manuell |

**`cardDropSlots.ts`** – **umbenannt** → `cardFieldSlots.ts` (S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getCardDropSlots` | Funktion | umbenannt | `getCardFieldSlots` | S6, S11 | manuell |
| `dropCardField` | Funktion | umbenannt | `setCardField` (setzt nur das Feld) | S8 | manuell |

**`cardFormatElements.tsx`** – **ersetzt** → `sections` im `cardDefinition` (S3, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CardFormatElementEntry` | Typ, intern | ersetzt | `SectionForm` | S11 | manuell |
| `cardFormatElements` | Konstante | ersetzt | `sections` im `cardDefinition` | S11 | manuell |

**`cardObject.ts`** – **umbenannt** → `cardDefinition.ts` (S3)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `cardObject` | Konstante | umbenannt | `cardDefinition` | S3 | manuell |

**`cardReducer.ts`** – **entfällt** → ein Reducer, `updateVisual` (S2)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `reduceCard` | Funktion | ersetzt | `updateVisual` | S2 | Tabelle |

**`cardsApi.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `fetchCardQuery` | Funktion | bleibt |  |  | manuell |

**`createCardActions.ts`** – **entfällt** → keine gebundenen Aktionsobjekte (S2)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createCardActions` | Funktion | entfällt | entfallen | S2 | Tabelle |

**`createCardInstance.ts`** – **ersetzt** → `DEFAULT_CARD_DATA`, `DEFAULT_CARD_APPEARANCE` im Bauplan (S1, S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CreateCardInstanceParams` | Typ, intern | entfällt | `createVisual` | S1 | manuell |
| `createDefaultCardSpec` | Funktion | ersetzt | `DEFAULT_CARD_DATA`, `DEFAULT_CARD_APPEARANCE` | S1, S10 | manuell |
| `createCardInstance` | Funktion | ersetzt | `createVisual` | S1 | manuell |

**`getCardAggregations.ts`** – **geht auf** → in `resolveCardData` (S8)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getCardAggregations` | Funktion | ersetzt | `resolveCardData` | S8 | Tabelle |

**`getCardTitle.ts`** – **bleibt** → Eingabe `ResolvedCardData` (S8)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getDefaultCardTitle` | Funktion | bleibt | `getDefaultTitle` im Bauplan | S3, S8 | manuell |

**`types.ts`** – **bleibt** → neue Form aus Stück 8 (S8)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CardInstance` | Typ | ersetzt | `Card` | S1 | manuell |
| `CardTemplate` | Typ | entfällt | entfallen | S1 | Tabelle |
| `CardSpec` | Typ | ersetzt | die Teile stehen oben | S1 | Tabelle |
| `CardDataSpec` | Typ | umbenannt | `CardData` | S8 | manuell |
| `CardAppearanceSpec` | Typ, intern | umbenannt | `CardAppearance` | S8 | manuell |
| `CardSelectionLabelAppearance` | Typ | umbenannt | `SelectionLabel` (Group im Element `value`) | S8, S11 | manuell |
| `CardValueAppearance` | Typ | umbenannt | `CardValue` | S8 | manuell |
| `CardFormatElement` | Typ | ersetzt | `SectionKey<V>` | S5 | Tabelle |
| `CardAction` | Typ | ersetzt | `visual/update` | S2 | Tabelle |
| `CardActions` | Typ | entfällt | entfallen | S2 | Tabelle |

**`useCardQuery.ts`** – **umbenannt** → `useCardResult.ts` (S8, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useCardQuery` | Hook | umbenannt | `useCardResult`: gleiche Rolle wie `useChartResult` (Grundregel 8) | S8, S11 | manuell |

## `charts/`

**`ChartColorScale.css`** – **bleibt**

**`ChartColorScale.tsx`** – **bleibt** → Zeichenteil der Farbskala (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ScaleStyle` | Typ, intern | bleibt |  |  | manuell |
| `ChartColorScaleProps` | Typ, intern | bleibt | neu: `appearance`, `data`, `result` | S7 | manuell |
| `TicksStyle` | Typ, intern | bleibt |  |  | manuell |
| `TickStyle` | Typ, intern | bleibt |  |  | manuell |
| `ChartColorScale` | Komponente | bleibt |  | S7 | manuell |

**`ChartItem.tsx`** – **umbenannt** → `ChartContent.tsx` (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartContent` | Komponente | bleibt | vier Schritte: auflösen, abfragen, Option bauen, zeichnen | S7 | manuell |

**`ChartLegend.css`** – **bleibt**

**`ChartLegend.tsx`** – **bleibt** → Zeichenteil der Legende (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `LegendSymbol` | Typ, intern | zieht um | zu den Chart-Typen (`legend.items.symbol`) | S7 | manuell |
| `ChartLegendProps` | Typ, intern | bleibt | neu: `entries`, `appearance` | S7 | manuell |
| `ChartLegend` | Komponente | bleibt |  | S7 | manuell |

**`EChartCanvas.css`** – **umbenannt** → `EChart.css` (S7)

**`EChartCanvas.tsx`** – **aufgeteilt** → `ChartContent` (Ablauf) und `EChart` (dünne Hülle um ECharts) (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EChartCanvasProps` | Typ, intern | umbenannt | `EChartProps` | S7 | manuell |
| `EChartCanvas` | Komponente | aufgeteilt | `ChartContent`, `EChart` | S7 | manuell |

**`chartDefinitions.ts`** – **umbenannt** → `chartTypeDefinitions.ts` (S3, S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartCoordinates` | Typ | bleibt | in `ChartTypeDefinition` | S7 | manuell |
| `ChartDataMode` | Typ | bleibt | in `ChartTypeDefinition` | S7 | manuell |
| `ChartDefinition` | Typ | umbenannt | `ChartTypeDefinition` | S3 | manuell |
| `CompatibilityLevel` | Typ | ersetzt | Rückgabe von `fit` | S6 | manuell |
| `EncodingDefinition` | Typ | bleibt | wird zu Feld-Slots | S7 | manuell |
| `EncodingKey` | Typ | bleibt | ohne `series` | S7 | manuell |
| `chartDefinitions` | Konstante | umbenannt | `chartTypeDefinitions` | S3 | manuell |
| `chartDefinitionList` | Konstante | entfällt | `chartTypeDefinitions` | S3 | manuell |
| `getChartDefinition` | Funktion | umbenannt | `getChartTypeDefinition` | S3 | manuell |
| `getSemanticCompatibility` | Funktion | ersetzt | `fit` eines Feld-Slots | S6 | manuell |
| `hasAggregatedColor` | Funktion | ersetzt | `resolveChartData` (`colorAggregation`) | S7 | manuell |
| `isPointsChartType` | Funktion | ersetzt | `dataMode` | S7 | manuell |
| `isRadialChartType` | Funktion | ersetzt | `coordinates` | S7 | manuell |
| `getMissingEncodings` | Funktion | ersetzt | `resolveChartData` (`missing`) | S7 | manuell |

**`chartDropSlots.ts`** – **umbenannt** → `chartFieldSlots.ts` (S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getChartDropSlots` | Funktion | umbenannt | `getChartFieldSlots` | S6, S11 | manuell |
| `dropChartField` | Funktion | umbenannt | `setChartField` | S6 | manuell |

**`chartIcons.ts`** – **bleibt** → Icons der Label-Platzierungen

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `IconElement` | Typ, intern | bleibt |  |  | manuell |
| `BarLabelInside` | Konstante | bleibt |  |  | manuell |
| `BarLabelTop` | Konstante | bleibt |  |  | manuell |
| `PointLabelInside` | Konstante | bleibt |  |  | manuell |
| `PointLabelRight` | Konstante | bleibt |  |  | manuell |
| `PointLabelTop` | Konstante | bleibt |  |  | manuell |
| `SliceLabelInside` | Konstante | bleibt |  |  | manuell |
| `SliceLabelOutside` | Konstante | bleibt |  |  | manuell |

**`chartObject.ts`** – **umbenannt** → `chartDefinition.ts` (S3)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `chartObject` | Konstante | umbenannt | `chartDefinition` | S3 | manuell |

**`chartReducer.ts`** – **entfällt** → ein Reducer, `updateVisual` (S2)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `AGGREGATION_KEYS` | Konstante, intern | ersetzt | eine Regel in der History | S2 | Tabelle |
| `carryOverEncoding` | Funktion, intern | entfällt | entfallen (Grundregel 1) | S2 | Tabelle |
| `setChartType` | Funktion, intern | entfällt | entfallen (Grundregel 1) | S2 | Tabelle |
| `isAggregationPatch` | Funktion, intern | ersetzt | eine Regel in der History | S2 | Tabelle |
| `reduceChart` | Funktion | ersetzt | `updateVisual` | S2 | Tabelle |
| `groupsQuickChartEdits` | Funktion | ersetzt | eine Regel in der History | S2 | Tabelle |

**`chartsApi.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `fetchChartQuery` | Funktion | bleibt |  |  | manuell |
| `fetchPointsQuery` | Funktion | bleibt |  |  | manuell |

**`colorPalettes.ts`** – **bleibt** → Palette „Style“ heißt `null` (S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CategoricalColorPalette` | Typ | bleibt | Palette „Style“ heißt `null` | S10 | manuell |
| `getCategoricalPalettes` | Funktion | bleibt | Palette „Style“ heißt `null` | S10 | manuell |

**`createChartActions.ts`** – **entfällt** → keine gebundenen Aktionsobjekte (S2)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createChartActions` | Funktion | entfällt | entfallen | S2 | Tabelle |

**`createChartInstance.ts`** – **ersetzt** → `DEFAULT_CHART_DATA`, `DEFAULT_CHART_APPEARANCE` im Bauplan (S1, S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createBoxSurface` | Funktion, intern | ersetzt | `ResolvedStyle.surfaces` | S10 | Tabelle |
| `CreateChartInstanceParams` | Typ, intern | entfällt | `createVisual` | S1 | manuell |
| `createDefaultChartSpec` | Funktion | ersetzt | `DEFAULT_CHART_DATA`, `DEFAULT_CHART_APPEARANCE` | S1, S10 | manuell |
| `createChartInstance` | Funktion | ersetzt | `createVisual` | S1 | manuell |

**`createChartQuery.test.ts`** – **bleibt** → Fälle bleiben, Eingabe aufgelöst (S7)

**`createChartQuery.ts`** – **bleibt** → neue Eingabe: `ResolvedChartData` statt Spec (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createChartQuery` | Funktion | bleibt | neue Eingabe: `ResolvedChartData` statt Spec | S7 | manuell |
| `createPointsQuery` | Funktion | bleibt | neue Eingabe: `ResolvedChartData` statt Spec | S7 | manuell |
| `createHighlightQuery` | Funktion | bleibt | neue Eingabe: `ResolvedChartData` statt Spec | S7 | manuell |

**`getChartTitle.ts`** – **bleibt** → neue Eingabe: `ResolvedChartData` statt Spec (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getDefaultChartTitle` | Funktion | bleibt | `getDefaultTitle` im Bauplan | S3 | manuell |
| `getDefaultAxisTitle` | Funktion | bleibt | genutzt von `resolveChartAppearance` | S7 | manuell |
| `getDefaultColorScaleTitle` | Funktion | bleibt | genutzt von `resolveChartAppearance` | S7 | manuell |

**`getColorEncodingMode.ts`** – **geht auf** → in `resolveChartData` (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ColorEncodingMode` | Typ | umbenannt | `ColorMode` | S7 | manuell |
| `getColorEncodingMode` | Funktion | ersetzt | `resolveChartData` (`colorMode`) | S7 | manuell |

**`getColorScaleRange.ts`** – **bleibt** → neue Eingabe: `ResolvedChartData` statt Spec (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ColorScaleRangeParams` | Typ, intern | bleibt | neue Eingabe: `ResolvedChartData` statt Spec | S7 | manuell |
| `getColorScaleRange` | Funktion | bleibt | neue Eingabe: `ResolvedChartData` statt Spec | S7 | manuell |

**`getColorScaleTicks.test.ts`** – **bleibt**

**`getColorScaleTicks.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getColorScaleTicks` | Funktion | bleibt |  |  | manuell |

**`getCompatibleFields.ts`** – **entfällt** → `fit` (S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getCompatibleFields` | Funktion | ersetzt | `fit` eines Feld-Slots | S6 | manuell |

**`getEffectiveAggregation.ts`** – **geht auf** → in `resolveChartData`; `getValueLabel` bleibt (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getValueField` | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7 | Tabelle |
| `isCountOnly` | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7 | Tabelle |
| `getEffectiveAggregation` | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7 | Tabelle |
| `getValueLabel` | Funktion | bleibt | neue Eingabe: `ResolvedChartData` statt Spec | S7 | manuell |

**`getEffectiveCategoryOrder.test.ts`** – **geht auf** → Tests ziehen zu `resolveChartData` (S7)

**`getEffectiveCategoryOrder.ts`** – **geht auf** → in `resolveChartData` (`order`) (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `isCategoryField` | Funktion, intern | zieht um | nach `datasets/` zu den Feld-Prüfungen, exportiert | S11 | manuell |
| `isCategoryX` | Funktion | entfällt | `isCategoryField(data.fields.x)` | S7, S11 | manuell |
| `getEffectiveCategoryOrder` | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7 | Tabelle |

**`getEffectiveTimeGrain.test.ts`** – **geht auf** → Tests ziehen zu `resolveChartData` (S7)

**`getEffectiveTimeGrain.ts`** – **geht auf** → in `resolveChartData` (`timeGrain`) (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DateAxis` | Typ | entfällt | `ResolvedChartData`: `timeGrain`, `fields.x` | S7 | manuell |
| `isDateField` | Funktion | zieht um | nach `datasets/semanticRoles.ts` zu den Feld-Prüfungen | S11 | manuell |
| `showsDateLabels` | Funktion | entfällt | Datumsformat gilt, wenn das Feld ein Datum ist (`isDateField`) | S7 | manuell |
| `getEffectiveTimeGrain` | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7 | Tabelle |
| `getDateAxis` | Funktion | entfällt | `ResolvedChartData`: `timeGrain`, `fields.x` | S7 | manuell |

**`getNumericDomain.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `NumericDomain` | Typ | bleibt |  |  | manuell |
| `getNumericDomain` | Funktion | bleibt |  |  | manuell |

**`isLegendRelevant.ts`** – **geht auf** → `isShown` des Legenden-Eintrags (S5)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `isLegendRelevant` | Funktion | ersetzt | `isShown`: `colorMode === 'categorical'` | S5, S7 | manuell |

**`types.ts`** – **bleibt** → neue Form aus Stück 7 (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartAction` | Typ | ersetzt | `visual/update` | S2 | Tabelle |
| `SetAppearance` | Typ | entfällt | entfallen | S2 | Tabelle |
| `SetInteraction` | Typ | entfällt | entfallen | S2 | Tabelle |
| `SetChartType` | Typ | entfällt | entfallen | S2 | Tabelle |
| `SetEncodingField` | Typ | entfällt | entfallen | S2 | Tabelle |
| `ChartActions` | Typ | entfällt | entfallen | S2 | Tabelle |
| `ChartFormatProps` | Typ | *offen* | | | |
| `AxisAppearance` | Typ | bleibt | neue Form | S7 | manuell |
| `AxisLabelsAppearance` | Typ | umbenannt | `AxisLabels` | S7 | manuell |
| `AxisTitleAppearance` | Typ | ersetzt | `Title` | S4 | Tabelle |
| `AxisValueType` | Typ, intern | entfällt | Wertart kommt aus dem Feld | S7 | manuell |
| `BarAppearance` | Typ, intern | ersetzt | `MarksAppearance` | S7 | manuell |
| `ChartAggregationKey` | Typ | entfällt | entfallen | S2 | Tabelle |
| `ChartAppearanceSpec` | Typ | umbenannt | `ChartAppearance` | S1, S7 | manuell |
| `ChartCategoryOrder` | Typ | ersetzt | `order` | S7 | Tabelle |
| `ChartDataSpec` | Typ | umbenannt | `ChartData` | S1, S7 | manuell |
| `ChartDataPatch` | Typ | entfällt | entfallen | S2 | Tabelle |
| `ChartEncoding` | Typ | bleibt | `{ x?, y?, color?, size? }`, ohne `series` | S7 | manuell |
| `ChartFormatElement` | Typ | ersetzt | `SectionKey<V>` | S5 | Tabelle |
| `ChartInstance` | Typ | ersetzt | `Chart` | S1 | manuell |
| `ChartTemplate` | Typ | entfällt | entfallen | S1 | Tabelle |
| `ChartInteractionSpec` | Typ | ersetzt | Tooltip: `visible`, `numberFormat`, `behavior` | S7 | Tabelle |
| `ChartLimit` | Typ | bleibt | `{ from, count }` | S7 | manuell |
| `ChartSort` | Typ | bleibt | `{ by, direction }` | S7 | manuell |
| `ChartSpec` | Typ | ersetzt | die Teile stehen oben | S1 | Tabelle |
| `ChartType` | Typ | bleibt |  |  | manuell |
| `ColorScaleAppearance` | Typ | bleibt | neue Form | S7 | manuell |
| `DataColor` | Typ, intern | bleibt | `marks.color`: `single`, `palette`, `scale` | S7 | manuell |
| `DataColorScale` | Typ | ersetzt | `DataColor.scale` | S7 | manuell |
| `DataPalette` | Typ, intern | ersetzt | `DataColor.palette` | S7 | manuell |
| `ColorScaleLabelsAppearance` | Typ, intern | ersetzt | `AxisLabels` | S7 | manuell |
| `TooltipAppearance` | Typ | bleibt | neue Form, eigenes Element | S7 | manuell |
| `TooltipTrigger` | Typ | bleibt | in `ChartTypeDefinition` | S7 | manuell |
| `DataLabelPosition` | Typ | umbenannt | `DataLabelPlacement` | S7, S11 | manuell |
| `DataLabelsAppearance` | Typ | umbenannt | `DataLabels` | S7 | manuell |
| `LegendAppearance` | Typ | bleibt | neue Form | S7 | manuell |
| `LegendEntry` | Typ | bleibt | Rückgabe von `createEChartOption` | S7 | manuell |
| `LineAppearance` | Typ, intern | ersetzt | `MarksAppearance` | S7 | manuell |
| `LinePoints` | Typ | ersetzt | `null` für Auto, `points: boolean \| null` | S7 | Tabelle |
| `PieAppearance` | Typ, intern | ersetzt | `MarksAppearance` | S7 | manuell |
| `ScatterAppearance` | Typ, intern | ersetzt | `MarksAppearance` | S7 | manuell |
| `ScatterSizeRange` | Typ | ersetzt | in `pointShape` | S7 | Tabelle |
| `ScatterSymbol` | Typ | umbenannt | `PointSymbol` | S7 | manuell |

**`useChartQuery.ts`** – **geht auf** → in `useChartResult` (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useChartQuery` | Hook | ersetzt | `useChartResult` (ein Hook für alle Abfragen) | S7 | manuell |

**`useDocumentTheme.ts`** – **zieht um** → nach `app/` (nur noch `TopBar`; Charts folgen dem Stil) (S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useDocumentTheme` | Hook | zieht um | nach `app/` | S10 | manuell |

**`usePointsQuery.ts`** – **geht auf** → in `useChartResult` (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `usePointsQuery` | Hook | ersetzt | `useChartResult` | S7 | manuell |

**`usePrefersReducedMotion.ts`** – **zieht um** → nach `shared/` (nicht chart-spezifisch) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `usePrefersReducedMotion` | Hook | zieht um | nach `shared/` | S11 | manuell |

## `charts/data/`

**`AggregationGroup.tsx`** – **ersetzt** → `AGGREGATION_GROUP` in `setup` (Daten) (S9, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `AggregationGroupProps` | Typ, intern | entfällt | `Group` verdrahtet | S11 | manuell |
| `AggregationGroup` | Komponente | ersetzt | `AGGREGATION_GROUP`; erlaubte Aggregationen über `options(ctx)` | S9, S11 | manuell |

**`EncodingsGroup.tsx`** – **aufgeteilt** → Zeilen mit `FieldControl` (visuals/), `TIME_GRAIN_GROUP`, `ORDER_GROUP` in `setup` (S9, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EncodingsGroupProps` | Typ, intern | entfällt | mit `EncodingsGroup` | S9 | manuell |
| `GrainChoice` | Typ, intern | entfällt | Optionen von `TIME_GRAIN_GROUP` | S11 | manuell |
| `EncodingsGroup` | Komponente | aufgeteilt | `FieldControl`, `TIME_GRAIN_GROUP`, `ORDER_GROUP` | S11 | manuell |

**`categoryOrderOptions.test.ts`** – **umbenannt** → `orderOptions.test.ts` (S7)

**`categoryOrderOptions.ts`** – **umbenannt** → `orderOptions.ts`, Optionen von `ORDER_GROUP` (S7, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SortChoice` | Typ | bleibt | zieht mit nach `orderOptions.ts`; Sort und Show wählen je einen ganzen Baustein | S7, S11 | manuell |
| `LimitChoice` | Typ | bleibt | zieht mit nach `orderOptions.ts`; Sort und Show wählen je einen ganzen Baustein | S7, S11 | manuell |
| `SORT_OPTIONS` | Konstante | bleibt | zieht mit nach `orderOptions.ts`; Sort und Show wählen je einen ganzen Baustein | S7, S11 | manuell |
| `toSortChoice` | Funktion | bleibt | zieht mit nach `orderOptions.ts`; Sort und Show wählen je einen ganzen Baustein | S7, S11 | manuell |
| `fromSortChoice` | Funktion | bleibt | zieht mit nach `orderOptions.ts`; Sort und Show wählen je einen ganzen Baustein | S7, S11 | manuell |
| `toLimitChoice` | Funktion | bleibt | zieht mit nach `orderOptions.ts`; Sort und Show wählen je einen ganzen Baustein | S7, S11 | manuell |
| `fromLimitChoice` | Funktion | bleibt | zieht mit nach `orderOptions.ts`; Sort und Show wählen je einen ganzen Baustein | S7, S11 | manuell |
| `getLimitOptions` | Funktion | bleibt | zieht mit nach `orderOptions.ts`; Sort und Show wählen je einen ganzen Baustein | S7, S11 | manuell |

**`chartData.tsx`** – **ersetzt** → `setup` im `chartDefinition` (Daten) (S9, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `renderChartData` | Funktion | ersetzt | `setup` im Bauplan (Daten) | S9 | Tabelle |

## `charts/echarts/`

**`chartTheme.ts`** – **entfällt** → Hülle ohne eigene Bedeutung: `style` direkt (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartTheme` | Typ | entfällt | `ResolvedStyle` direkt | S11 | manuell |

**`createAxesOptions.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CreateAxesOptionsParams` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `AxesOptions` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createAxesOptions` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createAxisLabelFormatter.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `AxisLabelValue` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `AxisLabelFormatter` | Typ | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createAxisDateFormatter` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createAxisLabelFormatter` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createAxisNumberFormatter` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createBrushOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createBrushOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `syncBrush` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createContinuousColorVisualMap.test.ts`** – **bleibt**

**`createContinuousColorVisualMap.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CreateContinuousColorVisualMapParams` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `getVisualMapColors` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createContinuousColorVisualMap` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createEChartOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EChartOptionContext` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `EChartRender` | Typ | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createEChartOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createEffectOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EffectOption` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createEffectOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createFillOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FillOption` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createFillOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createFormatHintFromEvent.ts`** – **entfällt** → Format-Klick (S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartFormatHint` | Typ, intern | entfällt | Format-Klick | S6 | manuell |
| `createFormatHintFromEvent` | Funktion | entfällt | Format-Klick | S6 | manuell |

**`createGridOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createGridOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `getPlotInsets` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createLegendOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createLegendOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createPaintColor.test.ts`** – **bleibt**

**`createPaintColor.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `PaintColor` | Typ | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `ColorStops` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createPaintColor` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createSelectionFromEvent.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `BrushEndEvent` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createSelectionFromEvent` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createSelectionFromBrush` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createSeriesLabelOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SeriesLabelOption` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `LabelParams` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createSeriesLabelOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createLabelNumberFormatter` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createStrokeStyleOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `BorderOption` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `StrokeStyleOption` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createBorderOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createStrokeStyleOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createTextStyleOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `TextStyleOption` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createTextStyleOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createTooltipFormatter.ts`** – **bleibt** → gibt einen DOM-Knoten zurück; React zeichnet darin die Fläche (`SurfaceLayers`) (S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `TooltipValue` | Typ, intern | bleibt | DOM-Knoten mit `SurfaceLayers` | S10 | manuell |
| `TooltipParam` | Typ, intern | bleibt | DOM-Knoten mit `SurfaceLayers` | S10 | manuell |
| `TooltipFormatter` | Typ | bleibt | DOM-Knoten mit `SurfaceLayers` | S10 | manuell |
| `CreateTooltipFormatterParams` | Typ, intern | bleibt | DOM-Knoten mit `SurfaceLayers` | S10 | manuell |
| `createTooltipFormatter` | Funktion | bleibt | DOM-Knoten mit `SurfaceLayers` | S10 | manuell |

**`createTooltipOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CreateTooltipOptionsParams` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createTooltipOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`getElementRect.ts`** – **entfällt** → Format-Klick (S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartElement` | Typ, intern | entfällt | Format-Klick | S6 | manuell |
| `getElementRect` | Funktion | entfällt | Format-Klick | S6 | manuell |

**`measureFocusRects.ts`** – **entfällt** → Format-Klick (S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartElement` | Typ, intern | entfällt | Format-Klick | S6 | manuell |
| `ChartGroup` | Typ, intern | entfällt | Format-Klick | S6 | manuell |
| `SeriesData` | Typ, intern | entfällt | Format-Klick | S6 | manuell |
| `SeriesModel` | Typ, intern | entfällt | Format-Klick | S6 | manuell |
| `ComponentModel` | Typ, intern | entfällt | Format-Klick | S6 | manuell |
| `ChartInternals` | Typ, intern | entfällt | Format-Klick | S6 | manuell |
| `measureFocusRects` | Funktion | entfällt | Format-Klick | S6 | manuell |

**`resolveColor.ts`** – **umbenannt** → `createColor.ts` (S4, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `resolveColor` | Funktion | umbenannt | `createColor`: `Color` → ECharts-Farbe, `hex: null` = Datenfarbe | S4, S11 | manuell |
| `resolvePalette` | Funktion | entfällt | Palette ist `string[]` | S4, S10 | manuell |
| `getPaletteColor` | Funktion | bleibt |  |  | manuell |

## `charts/echarts/content/`

**`chartContentTypes.ts`** – **umbenannt** → `plotTypes.ts` (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartContent` | Typ | umbenannt | `PlotOption` (Name gehört der Komponente) | S11 | manuell |
| `ChartContentContext` | Typ | umbenannt | `PlotInput`: `data`, `appearance`, `result`, `selection`, `style` | S7, S11 | manuell |
| `ChartContentBuilder` | Typ | entfällt | Auswahl nach Eigenschaften statt Tabelle nach Typnamen | S7 | manuell |

**`createAggregatedChartContent.ts`** – **umbenannt** → `createCartesianPlot.ts` (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createAggregatedChartContent` | Funktion | umbenannt | `createCartesianPlot` | S11 | manuell |

**`createAggregatedSeriesOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `AggregatedSeriesData` | Typ | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `AggregatedChartType` | Typ, intern | ersetzt | `ChartMark` (`bar`, `line`) | S7 | manuell |
| `CreateAggregatedSeriesOptionParams` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `AggregatedSeriesOption` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |
| `createAggregatedSeriesOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7 | manuell |

**`createChartContent.test.ts`** – **umbenannt** → `createPlot.test.ts` (S11)

**`createChartContent.ts`** – **umbenannt** → `createPlot.ts` (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `chartContentBuilders` | Konstante, intern | entfällt | `createPlot` wählt nach `dataMode` und `coordinates` | S7, S11 | manuell |
| `createChartContent` | Funktion | umbenannt | `createPlot`: nach `dataMode` und `coordinates` | S7, S11 | manuell |

**`createPieChartContent.ts`** – **umbenannt** → `createRadialPlot.ts` (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createPieChartContent` | Funktion | umbenannt | `createRadialPlot` | S11 | manuell |

**`createScatterChartContent.ts`** – **umbenannt** → `createPointsPlot.ts` (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ScatterValue` | Typ, intern | umbenannt | `PointValue` | S11 | manuell |
| `ScatterData` | Typ, intern | umbenannt | `PointsData` | S11 | manuell |
| `ScatterSymbolSize` | Typ, intern | umbenannt | `PointSymbolSize` | S11 | manuell |
| `CreateScatterSeriesParams` | Typ, intern | umbenannt | `CreatePointsSeriesParams` | S11 | manuell |
| `createScatterChartContent` | Funktion | umbenannt | `createPointsPlot` | S11 | manuell |

**`selectionStyle.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `HIGHLIGHT_SERIES_PREFIX` | Konstante | bleibt |  |  | manuell |

## `charts/format/`

**`AxisElement.tsx`** – **ersetzt** → `X_AXIS_SECTION`, `Y_AXIS_SECTION` (Daten) (S5, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `AxisElementProps` | Typ, intern | entfällt | `Section` zeichnet die Form | S11 | manuell |
| `AxisElement` | Komponente | ersetzt | Sections der Achsen (Daten) | S11 | manuell |

**`AxisLabelsGroup.tsx`** – **ersetzt** → `AXIS_LABELS_GROUP` (Daten; Achsen und Farbskala) (S7, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `AxisLabelsParts` | Typ, intern | entfällt | `Group` verdrahtet | S11 | manuell |
| `AxisLabelsGroupProps` | Typ, intern | entfällt | `Group` verdrahtet | S11 | manuell |
| `AxisLabelsGroup` | Komponente | ersetzt | `AXIS_LABELS_GROUP`; Datumsformat über `when` | S7, S11 | manuell |

**`ColorScaleElement.tsx`** – **ersetzt** → `COLOR_SCALE_SECTION` (Daten) (S5, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ColorScaleElementProps` | Typ, intern | entfällt | `Section` zeichnet die Form | S11 | manuell |
| `ColorScaleElement` | Komponente | ersetzt | `COLOR_SCALE_SECTION` | S11 | manuell |

**`DataColorGroup.tsx`** – **ersetzt** → `DATA_COLOR_GROUP` (Daten; `when` je `colorMode`) (S7, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataColorGroup` | Komponente | ersetzt | `DATA_COLOR_GROUP` | S11 | manuell |

**`DataLabelsGroup.tsx`** – **ersetzt** → `DATA_LABELS_GROUP` (Daten) (S7, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataLabelsGroupProps` | Typ, intern | entfällt | `Group` verdrahtet | S11 | manuell |
| `DataLabelsGroup` | Komponente | ersetzt | `DATA_LABELS_GROUP`; Platzierungen über `options(ctx)` | S7, S11 | manuell |

**`LegendElement.tsx`** – **ersetzt** → `LEGEND_SECTION` (Daten) (S5, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `LegendElementProps` | Typ, intern | entfällt | `Section` zeichnet die Form | S11 | manuell |
| `LegendElement` | Komponente | ersetzt | `LEGEND_SECTION` | S11 | manuell |

**`TooltipGroup.tsx`** – **ersetzt** → `TOOLTIP_SECTION` (Daten): eigene Section statt Group in den Marks (S7, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `TooltipGroupProps` | Typ, intern | entfällt | `Section` zeichnet die Form | S11 | manuell |
| `TooltipGroup` | Komponente | ersetzt | `TOOLTIP_SECTION` | S11 | manuell |

**`chartFormatElements.tsx`** – **ersetzt** → `sections` im Bauplan: Liste der Chart-Sections (S3, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartFormatElementProps` | Typ, intern | entfällt | `Section` zeichnet die Form | S11 | manuell |
| `ChartFormatElementEntry` | Typ, intern | ersetzt | `SectionForm` | S11 | manuell |
| `VisibleAppearanceKey` | Typ, intern | entfällt | Auge aus dem Modell | S5 | manuell |
| `chartFormatElements` | Konstante | ersetzt | `sections` im `chartDefinition` | S11 | manuell |

**`colorScaleSize.test.ts`** – **entfällt** → mit `colorScaleSize` (S11)

**`colorScaleSize.ts`** – **entfällt** → Length · Thickness direkt, ohne Umrechnung (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `LayoutSize` | Typ, intern | entfällt | Length · Thickness direkt | S11 | manuell |
| `SideSize` | Typ, intern | entfällt | Length · Thickness direkt | S11 | manuell |
| `toLayoutSize` | Funktion | entfällt | Length · Thickness direkt | S11 | manuell |
| `toSideSize` | Funktion | entfällt | Length · Thickness direkt | S11 | manuell |
| `createSizeLayout` | Funktion | entfällt | Length · Thickness direkt | S11 | manuell |

**`paletteOptions.css`** – **bleibt**

**`paletteOptions.test.ts`** – **bleibt**

**`paletteOptions.tsx`** – **bleibt** → Palette „Style“ heißt `null` (S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getPaletteOptions` | Funktion | bleibt | Palette „Style“ heißt `null` | S10 | manuell |
| `toPaletteName` | Funktion | bleibt | Palette „Style“ heißt `null` | S10 | manuell |
| `toPaletteColors` | Funktion | bleibt | Palette „Style“ heißt `null` | S10 | manuell |
| `renderPaletteOption` | Funktion | bleibt | Palette „Style“ heißt `null` | S10 | manuell |

## `charts/format/marks/`

**`MarksElement.tsx`** – **ersetzt** → `MARKS_SECTION` (Daten): Groups mit `when` nach `MARK_KEYS` (S7, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `MarksElement` | Komponente | ersetzt | `MARKS_SECTION` | S11 | manuell |

**`barMarks.tsx`** – **ersetzt** → `BAR_SHAPE_GROUP` und eine Zeile in `MARK_KEYS` (S7, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getBarMarkGroups` | Funktion | ersetzt | `MARK_KEYS` und `BAR_SHAPE_GROUP` | S7, S11 | manuell |

**`lineMarks.tsx`** – **ersetzt** → `LINE_SHAPE_GROUP` und eine Zeile in `MARK_KEYS` (S7, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `LineCurve` | Typ, intern | entfällt | `lineShape.smooth: boolean` | S7 | manuell |
| `getLineMarkGroups` | Funktion | ersetzt | `MARK_KEYS` und `LINE_SHAPE_GROUP` | S7, S11 | manuell |

**`pieMarks.tsx`** – **ersetzt** → `SLICE_SHAPE_GROUP` und eine Zeile in `MARK_KEYS` (S7, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getPieMarkGroups` | Funktion | ersetzt | `MARK_KEYS` und `SLICE_SHAPE_GROUP` | S7, S11 | manuell |

**`scatterMarks.tsx`** – **ersetzt** → `POINT_SHAPE_GROUP` und eine Zeile in `MARK_KEYS` (S7, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getScatterMarkGroups` | Funktion | ersetzt | `MARK_KEYS` und `POINT_SHAPE_GROUP` | S7, S11 | manuell |

**`sharedMarkGroups.tsx`** – **entfällt** → eine `GroupForm` je Baustein (`FILL_GROUP`, `STROKE_GROUP`, `MARK_EFFECT_GROUP`) (S4)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `MarkGroupKey` | Typ | ersetzt | `keyof MarksAppearance` | S11 | manuell |
| `MarkGroups` | Typ | ersetzt | `MARK_KEYS` | S11 | manuell |
| `MarkGroupsProps` | Typ | entfällt | `Section` zeichnet die Form | S11 | manuell |
| `SCALED_MARK_PAINT_OPTIONS` | Konstante | entfällt | Panel bietet Datenfarbe nur, wo es sie gibt | S4 | manuell |
| `getFillGroup` | Funktion | ersetzt | `FILL_GROUP` | S11 | manuell |
| `getEffectGroup` | Funktion | ersetzt | `MARK_EFFECT_GROUP` | S11 | manuell |

## `dashboardStyle/`

**`StyleGallery.css`** – **bleibt**

**`StyleGallery.tsx`** – **bleibt** → Vorschau liest `ResolvedStyle.surfaces` (S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `StyleGalleryProps` | Typ, intern | bleibt |  | S10 | manuell |
| `StylePreviewProps` | Typ, intern | bleibt |  | S10 | manuell |
| `PreviewContainerProps` | Typ, intern | bleibt | zeichnet die Fläche wie alle anderen | S10 | manuell |
| `StylePreviewStyle` | Typ, intern | bleibt |  | S10 | manuell |
| `StyleGallery` | Komponente | bleibt | Anwenden: ein `dashboard/update` | S10 | manuell |

**`applyDashboardStyle.ts`** – **entfällt** → ein `dashboard/update` mit `style` (S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createApplyStyleActions` | Funktion | ersetzt | ein `dashboard/update` mit `style`; `null` folgt dem Stil | S10 | Tabelle |

**`materials.ts`** – **bleibt** → baut `StyleSurface` je Stelle (S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `StyleContainer` | Typ, intern | ersetzt | `StyleSurface` | S10 | manuell |
| `createMaterialContainer` | Funktion | ersetzt | `createStyleSurfaces` | S10 | manuell |

**`resolveStyle.ts`** – **bleibt** → neue Form von `ResolvedStyle` (S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createCanvas` | Funktion, intern | ersetzt | `page.background: null`, `resolvePage`, `DashboardPage`, `PageGlow` | S10 | Tabelle |
| `createTooltip` | Funktion, intern | ersetzt | `ResolvedStyle.surfaces` | S10 | Tabelle |
| `resolveStyle` | Funktion | bleibt |  | S10 | manuell |

**`styleColorPresets.ts`** – **bleibt** → Farben des Stils als feste Werte im Farbwähler (S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createStyleColorPresets` | Funktion | bleibt | unter „Auto“ | S10 | manuell |

**`styleRecipes.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `GRAPHITE` | Konstante | bleibt |  |  | manuell |
| `STYLE_RECIPES` | Konstante | bleibt |  |  | manuell |

**`types.ts`** – **bleibt** → neue Form aus Stück 10 (S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ColorScheme` | Typ | bleibt |  |  | manuell |
| `StyleMaterial` | Typ, intern | umbenannt | `MaterialPreset` | S10 | manuell |
| `CanvasGlow` | Typ | umbenannt | `PageGlow` | S11 | manuell |
| `StyleRecipe` | Typ | bleibt | `canvas` heißt `page` | S10, S11 | manuell |
| `DashboardCanvas` | Typ | umbenannt | `DashboardPage` (`{ background: Paint[] \| null; spacing: Spacing }`), zieht zum Dashboard-Typ | S2, S10, S11 | manuell |
| `StyleColors` | Typ | bleibt |  |  | manuell |
| `ResolvedStyle` | Typ | bleibt | neue Form mit `surfaces` und `page` | S10, S11 | manuell |

## `datasets/`

**`DataPanel.css`** – **umbenannt** → `DatasetsWorkspace.css` (S9, S11)

**`DataPanel.tsx`** – **umbenannt** → `DatasetsWorkspace.tsx`: der Workspace „Datasets“ (S9, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataPanelProps` | Typ, intern | umbenannt | `DatasetsWorkspaceProps` | S11 | manuell |
| `DataPanel` | Komponente | umbenannt | `DatasetsWorkspace` | S9, S11 | manuell |

**`DataProfile.css`** – **bleibt** → gehört zu `DataProfile` (S11)

**`DatasetProfileView.tsx`** – **umbenannt** → `DataProfile.tsx` (neben `DataTable`; ändert Feldrollen, also keine „View“) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DatasetProfileViewProps` | Typ, intern | umbenannt | `DataProfileProps` | S11 | manuell |
| `DatasetStat` | Typ, intern | bleibt |  |  | manuell |
| `DatasetProfileView` | Komponente | umbenannt | `DataProfile` | S11 | manuell |

**`DatasetTile.css`** – **entfällt** → mit `DatasetTile` (S9)

**`DatasetTile.tsx`** – **entfällt** → Upload im Kopf des `NavigatorPanel` (S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DatasetTileProps` | Typ, intern | entfällt | mit `DatasetTile` | S9 | manuell |
| `DatasetTile` | Komponente | entfällt | Upload im Kopf des `NavigatorPanel` | S9 | manuell |

**`FieldList.css`** – **ersetzt** → `DatasetTree.css`, `FieldChip.css` (S9)

**`FieldList.tsx`** – **ersetzt** → `DatasetTree` (Tab „Data“, nutzt `TreeView`) und `FieldChip` (S9, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FieldListProps` | Typ, intern | ersetzt | `DatasetTreeProps` | S11 | manuell |
| `DraggableFieldChipProps` | Typ, intern | ersetzt | `FieldChipProps` | S6 | manuell |
| `DraggableFieldChip` | Komponente, intern | ersetzt | `FieldDragOverlay`, `FieldChip` | S6 | Tabelle |
| `FieldList` | Komponente | ersetzt | `DatasetTree` | S9, S11 | manuell |

**`FieldProfileTile.tsx`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FieldProfileTileProps` | Typ, intern | bleibt |  |  | manuell |
| `FieldProfileTile` | Komponente | bleibt |  |  | manuell |

**`StatTile.css`** – **bleibt**

**`StatTile.tsx`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `StatTileProps` | Typ, intern | bleibt |  |  | manuell |
| `StatTile` | Komponente | bleibt |  |  | manuell |

**`datasetsApi.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DEMO_DATASET_ID` | Konstante | bleibt |  |  | manuell |
| `uploadDataset` | Funktion | bleibt |  |  | manuell |
| `fetchDatasetSummary` | Funktion | bleibt |  |  | manuell |
| `fetchDatasetProfile` | Funktion | bleibt |  |  | manuell |

**`fieldDistribution.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createDistributionBars` | Funktion | bleibt |  |  | manuell |

**`fieldGroups.ts`** – **bleibt** → Gruppen im Baum des Tabs „Data“ (S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FieldGroupKey` | Typ, intern | bleibt |  | S9 | manuell |
| `FieldGroupDefinition` | Typ | bleibt |  | S9 | manuell |
| `FieldGroup` | Typ | bleibt |  | S9 | manuell |
| `getFieldGroupDefinition` | Funktion | bleibt |  | S9 | manuell |
| `groupFields` | Funktion | bleibt |  | S9 | manuell |
| `groupFieldProfiles` | Funktion | bleibt |  | S9 | manuell |

**`semanticRoles.ts`** – **bleibt** → neu dazu: `isDateField`, `isCategoryField` (Feld-Prüfungen) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `semanticRoleLabels` | Konstante | bleibt |  |  | manuell |
| `applySemanticRoleOverrides` | Funktion | bleibt |  |  | manuell |
| `getAllowedSemanticRoles` | Funktion | bleibt |  |  | manuell |
| `getSemanticRole` | Funktion | bleibt |  |  | manuell |

**`types.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataField` | Typ | bleibt |  |  | manuell |
| `SemanticRoleOverrides` | Typ | bleibt | gehören zum Datensatz | S9 | manuell |
| `Dataset` | Typ | bleibt |  |  | manuell |
| `DataRow` | Typ | bleibt |  |  | manuell |
| `DataValue` | Typ | bleibt |  |  | manuell |
| `FieldStatistics` | Typ | bleibt |  |  | manuell |
| `DataView` | Typ | umbenannt | `DatasetTab` (`'profile' \| 'table'`); „View“ ist Rollenwort | S11 | manuell |

**`useDatasets.ts`** – **bleibt** → mehrere Datensätze, `dashboard.datasetIds` (S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useDatasetsResults` | Typ, intern | umbenannt | `UseDatasetsResult` (Typen in PascalCase) | S11 | manuell |
| `LoadedDataset` | Typ, intern | bleibt | mehrere Datensätze | S9 | manuell |
| `useDatasets` | Hook | bleibt | mehrere Datensätze | S9 | manuell |

## `(src)/`

**`index.css`** – **bleibt** → Importe folgen den neuen Orten (S11)

**`main.tsx`** – **bleibt**

## `objects/`

**`ContainerElement.tsx`** – **ersetzt** → `CONTAINER_SECTION` (Daten, visuals/) (S5, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ContainerElementProps` | Typ, intern | entfällt | `Section` zeichnet `CONTAINER_SECTION` | S5, S11 | manuell |
| `ContainerElement` | Komponente | ersetzt | `CONTAINER_SECTION` | S5, S11 | manuell |

**`ObjectDropOverlay.css`** – **umbenannt** → `FieldDropOverlay.css` (S6)

**`ObjectDropOverlay.tsx`** – **umbenannt** → `FieldDropOverlay.tsx` (S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ObjectDropOverlayProps` | Typ, intern | umbenannt | `FieldDropOverlayProps` | S6 | manuell |
| `DropSlotBoxProps` | Typ, intern | umbenannt | `FieldDropBoxProps` | S6 | manuell |
| `DropSlotBox` | Komponente, intern | umbenannt | `FieldDropBox` (eine Box je Feld-Slot) | S6 | manuell |
| `ObjectDropOverlay` | Komponente | umbenannt | `FieldDropOverlay` | S6 | manuell |

**`ObjectFormatPanel.tsx`** – **ersetzt** → `InspectorPanel` (editor/) mit `VisualSetup` und `VisualFormat` (visuals/) (S5, S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ObjectFormatPanelProps` | Typ, intern | umbenannt | `InspectorPanelProps` | S5 | manuell |
| `ObjectFormatPanel` | Komponente | ersetzt | `InspectorPanel` mit den Tabs `VisualSetup` und `VisualFormat` | S5 | Tabelle |

**`ObjectFrame.tsx`** – **aufgeteilt** → `VisualView` (visuals/); `GridItem`, `VisualHandles`, `VisualToolbar` (editor/) (S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FormatHint` | Typ, intern | entfällt | Format-Klick | S6 | manuell |
| `FormatFocus` | Typ, intern | entfällt | Format-Klick | S6 | manuell |
| `ObjectFrameStyle` | Typ, intern | entfällt | `VisualView` setzt das CSS der Fläche und `--visual-padding` | S6, S10 | manuell |
| `ObjectFrameProps` | Typ, intern | aufgeteilt | `VisualViewProps`, `GridItemProps` | S6 | manuell |
| `LayoutHandleProps` | Typ, intern | umbenannt | `VisualHandlesProps` | S6 | manuell |
| `resizeEdgeLabels` | Konstante, intern | zieht um | nach `VisualHandles` | S6 | manuell |
| `layoutHandleModes` | Konstante, intern | zieht um | nach `VisualHandles` | S6 | manuell |
| `FORMAT_LABEL_OFFSET` | Konstante, intern | entfällt | Format-Klick | S6 | manuell |
| `CLICK_TOLERANCE` | Konstante, intern | entfällt | Format-Klick | S6 | manuell |
| `dataActionElements` | Konstante, intern | entfällt | entfällt | S6 | Tabelle |
| `formatRegionLabels` | Konstante, intern | entfällt | entfällt | S6 | Tabelle |
| `arrowKeyDeltas` | Konstante, intern | zieht um | nach `GridItem` | S6 | manuell |
| `keepFormatFocus` | Funktion, intern | entfällt | Format-Klick | S6 | manuell |
| `getLayoutHandleLabel` | Funktion, intern | zieht um | nach `VisualHandles` | S6 | manuell |
| `isFrameControl` | Funktion, intern | entfällt | Format-Klick | S6 | manuell |
| `hasDataAction` | Funktion, intern | entfällt | Format-Klick | S6 | manuell |
| `LayoutHandle` | Komponente, intern | zieht um | in `VisualHandles` | S6 | manuell |
| `ObjectFrame` | Komponente | aufgeteilt | `VisualView`, `GridItem`, `VisualHandles`, `VisualToolbar` | S6 | manuell |

**`ObjectPicker.css`** – **ersetzt** → `VisualPicker.css` (S9)

**`ObjectPicker.tsx`** – **ersetzt** → `VisualPicker.tsx` (S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ObjectPickerProps` | Typ, intern | umbenannt | `VisualPickerProps` | S9 | manuell |
| `ObjectOptionTileProps` | Typ, intern | entfällt | Kacheln entfallen, `IconButton` | S9 | manuell |
| `ObjectOptionTile` | Komponente, intern | entfällt | `IconButton` im `VisualPicker` | S9 | manuell |
| `ObjectPicker` | Komponente | ersetzt | `VisualPicker` | S9 | manuell |

**`ObjectTitle.tsx`** – **umbenannt** → `VisualTitle.tsx` (S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ObjectTitleProps` | Typ, intern | umbenannt | `VisualTitleProps` | S6 | manuell |
| `ObjectTitle` | Komponente | umbenannt | `VisualTitle` | S6 | manuell |

**`elementRect.ts`** – **entfällt** → Format-Klick (S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ObjectFormatHintProps` | Typ, intern | entfällt | Format-Klick | S6 | manuell |
| `getRectInFrame` | Funktion | entfällt | Format-Klick | S6 | manuell |
| `getObjectFormatHintProps` | Funktion | entfällt | Format-Klick | S6 | manuell |
| `getRectStyle` | Funktion | entfällt | Format-Klick | S6 | manuell |

**`object.ts`** – **aufgeteilt** → Typen, Anlegen und Container nach `visuals/` (Dateien in Schritt 4) (S1–S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ObjectPosition` | Typ | ersetzt | `Position` | S4, S6 | manuell |
| `ObjectSize` | Typ | ersetzt | `Size` | S3, S4 | manuell |
| `ObjectLayout` | Typ, intern | entfällt | `Size`, `Spacing` | S4 | manuell |
| `ObjectPlace` | Typ | ersetzt | `Place` | S4, S6 | manuell |
| `ObjectContainer` | Typ | umbenannt | `VisualContainer` | S4 | manuell |
| `ObjectBase` | Typ | ersetzt | `VisualBase` (mit `title`) | S1 | Tabelle |
| `ElementRect` | Typ | entfällt | entfällt | S6 | Tabelle |
| `ContainerFormatElement` | Typ | *offen* | | | |
| `TitleFormatElement` | Typ | entfällt | `SectionKey<V>` enthält `'title'` | S5, S11 | manuell |
| `ObjectFormatHint` | Typ | entfällt | Format-Klick | S6 | manuell |
| `ShowFormatHint` | Typ | entfällt | Format-Klick | S6 | manuell |
| `ObjectFormatFocus` | Typ | entfällt | Format-Klick | S6 | manuell |
| `ShowFormatFocus` | Typ | entfällt | Format-Klick | S6 | manuell |
| `createDefaultTitle` | Funktion | ersetzt | `DEFAULT_TITLE` | S1, S10 | manuell |
| `createDefaultContainer` | Funktion | ersetzt | `createContainer(place)` | S1, S10 | manuell |
| `ObjectBaseAction` | Typ | ersetzt | `visual/update` | S2 | Tabelle |
| `reduceObjectBase` | Funktion | ersetzt | `updateVisual` | S2 | Tabelle |
| `ObjectActions` | Typ | entfällt | entfallen | S2 | Tabelle |
| `createObjectActions` | Funktion | entfällt | entfallen | S2 | Tabelle |
| `ObjectContentActionBase` | Typ, intern | entfällt | `visual/update` | S2 | manuell |
| `ObjectDispatch` | Typ | entfällt | entfallen | S2 | Tabelle |
| `updateSpecPart` | Funktion | ersetzt | `updateVisual` | S2 | Tabelle |
| `ObjectDropSlot` | Typ | ersetzt | `FieldSlot` | S6 | manuell |
| `ObjectGroup` | Typ | ersetzt | ein Abschnitt je Art | S3 | Tabelle |
| `ObjectPickerOption` | Typ | ersetzt | `types`, abgeleitetes Label | S3 | Tabelle |
| `ObjectContentProps` | Typ | ersetzt | `VisualContentProps` + `VisualContext` | S6 | Tabelle |
| `ObjectPanelProps` | Typ | *offen* | | | |
| `ObjectFormatElementEntry` | Typ | ersetzt | `sections` | S3 | Tabelle |
| `ObjectDefinition` | Typ | ersetzt | `VisualDefinition<V>` | S3 | Tabelle |

**`objectFormatElement.ts`** – **entfällt** → Elementliste aus dem Modell (S5)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getObjectFormatElementEntries` | Funktion, intern | entfällt | Elementliste aus dem Modell | S5 | manuell |
| `getObjectFormatElementOptions` | Funktion | *offen* | | | |
| `getObjectParentFormatElement` | Funktion | *offen* | | | |
| `resolveObjectFormatElement` | Funktion | *offen* | | | |

**`objectList.ts`** – **geht auf** → in `visuals/` (Schritt 4) (S1)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `findObject` | Funktion | umbenannt | `findVisual` | S1 | manuell |
| `hasObject` | Funktion | entfällt | `findVisual(…) !== null` | S1 | manuell |

**`objectRegistry.ts`** – **umbenannt** → Registry in `visuals/` (Datei in Schritt 4) (S3)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ObjectInstance` | Typ | ersetzt | `Visual` | S1 | manuell |
| `ObjectKind` | Typ | ersetzt | `VisualKind` | S1 | Tabelle |
| `ObjectTemplate` | Typ | entfällt | entfallen | S1 | Tabelle |
| `ObjectContentAction` | Typ | ersetzt | `visual/update` | S2 | Tabelle |
| `ActionsOf` | Typ, intern | entfällt | entfallen | S2 | Tabelle |
| `FormatElementOf` | Typ, intern | entfällt | entfallen | S3 | Tabelle |
| `ObjectFormatElement` | Typ | *offen* | | | |
| `FormatTarget` | Typ | *offen* | | | |
| `ObjectDropTarget` | Typ | umbenannt | `DropTarget` | S6 | manuell |
| `DefinitionOf` | Typ, intern | entfällt | entfallen | S3 | Tabelle |
| `objectDefinitions` | Konstante | umbenannt | `visualDefinitions` | S3 | manuell |
| `getObjectDefinition` | Funktion | umbenannt | `getVisualDefinition` | S3 | manuell |
| `isObjectContentAction` | Funktion | ersetzt | eine Regel in der History | S2 | Tabelle |
| `ObjectGroupDefinition` | Typ, intern | ersetzt | ein Abschnitt je Art | S3 | Tabelle |
| `objectGroups` | Konstante | ersetzt | ein Abschnitt je Art | S3 | Tabelle |
| `getGroupPickerOptions` | Funktion | ersetzt | ein Abschnitt je Art | S3 | Tabelle |
| `createObject` | Funktion | ersetzt | `createVisual` | S1 | Tabelle |
| `getObjectTitle` | Funktion | ersetzt | `getVisualTitle` | S3 | Tabelle |
| `reduceObjectContent` | Funktion | ersetzt | `updateVisual` | S2 | Tabelle |
| `groupsQuickObjectContentEdits` | Funktion | ersetzt | eine Regel in der History | S2 | Tabelle |

## `queries/`

**`aggregations.ts`** – **bleibt** → ohne `'none'` (S1)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `GROUP_AGGREGATIONS` | Konstante | umbenannt | `AGGREGATIONS` | S1 | manuell |
| `getAggregationOptions` | Funktion | bleibt |  | S1 | manuell |
| `getAggregatedLabel` | Funktion | bleibt |  | S1 | manuell |

**`types.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Aggregation` | Typ | bleibt | ohne `'none'`, gleicher Name im Backend | S1 | manuell |
| `QueryFilter` | Typ | bleibt |  |  | manuell |

## `queries/selection/`

**`dataSelection.test.ts`** – **bleibt**

**`dataSelection.ts`** – **bleibt** → `sourceVisualId` (S2)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getSelectionQueryFilters` | Funktion | bleibt |  |  | manuell |
| `isSameSelection` | Funktion | bleibt |  |  | manuell |
| `matchesSelectionFilter` | Funktion | bleibt |  |  | manuell |
| `isRowInSelection` | Funktion | bleibt |  |  | manuell |
| `getRowSelection` | Funktion | bleibt |  |  | manuell |
| `formatSelectionLabel` | Funktion | bleibt |  |  | manuell |

**`types.ts`** – **bleibt** → `sourceVisualId` (S2)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SelectionFilter` | Typ | bleibt |  |  | manuell |
| `DataSelection` | Typ | bleibt | `sourceVisualId` statt `sourceChartId` | S2 | manuell |

## `shared/`

**`alignment.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Alignment` | Typ | bleibt | Auswahlliste | S4 | manuell |

**`colorValue.ts`** – **umbenannt** → `color.ts` (S4)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ColorValue` | Typ | ersetzt | `Color` (`hex`, `opacity`) | S4 | manuell |
| `SERIES_COLOR` | Konstante | entfällt | `hex: null` | S4 | manuell |
| `createColorValue` | Funktion | entfällt | `Color` ist ein einfaches Objekt | S4 | manuell |
| `isColorValue` | Funktion | entfällt | nur für `takeStyleColors` | S10 | manuell |
| `getColorCss` | Funktion | bleibt | nimmt `Color` | S4 | manuell |
| `normalizeHex` | Funktion | bleibt |  |  | manuell |
| `mixColorValues` | Funktion | umbenannt | `mixColors` | S4 | manuell |
| `getColorValueKey` | Funktion | umbenannt | `getColorKey` | S4 | manuell |

**`config.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `LOCALE` | Konstante | bleibt |  |  | manuell |

**`effect.ts`** – **aufgeteilt** → `MarkEffect` und `Shadow` hier, Flächen-Bausteine zur Fläche; Datei in Schritt 4 (ein Baustein je Datei) (S4, S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Shadow` | Typ | bleibt | Deckkraft in `color` | S4 | manuell |
| `Effect` | Typ | entfällt | `MarkEffect` | S4 | manuell |
| `MarkEffect` | Typ | bleibt | mit Auge, Shadow oder Glow | S4 | manuell |
| `SurfaceEffect` | Typ | ersetzt | `Material`, `SurfaceShadow` | S10 | manuell |
| `AnyEffect` | Typ | entfällt | zwei getrennte Bausteine | S4, S10 | manuell |
| `SINGLE_EFFECTS` | Konstante, intern | ersetzt | `Material` (`fill`, `blur`, `grain`), `SurfaceShadow` | S10 | Tabelle |
| `DEFAULT_INNER_SHADOW` | Konstante | bleibt | Standard eines inneren `SurfaceShadow` | S10 | manuell |
| `DEFAULT_NOISE_SIZE` | Konstante | ersetzt | `DEFAULT_GRAIN` | S10 | manuell |
| `createEffect` | Funktion | aufgeteilt | `createMarkEffect(kind)`, `createSurfaceShadow(type)` | S10 | manuell |
| `getShadowsCss` | Funktion | bleibt | nimmt `SurfaceShadow[]` | S10 | manuell |
| `isEffectTaken` | Funktion | entfällt | Blur und Grain sind keine Listeneinträge mehr | S10 | manuell |
| `isMarkEffect` | Funktion | entfällt | keine gemeinsame Union mehr | S10 | manuell |

**`fill.ts`** – **bleibt** → neue Form `{ visible, paint }` (S4)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Fill` | Typ | bleibt | neue Form `{ visible, paint }` | S4 | manuell |
| `addFill` | Funktion | umbenannt | `addPaint` (Page-Hintergrund) | S10 | manuell |
| `getFillsCss` | Funktion | umbenannt | `getPaintsCss` (Page-Hintergrund, `material.fill`) | S10 | manuell |

**`layout.ts`** – **aufgeteilt** → `size.ts`, `spacing.ts`; Datei in Schritt 4 (ein Baustein je Datei) (S4)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Layout` | Typ | ersetzt | `Size`, `Spacing` | S4 | manuell |
| `PartialLayout` | Typ | ersetzt | `Size`, `Spacing` | S4 | Tabelle |

**`optionItem.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `OptionItem` | Typ | bleibt |  |  | manuell |

**`paint.test.ts`** – **bleibt**

**`paint.ts`** – **bleibt** → Deckkraft nur in `Color` (S4)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `GradientType` | Typ, intern | bleibt |  | S4 | manuell |
| `GradientStop` | Typ | bleibt |  | S4 | manuell |
| `RadialShape` | Typ | bleibt |  | S4 | manuell |
| `Paint` | Typ | bleibt |  | S4 | manuell |
| `PaintType` | Typ | bleibt |  | S4 | manuell |
| `PaintColors` | Typ, intern | entfällt | der Typ entscheidet: nur einfarbig heißt `Color`, sonst `Paint` | S4, S11 | manuell |
| `PaintOptions` | Typ | entfällt | der Typ entscheidet: nur einfarbig heißt `Color`, sonst `Paint` | S4, S11 | manuell |
| `DEFAULT_GRADIENT_ANGLE` | Konstante | bleibt |  | S4 | manuell |
| `DEFAULT_RADIAL_SHAPE` | Konstante | bleibt |  | S4 | manuell |
| `PAINT_TYPES` | Konstante | bleibt |  | S4 | manuell |
| `SURFACE_PAINT_OPTIONS` | Konstante | entfällt | der Typ entscheidet: nur einfarbig heißt `Color`, sonst `Paint` | S4, S11 | manuell |
| `STROKE_PAINT_OPTIONS` | Konstante | entfällt | der Typ entscheidet: nur einfarbig heißt `Color`, sonst `Paint` | S4, S11 | manuell |
| `SOLID_PAINT_OPTIONS` | Konstante | entfällt | der Typ entscheidet: nur einfarbig heißt `Color`, sonst `Paint` | S4, S11 | manuell |
| `PAINT_TYPE_LABELS` | Konstante | bleibt |  | S4 | manuell |
| `createSolidPaint` | Funktion | bleibt |  | S4 | manuell |
| `hasSeriesColor` | Funktion | umbenannt | `hasDataColor` (`hex: null`) | S4 | manuell |
| `hasPaintChoice` | Funktion | entfällt | der Typ entscheidet: nur einfarbig heißt `Color`, sonst `Paint` | S4, S11 | manuell |
| `createLinearPaint` | Funktion | bleibt |  | S4 | manuell |
| `getPaintColor` | Funktion | bleibt |  | S4 | manuell |
| `getPaintType` | Funktion | bleibt |  | S4 | manuell |
| `createColorStops` | Funktion | bleibt |  | S4 | manuell |
| `changePaintType` | Funktion | bleibt |  | S4 | manuell |
| `getSortedStops` | Funktion | bleibt |  | S4 | manuell |
| `getGradientStopAt` | Funktion | bleibt |  | S4 | manuell |
| `placeGradientStop` | Funktion | bleibt |  | S4 | manuell |
| `getAddedStopPosition` | Funktion | bleibt |  | S4 | manuell |
| `getGradientStopsCss` | Funktion | bleibt |  | S4 | manuell |
| `getPaintCss` | Funktion | bleibt |  | S4 | manuell |
| `getLinearGradientPoints` | Funktion | bleibt |  | S4 | manuell |

**`platform.ts`** – **bleibt** → ohne Format-Klick (S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `isMac` | Konstante | bleibt |  |  | manuell |
| `formatKeyLabel` | Konstante | entfällt | Format-Klick | S6 | manuell |
| `isFormatClick` | Funktion | entfällt | entfällt | S6 | Tabelle |

**`position.ts`** – **aufgeteilt** → `position.ts` (`Position`), `anchor.ts` (`Anchor`, `Side`); Datei in Schritt 4 (ein Baustein je Datei) (S4)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Side` | Typ | bleibt | in `Anchor` | S4 | manuell |
| `Orientation` | Typ | bleibt |  |  | manuell |
| `Position` | Typ | bleibt | nur `{ x, y }`; Seite und Ausrichtung in `Anchor` | S4 | manuell |
| `PartialPosition` | Typ | ersetzt | `Position`, `Anchor` | S4 | Tabelle |
| `getSideOrientation` | Funktion | bleibt |  |  | manuell |
| `isSide` | Funktion | bleibt |  |  | manuell |
| `getPositionLabel` | Funktion | umbenannt | `getAnchorLabel` („Right · Center“) | S4, S5 | manuell |

**`strokeStyle.ts`** – **umbenannt** → `stroke.ts` (S4)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `LineStyle` | Typ | bleibt |  |  | manuell |
| `StrokeStyle` | Typ | ersetzt | `Stroke` | S4 | manuell |
| `StrokeAppearance` | Typ | ersetzt | `Stroke` | S4 | manuell |

**`surface.ts`** – **bleibt** → Fläche: `Surface`, `Shape`, `Material`, `Grain`, `SurfaceShadow` und ihre CSS-Zeichnung (S4, S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SurfaceShape` | Typ | umbenannt | `Shape` | S4 | manuell |
| `Surface` | Typ | bleibt | neue Form: `shape`, `material`, `border`, `shadows` | S10 | manuell |
| `SurfaceRenderer` | Typ | entfällt | eine Zeichnung für alle Flächen | S10 | manuell |
| `SurfaceCapabilities` | Typ, intern | entfällt | eine Zeichnung für alle Flächen | S10 | manuell |
| `SurfaceStyle` | Typ | bleibt | CSS-Variablen der Fläche | S10 | manuell |
| `SURFACE_CAPABILITIES` | Konstante | entfällt | eine Zeichnung für alle Flächen | S10 | manuell |
| `getSurfaceEffects` | Funktion | entfällt | Material und Schatten sind getrennt | S10 | manuell |
| `getSurfaceStyle` | Funktion | bleibt | die eine Zeichnung (Container, Legende, Galerie) | S10 | manuell |
| `getSurfaceCssText` | Funktion | ersetzt | `SurfaceLayers` im Tooltip: der Formatter gibt einen DOM-Knoten zurück, den React füllt | S10, S11 | manuell |

**`takeStyleColors.test.ts`** – **entfällt** → mit `takeStyleColors` (S10)

**`takeStyleColors.ts`** – **entfällt** → `null` folgt dem Stil (S10)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `takeStyleColors` | Funktion | ersetzt | ein `dashboard/update` mit `style`; `null` folgt dem Stil | S10 | Tabelle |

**`textStyle.ts`** – **bleibt** → ohne `textAlign`; Farbe ist `Color` (S4)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FontStyle` | Typ | ersetzt | `FontFace` (ein Wert) | S11 | manuell |
| `FontWeight` | Typ | ersetzt | `FontFace` (ein Wert) | S11 | manuell |
| `TextStyle` | Typ | bleibt | ohne `textAlign`; `fontFace` statt Gewicht und Stil | S4, S11 | manuell |
| `PartialTextStyle` | Typ | ersetzt | `TextStyle` ohne Ausrichtung, `Title.alignment` | S4 | Tabelle |
| `TextFace` | Typ | ersetzt | `FontFace` (ein Wert) | S11 | manuell |
| `FONT_WEIGHT_VALUES` | Konstante | ersetzt | `FONT_FACES` (Gewicht und kursiv je `FontFace`) | S11 | manuell |
| `getTextFaceCss` | Funktion | bleibt | liest `fontFace` über `FONT_FACES` | S11 | manuell |
| `getTextStyleCss` | Funktion | bleibt |  |  | manuell |

**`timeGrain.test.ts`** – **bleibt**

**`timeGrain.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `toIsoDate` | Funktion | bleibt |  |  | manuell |
| `addTimeGrain` | Funktion | bleibt |  |  | manuell |
| `getPeriodEnd` | Funktion | bleibt |  |  | manuell |

**`title.ts`** – **bleibt** → mit `alignment` (S4)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Title` | Typ | bleibt | mit `alignment` | S4 | manuell |
| `toTitleText` | Funktion | bleibt |  |  | manuell |

**`useDraftValue.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useDraftValue` | Hook | bleibt |  |  | manuell |

**`useIsFormatKeyHeld.ts`** – **entfällt** → Format-Klick (S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useIsFormatKeyHeld` | Hook | entfällt | entfällt | S6 | Tabelle |

**`useQuery.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `QueryOptions` | Typ, intern | bleibt | Grundlage von `useChartResult` und `useCardResult` |  | manuell |
| `QueryState` | Typ, intern | bleibt | Grundlage von `useChartResult` und `useCardResult` |  | manuell |
| `Query` | Typ | bleibt | Grundlage von `useChartResult` und `useCardResult` |  | manuell |
| `useQuery` | Hook | bleibt | Grundlage von `useChartResult` und `useCardResult` |  | manuell |

## `shared/api/`

**`client.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `RequestOptions` | Typ, intern | bleibt |  |  | manuell |
| `get` | Funktion | bleibt |  |  | manuell |
| `post` | Funktion | bleibt |  |  | manuell |
| `postJson` | Funktion | bleibt |  |  | manuell |

**`schema.ts`** – **bleibt** → wird aus dem Backend erzeugt; die Namen ziehen mit dem Backend mit (S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `paths` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `webhooks` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `components` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `AiChartContext` | Typ | umbenannt | `AiVisualContext` (im Backend) | S9 | manuell |
| `AiChartRule` | Typ | umbenannt | `AiTypeRule` (im Backend) | S9 | manuell |
| `AiCommandRequest` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `AiCommandResult` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `AiEncodingRule` | Typ | geht auf | in `AiTypeRule` (Feld-Slots je Typ) | S9 | manuell |
| `BodyCreateDatasetDatasetsPost` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `CardQueryRequest` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `CardQueryResult` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `ChartEncoding` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `ChartLimit` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `ChartQueryPoint` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `ChartQueryRequest` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `ChartQueryResult` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `ChartSort` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `ChartType` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `DatasetProfile` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `DatasetSummary` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `DateRangeFilter` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `DimensionStatistics` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `Field` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `FieldProfile` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `FieldValues` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `GroupAggregation` | Typ | umbenannt | `Aggregation` (im Backend) | S1 | manuell |
| `HttpValidationError` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `MeasureStatistics` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `PhysicalType` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `PointsQueryRequest` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `PointsQueryResult` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `RangeFilter` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `SemanticRole` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `SortDirection` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `TableQueryRequest` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `TableQueryResult` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `TableSort` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `TemporalStatistics` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `TimeGrain` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `ValidationError` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `ValueCount` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `ValuesFilter` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `$defs` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |
| `operations` | Typ | bleibt | erzeugt aus dem Backend |  | manuell |

## `shared/format/`

**`capitalize.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `capitalize` | Funktion | bleibt |  |  | manuell |

**`formatDate.test.ts`** – **bleibt**

**`formatDate.ts`** – **bleibt** → `DateFormat` ist `DatePreset | null` (S4)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DateFormatter` | Typ | bleibt |  | S4 | manuell |
| `PresetFormat` | Typ, intern | bleibt |  | S4 | manuell |
| `parseDateValue` | Funktion | bleibt |  | S4 | manuell |
| `resolveDatePreset` | Funktion | bleibt |  | S4 | manuell |
| `createDateFormatter` | Funktion | bleibt |  | S4 | manuell |
| `formatDate` | Funktion | bleibt |  | S4 | manuell |

**`formatNumber.ts`** – **bleibt** → `NumberFormat.type` mit `null` (S4)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `NumberFormatter` | Typ | bleibt |  | S4 | manuell |
| `formatCompactNumber` | Funktion | bleibt |  | S4 | manuell |
| `formatNumber` | Funktion | bleibt |  | S4 | manuell |
| `formatPercent` | Funktion | bleibt |  | S4 | manuell |
| `createNumberFormatter` | Funktion | bleibt |  | S4 | manuell |
| `resolveNumberFormat` | Funktion | bleibt |  | S4 | manuell |

**`valueFormats.ts`** – **aufgeteilt** → `numberFormat.ts`, `dateFormat.ts`; Datei in Schritt 4 (ein Baustein je Datei) (S4)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CurrencyCode` | Typ | bleibt |  |  | manuell |
| `DateFormat` | Typ | bleibt | `DatePreset \| null` | S4 | manuell |
| `DatePreset` | Typ | bleibt |  |  | manuell |
| `NumberFormat` | Typ | bleibt | `type` statt `style` | S4 | manuell |
| `NumberStyle` | Typ | umbenannt | `NumberFormatType` (Schlüssel heißt `type`) | S4, S11 | manuell |
| `ValueFormat` | Typ | ersetzt | `NumberFormat.type` mit `null` | S4 | Tabelle |
| `DATE_PRESETS_BY_GRAIN` | Konstante | bleibt |  |  | manuell |
| `DEFAULT_DATE_FORMAT` | Konstante | entfällt | Standard ist `null` | S4 | manuell |
| `DEFAULT_NUMBER_FORMAT` | Konstante | bleibt | `type: null` | S4 | manuell |
| `CURRENCY_OPTIONS` | Konstante | bleibt |  |  | manuell |
| `TIME_GRAIN_OPTIONS` | Konstante | bleibt | Optionen von `TIME_GRAIN_GROUP` | S9, S11 | manuell |

## `shared/ui/`

**`EditableText.css`** – *offen*

**`EditableText.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EditableTextProps` | Typ, intern | *offen* | | | |
| `EditableText` | Komponente | *offen* | | | |

## `shared/ui/containers/`

**`Editor.css`** – *offen*

**`Editor.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EditorProps` | Typ, intern | *offen* | | | |
| `Editor` | Komponente | ersetzt | `Popover` mit `title`, Inhalt aus der `GroupForm` | S5 | Tabelle |

**`EffectEditor.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EffectEditorProps` | Typ, intern | *offen* | | | |
| `EffectEditor` | Komponente | ersetzt | `Popover` mit `title`, Inhalt aus der `GroupForm` | S5 | Tabelle |

**`FormatPanel.css`** – *offen*

**`FormatPanel.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FormatElementOption` | Typ | *offen* | | | |
| `FormatElementSelect` | Typ, intern | *offen* | | | |
| `FormatPanelProps` | Typ, intern | *offen* | | | |
| `FormatPanel` | Komponente | *offen* | | | |

**`PaintEditor.css`** – *offen*

**`PaintEditor.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `PaintEditorProps` | Typ, intern | *offen* | | | |
| `PaintEditor` | Komponente | ersetzt | `Popover` mit `title`, Inhalt aus der `GroupForm` | S5 | Tabelle |

**`Panel.css`** – *offen*

**`Panel.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `PanelSide` | Typ, intern | *offen* | | | |
| `PanelProps` | Typ, intern | *offen* | | | |
| `Panel` | Komponente | *offen* | | | |

## `shared/ui/controls/`

**`CheckList.css`** – *offen*

**`CheckList.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CheckListOption` | Typ | *offen* | | | |
| `CheckListSearch` | Typ, intern | *offen* | | | |
| `CheckListProps` | Typ, intern | *offen* | | | |
| `CheckList` | Komponente | *offen* | | | |

**`Control.css`** – *offen*

**`DetailsControl.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DetailsControlProps` | Typ, intern | *offen* | | | |
| `DetailsControl` | Komponente | *offen* | | | |

**`GradientBarControl.css`** – *offen*

**`GradientBarControl.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `GradientBarControlProps` | Typ, intern | *offen* | | | |
| `GradientBarControl` | Komponente | *offen* | | | |

**`NumberControl.css`** – *offen*

**`NumberControl.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `NumberControlProps` | Typ, intern | *offen* | | | |
| `NumberControl` | Komponente | *offen* | | | |

**`PaintControl.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `PaintControlProps` | Typ, intern | *offen* | | | |
| `PaintControl` | Komponente | *offen* | | | |

**`RangeControl.css`** – *offen*

**`RangeControl.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `RangeControlProps` | Typ, intern | *offen* | | | |
| `RangeControlStyle` | Typ, intern | *offen* | | | |
| `RangeControl` | Komponente | *offen* | | | |

**`SegmentedControl.css`** – *offen*

**`SegmentedControl.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SegmentedControlProps` | Typ, intern | *offen* | | | |
| `SegmentedControlStyle` | Typ, intern | *offen* | | | |
| `SegmentedControl` | Komponente | *offen* | | | |

**`SelectControl.css`** – *offen*

**`SelectControl.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SelectControlVariant` | Typ, intern | *offen* | | | |
| `SelectControlProps` | Typ, intern | *offen* | | | |
| `SelectControl` | Komponente | *offen* | | | |

**`VisibilityControl.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `VisibilityControlProps` | Typ, intern | *offen* | | | |
| `VisibilityControl` | Komponente | *offen* | | | |

**`colorPresets.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ColorPreset` | Typ | *offen* | | | |
| `SharedColorPresets` | Konstante | *offen* | | | |
| `DATA_COLOR_PRESET` | Konstante | *offen* | | | |
| `joinColorPresets` | Funktion | *offen* | | | |

**`numberUnits.test.ts`** – *offen*

**`numberUnits.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `NumberUnit` | Typ | *offen* | | | |
| `NumberUnitSpec` | Typ, intern | *offen* | | | |
| `ShownNumber` | Typ, intern | *offen* | | | |
| `NUMBER_UNITS` | Konstante | *offen* | | | |
| `getShownNumber` | Funktion | *offen* | | | |
| `toStoredNumber` | Funktion | *offen* | | | |

**`rangeSteps.test.ts`** – *offen*

**`rangeSteps.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `toStepIndices` | Funktion | *offen* | | | |
| `toStepRange` | Funktion | *offen* | | | |

**`useScrub.test.ts`** – *offen*

**`useScrub.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ScrubOptions` | Typ, intern | *offen* | | | |
| `DragState` | Typ, intern | *offen* | | | |
| `getScrubValue` | Funktion | *offen* | | | |
| `useScrub` | Hook | *offen* | | | |

## `shared/ui/display/`

**`EmptyState.css`** – *offen*

**`EmptyState.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EmptyStateIconVariant` | Typ, intern | *offen* | | | |
| `EmptyStateSize` | Typ, intern | *offen* | | | |
| `EmptyStateTone` | Typ, intern | *offen* | | | |
| `EmptyStateProps` | Typ | *offen* | | | |
| `EmptyState` | Komponente | *offen* | | | |

**`IconBadge.css`** – *offen*

**`IconBadge.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `IconBadgeProps` | Typ, intern | *offen* | | | |
| `IconBadge` | Komponente | *offen* | | | |

**`MiniHistogram.css`** – *offen*

**`MiniHistogram.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `HistogramBar` | Typ | *offen* | | | |
| `MiniHistogramProps` | Typ, intern | *offen* | | | |
| `MiniHistogram` | Komponente | *offen* | | | |

**`OptionLabel.css`** – *offen*

**`OptionLabel.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `OptionLabelProps` | Typ, intern | *offen* | | | |
| `OptionLabel` | Komponente | *offen* | | | |

**`Surface.css`** – *offen*

**`SurfaceBorder.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SurfaceBorderProps` | Typ, intern | *offen* | | | |
| `SurfaceBorderStyle` | Typ, intern | *offen* | | | |
| `SurfaceBorder` | Komponente | *offen* | | | |

**`SurfaceLayers.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SurfaceLayersProps` | Typ, intern | *offen* | | | |
| `SurfaceLayers` | Komponente | *offen* | | | |

## `shared/ui/groups/`

**`BackgroundGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `BackgroundGroupProps` | Typ, intern | *offen* | | | |
| `BackgroundGroup` | Komponente | *offen* | | | |

**`BorderGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `BorderGroupProps` | Typ, intern | *offen* | | | |
| `BorderGroup` | Komponente | ersetzt | `StrokeGroup` | S4 | Tabelle |

**`ColorGroup.css`** – *offen*

**`ColorGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ColorGroupProps` | Typ, intern | *offen* | | | |
| `ColorGroup` | Komponente | ersetzt | `ColorControl` | S4 | Tabelle |

**`EffectsGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EffectsGroupProps` | Typ, intern | *offen* | | | |
| `EffectsGroup` | Komponente | ersetzt | eine Group je Baustein, ohne Typparameter | S4 | Tabelle |

**`GradientStopsGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `GradientStopsGroupProps` | Typ, intern | *offen* | | | |
| `GradientStopsGroup` | Komponente | *offen* | | | |

**`Group.css`** – *offen*

**`Group.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FormatVisibility` | Typ | ersetzt | `eye` in der Form | S5 | Tabelle |
| `GroupProps` | Typ, intern | *offen* | | | |
| `GroupHeadProps` | Typ | *offen* | | | |
| `Group` | Komponente | *offen* | | | |

**`LayoutGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `LayoutGroupProps` | Typ, intern | *offen* | | | |
| `LayoutGroup` | Komponente | ersetzt | eine Group je Baustein, ohne Typparameter | S4 | Tabelle |

**`NumberFormatGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FormatChoice` | Typ, intern | *offen* | | | |
| `Notation` | Typ, intern | *offen* | | | |
| `DateChoice` | Typ, intern | *offen* | | | |
| `NumberFormatGroupProps` | Typ, intern | *offen* | | | |
| `NumberFormatGroup` | Komponente | *offen* | | | |

**`PositionGroup.css`** – *offen*

**`PositionGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `PointKey` | Typ, intern | *offen* | | | |
| `PositionSide` | Typ, intern | *offen* | | | |
| `PositionGroupProps` | Typ, intern | *offen* | | | |
| `PositionGroup` | Komponente | ersetzt | eine Group je Baustein, ohne Typparameter | S4 | Tabelle |

**`ShapeGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ShapeGroupProps` | Typ, intern | *offen* | | | |
| `ShapeGroup` | Komponente | *offen* | | | |

**`StrokeGroup.css`** – *offen*

**`StrokeGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `StrokeGroupProps` | Typ, intern | *offen* | | | |
| `StrokeGroup` | Komponente | ersetzt | `StrokeGroup` | S4 | Tabelle |

**`TextStyleGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `TextStyleGroupProps` | Typ, intern | *offen* | | | |
| `TextStyleGroup` | Komponente | ersetzt | eine Group je Baustein, ohne Typparameter | S4 | Tabelle |

**`TitleGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `TitleParts` | Typ, intern | *offen* | | | |
| `TitleGroupProps` | Typ, intern | *offen* | | | |
| `TitleGroup` | Komponente | ersetzt | eine Group je Baustein, ohne Typparameter | S4 | Tabelle |

**`alignmentOptions.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ALIGNMENT_OPTIONS` | Konstante | *offen* | | | |

**`createParts.test.ts`** – *offen*

**`createParts.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Part` | Typ | *offen* | | | |
| `createParts` | Funktion | *offen* | | | |

**`fontFaceOptions.test.ts`** – *offen*

**`fontFaceOptions.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FontFaceKey` | Typ | *offen* | | | |
| `FONT_FACE_OPTIONS` | Konstante | *offen* | | | |
| `toFontFaceKey` | Funktion | ersetzt | ein Wert `fontFace` (Stück 11) | S5 | Tabelle |
| `fromFontFaceKey` | Funktion | *offen* | | | |

**`getVisibility.test.ts`** – *offen*

**`getVisibility.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getVisibility` | Funktion | ersetzt | `eye` in der Form | S5 | Tabelle |

**`groupContext.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `InsideGroup` | Konstante | *offen* | | | |

**`numberFields.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `NumberField` | Typ | *offen* | | | |
| `NumberFieldsParams` | Typ, intern | *offen* | | | |
| `renderNumberFields` | Funktion | *offen* | | | |

**`paintParts.test.ts`** – *offen*

**`paintParts.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `toSolidPaintPart` | Funktion | ersetzt | der Typ entscheidet (`Color` oder `Paint`) | S5 | Tabelle |
| `toFillPart` | Funktion | *offen* | | | |

**`positionOptions.test.ts`** – *offen*

**`positionOptions.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `GridPosition` | Typ | *offen* | | | |
| `PositionKey` | Typ | *offen* | | | |
| `toPositionKey` | Funktion | *offen* | | | |
| `toPosition` | Funktion | *offen* | | | |
| `getPositionOptions` | Funktion | *offen* | | | |

## `shared/ui/primitives/`

**`Button.css`** – *offen*

**`Button.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ButtonContent` | Typ, intern | *offen* | | | |
| `ButtonKind` | Typ, intern | *offen* | | | |
| `ButtonSize` | Typ | *offen* | | | |
| `ButtonVariant` | Typ | *offen* | | | |
| `ButtonOptions` | Typ | *offen* | | | |
| `ButtonProps` | Typ, intern | *offen* | | | |
| `Button` | Komponente | *offen* | | | |

**`Chip.css`** – *offen*

**`Chip.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChipProps` | Typ, intern | *offen* | | | |
| `Chip` | Komponente | *offen* | | | |

**`IconButton.css`** – *offen*

**`IconButton.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `IconButtonProps` | Typ, intern | *offen* | | | |
| `IconButton` | Komponente | *offen* | | | |

**`Input.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `InputMode` | Typ, intern | *offen* | | | |
| `InputProps` | Typ | *offen* | | | |
| `Input` | Komponente | *offen* | | | |

**`NumberInput.css`** – *offen*

**`NumberInput.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `NumberInputProps` | Typ, intern | *offen* | | | |
| `NumberInput` | Komponente | *offen* | | | |

**`Popover.css`** – *offen*

**`Popover.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `PopoverRole` | Typ, intern | *offen* | | | |
| `PopoverVariant` | Typ, intern | *offen* | | | |
| `PopoverTriggerProps` | Typ | *offen* | | | |
| `PopoverProps` | Typ, intern | *offen* | | | |
| `Popover` | Komponente | *offen* | | | |

**`SelectButton.css`** – *offen*

**`SelectButton.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SelectButtonProps` | Typ, intern | *offen* | | | |
| `SelectButton` | Komponente | *offen* | | | |

**`SelectMenu.css`** – *offen*

**`SelectMenu.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SelectMenuProps` | Typ, intern | *offen* | | | |
| `SelectMenu` | Komponente | *offen* | | | |

**`SwatchButton.css`** – *offen*

**`SwatchButton.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SwatchButtonProps` | Typ, intern | *offen* | | | |
| `SwatchButton` | Komponente | *offen* | | | |

**`TextInput.css`** – *offen*

**`TextInput.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `TextInputVariant` | Typ, intern | *offen* | | | |
| `TextInputProps` | Typ, intern | *offen* | | | |
| `TextInput` | Komponente | *offen* | | | |

**`inputDraft.test.ts`** – *offen*

**`inputDraft.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `NumberBounds` | Typ | *offen* | | | |
| `NumberDraft` | Typ | *offen* | | | |
| `DraftKeyAction` | Typ | *offen* | | | |
| `readNumberDraft` | Funktion | *offen* | | | |
| `boundNumber` | Funktion | *offen* | | | |
| `getArrowSteps` | Funktion | *offen* | | | |
| `getDraftKeyAction` | Funktion | *offen* | | | |

**`popoverContext.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ClosePopover` | Konstante | *offen* | | | |

## `shared/ui/rows/`

**`DateFormatRow.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DateFormatRowProps` | Typ, intern | *offen* | | | |
| `DateFormatChoice` | Typ, intern | *offen* | | | |
| `DateFormatRow` | Komponente | ersetzt | eine `Row`, Labels über den Feldern | S5 | Tabelle |

**`EffectRow.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EffectRowProps` | Typ, intern | *offen* | | | |
| `EffectRow` | Komponente | ersetzt | eine `Row`, Labels über den Feldern | S5 | Tabelle |

**`PaintRow.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `PaintRowProps` | Typ, intern | *offen* | | | |
| `PaintRow` | Komponente | ersetzt | eine `Row`, Labels über den Feldern | S5 | Tabelle |

**`Row.css`** – *offen*

**`Row.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `RowRemove` | Typ | *offen* | | | |
| `RowProps` | Typ, intern | *offen* | | | |
| `Row` | Komponente | *offen* | | | |

**`effectKindOptions.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EFFECT_KIND_OPTIONS` | Konstante | ersetzt | Marks: Shadow, Glow; Flächen: Drop, Inner | S10 | Tabelle |

## `shared/ui/tiles/`

**`Tile.css`** – *offen*

**`Tile.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `WidgetProps` | Typ, intern | *offen* | | | |
| `Tile` | Komponente | *offen* | | | |

## `styles/`

**`base.css`** – **zieht um** → zu `shared/ui` (Fundament des Designsystems; Ort in Schritt 4) (S11)

**`glass.css`** – **zieht um** → zu `shared/ui` (Fundament des Designsystems; Ort in Schritt 4) (S11)

**`themes.css`** – **zieht um** → zu `shared/ui` (Fundament des Designsystems; Ort in Schritt 4) (S11)

**`tokens.css`** – **zieht um** → zu `shared/ui` (Fundament des Designsystems; Ort in Schritt 4) (S11)

**`utilities.css`** – **zieht um** → zu `shared/ui` (Fundament des Designsystems; Ort in Schritt 4) (S11)

## `styles/canvas/`

**`ChartItem.css`** – **ersetzt** → CSS von `VisualView` und `GridItem` (`visual-…`) (S6)

## `table/`

**`DataTable.css`** – **bleibt** → Datentabelle des Workspace „Datasets“, keine Art von Visual (Ordner in Schritt 4) (S11)

**`DataTable.tsx`** – **bleibt** → Datentabelle des Workspace „Datasets“, keine Art von Visual (Ordner in Schritt 4) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataTableProps` | Typ, intern | bleibt |  |  | manuell |
| `DataTable` | Komponente | bleibt |  |  | manuell |

**`DataTableColumnHeader.tsx`** – **bleibt** → Datentabelle des Workspace „Datasets“, keine Art von Visual (Ordner in Schritt 4) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataTableColumnHeaderProps` | Typ, intern | bleibt |  |  | manuell |
| `DataTableColumnHeader` | Komponente | bleibt |  |  | manuell |

**`DataTableFilterControl.tsx`** – **bleibt** → Datentabelle des Workspace „Datasets“, keine Art von Visual (Ordner in Schritt 4) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataTableFilterControl` | Komponente | bleibt |  |  | manuell |

**`DataTableFilterEditor.tsx`** – **bleibt** → Datentabelle des Workspace „Datasets“, keine Art von Visual (Ordner in Schritt 4) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataTableFilterEditorProps` | Typ | bleibt |  |  | manuell |
| `FilterFormProps` | Typ, intern | bleibt |  |  | manuell |
| `DataTableFilterEditor` | Komponente | bleibt |  |  | manuell |

**`DataTableRow.tsx`** – **bleibt** → Datentabelle des Workspace „Datasets“, keine Art von Visual (Ordner in Schritt 4) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataTableRowProps` | Typ, intern | bleibt |  |  | manuell |
| `DataTableRow` | Komponente | bleibt |  |  | manuell |

**`DataTableToolbar.tsx`** – **bleibt** → Datentabelle des Workspace „Datasets“, keine Art von Visual (Ordner in Schritt 4) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataTableToolbarProps` | Typ, intern | bleibt |  |  | manuell |
| `DataTableToolbar` | Komponente | bleibt |  |  | manuell |

**`measureSteps.ts`** – **bleibt** → Datentabelle des Workspace „Datasets“, keine Art von Visual (Ordner in Schritt 4) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createMeasureSteps` | Funktion | bleibt |  |  | manuell |

**`tableApi.ts`** – **bleibt** → Datentabelle des Workspace „Datasets“, keine Art von Visual (Ordner in Schritt 4) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `fetchTableQuery` | Funktion | bleibt |  |  | manuell |
| `fetchFieldValues` | Funktion | bleibt |  |  | manuell |

**`tableFilters.ts`** – **bleibt** → Datentabelle des Workspace „Datasets“, keine Art von Visual (Ordner in Schritt 4) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `formatTableFilter` | Funktion | bleibt |  |  | manuell |
| `setFieldFilter` | Funktion | bleibt |  |  | manuell |

**`temporalSteps.ts`** – **bleibt** → Datentabelle des Workspace „Datasets“, keine Art von Visual (Ordner in Schritt 4) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createTemporalSteps` | Funktion | bleibt |  |  | manuell |

**`types.ts`** – **bleibt** → Datentabelle des Workspace „Datasets“, keine Art von Visual (Ordner in Schritt 4) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataTableColumn` | Typ | bleibt |  |  | manuell |

**`useFieldValues.ts`** – **bleibt** → Datentabelle des Workspace „Datasets“, keine Art von Visual (Ordner in Schritt 4) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useFieldValues` | Hook | bleibt |  |  | manuell |

**`useTableRows.ts`** – **bleibt** → Datentabelle des Workspace „Datasets“, keine Art von Visual (Ordner in Schritt 4) (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `TableRowsState` | Typ, intern | bleibt |  |  | manuell |
| `TableRows` | Typ | bleibt |  |  | manuell |
| `useTableRows` | Hook | bleibt |  |  | manuell |

## `workspace/`

**`BuildPanel.css`** – **aufgeteilt** → wie `BuildPanel.tsx` (S9)

**`BuildPanel.tsx`** – **aufgeteilt** → `NavigatorPanel` (editor/) mit `DatasetTree` (datasets/), `VisualPicker`, `InspectorPanel` (S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `BuildPanelProps` | Typ, intern | entfällt | mit `BuildPanel` | S9 | manuell |
| `BuildPanel` | Komponente | ersetzt | `NavigatorPanel` links, `VisualPicker` im Insert-Popover, `InspectorPanel` rechts | S9 | Tabelle |

**`CanvasPanel.css`** – **zieht um** → nach `editor/` (S11)

**`CanvasPanel.tsx`** – **zieht um** → nach `editor/` (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CanvasPanelProps` | Typ, intern | bleibt |  |  | manuell |
| `DashboardPageStyle` | Typ, intern | entfällt | `styleToTokens` und `resolvePage` | S10 | manuell |
| `CanvasPanel` | Komponente | bleibt | Arbeitsfläche: Toolbar und die Page mit Namen, ohne Ask-Leiste | S6, S9 | manuell |

**`ChartGrid.tsx`** – **umbenannt** → `editor/DashboardGrid.tsx` (S6, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ObjectGridProps` | Typ, intern | umbenannt | `DashboardGridProps` | S6 | manuell |
| `PlacePreview` | Typ, intern | bleibt | Vorschau lokal im Raster | S6 | manuell |
| `gridStyle` | Konstante, intern | bleibt | in `DashboardGrid` | S6 | manuell |
| `getGridArea` | Funktion, intern | bleibt | in `DashboardGrid` | S6 | manuell |
| `getGridStep` | Funktion, intern | bleibt | in `DashboardGrid` | S6 | manuell |
| `isSamePreview` | Funktion, intern | bleibt | in `DashboardGrid` | S6 | manuell |
| `getDraggedPlace` | Funktion, intern | bleibt | in `DashboardGrid` | S6 | manuell |
| `ObjectGrid` | Komponente | umbenannt | `DashboardGrid` | S6 | manuell |

**`DashboardFormatPanel.tsx`** – **umbenannt** → `editor/DashboardFormat.tsx`: Sections Style und Page (S5, S9, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DashboardFormatPanelProps` | Typ, intern | umbenannt | `DashboardFormatProps` | S5 | manuell |
| `DashboardFormatPanel` | Komponente | umbenannt | `DashboardFormat` | S5, S9 | manuell |

**`DragPreviewOverlay.css`** – **umbenannt** → `editor/FieldDragOverlay.css` (S6, S11)

**`DragPreviewOverlay.tsx`** – **umbenannt** → `editor/FieldDragOverlay.tsx` (S6, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DragPreviewOverlayProps` | Typ, intern | umbenannt | `FieldDragOverlayProps` | S6 | manuell |
| `DragPreviewOverlay` | Komponente | ersetzt | `FieldDragOverlay` mit `FieldChip` | S6 | manuell |

**`chartLayout.ts`** – **zieht um** → `visuals/place.ts` (S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `GridDelta` | Typ | ersetzt | `Position` (als Verschiebung) | S6 | manuell |
| `ContainerPlace` | Typ | ersetzt | `Place` | S6 | manuell |
| `ResizeEdges` | Typ | zieht um | nach `visuals/place.ts` | S6 | manuell |
| `PlaceBounds` | Typ | zieht um | nach `visuals/place.ts` | S6 | manuell |
| `CHART_GRID` | Konstante | umbenannt | `DASHBOARD_GRID` in `visuals/place.ts` | S6 | manuell |
| `isOverlapping` | Funktion, intern | zieht um | nach `visuals/place.ts` | S6 | manuell |
| `clamp` | Funktion, intern | zieht um | nach `visuals/place.ts` | S6 | manuell |
| `compareReadingOrder` | Funktion, intern | zieht um | nach `visuals/place.ts` | S6 | manuell |
| `findFreePlace` | Funktion | zieht um | nach `visuals/place.ts` | S6 | manuell |
| `findNeighborObjectId` | Funktion | umbenannt | `findNeighborVisualId` in `visuals/place.ts` | S6 | manuell |
| `getPlaceBounds` | Funktion | zieht um | nach `visuals/place.ts` | S6 | manuell |
| `movePlace` | Funktion | zieht um | nach `visuals/place.ts` | S6 | manuell |
| `resizePlace` | Funktion | zieht um | nach `visuals/place.ts` | S6 | manuell |

**`types.ts`** – **zieht um** → `editor/types.ts`, neue Form (S2, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `WorkspaceState` | Typ | umbenannt | `EditorState`, neue Form | S2, S11 | manuell |
| `WorkspaceAction` | Typ | umbenannt | `EditorAction`, neue Form | S2, S11 | manuell |
| `CanvasActions` | Typ | entfällt | entfallen | S2 | Tabelle |
| `WorkspaceSnapshot` | Typ | umbenannt | `EditorSnapshot`, neue Form | S2, S11 | manuell |
| `WorkspaceHistoryState` | Typ | umbenannt | `EditorHistoryState`, neue Form | S2, S11 | manuell |
| `WorkspaceHistoryAction` | Typ | umbenannt | `EditorHistoryAction`, neue Form | S2, S11 | manuell |
| `DashboardLayout` | Typ | ersetzt | `page.spacing` (`Spacing`) | S2, S11 | manuell |
| `DashboardSpec` | Typ | umbenannt | `Dashboard` | S2 | manuell |
| `ObjectLayoutMode` | Typ | umbenannt | `PlaceMode` | S6 | manuell |
| `ObjectResizeDirection` | Typ, intern | umbenannt | `ResizeDirection` | S6 | manuell |
| `DragPayload` | Typ | bleibt | neue Form | S6 | manuell |
| `ActiveDrag` | Typ | entfällt | Alias ohne Mehrwert: `DragPayload \| null` |  | manuell |

**`useChartWorkspace.ts`** – **umbenannt** → `editor/useEditor.ts` mit Context und `EditorProvider` (S2, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `UseChartWorkspaceParams` | Typ, intern | entfällt | Datensätze über `dashboard.datasetIds` | S9 | manuell |
| `EMPTY_DATASET` | Konstante, intern | entfällt | Datensätze über `dashboard.datasetIds` | S9 | manuell |
| `useChartWorkspace` | Hook | ersetzt | `useEditor` mit `EditorProvider` (Context) | S2, S11 | manuell |

**`useWorkspaceDnd.ts`** – **umbenannt** → `editor/useEditorDnd.ts` (S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getDragPayload` | Funktion, intern | bleibt |  |  | manuell |
| `getDropTarget` | Funktion, intern | bleibt |  |  | manuell |
| `useWorkspaceDnd` | Hook | umbenannt | `useEditorDnd` | S11 | manuell |

**`workspaceHistory.test.ts`** – **umbenannt** → `editor/editorHistory.test.ts` (S2, S11)

**`workspaceHistory.ts`** – **umbenannt** → `editor/editorHistory.ts` (S2, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `COALESCE_WINDOW_MS` | Konstante, intern | bleibt |  | S2 | manuell |
| `HISTORY_LIMIT` | Konstante, intern | bleibt |  | S2 | manuell |
| `initialWorkspaceHistory` | Konstante | umbenannt | `initialEditorHistory` | S11 | manuell |
| `isUndoableAction` | Funktion, intern | bleibt |  | S2 | manuell |
| `getCoalesceKey` | Funktion, intern | bleibt | eine Regel: `container`, `title`, `appearance`, `dashboard` | S2 | manuell |
| `createSnapshot` | Funktion, intern | bleibt |  | S2 | manuell |
| `restoreSnapshot` | Funktion, intern | bleibt |  | S2 | manuell |
| `applyAction` | Funktion, intern | bleibt |  | S2 | manuell |
| `applyBatch` | Funktion, intern | bleibt |  | S2 | manuell |
| `undo` | Funktion, intern | bleibt |  | S2 | manuell |
| `redo` | Funktion, intern | bleibt |  | S2 | manuell |
| `workspaceHistoryReducer` | Funktion | umbenannt | `editorHistoryReducer` | S11 | manuell |

**`workspaceReducer.test.ts`** – **umbenannt** → `editor/editorReducer.test.ts` (S2, S11)

**`workspaceReducer.ts`** – **umbenannt** → `editor/editorReducer.ts` (S2, S11)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ObjectUpdater` | Typ, intern | entfällt | entfallen | S2 | Tabelle |
| `initialWorkspaceState` | Konstante | umbenannt | `initialEditorState` | S11 | manuell |
| `updateObject` | Funktion, intern | ersetzt | `updateVisual` (visuals/) | S2 | manuell |
| `duplicateObject` | Funktion, intern | ersetzt | `copyVisual` + `visual/add` | S2 | Tabelle |
| `workspaceReducer` | Funktion | umbenannt | `editorReducer`, ein Reducer | S2, S11 | manuell |

