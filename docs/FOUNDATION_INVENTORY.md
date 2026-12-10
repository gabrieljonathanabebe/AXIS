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
| `(src)` | 0 / 2 | 0 / 0 |
| `actions` | 0 / 4 | 1 / 9 |
| `ai` | 0 / 4 | 1 / 6 |
| `app` | 0 / 12 | 0 / 19 |
| `cards` | 0 / 15 | 17 / 29 |
| `charts` | 0 / 91 | 55 / 250 |
| `dashboardStyle` | 0 / 8 | 5 / 19 |
| `datasets` | 0 / 17 | 2 / 39 |
| `objects` | 13 / 13 | 76 / 76 |
| `queries` | 0 / 5 | 1 / 13 |
| `shared` | 0 / 134 | 39 / 345 |
| `styles` | 0 / 6 | 0 / 0 |
| `table` | 0 / 14 | 0 / 23 |
| `workspace` | 16 / 16 | 42 / 42 |
| **gesamt** | **29 / 341** | **239 / 870** |

## `actions/`

**`parseCevynActions.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `PropertyRule` | Typ, intern | *offen* | | | |
| `ActionShapes` | Typ, intern | *offen* | | | |
| `parseCevynActions` | Funktion | *offen* | | | |

**`translateCevynActions.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createChart` | Funktion, intern | ersetzt | `createVisual`, Patch auf `title` | S9 | Tabelle |
| `setChartTitle` | Funktion, intern | ersetzt | `createVisual`, Patch auf `title` | S9 | Tabelle |
| `translateCevynActions` | Funktion | *offen* | | | |

**`types.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CevynAction` | Typ | *offen* | | | |
| `CevynActionError` | Typ | *offen* | | | |
| `CevynActionParseResult` | Typ | *offen* | | | |
| `CevynActionResult` | Typ | *offen* | | | |

**`validateCevynAction.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `validateCevynAction` | Funktion | ersetzt | Prüfung über den Bauplan | S9 | Tabelle |

## `ai/`

**`AskCevynBar.css`** – *offen*

**`AskCevynBar.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `AskCevynBarProps` | Typ, intern | *offen* | | | |
| `AskCevynBar` | Komponente | ersetzt | Tab „Ask“ im linken Panel | S9 | Tabelle |

**`aiApi.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `postAiCommand` | Funktion | *offen* | | | |

**`useAskCevyn.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `UseAskCevynParams` | Typ, intern | *offen* | | | |
| `AskCevynState` | Typ | *offen* | | | |
| `useAskCevyn` | Hook | *offen* | | | |

## `app/`

**`App.css`** – *offen*

**`App.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `App` | Komponente | *offen* | | | |

**`CommandButton.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CommandButtonProps` | Typ, intern | *offen* | | | |
| `CommandButton` | Komponente | *offen* | | | |

**`NavigationRail.css`** – *offen*

**`NavigationRail.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `NavigationRailProps` | Typ, intern | *offen* | | | |
| `NavigationRailItem` | Typ, intern | *offen* | | | |
| `NavigationRail` | Komponente | *offen* | | | |

**`TopBar.css`** – *offen*

**`TopBar.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `TopBar` | Komponente | *offen* | | | |

**`formatShortcut.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `formatShortcut` | Funktion | *offen* | | | |

**`types.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CommandScope` | Typ, intern | *offen* | | | |
| `CommandShortcut` | Typ | *offen* | | | |
| `WorkspaceCommandId` | Typ, intern | *offen* | | | |
| `WorkspaceCommand` | Typ | *offen* | | | |
| `WorkspaceCommands` | Typ | *offen* | | | |
| `WorkspaceView` | Typ | *offen* | | | |

**`useCommandShortcuts.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useCommandShortcuts` | Hook | *offen* | | | |

**`useWorkspaceCommands.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `UseWorkspaceCommandsParams` | Typ, intern | *offen* | | | |
| `useWorkspaceCommands` | Hook | *offen* | | | |

**`useWorkspaceLayout.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useWorkspaceLayoutResults` | Typ, intern | *offen* | | | |
| `useWorkspaceLayout` | Hook | *offen* | | | |

## `cards/`

**`CardItem.css`** – *offen*

**`CardItem.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CardContent` | Komponente | *offen* | | | |

**`CardSelectionGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CardSelectionGroupProps` | Typ, intern | *offen* | | | |
| `CardSelectionGroup` | Komponente | ersetzt | `CardContent.tsx`, `ValueFormat`, `SelectionLabelGroup` | S8 | Tabelle |

**`CardValueElement.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CardValueElementProps` | Typ, intern | *offen* | | | |
| `CardValueElement` | Komponente | ersetzt | `CardContent.tsx`, `ValueFormat`, `SelectionLabelGroup` | S8 | Tabelle |

**`cardDropSlots.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getCardDropSlots` | Funktion | *offen* | | | |
| `dropCardField` | Funktion | ersetzt | `setField` | S8 | Tabelle |

**`cardFormatElements.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CardFormatElementEntry` | Typ, intern | *offen* | | | |
| `cardFormatElements` | Konstante | *offen* | | | |

**`cardObject.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `cardObject` | Konstante | ersetzt | `chartDefinition`, `cardDefinition` | S3 | Tabelle |

**`cardReducer.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `reduceCard` | Funktion | ersetzt | `updateVisual` | S2 | Tabelle |

**`cardsApi.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `fetchCardQuery` | Funktion | *offen* | | | |

**`createCardActions.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createCardActions` | Funktion | entfällt | entfallen | S2 | Tabelle |

**`createCardInstance.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CreateCardInstanceParams` | Typ, intern | *offen* | | | |
| `createDefaultCardSpec` | Funktion | ersetzt | `defaultData`, `defaultAppearance` | S1 | Tabelle |
| `createCardInstance` | Funktion | ersetzt | `createVisual` | S1 | Tabelle |

**`getCardAggregations.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getCardAggregations` | Funktion | ersetzt | `resolveCardData` | S8 | Tabelle |

**`getCardTitle.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getDefaultCardTitle` | Funktion | *offen* | | | |

**`types.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CardInstance` | Typ | ersetzt | `Visual`, `Chart`, `Card` | S1 | Tabelle |
| `CardTemplate` | Typ | entfällt | entfallen | S1 | Tabelle |
| `CardSpec` | Typ | ersetzt | die Teile stehen oben | S1 | Tabelle |
| `CardDataSpec` | Typ | ersetzt | `Card`, `CardData`, `CardAppearance` | S8 | Tabelle |
| `CardAppearanceSpec` | Typ, intern | ersetzt | `Card`, `CardData`, `CardAppearance` | S8 | Tabelle |
| `CardSelectionLabelAppearance` | Typ | *offen* | | | |
| `CardValueAppearance` | Typ | *offen* | | | |
| `CardFormatElement` | Typ | ersetzt | `VisualElement<V>` | S5 | Tabelle |
| `CardAction` | Typ | ersetzt | `visual/update` | S2 | Tabelle |
| `CardActions` | Typ | entfällt | entfallen | S2 | Tabelle |

**`useCardQuery.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useCardQuery` | Hook | *offen* | | | |

## `charts/`

**`ChartColorScale.css`** – *offen*

**`ChartColorScale.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ScaleStyle` | Typ, intern | *offen* | | | |
| `ChartColorScaleProps` | Typ, intern | *offen* | | | |
| `TicksStyle` | Typ, intern | *offen* | | | |
| `TickStyle` | Typ, intern | *offen* | | | |
| `ChartColorScale` | Komponente | *offen* | | | |

**`ChartItem.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartContent` | Komponente | *offen* | | | |

**`ChartLegend.css`** – *offen*

**`ChartLegend.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `LegendSymbol` | Typ, intern | *offen* | | | |
| `ChartLegendProps` | Typ, intern | *offen* | | | |
| `ChartLegend` | Komponente | *offen* | | | |

**`EChartCanvas.css`** – *offen*

**`EChartCanvas.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EChartCanvasProps` | Typ, intern | *offen* | | | |
| `EChartCanvas` | Komponente | ersetzt | vier Schritte | S7 | Tabelle |

**`chartDefinitions.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartCoordinates` | Typ | *offen* | | | |
| `ChartDataMode` | Typ | *offen* | | | |
| `ChartDefinition` | Typ | ersetzt | `ChartTypeDefinition`, `chartTypeDefinitions`, `getChartTypeDefinition` | S3 | Tabelle |
| `CompatibilityLevel` | Typ | ersetzt | `fieldSlots`, `setField`, `fit` | S6 | Tabelle |
| `EncodingDefinition` | Typ | *offen* | | | |
| `EncodingKey` | Typ | *offen* | | | |
| `chartDefinitions` | Konstante | *offen* | | | |
| `chartDefinitionList` | Konstante | ersetzt | `ChartTypeDefinition`, `chartTypeDefinitions`, `getChartTypeDefinition` | S3 | Tabelle |
| `getChartDefinition` | Funktion | ersetzt | `ChartTypeDefinition`, `chartTypeDefinitions`, `getChartTypeDefinition` | S3 | Tabelle |
| `getSemanticCompatibility` | Funktion | ersetzt | `fieldSlots`, `setField`, `fit` | S6 | Tabelle |
| `hasAggregatedColor` | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7 | Tabelle |
| `isPointsChartType` | Funktion | ersetzt | `mark`, `hasHole`, `dataMode`, `coordinates` | S7 | Tabelle |
| `isRadialChartType` | Funktion | ersetzt | `mark`, `hasHole`, `dataMode`, `coordinates` | S7 | Tabelle |
| `getMissingEncodings` | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7 | Tabelle |

**`chartDropSlots.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getChartDropSlots` | Funktion | *offen* | | | |
| `dropChartField` | Funktion | *offen* | | | |

**`chartIcons.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `IconElement` | Typ, intern | *offen* | | | |
| `BarLabelInside` | Konstante | *offen* | | | |
| `BarLabelTop` | Konstante | *offen* | | | |
| `PointLabelInside` | Konstante | *offen* | | | |
| `PointLabelRight` | Konstante | *offen* | | | |
| `PointLabelTop` | Konstante | *offen* | | | |
| `SliceLabelInside` | Konstante | *offen* | | | |
| `SliceLabelOutside` | Konstante | *offen* | | | |

**`chartObject.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `chartObject` | Konstante | ersetzt | `chartDefinition`, `cardDefinition` | S3 | Tabelle |

**`chartReducer.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `AGGREGATION_KEYS` | Konstante, intern | ersetzt | eine Regel in der History | S2 | Tabelle |
| `carryOverEncoding` | Funktion, intern | entfällt | entfallen (Grundregel 1) | S2 | Tabelle |
| `setChartType` | Funktion, intern | entfällt | entfallen (Grundregel 1) | S2 | Tabelle |
| `isAggregationPatch` | Funktion, intern | ersetzt | eine Regel in der History | S2 | Tabelle |
| `reduceChart` | Funktion | ersetzt | `updateVisual` | S2 | Tabelle |
| `groupsQuickChartEdits` | Funktion | ersetzt | eine Regel in der History | S2 | Tabelle |

**`chartsApi.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `fetchChartQuery` | Funktion | *offen* | | | |
| `fetchPointsQuery` | Funktion | *offen* | | | |

**`colorPalettes.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CategoricalColorPalette` | Typ | *offen* | | | |
| `getCategoricalPalettes` | Funktion | *offen* | | | |

**`createChartActions.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createChartActions` | Funktion | entfällt | entfallen | S2 | Tabelle |

**`createChartInstance.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createBoxSurface` | Funktion, intern | ersetzt | `ResolvedStyle.surfaces` | S10 | Tabelle |
| `CreateChartInstanceParams` | Typ, intern | *offen* | | | |
| `createDefaultChartSpec` | Funktion | ersetzt | `defaultData`, `defaultAppearance` | S1 | Tabelle |
| `createChartInstance` | Funktion | ersetzt | `createVisual` | S1 | Tabelle |

**`createChartQuery.test.ts`** – *offen*

**`createChartQuery.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createChartQuery` | Funktion | *offen* | | | |
| `createPointsQuery` | Funktion | *offen* | | | |
| `createHighlightQuery` | Funktion | *offen* | | | |

**`getChartTitle.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getDefaultChartTitle` | Funktion | *offen* | | | |
| `getDefaultAxisTitle` | Funktion | *offen* | | | |
| `getDefaultColorScaleTitle` | Funktion | *offen* | | | |

**`getColorEncodingMode.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ColorEncodingMode` | Typ | *offen* | | | |
| `getColorEncodingMode` | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7 | Tabelle |

**`getColorScaleRange.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ColorScaleRangeParams` | Typ, intern | *offen* | | | |
| `getColorScaleRange` | Funktion | *offen* | | | |

**`getColorScaleTicks.test.ts`** – *offen*

**`getColorScaleTicks.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getColorScaleTicks` | Funktion | *offen* | | | |

**`getCompatibleFields.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getCompatibleFields` | Funktion | ersetzt | `fieldSlots`, `setField`, `fit` | S6 | Tabelle |

**`getEffectiveAggregation.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getValueField` | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7 | Tabelle |
| `isCountOnly` | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7 | Tabelle |
| `getEffectiveAggregation` | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7 | Tabelle |
| `getValueLabel` | Funktion | *offen* | | | |

**`getEffectiveCategoryOrder.test.ts`** – *offen*

**`getEffectiveCategoryOrder.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `isCategoryX` | Funktion | *offen* | | | |
| `getEffectiveCategoryOrder` | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7 | Tabelle |

**`getEffectiveTimeGrain.test.ts`** – *offen*

**`getEffectiveTimeGrain.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DateAxis` | Typ | *offen* | | | |
| `isDateField` | Funktion | *offen* | | | |
| `showsDateLabels` | Funktion | *offen* | | | |
| `getEffectiveTimeGrain` | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7 | Tabelle |
| `getDateAxis` | Funktion | *offen* | | | |

**`getNumericDomain.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `NumericDomain` | Typ | *offen* | | | |
| `getNumericDomain` | Funktion | *offen* | | | |

**`isLegendRelevant.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `isLegendRelevant` | Funktion | *offen* | | | |

**`types.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartAction` | Typ | ersetzt | `visual/update` | S2 | Tabelle |
| `SetAppearance` | Typ | entfällt | entfallen | S2 | Tabelle |
| `SetInteraction` | Typ | entfällt | entfallen | S2 | Tabelle |
| `SetChartType` | Typ | entfällt | entfallen | S2 | Tabelle |
| `SetEncodingField` | Typ | entfällt | entfallen | S2 | Tabelle |
| `ChartActions` | Typ | entfällt | entfallen | S2 | Tabelle |
| `ChartFormatProps` | Typ | ersetzt | `ElementFormatProps` | S5 | Tabelle |
| `AxisAppearance` | Typ | *offen* | | | |
| `AxisLabelsAppearance` | Typ | ersetzt | `AxisLabels`; `valueType` aus dem Feld | S7 | Tabelle |
| `AxisTitleAppearance` | Typ | ersetzt | `Title` | S4 | Tabelle |
| `AxisValueType` | Typ, intern | *offen* | | | |
| `BarAppearance` | Typ, intern | *offen* | | | |
| `ChartAggregationKey` | Typ | entfällt | entfallen | S2 | Tabelle |
| `ChartAppearanceSpec` | Typ | *offen* | | | |
| `ChartCategoryOrder` | Typ | ersetzt | `order` | S7 | Tabelle |
| `ChartDataSpec` | Typ | *offen* | | | |
| `ChartDataPatch` | Typ | entfällt | entfallen | S2 | Tabelle |
| `ChartEncoding` | Typ | *offen* | | | |
| `ChartFormatElement` | Typ | ersetzt | `VisualElement<V>` | S5 | Tabelle |
| `ChartInstance` | Typ | ersetzt | `Visual`, `Chart`, `Card` | S1 | Tabelle |
| `ChartTemplate` | Typ | entfällt | entfallen | S1 | Tabelle |
| `ChartInteractionSpec` | Typ | ersetzt | Tooltip: `visible`, `numberFormat`, `behavior` | S7 | Tabelle |
| `ChartLimit` | Typ | *offen* | | | |
| `ChartSort` | Typ | *offen* | | | |
| `ChartSpec` | Typ | ersetzt | die Teile stehen oben | S1 | Tabelle |
| `ChartType` | Typ | *offen* | | | |
| `ColorScaleAppearance` | Typ | *offen* | | | |
| `DataColor` | Typ, intern | *offen* | | | |
| `DataColorScale` | Typ | ersetzt | `marks.color` (`single`, `palette`, `scale`) | S7 | Tabelle |
| `DataPalette` | Typ, intern | ersetzt | `marks.color` (`single`, `palette`, `scale`) | S7 | Tabelle |
| `ColorScaleLabelsAppearance` | Typ, intern | ersetzt | `AxisLabels`; `valueType` aus dem Feld | S7 | Tabelle |
| `TooltipAppearance` | Typ | *offen* | | | |
| `TooltipTrigger` | Typ | *offen* | | | |
| `DataLabelPosition` | Typ | *offen* | | | |
| `DataLabelsAppearance` | Typ | *offen* | | | |
| `LegendAppearance` | Typ | *offen* | | | |
| `LegendEntry` | Typ | *offen* | | | |
| `LineAppearance` | Typ, intern | *offen* | | | |
| `LinePoints` | Typ | ersetzt | `null` für Auto, `points: boolean \ | S7 | Tabelle |
| `PieAppearance` | Typ, intern | *offen* | | | |
| `ScatterAppearance` | Typ, intern | *offen* | | | |
| `ScatterSizeRange` | Typ | ersetzt | in `pointShape` | S7 | Tabelle |
| `ScatterSymbol` | Typ | *offen* | | | |

**`useChartQuery.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useChartQuery` | Hook | *offen* | | | |

**`useDocumentTheme.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useDocumentTheme` | Hook | *offen* | | | |

**`usePointsQuery.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `usePointsQuery` | Hook | *offen* | | | |

**`usePrefersReducedMotion.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `usePrefersReducedMotion` | Hook | *offen* | | | |

## `charts/data/`

**`AggregationGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `AggregationGroupProps` | Typ, intern | *offen* | | | |
| `AggregationGroup` | Komponente | *offen* | | | |

**`EncodingsGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EncodingsGroupProps` | Typ, intern | *offen* | | | |
| `GrainChoice` | Typ, intern | *offen* | | | |
| `EncodingsGroup` | Komponente | ersetzt | `FieldSlotsGroup` (geteilt) | S9 | Tabelle |

**`categoryOrderOptions.test.ts`** – *offen*

**`categoryOrderOptions.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SortChoice` | Typ | *offen* | | | |
| `LimitChoice` | Typ | *offen* | | | |
| `SORT_OPTIONS` | Konstante | *offen* | | | |
| `toSortChoice` | Funktion | *offen* | | | |
| `fromSortChoice` | Funktion | *offen* | | | |
| `toLimitChoice` | Funktion | *offen* | | | |
| `fromLimitChoice` | Funktion | *offen* | | | |
| `getLimitOptions` | Funktion | *offen* | | | |

**`chartData.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `renderChartData` | Funktion | ersetzt | `ChartSetup` | S9 | Tabelle |

## `charts/echarts/`

**`chartTheme.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartTheme` | Typ | *offen* | | | |

**`createAxesOptions.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CreateAxesOptionsParams` | Typ, intern | *offen* | | | |
| `AxesOptions` | Typ, intern | *offen* | | | |
| `createAxesOptions` | Funktion | *offen* | | | |

**`createAxisLabelFormatter.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `AxisLabelValue` | Typ, intern | *offen* | | | |
| `AxisLabelFormatter` | Typ | *offen* | | | |
| `createAxisDateFormatter` | Funktion | *offen* | | | |
| `createAxisLabelFormatter` | Funktion | *offen* | | | |
| `createAxisNumberFormatter` | Funktion | *offen* | | | |

**`createBrushOption.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createBrushOption` | Funktion | *offen* | | | |
| `syncBrush` | Funktion | *offen* | | | |

**`createContinuousColorVisualMap.test.ts`** – *offen*

**`createContinuousColorVisualMap.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CreateContinuousColorVisualMapParams` | Typ, intern | *offen* | | | |
| `getVisualMapColors` | Funktion | *offen* | | | |
| `createContinuousColorVisualMap` | Funktion | *offen* | | | |

**`createEChartOption.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EChartOptionContext` | Typ, intern | *offen* | | | |
| `EChartRender` | Typ | *offen* | | | |
| `createEChartOption` | Funktion | *offen* | | | |

**`createEffectOption.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EffectOption` | Typ, intern | *offen* | | | |
| `createEffectOption` | Funktion | *offen* | | | |

**`createFillOption.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FillOption` | Typ, intern | *offen* | | | |
| `createFillOption` | Funktion | *offen* | | | |

**`createFormatHintFromEvent.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartFormatHint` | Typ, intern | *offen* | | | |
| `createFormatHintFromEvent` | Funktion | entfällt | entfällt | S6 | Tabelle |

**`createGridOption.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createGridOption` | Funktion | *offen* | | | |
| `getPlotInsets` | Funktion | *offen* | | | |

**`createLegendOption.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createLegendOption` | Funktion | *offen* | | | |

**`createPaintColor.test.ts`** – *offen*

**`createPaintColor.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `PaintColor` | Typ | *offen* | | | |
| `ColorStops` | Typ, intern | *offen* | | | |
| `createPaintColor` | Funktion | *offen* | | | |

**`createSelectionFromEvent.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `BrushEndEvent` | Typ, intern | *offen* | | | |
| `createSelectionFromEvent` | Funktion | *offen* | | | |
| `createSelectionFromBrush` | Funktion | *offen* | | | |

**`createSeriesLabelOption.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SeriesLabelOption` | Typ, intern | *offen* | | | |
| `LabelParams` | Typ, intern | *offen* | | | |
| `createSeriesLabelOption` | Funktion | *offen* | | | |
| `createLabelNumberFormatter` | Funktion | *offen* | | | |

**`createStrokeStyleOption.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `BorderOption` | Typ, intern | *offen* | | | |
| `StrokeStyleOption` | Typ, intern | *offen* | | | |
| `createBorderOption` | Funktion | *offen* | | | |
| `createStrokeStyleOption` | Funktion | *offen* | | | |

**`createTextStyleOption.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `TextStyleOption` | Typ, intern | *offen* | | | |
| `createTextStyleOption` | Funktion | *offen* | | | |

**`createTooltipFormatter.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `TooltipValue` | Typ, intern | *offen* | | | |
| `TooltipParam` | Typ, intern | *offen* | | | |
| `TooltipFormatter` | Typ | *offen* | | | |
| `CreateTooltipFormatterParams` | Typ, intern | *offen* | | | |
| `createTooltipFormatter` | Funktion | *offen* | | | |

**`createTooltipOption.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CreateTooltipOptionsParams` | Typ, intern | *offen* | | | |
| `createTooltipOption` | Funktion | *offen* | | | |

**`getElementRect.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartElement` | Typ, intern | *offen* | | | |
| `getElementRect` | Funktion | entfällt | entfällt | S6 | Tabelle |

**`measureFocusRects.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartElement` | Typ, intern | *offen* | | | |
| `ChartGroup` | Typ, intern | *offen* | | | |
| `SeriesData` | Typ, intern | *offen* | | | |
| `SeriesModel` | Typ, intern | *offen* | | | |
| `ComponentModel` | Typ, intern | *offen* | | | |
| `ChartInternals` | Typ, intern | *offen* | | | |
| `measureFocusRects` | Funktion | entfällt | entfällt | S6 | Tabelle |

**`resolveColor.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `resolveColor` | Funktion | *offen* | | | |
| `resolvePalette` | Funktion | *offen* | | | |
| `getPaletteColor` | Funktion | *offen* | | | |

## `charts/echarts/content/`

**`chartContentTypes.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartContent` | Typ | *offen* | | | |
| `ChartContentContext` | Typ | ersetzt | `ChartContent.tsx`, Eingaben `data`/`appearance`/`result`, Auswahl nach Eigenschaften | S7 | Tabelle |
| `ChartContentBuilder` | Typ | *offen* | | | |

**`createAggregatedChartContent.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createAggregatedChartContent` | Funktion | *offen* | | | |

**`createAggregatedSeriesOption.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `AggregatedSeriesData` | Typ | *offen* | | | |
| `AggregatedChartType` | Typ, intern | *offen* | | | |
| `CreateAggregatedSeriesOptionParams` | Typ, intern | *offen* | | | |
| `AggregatedSeriesOption` | Typ, intern | *offen* | | | |
| `createAggregatedSeriesOption` | Funktion | *offen* | | | |

**`createChartContent.test.ts`** – *offen*

**`createChartContent.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `chartContentBuilders` | Konstante, intern | ersetzt | `ChartContent.tsx`, Eingaben `data`/`appearance`/`result`, Auswahl nach Eigenschaften | S7 | Tabelle |
| `createChartContent` | Funktion | *offen* | | | |

**`createPieChartContent.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createPieChartContent` | Funktion | *offen* | | | |

**`createScatterChartContent.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ScatterValue` | Typ, intern | *offen* | | | |
| `ScatterData` | Typ, intern | *offen* | | | |
| `ScatterSymbolSize` | Typ, intern | *offen* | | | |
| `CreateScatterSeriesParams` | Typ, intern | *offen* | | | |
| `createScatterChartContent` | Funktion | *offen* | | | |

**`selectionStyle.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `HIGHLIGHT_SERIES_PREFIX` | Konstante | *offen* | | | |

## `charts/format/`

**`AxisElement.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `AxisElementProps` | Typ, intern | *offen* | | | |
| `AxisElement` | Komponente | ersetzt | `…Format` | S5 | Tabelle |

**`AxisLabelsGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `AxisLabelsParts` | Typ, intern | *offen* | | | |
| `AxisLabelsGroupProps` | Typ, intern | *offen* | | | |
| `AxisLabelsGroup` | Komponente | *offen* | | | |

**`ColorScaleElement.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ColorScaleElementProps` | Typ, intern | *offen* | | | |
| `ColorScaleElement` | Komponente | ersetzt | `…Format` | S5 | Tabelle |

**`DataColorGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataColorGroup` | Komponente | *offen* | | | |

**`DataLabelsGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataLabelsGroupProps` | Typ, intern | *offen* | | | |
| `DataLabelsGroup` | Komponente | *offen* | | | |

**`LegendElement.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `LegendElementProps` | Typ, intern | *offen* | | | |
| `LegendElement` | Komponente | ersetzt | `…Format` | S5 | Tabelle |

**`TooltipGroup.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `TooltipGroupProps` | Typ, intern | *offen* | | | |
| `TooltipGroup` | Komponente | *offen* | | | |

**`chartFormatElements.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ChartFormatElementProps` | Typ, intern | *offen* | | | |
| `ChartFormatElementEntry` | Typ, intern | *offen* | | | |
| `VisibleAppearanceKey` | Typ, intern | *offen* | | | |
| `chartFormatElements` | Konstante | *offen* | | | |

**`colorScaleSize.test.ts`** – *offen*

**`colorScaleSize.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `LayoutSize` | Typ, intern | *offen* | | | |
| `SideSize` | Typ, intern | *offen* | | | |
| `toLayoutSize` | Funktion | *offen* | | | |
| `toSideSize` | Funktion | *offen* | | | |
| `createSizeLayout` | Funktion | *offen* | | | |

**`paletteOptions.css`** – *offen*

**`paletteOptions.test.ts`** – *offen*

**`paletteOptions.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getPaletteOptions` | Funktion | *offen* | | | |
| `toPaletteName` | Funktion | *offen* | | | |
| `toPaletteColors` | Funktion | *offen* | | | |
| `renderPaletteOption` | Funktion | *offen* | | | |

## `charts/format/marks/`

**`MarksElement.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `MarksElement` | Komponente | ersetzt | `…Format` | S5 | Tabelle |

**`barMarks.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getBarMarkGroups` | Funktion | *offen* | | | |

**`lineMarks.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `LineCurve` | Typ, intern | *offen* | | | |
| `getLineMarkGroups` | Funktion | *offen* | | | |

**`pieMarks.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getPieMarkGroups` | Funktion | *offen* | | | |

**`scatterMarks.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getScatterMarkGroups` | Funktion | *offen* | | | |

**`sharedMarkGroups.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `MarkGroupKey` | Typ | *offen* | | | |
| `MarkGroups` | Typ | *offen* | | | |
| `MarkGroupsProps` | Typ | *offen* | | | |
| `SCALED_MARK_PAINT_OPTIONS` | Konstante | *offen* | | | |
| `getFillGroup` | Funktion | *offen* | | | |
| `getEffectGroup` | Funktion | *offen* | | | |

## `dashboardStyle/`

**`StyleGallery.css`** – *offen*

**`StyleGallery.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `StyleGalleryProps` | Typ, intern | *offen* | | | |
| `StylePreviewProps` | Typ, intern | *offen* | | | |
| `PreviewContainerProps` | Typ, intern | *offen* | | | |
| `StylePreviewStyle` | Typ, intern | *offen* | | | |
| `StyleGallery` | Komponente | *offen* | | | |

**`applyDashboardStyle.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createApplyStyleActions` | Funktion | ersetzt | ein `dashboard/update` mit `style`; `null` folgt dem Stil | S10 | Tabelle |

**`materials.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `StyleContainer` | Typ, intern | ersetzt | `createStyleSurfaces`, `MaterialPreset`, `StyleSurface` | S10 | Tabelle |
| `createMaterialContainer` | Funktion | ersetzt | `createStyleSurfaces`, `MaterialPreset`, `StyleSurface` | S10 | Tabelle |

**`resolveStyle.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createTooltip` | Funktion, intern | ersetzt | `ResolvedStyle.surfaces` | S10 | Tabelle |
| `resolveStyle` | Funktion | *offen* | | | |

**`styleColorPresets.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createStyleColorPresets` | Funktion | *offen* | | | |

**`styleRecipes.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `GRAPHITE` | Konstante | *offen* | | | |
| `STYLE_RECIPES` | Konstante | *offen* | | | |

**`types.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ColorScheme` | Typ | *offen* | | | |
| `StyleMaterial` | Typ, intern | ersetzt | `createStyleSurfaces`, `MaterialPreset`, `StyleSurface` | S10 | Tabelle |
| `CanvasGlow` | Typ | *offen* | | | |
| `StyleRecipe` | Typ | *offen* | | | |
| `DashboardCanvas` | Typ | ersetzt | `canvas.background: null`, `resolveCanvas` | S10 | Tabelle |
| `StyleColors` | Typ | *offen* | | | |
| `ResolvedStyle` | Typ | *offen* | | | |

## `datasets/`

**`DataPanel.css`** – *offen*

**`DataPanel.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataPanelProps` | Typ, intern | *offen* | | | |
| `DataPanel` | Komponente | *offen* | | | |

**`DataProfile.css`** – *offen*

**`DatasetProfileView.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DatasetProfileViewProps` | Typ, intern | *offen* | | | |
| `DatasetStat` | Typ, intern | *offen* | | | |
| `DatasetProfileView` | Komponente | *offen* | | | |

**`DatasetTile.css`** – *offen*

**`DatasetTile.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DatasetTileProps` | Typ, intern | *offen* | | | |
| `DatasetTile` | Komponente | ersetzt | `TreeView` im Panel „Data“, Upload im Panel-Kopf | S9 | Tabelle |

**`FieldList.css`** – *offen*

**`FieldList.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FieldListProps` | Typ, intern | *offen* | | | |
| `DraggableFieldChipProps` | Typ, intern | *offen* | | | |
| `DraggableFieldChip` | Komponente, intern | ersetzt | `FieldDragOverlay`, `FieldChip` | S6 | Tabelle |
| `FieldList` | Komponente | ersetzt | `TreeView` im Panel „Data“, Upload im Panel-Kopf | S9 | Tabelle |

**`FieldProfileTile.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FieldProfileTileProps` | Typ, intern | *offen* | | | |
| `FieldProfileTile` | Komponente | *offen* | | | |

**`StatTile.css`** – *offen*

**`StatTile.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `StatTileProps` | Typ, intern | *offen* | | | |
| `StatTile` | Komponente | *offen* | | | |

**`datasetsApi.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DEMO_DATASET_ID` | Konstante | *offen* | | | |
| `uploadDataset` | Funktion | *offen* | | | |
| `fetchDatasetSummary` | Funktion | *offen* | | | |
| `fetchDatasetProfile` | Funktion | *offen* | | | |

**`fieldDistribution.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createDistributionBars` | Funktion | *offen* | | | |

**`fieldGroups.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FieldGroupKey` | Typ, intern | *offen* | | | |
| `FieldGroupDefinition` | Typ | *offen* | | | |
| `FieldGroup` | Typ | *offen* | | | |
| `getFieldGroupDefinition` | Funktion | *offen* | | | |
| `groupFields` | Funktion | *offen* | | | |
| `groupFieldProfiles` | Funktion | *offen* | | | |

**`semanticRoles.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `semanticRoleLabels` | Konstante | *offen* | | | |
| `applySemanticRoleOverrides` | Funktion | *offen* | | | |
| `getAllowedSemanticRoles` | Funktion | *offen* | | | |
| `getSemanticRole` | Funktion | *offen* | | | |

**`types.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataField` | Typ | *offen* | | | |
| `SemanticRoleOverrides` | Typ | *offen* | | | |
| `Dataset` | Typ | *offen* | | | |
| `DataRow` | Typ | *offen* | | | |
| `DataValue` | Typ | *offen* | | | |
| `FieldStatistics` | Typ | *offen* | | | |
| `DataView` | Typ | *offen* | | | |

**`useDatasets.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useDatasetsResults` | Typ, intern | *offen* | | | |
| `LoadedDataset` | Typ, intern | *offen* | | | |
| `useDatasets` | Hook | *offen* | | | |

## `(src)/`

**`index.css`** – *offen*

**`main.tsx`** – *offen*

## `objects/`

**`ContainerElement.tsx`** – **umbenannt** → `ContainerFormat.tsx` (S5)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ContainerElementProps` | Typ, intern | entfällt | `ContainerFormat` nimmt `Part<VisualContainer>` wie jede Group | S5 | manuell |
| `ContainerElement` | Komponente | umbenannt | `ContainerFormat` | S5 | manuell |

**`ObjectDropOverlay.css`** – **umbenannt** → `FieldDropOverlay.css` (S6)

**`ObjectDropOverlay.tsx`** – **umbenannt** → `FieldDropOverlay.tsx` (S6)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ObjectDropOverlayProps` | Typ, intern | umbenannt | `FieldDropOverlayProps` | S6 | manuell |
| `DropSlotBoxProps` | Typ, intern | umbenannt | `FieldDropBoxProps` | S6 | manuell |
| `DropSlotBox` | Komponente, intern | umbenannt | `FieldDropBox` (eine Box je Feld-Slot) | S6 | manuell |
| `ObjectDropOverlay` | Komponente | umbenannt | `FieldDropOverlay` | S6 | manuell |

**`ObjectFormatPanel.tsx`** – **ersetzt** → `InspectorPanel` (workspace/) mit `VisualSetup` und `VisualFormat` (visuals/) (S5, S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ObjectFormatPanelProps` | Typ, intern | umbenannt | `InspectorPanelProps` | S5 | manuell |
| `ObjectFormatPanel` | Komponente | ersetzt | `InspectorPanel` mit den Tabs `VisualSetup` und `VisualFormat` | S5 | Tabelle |

**`ObjectFrame.tsx`** – **aufgeteilt** → `VisualView` (visuals/); `GridItem`, `VisualHandles`, `VisualToolbar` (workspace/) (S6)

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
| `ContainerFormatElement` | Typ | ersetzt | `VisualElement<V>` | S5 | Tabelle |
| `TitleFormatElement` | Typ | entfällt | `VisualElement<V>` enthält `'title'` | S5 | manuell |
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
| `ObjectPanelProps` | Typ | ersetzt | `ElementFormatProps` | S5 | Tabelle |
| `ObjectFormatElementEntry` | Typ | ersetzt | `elements` | S3 | Tabelle |
| `ObjectDefinition` | Typ | ersetzt | `VisualDefinition<V>` | S3 | Tabelle |

**`objectFormatElement.ts`** – **entfällt** → Elementliste aus dem Modell (S5)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getObjectFormatElementEntries` | Funktion, intern | entfällt | Elementliste aus dem Modell | S5 | manuell |
| `getObjectFormatElementOptions` | Funktion | ersetzt | Elementliste aus dem Modell | S5 | Tabelle |
| `getObjectParentFormatElement` | Funktion | ersetzt | Elementliste aus dem Modell | S5 | Tabelle |
| `resolveObjectFormatElement` | Funktion | ersetzt | Elementliste aus dem Modell | S5 | Tabelle |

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
| `ObjectFormatElement` | Typ | ersetzt | `VisualElement<V>` | S5 | Tabelle |
| `FormatTarget` | Typ | entfällt | entfallen | S5 | Tabelle |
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

**`aggregations.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `GROUP_AGGREGATIONS` | Konstante | *offen* | | | |
| `getAggregationOptions` | Funktion | *offen* | | | |
| `getAggregatedLabel` | Funktion | *offen* | | | |

**`types.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Aggregation` | Typ | ersetzt | `Aggregation` (auch Backend-Enum und KI-Schema) | S1 | Tabelle |
| `QueryFilter` | Typ | *offen* | | | |

## `queries/selection/`

**`dataSelection.test.ts`** – *offen*

**`dataSelection.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getSelectionQueryFilters` | Funktion | *offen* | | | |
| `isSameSelection` | Funktion | *offen* | | | |
| `matchesSelectionFilter` | Funktion | *offen* | | | |
| `isRowInSelection` | Funktion | *offen* | | | |
| `getRowSelection` | Funktion | *offen* | | | |
| `formatSelectionLabel` | Funktion | *offen* | | | |

**`types.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SelectionFilter` | Typ | *offen* | | | |
| `DataSelection` | Typ | *offen* | | | |

## `shared/`

**`alignment.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Alignment` | Typ | *offen* | | | |

**`colorValue.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ColorValue` | Typ | ersetzt | `Color` | S4 | Tabelle |
| `SERIES_COLOR` | Konstante | ersetzt | `Color` | S4 | Tabelle |
| `createColorValue` | Funktion | ersetzt | `Color` | S4 | Tabelle |
| `isColorValue` | Funktion | *offen* | | | |
| `getColorCss` | Funktion | *offen* | | | |
| `normalizeHex` | Funktion | *offen* | | | |
| `mixColorValues` | Funktion | *offen* | | | |
| `getColorValueKey` | Funktion | *offen* | | | |

**`config.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `LOCALE` | Konstante | *offen* | | | |

**`effect.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Shadow` | Typ | *offen* | | | |
| `Effect` | Typ | ersetzt | `MarkEffect` (mit Auge); an Flächen `Material` und `SurfaceShadow` (Stück 10) | S4 | Tabelle |
| `MarkEffect` | Typ | *offen* | | | |
| `SurfaceEffect` | Typ | ersetzt | `MarkEffect` (mit Auge); an Flächen `Material` und `SurfaceShadow` (Stück 10) | S4 | Tabelle |
| `AnyEffect` | Typ | ersetzt | `MarkEffect` (mit Auge); an Flächen `Material` und `SurfaceShadow` (Stück 10) | S4 | Tabelle |
| `SINGLE_EFFECTS` | Konstante, intern | ersetzt | `Material` (`fill`, `blur`, `grain`), `SurfaceShadow` | S10 | Tabelle |
| `DEFAULT_INNER_SHADOW` | Konstante | *offen* | | | |
| `DEFAULT_NOISE_SIZE` | Konstante | *offen* | | | |
| `createEffect` | Funktion | *offen* | | | |
| `getShadowsCss` | Funktion | *offen* | | | |
| `isEffectTaken` | Funktion | *offen* | | | |
| `isMarkEffect` | Funktion | *offen* | | | |

**`fill.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Fill` | Typ | *offen* | | | |
| `addFill` | Funktion | *offen* | | | |
| `getFillsCss` | Funktion | *offen* | | | |

**`layout.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Layout` | Typ | ersetzt | `Size`, `Spacing` | S4 | Tabelle |
| `PartialLayout` | Typ | ersetzt | `Size`, `Spacing` | S4 | Tabelle |

**`optionItem.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `OptionItem` | Typ | *offen* | | | |

**`paint.test.ts`** – *offen*

**`paint.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `GradientType` | Typ, intern | *offen* | | | |
| `GradientStop` | Typ | *offen* | | | |
| `RadialShape` | Typ | *offen* | | | |
| `Paint` | Typ | *offen* | | | |
| `PaintType` | Typ | *offen* | | | |
| `PaintColors` | Typ, intern | ersetzt | Panel bietet Datenfarbe nur, wo es sie gibt | S4 | Tabelle |
| `PaintOptions` | Typ | ersetzt | Panel bietet Datenfarbe nur, wo es sie gibt | S4 | Tabelle |
| `DEFAULT_GRADIENT_ANGLE` | Konstante | *offen* | | | |
| `DEFAULT_RADIAL_SHAPE` | Konstante | *offen* | | | |
| `PAINT_TYPES` | Konstante | *offen* | | | |
| `SURFACE_PAINT_OPTIONS` | Konstante | *offen* | | | |
| `STROKE_PAINT_OPTIONS` | Konstante | *offen* | | | |
| `SOLID_PAINT_OPTIONS` | Konstante | *offen* | | | |
| `PAINT_TYPE_LABELS` | Konstante | *offen* | | | |
| `createSolidPaint` | Funktion | *offen* | | | |
| `hasSeriesColor` | Funktion | *offen* | | | |
| `hasPaintChoice` | Funktion | *offen* | | | |
| `createLinearPaint` | Funktion | *offen* | | | |
| `getPaintColor` | Funktion | *offen* | | | |
| `getPaintType` | Funktion | *offen* | | | |
| `createColorStops` | Funktion | *offen* | | | |
| `changePaintType` | Funktion | *offen* | | | |
| `getSortedStops` | Funktion | *offen* | | | |
| `getGradientStopAt` | Funktion | *offen* | | | |
| `placeGradientStop` | Funktion | *offen* | | | |
| `getAddedStopPosition` | Funktion | *offen* | | | |
| `getGradientStopsCss` | Funktion | *offen* | | | |
| `getPaintCss` | Funktion | *offen* | | | |
| `getLinearGradientPoints` | Funktion | *offen* | | | |

**`platform.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `isMac` | Konstante | *offen* | | | |
| `formatKeyLabel` | Konstante | *offen* | | | |
| `isFormatClick` | Funktion | entfällt | entfällt | S6 | Tabelle |

**`position.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Side` | Typ | *offen* | | | |
| `Orientation` | Typ | *offen* | | | |
| `Position` | Typ | ersetzt | `Position`, `Anchor` | S4 | Tabelle |
| `PartialPosition` | Typ | ersetzt | `Position`, `Anchor` | S4 | Tabelle |
| `getSideOrientation` | Funktion | *offen* | | | |
| `isSide` | Funktion | *offen* | | | |
| `getPositionLabel` | Funktion | *offen* | | | |

**`strokeStyle.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `LineStyle` | Typ | *offen* | | | |
| `StrokeStyle` | Typ | ersetzt | `Stroke` | S4 | Tabelle |
| `StrokeAppearance` | Typ | ersetzt | `Stroke` | S4 | Tabelle |

**`surface.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `SurfaceShape` | Typ | ersetzt | `Shape` | S4 | Tabelle |
| `Surface` | Typ | *offen* | | | |
| `SurfaceRenderer` | Typ | ersetzt | eine Zeichnung für alle Flächen | S10 | Tabelle |
| `SurfaceCapabilities` | Typ, intern | *offen* | | | |
| `SurfaceStyle` | Typ | *offen* | | | |
| `SURFACE_CAPABILITIES` | Konstante | ersetzt | eine Zeichnung für alle Flächen | S10 | Tabelle |
| `getSurfaceEffects` | Funktion | ersetzt | `Material` (`fill`, `blur`, `grain`), `SurfaceShadow` | S10 | Tabelle |
| `getSurfaceStyle` | Funktion | *offen* | | | |
| `getSurfaceCssText` | Funktion | *offen* | | | |

**`takeStyleColors.test.ts`** – *offen*

**`takeStyleColors.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `takeStyleColors` | Funktion | ersetzt | ein `dashboard/update` mit `style`; `null` folgt dem Stil | S10 | Tabelle |

**`textStyle.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `FontStyle` | Typ | *offen* | | | |
| `FontWeight` | Typ | *offen* | | | |
| `TextStyle` | Typ | *offen* | | | |
| `PartialTextStyle` | Typ | ersetzt | `TextStyle` ohne Ausrichtung, `Title.alignment` | S4 | Tabelle |
| `TextFace` | Typ | *offen* | | | |
| `FONT_WEIGHT_VALUES` | Konstante | *offen* | | | |
| `getTextFaceCss` | Funktion | *offen* | | | |
| `getTextStyleCss` | Funktion | *offen* | | | |

**`timeGrain.test.ts`** – *offen*

**`timeGrain.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `toIsoDate` | Funktion | *offen* | | | |
| `addTimeGrain` | Funktion | *offen* | | | |
| `getPeriodEnd` | Funktion | *offen* | | | |

**`title.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `Title` | Typ | *offen* | | | |
| `toTitleText` | Funktion | *offen* | | | |

**`useDraftValue.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useDraftValue` | Hook | *offen* | | | |

**`useIsFormatKeyHeld.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useIsFormatKeyHeld` | Hook | entfällt | entfällt | S6 | Tabelle |

**`useQuery.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `QueryOptions` | Typ, intern | *offen* | | | |
| `QueryState` | Typ, intern | *offen* | | | |
| `Query` | Typ | *offen* | | | |
| `useQuery` | Hook | *offen* | | | |

## `shared/api/`

**`client.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `RequestOptions` | Typ, intern | *offen* | | | |
| `get` | Funktion | *offen* | | | |
| `post` | Funktion | *offen* | | | |
| `postJson` | Funktion | *offen* | | | |

**`schema.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `paths` | Typ | *offen* | | | |
| `webhooks` | Typ | *offen* | | | |
| `components` | Typ | *offen* | | | |
| `AiChartContext` | Typ | ersetzt | `AiVisualContext`, `AiTypeRule` | S9 | Tabelle |
| `AiChartRule` | Typ | ersetzt | `AiVisualContext`, `AiTypeRule` | S9 | Tabelle |
| `AiCommandRequest` | Typ | *offen* | | | |
| `AiCommandResult` | Typ | *offen* | | | |
| `AiEncodingRule` | Typ | ersetzt | `AiVisualContext`, `AiTypeRule` | S9 | Tabelle |
| `BodyCreateDatasetDatasetsPost` | Typ | *offen* | | | |
| `CardQueryRequest` | Typ | *offen* | | | |
| `CardQueryResult` | Typ | *offen* | | | |
| `ChartEncoding` | Typ | *offen* | | | |
| `ChartLimit` | Typ | *offen* | | | |
| `ChartQueryPoint` | Typ | *offen* | | | |
| `ChartQueryRequest` | Typ | *offen* | | | |
| `ChartQueryResult` | Typ | *offen* | | | |
| `ChartSort` | Typ | *offen* | | | |
| `ChartType` | Typ | *offen* | | | |
| `DatasetProfile` | Typ | *offen* | | | |
| `DatasetSummary` | Typ | *offen* | | | |
| `DateRangeFilter` | Typ | *offen* | | | |
| `DimensionStatistics` | Typ | *offen* | | | |
| `Field` | Typ | *offen* | | | |
| `FieldProfile` | Typ | *offen* | | | |
| `FieldValues` | Typ | *offen* | | | |
| `GroupAggregation` | Typ | ersetzt | `Aggregation` (auch Backend-Enum und KI-Schema) | S1 | Tabelle |
| `HttpValidationError` | Typ | *offen* | | | |
| `MeasureStatistics` | Typ | *offen* | | | |
| `PhysicalType` | Typ | *offen* | | | |
| `PointsQueryRequest` | Typ | *offen* | | | |
| `PointsQueryResult` | Typ | *offen* | | | |
| `RangeFilter` | Typ | *offen* | | | |
| `SemanticRole` | Typ | *offen* | | | |
| `SortDirection` | Typ | *offen* | | | |
| `TableQueryRequest` | Typ | *offen* | | | |
| `TableQueryResult` | Typ | *offen* | | | |
| `TableSort` | Typ | *offen* | | | |
| `TemporalStatistics` | Typ | *offen* | | | |
| `TimeGrain` | Typ | *offen* | | | |
| `ValidationError` | Typ | *offen* | | | |
| `ValueCount` | Typ | *offen* | | | |
| `ValuesFilter` | Typ | *offen* | | | |
| `$defs` | Typ | *offen* | | | |
| `operations` | Typ | *offen* | | | |

## `shared/format/`

**`capitalize.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `capitalize` | Funktion | *offen* | | | |

**`formatDate.test.ts`** – *offen*

**`formatDate.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DateFormatter` | Typ | *offen* | | | |
| `PresetFormat` | Typ, intern | *offen* | | | |
| `parseDateValue` | Funktion | *offen* | | | |
| `resolveDatePreset` | Funktion | *offen* | | | |
| `createDateFormatter` | Funktion | *offen* | | | |
| `formatDate` | Funktion | *offen* | | | |

**`formatNumber.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `NumberFormatter` | Typ | *offen* | | | |
| `formatCompactNumber` | Funktion | *offen* | | | |
| `formatNumber` | Funktion | *offen* | | | |
| `formatPercent` | Funktion | *offen* | | | |
| `createNumberFormatter` | Funktion | *offen* | | | |
| `resolveNumberFormat` | Funktion | *offen* | | | |

**`valueFormats.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CurrencyCode` | Typ | *offen* | | | |
| `DateFormat` | Typ | ersetzt | { style: 'preset'; … }` | S4 | Tabelle |
| `DatePreset` | Typ | *offen* | | | |
| `NumberFormat` | Typ | *offen* | | | |
| `NumberStyle` | Typ | *offen* | | | |
| `ValueFormat` | Typ | ersetzt | `NumberFormat.type` mit `null` | S4 | Tabelle |
| `DATE_PRESETS_BY_GRAIN` | Konstante | *offen* | | | |
| `DEFAULT_DATE_FORMAT` | Konstante | *offen* | | | |
| `DEFAULT_NUMBER_FORMAT` | Konstante | *offen* | | | |
| `CURRENCY_OPTIONS` | Konstante | *offen* | | | |
| `TIME_GRAIN_OPTIONS` | Konstante | *offen* | | | |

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
| `Editor` | Komponente | *offen* | | | |

**`EffectEditor.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EffectEditorProps` | Typ, intern | *offen* | | | |
| `EffectEditor` | Komponente | *offen* | | | |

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
| `PaintEditor` | Komponente | *offen* | | | |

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
| `FormatVisibility` | Typ | ersetzt | Auge aus dem Modell | S5 | Tabelle |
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
| `toFontFaceKey` | Funktion | *offen* | | | |
| `fromFontFaceKey` | Funktion | *offen* | | | |

**`getVisibility.test.ts`** – *offen*

**`getVisibility.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getVisibility` | Funktion | ersetzt | Auge aus dem Modell | S5 | Tabelle |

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
| `toSolidPaintPart` | Funktion | *offen* | | | |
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
| `DateFormatRow` | Komponente | *offen* | | | |

**`EffectRow.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `EffectRowProps` | Typ, intern | *offen* | | | |
| `EffectRow` | Komponente | *offen* | | | |

**`PaintRow.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `PaintRowProps` | Typ, intern | *offen* | | | |
| `PaintRow` | Komponente | *offen* | | | |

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

**`base.css`** – *offen*

**`glass.css`** – *offen*

**`themes.css`** – *offen*

**`tokens.css`** – *offen*

**`utilities.css`** – *offen*

## `styles/canvas/`

**`ChartItem.css`** – *offen*

## `table/`

**`DataTable.css`** – *offen*

**`DataTable.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataTableProps` | Typ, intern | *offen* | | | |
| `DataTable` | Komponente | *offen* | | | |

**`DataTableColumnHeader.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataTableColumnHeaderProps` | Typ, intern | *offen* | | | |
| `DataTableColumnHeader` | Komponente | *offen* | | | |

**`DataTableFilterControl.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataTableFilterControl` | Komponente | *offen* | | | |

**`DataTableFilterEditor.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataTableFilterEditorProps` | Typ | *offen* | | | |
| `FilterFormProps` | Typ, intern | *offen* | | | |
| `DataTableFilterEditor` | Komponente | *offen* | | | |

**`DataTableRow.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataTableRowProps` | Typ, intern | *offen* | | | |
| `DataTableRow` | Komponente | *offen* | | | |

**`DataTableToolbar.tsx`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataTableToolbarProps` | Typ, intern | *offen* | | | |
| `DataTableToolbar` | Komponente | *offen* | | | |

**`measureSteps.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createMeasureSteps` | Funktion | *offen* | | | |

**`tableApi.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `fetchTableQuery` | Funktion | *offen* | | | |
| `fetchFieldValues` | Funktion | *offen* | | | |

**`tableFilters.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `formatTableFilter` | Funktion | *offen* | | | |
| `setFieldFilter` | Funktion | *offen* | | | |

**`temporalSteps.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `createTemporalSteps` | Funktion | *offen* | | | |

**`types.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DataTableColumn` | Typ | *offen* | | | |

**`useFieldValues.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `useFieldValues` | Hook | *offen* | | | |

**`useTableRows.ts`** – *offen*

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `TableRowsState` | Typ, intern | *offen* | | | |
| `TableRows` | Typ | *offen* | | | |
| `useTableRows` | Hook | *offen* | | | |

## `workspace/`

**`BuildPanel.css`** – **aufgeteilt** → wie `BuildPanel.tsx` (S9)

**`BuildPanel.tsx`** – **aufgeteilt** → Panel „Data“ (datasets/), `VisualPicker`, `InspectorPanel` (S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `BuildPanelProps` | Typ, intern | entfällt | mit `BuildPanel` | S9 | manuell |
| `BuildPanel` | Komponente | ersetzt | Panel „Data“ links, `VisualPicker` im Insert-Popover, `InspectorPanel` rechts | S9 | Tabelle |

**`CanvasPanel.css`** – **bleibt**

**`CanvasPanel.tsx`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `CanvasPanelProps` | Typ, intern | bleibt |  |  | manuell |
| `DashboardPageStyle` | Typ, intern | entfällt | `styleToTokens` und `resolveCanvas` | S10 | manuell |
| `CanvasPanel` | Komponente | bleibt | Toolbar, Seite mit Name, ohne Ask-Leiste | S6, S9 | manuell |

**`ChartGrid.tsx`** – **umbenannt** → `DashboardGrid.tsx` (S6)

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

**`DashboardFormatPanel.tsx`** – **umbenannt** → `DashboardFormat.tsx` (S5, S9)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `DashboardFormatPanelProps` | Typ, intern | umbenannt | `DashboardFormatProps` | S5 | manuell |
| `DashboardFormatPanel` | Komponente | umbenannt | `DashboardFormat` | S5, S9 | manuell |

**`DragPreviewOverlay.css`** – **umbenannt** → `FieldDragOverlay.css` (S6)

**`DragPreviewOverlay.tsx`** – **umbenannt** → `FieldDragOverlay.tsx` (S6)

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

**`types.ts`** – **bleibt** → neue Form (S2)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `WorkspaceState` | Typ | bleibt | neue Form | S2 | manuell |
| `WorkspaceAction` | Typ | bleibt | neue Form | S2 | manuell |
| `CanvasActions` | Typ | entfällt | entfallen | S2 | Tabelle |
| `WorkspaceSnapshot` | Typ | bleibt | neue Form | S2 | manuell |
| `WorkspaceHistoryState` | Typ | bleibt |  | S2 | manuell |
| `WorkspaceHistoryAction` | Typ | bleibt |  | S2 | manuell |
| `DashboardLayout` | Typ | ersetzt | `canvas.spacing` (`Spacing`) | S2 | manuell |
| `DashboardSpec` | Typ | umbenannt | `Dashboard` | S2 | manuell |
| `ObjectLayoutMode` | Typ | umbenannt | `PlaceMode` | S6 | manuell |
| `ObjectResizeDirection` | Typ, intern | umbenannt | `ResizeDirection` | S6 | manuell |
| `DragPayload` | Typ | bleibt | neue Form | S6 | manuell |
| `ActiveDrag` | Typ | entfällt | Alias ohne Mehrwert: `DragPayload | null` |  | manuell |

**`useChartWorkspace.ts`** – **umbenannt** → `useWorkspace.ts` mit Context und Provider (S2)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `UseChartWorkspaceParams` | Typ, intern | entfällt | Datensätze über `dashboard.datasetIds` | S9 | manuell |
| `EMPTY_DATASET` | Konstante, intern | entfällt | Datensätze über `dashboard.datasetIds` | S9 | manuell |
| `useChartWorkspace` | Hook | ersetzt | `useWorkspace` mit `WorkspaceProvider` (Context) | S2 | manuell |

**`useWorkspaceDnd.ts`** – **bleibt**

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `getDragPayload` | Funktion, intern | bleibt |  |  | manuell |
| `getDropTarget` | Funktion, intern | bleibt |  |  | manuell |
| `useWorkspaceDnd` | Hook | bleibt |  |  | manuell |

**`workspaceHistory.test.ts`** – **bleibt** → neue Aktionen und eine Regel fürs Zusammenfassen (S2)

**`workspaceHistory.ts`** – **bleibt** → neue Aktionen und eine Regel fürs Zusammenfassen (S2)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `COALESCE_WINDOW_MS` | Konstante, intern | bleibt |  | S2 | manuell |
| `HISTORY_LIMIT` | Konstante, intern | bleibt |  | S2 | manuell |
| `initialWorkspaceHistory` | Konstante | bleibt |  | S2 | manuell |
| `isUndoableAction` | Funktion, intern | bleibt |  | S2 | manuell |
| `getCoalesceKey` | Funktion, intern | bleibt | eine Regel: `container`, `title`, `appearance`, `dashboard` | S2 | manuell |
| `createSnapshot` | Funktion, intern | bleibt |  | S2 | manuell |
| `restoreSnapshot` | Funktion, intern | bleibt |  | S2 | manuell |
| `applyAction` | Funktion, intern | bleibt |  | S2 | manuell |
| `applyBatch` | Funktion, intern | bleibt |  | S2 | manuell |
| `undo` | Funktion, intern | bleibt |  | S2 | manuell |
| `redo` | Funktion, intern | bleibt |  | S2 | manuell |
| `workspaceHistoryReducer` | Funktion | bleibt |  | S2 | manuell |

**`workspaceReducer.test.ts`** – **bleibt** → neue Aktionen (S2)

**`workspaceReducer.ts`** – **bleibt** → neue Aktionen (S2)

| Symbol | Art | Urteil | Ziel | Stück | Quelle |
|---|---|---|---|---|---|
| `ObjectUpdater` | Typ, intern | entfällt | entfallen | S2 | Tabelle |
| `initialWorkspaceState` | Konstante | bleibt |  | S2 | manuell |
| `updateObject` | Funktion, intern | ersetzt | `updateVisual` (visuals/) | S2 | manuell |
| `duplicateObject` | Funktion, intern | ersetzt | `copyVisual` + `visual/add` | S2 | Tabelle |
| `workspaceReducer` | Funktion | bleibt | ein Reducer | S2 | manuell |

