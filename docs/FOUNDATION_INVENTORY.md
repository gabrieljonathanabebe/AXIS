# Cevyn – Fundament: Inventar

Anhang zu `FOUNDATION.md`, Stück 11. Jede Datei und jedes Symbol des
heutigen Frontends mit genau einem Urteil. **Geplant, nicht umgesetzt.**

- Stand bei Umbau-Start, von Hand gepflegt. Bei Widerspruch gilt
  `FOUNDATION.md`. Ändert sich der Plan, ändert ein Doku-Commit Plan und
  betroffene Zeilen gemeinsam (FOUNDATION 16.1).
- Ein eigenes Urteil bekommen alle Typen und alle exportierten Symbole.
  Interne Hilfsfunktionen und Tests folgen ihrer Datei.
- Urteile: **bleibt** · **umbenannt** · **zieht um** · **ersetzt** ·
  **aufgeteilt** · **geht auf** · **entfällt** · _offen_.
- Quelle: _Tabelle_ = aus einer Tabelle „Was wegfällt“, sonst Stück 11.
- **Ziel** ist der Pfad im Zielbild (Abschnitt 13, Schritt 4). Das Urteil
  sagt, was mit dem Inhalt passiert; der Pfad, wo er danach liegt.

## Stand

| Bereich          | Dateien entschieden | Symbole entschieden |
| ---------------- | ------------------- | ------------------- |
| `(src)`          | 2 / 2               | 0 / 0               |
| `actions`        | 4 / 4               | 9 / 9               |
| `ai`             | 4 / 4               | 6 / 6               |
| `app`            | 12 / 12             | 19 / 19             |
| `cards`          | 15 / 15             | 29 / 29             |
| `charts`         | 91 / 91             | 250 / 250           |
| `dashboardStyle` | 8 / 8               | 19 / 19             |
| `datasets`       | 17 / 17             | 39 / 39             |
| `objects`        | 13 / 13             | 76 / 76             |
| `queries`        | 5 / 5               | 13 / 13             |
| `shared`         | 134 / 134           | 345 / 345           |
| `styles`         | 6 / 6               | 0 / 0               |
| `table`          | 14 / 14             | 23 / 23             |
| `workspace`      | 16 / 16             | 42 / 42             |
| **gesamt**       | **341 / 341**       | **870 / 870**       |

## `actions/`

**`parseCevynActions.ts`** – **zieht um** → `ai/parseAssistantActions.ts`; neue Aktionen `visual/create`, `visual/update`, `visual/remove` (S9, S11, S13)<br>Ziel: `ai/parseAssistantActions.ts`

| Symbol              | Art         | Urteil    | Ziel                                                            | Stück   | Quelle  |
| ------------------- | ----------- | --------- | --------------------------------------------------------------- | ------- | ------- |
| `PropertyRule`      | Typ, intern | bleibt    | neue Aktionen `visual/create`, `visual/update`, `visual/remove` | S9      | manuell |
| `ActionShapes`      | Typ, intern | bleibt    | neue Aktionen `visual/create`, `visual/update`, `visual/remove` | S9      | manuell |
| `parseCevynActions` | Funktion    | umbenannt | `parseAssistantActions` (Code-Namen ohne Marke, 16.6)           | S9, S13 | manuell |

**`translateCevynActions.ts`** – **zieht um** → `ai/translateAssistantActions.ts`; über `createVisual` und `visual/update` (S9, S11, S13)<br>Ziel: `ai/translateAssistantActions.ts`

| Symbol                  | Art              | Urteil    | Ziel                                                                 | Stück   | Quelle  |
| ----------------------- | ---------------- | --------- | -------------------------------------------------------------------- | ------- | ------- |
| `createChart`           | Funktion, intern | ersetzt   | `createVisual`, Patch auf `title`                                    | S9      | Tabelle |
| `setChartTitle`         | Funktion, intern | ersetzt   | `createVisual`, Patch auf `title`                                    | S9      | Tabelle |
| `translateCevynActions` | Funktion         | umbenannt | `translateAssistantActions`: über `createVisual` und `visual/update` | S9, S13 | manuell |

**`types.ts`** – **zieht um** → `ai/assistantActions.ts`; neue Aktionen `visual/create`, `visual/update`, `visual/remove` (S9, S11)<br>Ziel: `ai/assistantActions.ts`

| Symbol                   | Art | Urteil    | Ziel                                                                                                                        | Stück   | Quelle  |
| ------------------------ | --- | --------- | --------------------------------------------------------------------------------------------------------------------------- | ------- | ------- |
| `CevynAction`            | Typ | umbenannt | `AssistantAction`; neue Aktionen `visual/create`, `visual/update`, `visual/remove` (Code-Namen ohne Marke, 16.6)            | S9, S13 | manuell |
| `CevynActionError`       | Typ | umbenannt | `AssistantActionError`; neue Aktionen `visual/create`, `visual/update`, `visual/remove` (Code-Namen ohne Marke, 16.6)       | S9, S13 | manuell |
| `CevynActionParseResult` | Typ | umbenannt | `AssistantActionParseResult`; neue Aktionen `visual/create`, `visual/update`, `visual/remove` (Code-Namen ohne Marke, 16.6) | S9, S13 | manuell |
| `CevynActionResult`      | Typ | umbenannt | `AssistantActionResult`; neue Aktionen `visual/create`, `visual/update`, `visual/remove` (Code-Namen ohne Marke, 16.6)      | S9, S13 | manuell |

**`validateCevynAction.ts`** – **zieht um** → `ai/validateAssistantAction.ts`; Prüfung über den Bauplan (S9, S11, S13)<br>Ziel: `ai/validateAssistantAction.ts`

| Symbol                | Art      | Urteil    | Ziel                                                                        | Stück   | Quelle  |
| --------------------- | -------- | --------- | --------------------------------------------------------------------------- | ------- | ------- |
| `validateCevynAction` | Funktion | umbenannt | `validateAssistantAction`: Prüfung über den Bauplan: `types`, Felder, `fit` | S9, S13 | manuell |

## `ai/`

**`AskCevynBar.css`** – **umbenannt** → `Assistant.css` (S9, S11, S13)<br>Ziel: `ai/Assistant.css`

**`AskCevynBar.tsx`** – **umbenannt** → `Assistant.tsx`: Tab Ask im `NavigatorPanel` (Code-Namen ohne Marke, 16.6) (S9, S11, S13)<br>Ziel: `ai/Assistant.tsx`

| Symbol             | Art         | Urteil    | Ziel                    | Stück        | Quelle  |
| ------------------ | ----------- | --------- | ----------------------- | ------------ | ------- |
| `AskCevynBarProps` | Typ, intern | umbenannt | `AssistantProps`        | S11, S13     | manuell |
| `AskCevynBar`      | Komponente  | umbenannt | `Assistant` (Tab „Ask“) | S9, S11, S13 | manuell |

**`aiApi.ts`** – **bleibt**<br>Ziel: `ai/aiApi.ts`

| Symbol          | Art      | Urteil | Ziel | Stück | Quelle  |
| --------------- | -------- | ------ | ---- | ----- | ------- |
| `postAiCommand` | Funktion | bleibt |      |       | manuell |

**`useAskCevyn.ts`** – **umbenannt** → `useAssistant.ts`; Kontext: Visuals und Regeln je Typ (Code-Namen ohne Marke, 16.6) (S9, S13)<br>Ziel: `ai/useAssistant.ts`

| Symbol              | Art         | Urteil    | Ziel                                            | Stück   | Quelle  |
| ------------------- | ----------- | --------- | ----------------------------------------------- | ------- | ------- |
| `UseAskCevynParams` | Typ, intern | umbenannt | `UseAssistantParams`                            | S13     | manuell |
| `AskCevynState`     | Typ         | umbenannt | `AssistantState`                                | S13     | manuell |
| `useAskCevyn`       | Hook        | umbenannt | `useAssistant`: Kontext aus Visuals und Bauplan | S9, S13 | manuell |

## `app/`

**`App.css`** – **bleibt**<br>Ziel: `app/App.css`

**`App.tsx`** – **bleibt** → setzt nur zusammen: `DatasetsProvider`, je Workspace `Activity` und Error Boundary (10.6) (S5, S9, S11)<br>Ziel: `app/App.tsx`

| Symbol | Art        | Urteil | Ziel | Stück | Quelle  |
| ------ | ---------- | ------ | ---- | ----- | ------- |
| `App`  | Komponente | bleibt |      |       | manuell |

**`CommandButton.tsx`** – **zieht um** → `editor/` nutzt die Befehle (10.6)<br>Ziel: `editor/commands/CommandButton.tsx`

| Symbol               | Art         | Urteil | Ziel | Stück | Quelle  |
| -------------------- | ----------- | ------ | ---- | ----- | ------- |
| `CommandButtonProps` | Typ, intern | bleibt |      |       | manuell |
| `CommandButton`      | Komponente  | bleibt |      |       | manuell |

**`NavigationRail.css`** – **bleibt**<br>Ziel: `app/NavigationRail.css`

**`NavigationRail.tsx`** – **bleibt** → wechselt die Workspaces; hält `WorkspaceId` (10.6) (S9, S11)<br>Ziel: `app/NavigationRail.tsx`

| Symbol                | Art         | Urteil | Ziel | Stück | Quelle  |
| --------------------- | ----------- | ------ | ---- | ----- | ------- |
| `NavigationRailProps` | Typ, intern | bleibt |      |       | manuell |
| `NavigationRailItem`  | Typ, intern | bleibt |      |       | manuell |
| `NavigationRail`      | Komponente  | bleibt |      |       | manuell |

**`TopBar.css`** – **entfällt** → keine `TopBar` (10.6)

**`TopBar.tsx`** – **geht auf** → Marke und Theme-Schalter in der `NavigationRail` (10.6)<br>Ziel: `app/NavigationRail.tsx`

| Symbol   | Art        | Urteil   | Ziel             | Stück | Quelle  |
| -------- | ---------- | -------- | ---------------- | ----- | ------- |
| `TopBar` | Komponente | geht auf | `NavigationRail` |       | manuell |

**`formatShortcut.ts`** – **zieht um** → `editor/` nutzt die Befehle (10.6)<br>Ziel: `editor/commands/formatShortcut.ts`

| Symbol           | Art      | Urteil | Ziel | Stück | Quelle  |
| ---------------- | -------- | ------ | ---- | ----- | ------- |
| `formatShortcut` | Funktion | bleibt |      |       | manuell |

**`types.ts`** – **aufgeteilt** → kein `types.ts`: Befehle in `commands.ts`, `WorkspaceId` in `NavigationRail.tsx` (S6, S9, S11)<br>Ziel: `editor/commands/commands.ts`, `app/NavigationRail.tsx`

| Symbol               | Art         | Urteil    | Ziel                                                                                                                                                                                       | Stück       | Quelle  |
| -------------------- | ----------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- | ------- |
| `CommandScope`       | Typ, intern | bleibt    | `'global' \| 'visual'`                                                                                                                                                                     | S11         | manuell |
| `CommandShortcut`    | Typ         | bleibt    |                                                                                                                                                                                            |             | manuell |
| `WorkspaceCommandId` | Typ, intern | umbenannt | `EditorCommandId`: `visual.delete`, `visual.duplicate` (Slice 13); `object.format` entfällt; `history.undo`, `history.redo`, `layout.toggleNavigator`, `layout.toggleInspector` (Slice 12) | S6, S9, S11 | manuell |
| `WorkspaceCommand`   | Typ         | umbenannt | `EditorCommand`                                                                                                                                                                            | S11         | manuell |
| `WorkspaceCommands`  | Typ         | umbenannt | `EditorCommands`                                                                                                                                                                           | S11         | manuell |
| `WorkspaceView`      | Typ         | umbenannt | `WorkspaceId`: `'dashboards' \| 'datasets'`                                                                                                                                                | S9, S11     | manuell |

**`useCommandShortcuts.ts`** – **zieht um** → `editor/` nutzt die Befehle (10.6)<br>Ziel: `editor/commands/useCommandShortcuts.ts`

| Symbol                | Art  | Urteil | Ziel | Stück | Quelle  |
| --------------------- | ---- | ------ | ---- | ----- | ------- |
| `useCommandShortcuts` | Hook | bleibt |      |       | manuell |

**`useWorkspaceCommands.ts`** – **umbenannt** → `useEditorCommands.ts` in `editor/commands/` (10.6, S11)<br>Ziel: `editor/commands/useEditorCommands.ts`

| Symbol                       | Art         | Urteil    | Ziel                                                      | Stück | Quelle  |
| ---------------------------- | ----------- | --------- | --------------------------------------------------------- | ----- | ------- |
| `UseWorkspaceCommandsParams` | Typ, intern | entfällt  | der Hook bekommt nur das Layout, den Rest aus `useEditor` | S11   | manuell |
| `useWorkspaceCommands`       | Hook        | umbenannt | `useEditorCommands`                                       | S11   | manuell |

**`useWorkspaceLayout.ts`** – **zieht um** → eingeklappte Panels des Dashboards-Workspace (10.6) (S9)<br>Ziel: `editor/useWorkspaceLayout.ts`

| Symbol                      | Art         | Urteil    | Ziel                                             | Stück | Quelle  |
| --------------------------- | ----------- | --------- | ------------------------------------------------ | ----- | ------- |
| `useWorkspaceLayoutResults` | Typ, intern | umbenannt | `UseWorkspaceLayoutResult` (Typen in PascalCase) | S11   | manuell |
| `useWorkspaceLayout`        | Hook        | bleibt    |                                                  |       | manuell |

## `cards/`

**`CardItem.css`** – **umbenannt** → `CardContent.css` (S8)<br>Ziel: `cards/CardContent.css`

**`CardItem.tsx`** – **umbenannt** → `CardContent.tsx` (S8)<br>Ziel: `cards/CardContent.tsx`

| Symbol        | Art        | Urteil | Ziel                     | Stück | Quelle  |
| ------------- | ---------- | ------ | ------------------------ | ----- | ------- |
| `CardContent` | Komponente | bleibt | auflösen, abfragen, HTML | S8    | manuell |

**`CardSelectionGroup.tsx`** – **ersetzt** → Group Caption in `VALUE_SECTION_FORM` (S8, S11)<br>Ziel: keine eigene Datei (in `cards/appearance/value/value.ts`)

| Symbol                    | Art         | Urteil   | Ziel               | Stück | Quelle  |
| ------------------------- | ----------- | -------- | ------------------ | ----- | ------- |
| `CardSelectionGroupProps` | Typ, intern | entfällt | `Group` verdrahtet | S11   | manuell |
| `CardSelectionGroup`      | Komponente  | ersetzt  | `TITLE_GROUP_FORM` | S11   | manuell |

**`CardValueElement.tsx`** – **ersetzt** → `VALUE_SECTION_FORM` (Daten) (S8, S11)<br>Ziel: keine eigene Datei (`VALUE_SECTION_FORM` in `cards/appearance/value/value.ts`)

| Symbol                  | Art         | Urteil   | Ziel                        | Stück | Quelle  |
| ----------------------- | ----------- | -------- | --------------------------- | ----- | ------- |
| `CardValueElementProps` | Typ, intern | entfällt | `Section` zeichnet die Form | S11   | manuell |
| `CardValueElement`      | Komponente  | ersetzt  | `VALUE_SECTION_FORM`        | S11   | manuell |

**`cardDropSlots.ts`** – **umbenannt** → `cardFieldSlots.ts` (S6)<br>Ziel: `cards/data/cardFieldSlots.ts`

| Symbol             | Art      | Urteil    | Ziel                                | Stück   | Quelle  |
| ------------------ | -------- | --------- | ----------------------------------- | ------- | ------- |
| `getCardDropSlots` | Funktion | umbenannt | `getCardFieldSlots`                 | S6, S11 | manuell |
| `dropCardField`    | Funktion | umbenannt | `setCardField` (setzt nur das Feld) | S8      | manuell |

**`cardFormatElements.tsx`** – **ersetzt** → `sections` im `cardDefinition` (S3, S11)<br>Ziel: keine eigene Datei (`sections` in `cards/cardDefinition.ts`)

| Symbol                   | Art         | Urteil  | Ziel                           | Stück | Quelle  |
| ------------------------ | ----------- | ------- | ------------------------------ | ----- | ------- |
| `CardFormatElementEntry` | Typ, intern | ersetzt | `SectionForm`                  | S11   | manuell |
| `cardFormatElements`     | Konstante   | ersetzt | `sections` im `cardDefinition` | S11   | manuell |

**`cardObject.ts`** – **umbenannt** → `cardDefinition.ts` (S3)<br>Ziel: `cards/cardDefinition.ts`

| Symbol       | Art       | Urteil    | Ziel             | Stück | Quelle  |
| ------------ | --------- | --------- | ---------------- | ----- | ------- |
| `cardObject` | Konstante | umbenannt | `cardDefinition` | S3    | manuell |

**`cardReducer.ts`** – **entfällt** → ein Reducer, `updateVisual` (S2)<br>Ziel: keine eigene Datei

| Symbol       | Art      | Urteil  | Ziel           | Stück | Quelle  |
| ------------ | -------- | ------- | -------------- | ----- | ------- |
| `reduceCard` | Funktion | ersetzt | `updateVisual` | S2    | Tabelle |

**`cardsApi.ts`** – **bleibt**<br>Ziel: `cards/data/cardsApi.ts`

| Symbol           | Art      | Urteil | Ziel | Stück | Quelle  |
| ---------------- | -------- | ------ | ---- | ----- | ------- |
| `fetchCardQuery` | Funktion | bleibt |      |       | manuell |

**`createCardActions.ts`** – **entfällt** → keine gebundenen Aktionsobjekte (S2)<br>Ziel: keine eigene Datei

| Symbol              | Art      | Urteil   | Ziel      | Stück | Quelle  |
| ------------------- | -------- | -------- | --------- | ----- | ------- |
| `createCardActions` | Funktion | entfällt | entfallen | S2    | Tabelle |

**`createCardInstance.ts`** – **ersetzt** → `DEFAULT_CARD_DATA`, `DEFAULT_CARD_APPEARANCE` im Bauplan (S1, S10)<br>Ziel: keine eigene Datei (Standardwerte in `cards/cardDefinition.ts`)

| Symbol                     | Art         | Urteil   | Ziel                                           | Stück   | Quelle  |
| -------------------------- | ----------- | -------- | ---------------------------------------------- | ------- | ------- |
| `CreateCardInstanceParams` | Typ, intern | entfällt | `createVisual`                                 | S1      | manuell |
| `createDefaultCardSpec`    | Funktion    | ersetzt  | `DEFAULT_CARD_DATA`, `DEFAULT_CARD_APPEARANCE` | S1, S10 | manuell |
| `createCardInstance`       | Funktion    | ersetzt  | `createVisual`                                 | S1      | manuell |

**`getCardAggregations.ts`** – **geht auf** → in `getAggregations` (`queries/aggregations.ts`): eine Regel für Chart und Card (S8, S11)<br>Ziel: keine eigene Datei (`getAggregations` in `queries/aggregations.ts`)

| Symbol                | Art      | Urteil  | Ziel                                           | Stück | Quelle  |
| --------------------- | -------- | ------- | ---------------------------------------------- | ----- | ------- |
| `getCardAggregations` | Funktion | ersetzt | `getAggregations` in `queries/aggregations.ts` | S7    | Tabelle |

**`getCardTitle.ts`** – **bleibt** → Eingabe `ResolvedCardData`, Titel nur der Feldname; neu dazu `getDefaultCardCaption` (9.1, S8)<br>Ziel: `cards/data/getCardTitle.ts`

| Symbol                | Art      | Urteil | Ziel                         | Stück  | Quelle  |
| --------------------- | -------- | ------ | ---------------------------- | ------ | ------- |
| `getDefaultCardTitle` | Funktion | bleibt | `getDefaultTitle` im Bauplan | S3, S8 | manuell |

**`types.ts`** – **aufgeteilt** → kein `types.ts`: `Card`, `CardData`, `CardAppearance` in `cardDefinition.ts`, `CardValue` in `appearance/value/value.ts` (S8, S11)<br>Ziel: `cards/cardDefinition.ts`, `cards/appearance/value/value.ts`

| Symbol                         | Art         | Urteil    | Ziel                       | Stück   | Quelle  |
| ------------------------------ | ----------- | --------- | -------------------------- | ------- | ------- |
| `CardInstance`                 | Typ         | ersetzt   | `Card`                     | S1      | manuell |
| `CardTemplate`                 | Typ         | entfällt  | entfallen                  | S1      | Tabelle |
| `CardSpec`                     | Typ         | ersetzt   | die Teile stehen oben      | S1      | Tabelle |
| `CardDataSpec`                 | Typ         | umbenannt | `CardData`                 | S8      | manuell |
| `CardAppearanceSpec`           | Typ, intern | umbenannt | `CardAppearance`           | S8      | manuell |
| `CardSelectionLabelAppearance` | Typ         | ersetzt   | `CardCaption` (`value.ts`) | S8, S11 | manuell |
| `CardValueAppearance`          | Typ         | umbenannt | `CardValue`                | S8      | manuell |
| `CardFormatElement`            | Typ         | ersetzt   | `SectionKey<V>`            | S5      | Tabelle |
| `CardAction`                   | Typ         | ersetzt   | `visual/update`            | S2      | Tabelle |
| `CardActions`                  | Typ         | entfällt  | entfallen                  | S2      | Tabelle |

**`useCardQuery.ts`** – **umbenannt** → `useCardResult.ts` (S8, S11)<br>Ziel: `cards/data/useCardResult.ts`

| Symbol         | Art  | Urteil    | Ziel                                                               | Stück   | Quelle  |
| -------------- | ---- | --------- | ------------------------------------------------------------------ | ------- | ------- |
| `useCardQuery` | Hook | umbenannt | `useCardResult`: gleiche Rolle wie `useChartResult` (Grundregel 8) | S8, S11 | manuell |

## `charts/`

**`ChartColorScale.css`** – **bleibt**<br>Ziel: `charts/appearance/colorScale/ChartColorScale.css`

**`ChartColorScale.tsx`** – **bleibt** → Zeichenteil der Farbskala (S7)<br>Ziel: `charts/appearance/colorScale/ChartColorScale.tsx`

| Symbol                 | Art         | Urteil | Ziel                                                       | Stück | Quelle  |
| ---------------------- | ----------- | ------ | ---------------------------------------------------------- | ----- | ------- |
| `ScaleStyle`           | Typ, intern | bleibt |                                                            |       | manuell |
| `ChartColorScaleProps` | Typ, intern | bleibt | neu: `appearance`, `data`, `plotInsets`, `result`, `scale` | S7    | manuell |
| `TicksStyle`           | Typ, intern | bleibt |                                                            |       | manuell |
| `TickStyle`            | Typ, intern | bleibt |                                                            |       | manuell |
| `ChartColorScale`      | Komponente  | bleibt |                                                            | S7    | manuell |

**`ChartItem.tsx`** – **umbenannt** → `ChartContent.tsx` (S7)<br>Ziel: `charts/ChartContent.tsx`

| Symbol         | Art        | Urteil | Ziel                                                      | Stück | Quelle  |
| -------------- | ---------- | ------ | --------------------------------------------------------- | ----- | ------- |
| `ChartContent` | Komponente | bleibt | vier Schritte: auflösen, abfragen, Option bauen, zeichnen | S7    | manuell |

**`ChartLegend.css`** – **bleibt**<br>Ziel: `charts/appearance/legend/ChartLegend.css`

**`ChartLegend.tsx`** – **bleibt** → Zeichenteil der Legende (S7)<br>Ziel: `charts/appearance/legend/ChartLegend.tsx`

| Symbol             | Art         | Urteil   | Ziel                                                                                                  | Stück | Quelle  |
| ------------------ | ----------- | -------- | ----------------------------------------------------------------------------------------------------- | ----- | ------- |
| `LegendSymbol`     | Typ, intern | zieht um | zu den Chart-Typen (`legend.items.symbol`)                                                            | S7    | manuell |
| `ChartLegendProps` | Typ, intern | bleibt   | neu: `appearance`, `entries`, `hiddenNames`, `inactiveColor`, `plotInsets`, `onEmphasize`, `onToggle` | S7    | manuell |
| `ChartLegend`      | Komponente  | bleibt   |                                                                                                       | S7    | manuell |

**`EChartCanvas.css`** – **umbenannt** → `EChart.css` (S7)<br>Ziel: `charts/EChart.css`

**`EChartCanvas.tsx`** – **aufgeteilt** → `ChartContent` (Ablauf) und `EChart` (dünne Hülle um ECharts) (S7)<br>Ziel: `charts/ChartContent.tsx`, `charts/EChart.tsx`

| Symbol              | Art         | Urteil     | Ziel                     | Stück | Quelle  |
| ------------------- | ----------- | ---------- | ------------------------ | ----- | ------- |
| `EChartCanvasProps` | Typ, intern | umbenannt  | `EChartProps`            | S7    | manuell |
| `EChartCanvas`      | Komponente  | aufgeteilt | `ChartContent`, `EChart` | S7    | manuell |

**`chartDefinitions.ts`** – **umbenannt** → `chartTypeDefinitions.ts` (S3, S7)<br>Ziel: `charts/chartTypeDefinitions.ts`

| Symbol                     | Art       | Urteil    | Ziel                                    | Stück | Quelle  |
| -------------------------- | --------- | --------- | --------------------------------------- | ----- | ------- |
| `ChartCoordinates`         | Typ       | bleibt    | in `ChartTypeDefinition`                | S7    | manuell |
| `ChartDataMode`            | Typ       | bleibt    | in `ChartTypeDefinition`                | S7    | manuell |
| `ChartDefinition`          | Typ       | umbenannt | `ChartTypeDefinition`                   | S3    | manuell |
| `CompatibilityLevel`       | Typ       | ersetzt   | Rückgabe von `fit`                      | S6    | manuell |
| `EncodingDefinition`       | Typ       | bleibt    | wird zu Feld-Slots                      | S7    | manuell |
| `EncodingKey`              | Typ       | bleibt    | ohne `series`                           | S7    | manuell |
| `chartDefinitions`         | Konstante | umbenannt | `chartTypeDefinitions`                  | S3    | manuell |
| `chartDefinitionList`      | Konstante | entfällt  | `chartTypeDefinitions`                  | S3    | manuell |
| `getChartDefinition`       | Funktion  | umbenannt | `getChartTypeDefinition`                | S3    | manuell |
| `getSemanticCompatibility` | Funktion  | ersetzt   | `fit` eines Feld-Slots                  | S6    | manuell |
| `hasAggregatedColor`       | Funktion  | ersetzt   | `resolveChartData` (`colorAggregation`) | S7    | manuell |
| `isPointsChartType`        | Funktion  | ersetzt   | `dataMode`                              | S7    | manuell |
| `isRadialChartType`        | Funktion  | ersetzt   | `coordinates`                           | S7    | manuell |
| `getMissingEncodings`      | Funktion  | ersetzt   | `resolveChartData` (`missing`)          | S7    | manuell |

**`chartDropSlots.ts`** – **umbenannt** → `chartFieldSlots.ts` (S6)<br>Ziel: `charts/data/chartFieldSlots.ts`

| Symbol              | Art      | Urteil    | Ziel                 | Stück   | Quelle  |
| ------------------- | -------- | --------- | -------------------- | ------- | ------- |
| `getChartDropSlots` | Funktion | umbenannt | `getChartFieldSlots` | S6, S11 | manuell |
| `dropChartField`    | Funktion | umbenannt | `setChartField`      | S6      | manuell |

**`chartIcons.ts`** – **bleibt** → Icons der Label-Platzierungen<br>Ziel: `charts/chartIcons.ts`

| Symbol              | Art         | Urteil | Ziel | Stück | Quelle  |
| ------------------- | ----------- | ------ | ---- | ----- | ------- |
| `IconElement`       | Typ, intern | bleibt |      |       | manuell |
| `BarLabelInside`    | Konstante   | bleibt |      |       | manuell |
| `BarLabelTop`       | Konstante   | bleibt |      |       | manuell |
| `PointLabelInside`  | Konstante   | bleibt |      |       | manuell |
| `PointLabelRight`   | Konstante   | bleibt |      |       | manuell |
| `PointLabelTop`     | Konstante   | bleibt |      |       | manuell |
| `SliceLabelInside`  | Konstante   | bleibt |      |       | manuell |
| `SliceLabelOutside` | Konstante   | bleibt |      |       | manuell |

**`chartObject.ts`** – **umbenannt** → `chartDefinition.ts` (S3)<br>Ziel: `charts/chartDefinition.ts`

| Symbol        | Art       | Urteil    | Ziel              | Stück | Quelle  |
| ------------- | --------- | --------- | ----------------- | ----- | ------- |
| `chartObject` | Konstante | umbenannt | `chartDefinition` | S3    | manuell |

**`chartReducer.ts`** – **entfällt** → ein Reducer, `updateVisual` (S2)<br>Ziel: keine eigene Datei

| Symbol                  | Art               | Urteil   | Ziel                      | Stück | Quelle  |
| ----------------------- | ----------------- | -------- | ------------------------- | ----- | ------- |
| `AGGREGATION_KEYS`      | Konstante, intern | ersetzt  | eine Regel in der History | S2    | Tabelle |
| `carryOverEncoding`     | Funktion, intern  | entfällt | entfallen (Grundregel 1)  | S2    | Tabelle |
| `setChartType`          | Funktion, intern  | entfällt | entfallen (Grundregel 1)  | S2    | Tabelle |
| `isAggregationPatch`    | Funktion, intern  | ersetzt  | eine Regel in der History | S2    | Tabelle |
| `reduceChart`           | Funktion          | ersetzt  | `updateVisual`            | S2    | Tabelle |
| `groupsQuickChartEdits` | Funktion          | ersetzt  | eine Regel in der History | S2    | Tabelle |

**`chartsApi.ts`** – **bleibt**<br>Ziel: `charts/data/chartsApi.ts`

| Symbol             | Art      | Urteil | Ziel | Stück | Quelle  |
| ------------------ | -------- | ------ | ---- | ----- | ------- |
| `fetchChartQuery`  | Funktion | bleibt |      |       | manuell |
| `fetchPointsQuery` | Funktion | bleibt |      |       | manuell |

**`colorPalettes.ts`** – **geht auf** in `paletteOptions.ts`: ohne Palette „Style“ (`null`) bleiben nur feste Vorgaben (S10)<br>Ziel: `charts/appearance/marks/paletteOptions.ts`

| Symbol                    | Art      | Urteil   | Ziel                                     | Stück | Quelle  |
| ------------------------- | -------- | -------- | ---------------------------------------- | ----- | ------- |
| `CategoricalColorPalette` | Typ      | entfällt | eine Option ist Name und Farben          | S10   | manuell |
| `getCategoricalPalettes`  | Funktion | ersetzt  | `PALETTE_OPTIONS` (Konstante, ohne Stil) | S10   | manuell |

**`createChartActions.ts`** – **entfällt** → keine gebundenen Aktionsobjekte (S2)<br>Ziel: keine eigene Datei

| Symbol               | Art      | Urteil   | Ziel      | Stück | Quelle  |
| -------------------- | -------- | -------- | --------- | ----- | ------- |
| `createChartActions` | Funktion | entfällt | entfallen | S2    | Tabelle |

**`createChartInstance.ts`** – **ersetzt** → `DEFAULT_CHART_DATA`, `DEFAULT_CHART_APPEARANCE` im Bauplan (S1, S10)<br>Ziel: keine eigene Datei (Standardwerte in `charts/chartDefinition.ts`)

| Symbol                      | Art              | Urteil   | Ziel                                             | Stück   | Quelle  |
| --------------------------- | ---------------- | -------- | ------------------------------------------------ | ------- | ------- |
| `createBoxSurface`          | Funktion, intern | ersetzt  | `ResolvedStyle.surfaces`                         | S10     | Tabelle |
| `CreateChartInstanceParams` | Typ, intern      | entfällt | `createVisual`                                   | S1      | manuell |
| `createDefaultChartSpec`    | Funktion         | ersetzt  | `DEFAULT_CHART_DATA`, `DEFAULT_CHART_APPEARANCE` | S1, S10 | manuell |
| `createChartInstance`       | Funktion         | ersetzt  | `createVisual`                                   | S1      | manuell |

**`createChartQuery.test.ts`** – **bleibt** → Fälle bleiben, Eingabe aufgelöst (S7)<br>Ziel: `charts/data/createChartQuery.test.ts`

**`createChartQuery.ts`** – **bleibt** → neue Eingabe: `ResolvedChartData` statt Spec (S7)<br>Ziel: `charts/data/createChartQuery.ts`

| Symbol                 | Art      | Urteil | Ziel                                         | Stück | Quelle  |
| ---------------------- | -------- | ------ | -------------------------------------------- | ----- | ------- |
| `createChartQuery`     | Funktion | bleibt | neue Eingabe: `ResolvedChartData` statt Spec | S7    | manuell |
| `createPointsQuery`    | Funktion | bleibt | neue Eingabe: `ResolvedChartData` statt Spec | S7    | manuell |
| `createHighlightQuery` | Funktion | bleibt | neue Eingabe: `ResolvedChartData` statt Spec | S7    | manuell |

**`getChartTitle.ts`** – **bleibt** → neue Eingabe: `ResolvedChartData` statt Spec (S7)<br>Ziel: `charts/data/getChartTitle.ts`

| Symbol                      | Art      | Urteil | Ziel                                 | Stück | Quelle  |
| --------------------------- | -------- | ------ | ------------------------------------ | ----- | ------- |
| `getDefaultChartTitle`      | Funktion | bleibt | `getDefaultTitle` im Bauplan         | S3    | manuell |
| `getDefaultAxisTitle`       | Funktion | bleibt | genutzt von `resolveChartAppearance` | S7    | manuell |
| `getDefaultColorScaleTitle` | Funktion | bleibt | genutzt von `resolveChartAppearance` | S7    | manuell |

**`getColorEncodingMode.ts`** – **geht auf** → in `resolveChartData` (S7)<br>Ziel: keine eigene Datei (in `charts/data/resolveChartData.ts`)

| Symbol                 | Art      | Urteil    | Ziel                             | Stück | Quelle  |
| ---------------------- | -------- | --------- | -------------------------------- | ----- | ------- |
| `ColorEncodingMode`    | Typ      | umbenannt | `ColorMode`                      | S7    | manuell |
| `getColorEncodingMode` | Funktion | ersetzt   | `resolveChartData` (`colorMode`) | S7    | manuell |

**`getColorScaleRange.ts`** – **bleibt** → neue Eingabe: `ResolvedChartData` statt Spec (S7)<br>Ziel: `charts/appearance/colorScale/getColorScaleRange.ts`

| Symbol                  | Art         | Urteil | Ziel                                         | Stück | Quelle  |
| ----------------------- | ----------- | ------ | -------------------------------------------- | ----- | ------- |
| `ColorScaleRangeParams` | Typ, intern | bleibt | neue Eingabe: `ResolvedChartData` statt Spec | S7    | manuell |
| `getColorScaleRange`    | Funktion    | bleibt | neue Eingabe: `ResolvedChartData` statt Spec | S7    | manuell |

**`getColorScaleTicks.test.ts`** – **bleibt**<br>Ziel: `charts/appearance/colorScale/getColorScaleTicks.test.ts`

**`getColorScaleTicks.ts`** – **bleibt**<br>Ziel: `charts/appearance/colorScale/getColorScaleTicks.ts`

| Symbol               | Art      | Urteil | Ziel | Stück | Quelle  |
| -------------------- | -------- | ------ | ---- | ----- | ------- |
| `getColorScaleTicks` | Funktion | bleibt |      |       | manuell |

**`getCompatibleFields.ts`** – **entfällt** → `fit` (S6)<br>Ziel: keine eigene Datei (`fit` der Feld-Slots)

| Symbol                | Art      | Urteil  | Ziel                   | Stück | Quelle  |
| --------------------- | -------- | ------- | ---------------------- | ----- | ------- |
| `getCompatibleFields` | Funktion | ersetzt | `fit` eines Feld-Slots | S6    | manuell |

**`getEffectiveAggregation.ts`** – **geht auf** → Regel „nur Kennzahlen summieren“ in `getAggregations` (queries/), der Rest in `resolveChartData`; `getValueLabel` bleibt (S7, S11)<br>Ziel: keine eigene Datei (Regel in `getAggregations` (`queries/aggregations.ts`), Rest in `charts/data/resolveChartData.ts`, `getValueLabel` in `charts/data/getChartTitle.ts`)

| Symbol                    | Art      | Urteil  | Ziel                                                | Stück | Quelle  |
| ------------------------- | -------- | ------- | --------------------------------------------------- | ----- | ------- |
| `getValueField`           | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7    | Tabelle |
| `isCountOnly`             | Funktion | ersetzt | `getAggregations` in `queries/aggregations.ts`      | S7    | Tabelle |
| `getEffectiveAggregation` | Funktion | ersetzt | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7    | Tabelle |
| `getValueLabel`           | Funktion | bleibt  | neue Eingabe: `ResolvedChartData` statt Spec        | S7    | manuell |

**`getEffectiveCategoryOrder.test.ts`** – **geht auf** → Tests ziehen zu `resolveChartData` (S7)<br>Ziel: `charts/data/resolveChartData.test.ts`

**`getEffectiveCategoryOrder.ts`** – **geht auf** → in `resolveChartData` (`order`) (S7)<br>Ziel: keine eigene Datei (in `charts/data/resolveChartData.ts`)

| Symbol                      | Art              | Urteil   | Ziel                                                | Stück   | Quelle  |
| --------------------------- | ---------------- | -------- | --------------------------------------------------- | ------- | ------- |
| `isCategoryField`           | Funktion, intern | zieht um | nach `datasets/` zu den Feld-Prüfungen, exportiert  | S11     | manuell |
| `isCategoryX`               | Funktion         | entfällt | `isCategoryField(data.fields.x)`                    | S7, S11 | manuell |
| `getEffectiveCategoryOrder` | Funktion         | ersetzt  | `resolveChartData` (Tests ziehen um, Fälle bleiben) | S7      | Tabelle |

**`getEffectiveTimeGrain.test.ts`** – **geht auf** → Tests ziehen zu `resolveChartData` (S7)<br>Ziel: `charts/data/resolveChartData.test.ts`

**`getEffectiveTimeGrain.ts`** – **geht auf** → in `resolveChartData` (`timeGrain`) (S7)<br>Ziel: keine eigene Datei (in `charts/data/resolveChartData.ts`)

| Symbol                  | Art      | Urteil   | Ziel                                                           | Stück | Quelle  |
| ----------------------- | -------- | -------- | -------------------------------------------------------------- | ----- | ------- |
| `DateAxis`              | Typ      | entfällt | `ResolvedChartData`: `timeGrain`, `fields.x`                   | S7    | manuell |
| `isDateField`           | Funktion | zieht um | nach `datasets/semanticRoles.ts` zu den Feld-Prüfungen         | S11   | manuell |
| `showsDateLabels`       | Funktion | entfällt | Datumsformat gilt, wenn das Feld ein Datum ist (`isDateField`) | S7    | manuell |
| `getEffectiveTimeGrain` | Funktion | ersetzt  | `resolveChartData` (Tests ziehen um, Fälle bleiben)            | S7    | Tabelle |
| `getDateAxis`           | Funktion | entfällt | `ResolvedChartData`: `timeGrain`, `fields.x`                   | S7    | manuell |

**`getNumericDomain.ts`** – **bleibt**<br>Ziel: `charts/getNumericDomain.ts`

| Symbol             | Art      | Urteil | Ziel | Stück | Quelle  |
| ------------------ | -------- | ------ | ---- | ----- | ------- |
| `NumericDomain`    | Typ      | bleibt |      |       | manuell |
| `getNumericDomain` | Funktion | bleibt |      |       | manuell |

**`isLegendRelevant.ts`** – **geht auf** → `isShown` des Legenden-Eintrags (S5)<br>Ziel: keine eigene Datei (`when` in `charts/appearance/legend/legend.ts`)

| Symbol             | Art      | Urteil  | Ziel                                     | Stück  | Quelle  |
| ------------------ | -------- | ------- | ---------------------------------------- | ------ | ------- |
| `isLegendRelevant` | Funktion | ersetzt | `isShown`: `colorMode === 'categorical'` | S5, S7 | manuell |

**`types.ts`** – **aufgeteilt** → kein `types.ts`: das Ganze in `chartDefinition.ts`, jeder Teil neben seiner Form (`data/`, `appearance/`) (S7, S11)<br>Ziel: `charts/chartDefinition.ts`, `charts/chartTypeDefinitions.ts`, `charts/data/chartFieldSlots.ts`, `charts/data/order.ts`, `charts/appearance/marks/marks.ts`, `charts/appearance/marks/dataColor.ts`, `charts/appearance/marks/dataLabels.ts`, `charts/appearance/marks/barShape.ts`, `charts/appearance/marks/lineShape.ts`, `charts/appearance/marks/pointShape.ts`, `charts/appearance/marks/sliceShape.ts`, `charts/appearance/axes/axis.ts`, `charts/appearance/axes/axisLabels.ts`, `charts/appearance/legend/legend.ts`, `charts/appearance/colorScale/colorScale.ts`, `charts/appearance/tooltip/tooltip.ts`

| Symbol                       | Art         | Urteil    | Ziel                                                        | Stück   | Quelle  |
| ---------------------------- | ----------- | --------- | ----------------------------------------------------------- | ------- | ------- |
| `ChartAction`                | Typ         | ersetzt   | `visual/update`                                             | S2      | Tabelle |
| `SetAppearance`              | Typ         | entfällt  | entfallen                                                   | S2      | Tabelle |
| `SetInteraction`             | Typ         | entfällt  | entfallen                                                   | S2      | Tabelle |
| `SetChartType`               | Typ         | entfällt  | entfallen                                                   | S2      | Tabelle |
| `SetEncodingField`           | Typ         | entfällt  | entfallen                                                   | S2      | Tabelle |
| `ChartActions`               | Typ         | entfällt  | entfallen                                                   | S2      | Tabelle |
| `ChartFormatProps`           | Typ         | ersetzt   | `Section` zeichnet die Form                                 | S5      | Tabelle |
| `AxisAppearance`             | Typ         | bleibt    | neue Form                                                   | S7      | manuell |
| `AxisLabelsAppearance`       | Typ         | umbenannt | `AxisLabels`                                                | S7      | manuell |
| `AxisTitleAppearance`        | Typ         | ersetzt   | `Title`                                                     | S4      | Tabelle |
| `AxisValueType`              | Typ, intern | entfällt  | Wertart kommt aus dem Feld                                  | S7      | manuell |
| `BarAppearance`              | Typ, intern | ersetzt   | `MarksAppearance`                                           | S7      | manuell |
| `ChartAggregationKey`        | Typ         | entfällt  | entfallen                                                   | S2      | Tabelle |
| `ChartAppearanceSpec`        | Typ         | umbenannt | `ChartAppearance`                                           | S1, S7  | manuell |
| `ChartCategoryOrder`         | Typ         | ersetzt   | `order`                                                     | S7      | Tabelle |
| `ChartDataSpec`              | Typ         | umbenannt | `ChartData`                                                 | S1, S7  | manuell |
| `ChartDataPatch`             | Typ         | entfällt  | entfallen                                                   | S2      | Tabelle |
| `ChartEncoding`              | Typ         | bleibt    | `{ x?, y?, color?, size? }`, ohne `series`                  | S7      | manuell |
| `ChartFormatElement`         | Typ         | ersetzt   | `SectionKey<V>`                                             | S5      | Tabelle |
| `ChartInstance`              | Typ         | ersetzt   | `Chart`                                                     | S1      | manuell |
| `ChartTemplate`              | Typ         | entfällt  | entfallen                                                   | S1      | Tabelle |
| `ChartInteractionSpec`       | Typ         | ersetzt   | Tooltip: `visible`, `numberFormat`; `delay` entfällt (Idee) | S7      | Tabelle |
| `ChartLimit`                 | Typ         | bleibt    | `{ from, count }`                                           | S7      | manuell |
| `ChartSort`                  | Typ         | bleibt    | `{ by, direction }`                                         | S7      | manuell |
| `ChartSpec`                  | Typ         | ersetzt   | die Teile stehen oben                                       | S1      | Tabelle |
| `ChartType`                  | Typ         | bleibt    |                                                             |         | manuell |
| `ColorScaleAppearance`       | Typ         | bleibt    | neue Form                                                   | S7      | manuell |
| `DataColor`                  | Typ, intern | bleibt    | `marks.color`: `single`, `palette`, `scale`                 | S7      | manuell |
| `DataColorScale`             | Typ         | ersetzt   | `DataColor.scale`                                           | S7      | manuell |
| `DataPalette`                | Typ, intern | ersetzt   | `DataColor.palette`                                         | S7      | manuell |
| `ColorScaleLabelsAppearance` | Typ, intern | ersetzt   | `AxisLabels`                                                | S7      | manuell |
| `TooltipAppearance`          | Typ         | bleibt    | neue Form, eigenes Element                                  | S7      | manuell |
| `TooltipTrigger`             | Typ         | bleibt    | in `ChartTypeDefinition`                                    | S7      | manuell |
| `DataLabelPosition`          | Typ         | umbenannt | `DataLabelPlacement`                                        | S7, S11 | manuell |
| `DataLabelsAppearance`       | Typ         | umbenannt | `DataLabels`                                                | S7      | manuell |
| `LegendAppearance`           | Typ         | bleibt    | neue Form                                                   | S7      | manuell |
| `LegendEntry`                | Typ         | bleibt    | Rückgabe von `createEChartOption`                           | S7      | manuell |
| `LineAppearance`             | Typ, intern | ersetzt   | `MarksAppearance`                                           | S7      | manuell |
| `LinePoints`                 | Typ         | ersetzt   | `null` für Auto, `points: boolean \| null`                  | S7      | Tabelle |
| `PieAppearance`              | Typ, intern | ersetzt   | `MarksAppearance`                                           | S7      | manuell |
| `ScatterAppearance`          | Typ, intern | ersetzt   | `MarksAppearance`                                           | S7      | manuell |
| `ScatterSizeRange`           | Typ         | ersetzt   | in `pointShape`                                             | S7      | Tabelle |
| `ScatterSymbol`              | Typ         | umbenannt | `ChartSymbol` (`charts/appearance/symbol.ts`)               | S7      | manuell |

**`useChartQuery.ts`** – **geht auf** → in `useChartResult` (S7)<br>Ziel: keine eigene Datei (in `charts/data/useChartResult.ts`)

| Symbol          | Art  | Urteil  | Ziel                                          | Stück | Quelle  |
| --------------- | ---- | ------- | --------------------------------------------- | ----- | ------- |
| `useChartQuery` | Hook | ersetzt | `useChartResult` (ein Hook für alle Abfragen) | S7    | manuell |

**`useDocumentTheme.ts`** – **zieht um** → nach `app/` (nur noch `NavigationRail`; Charts folgen dem Stil) (S10)<br>Ziel: `app/useDocumentTheme.ts`

| Symbol             | Art  | Urteil   | Ziel        | Stück | Quelle  |
| ------------------ | ---- | -------- | ----------- | ----- | ------- |
| `useDocumentTheme` | Hook | zieht um | nach `app/` | S10   | manuell |

**`usePointsQuery.ts`** – **geht auf** → in `useChartResult` (S7)<br>Ziel: keine eigene Datei (in `charts/data/useChartResult.ts`)

| Symbol           | Art  | Urteil  | Ziel             | Stück | Quelle  |
| ---------------- | ---- | ------- | ---------------- | ----- | ------- |
| `usePointsQuery` | Hook | ersetzt | `useChartResult` | S7    | manuell |

**`usePrefersReducedMotion.ts`** – **bleibt** → nur Charts nutzen ihn (S11)<br>Ziel: `charts/usePrefersReducedMotion.ts`

| Symbol                    | Art  | Urteil | Ziel | Stück | Quelle  |
| ------------------------- | ---- | ------ | ---- | ----- | ------- |
| `usePrefersReducedMotion` | Hook | bleibt |      |       | manuell |

## `charts/data/`

**`AggregationGroup.tsx`** – **ersetzt** → `AGGREGATION_CONTROL_FORM` in `slotSettings`: unter dem Slot der Kennzahl (S9, S11)<br>Ziel: keine eigene Datei (`AGGREGATION_CONTROL_FORM` in `queries/aggregations.ts`)

| Symbol                  | Art         | Urteil   | Ziel                                                                                  | Stück   | Quelle  |
| ----------------------- | ----------- | -------- | ------------------------------------------------------------------------------------- | ------- | ------- |
| `AggregationGroupProps` | Typ, intern | entfällt | `Group` verdrahtet                                                                    | S11     | manuell |
| `AggregationGroup`      | Komponente  | ersetzt  | `AGGREGATION_CONTROL_FORM` unter dem Slot; erlaubte Aggregationen über `options(ctx)` | S9, S11 | manuell |

**`EncodingsGroup.tsx`** – **aufgeteilt** → Zeilen mit `FieldControl` (visuals/), `TIME_GRAIN_CONTROL_FORM` unter dem Slot, `ORDER_GROUP_FORM` in `setup` (S9, S11)<br>Ziel: keine eigene Datei (`FieldControl` (visuals/), `TIME_GRAIN_CONTROL_FORM` in `shared/blocks/timeGrain.ts`, `charts/data/order.ts`)

| Symbol                | Art         | Urteil     | Ziel                                                          | Stück | Quelle  |
| --------------------- | ----------- | ---------- | ------------------------------------------------------------- | ----- | ------- |
| `EncodingsGroupProps` | Typ, intern | entfällt   | mit `EncodingsGroup`                                          | S9    | manuell |
| `GrainChoice`         | Typ, intern | entfällt   | Optionen von `TIME_GRAIN_CONTROL_FORM`                        | S11   | manuell |
| `EncodingsGroup`      | Komponente  | aufgeteilt | `FieldControl`, `TIME_GRAIN_CONTROL_FORM`, `ORDER_GROUP_FORM` | S11   | manuell |

**`categoryOrderOptions.test.ts`** – **umbenannt** → `orderOptions.test.ts` (S7)<br>Ziel: `charts/data/order.test.ts`

**`categoryOrderOptions.ts`** – **umbenannt** → `orderOptions.ts`, Optionen von `ORDER_GROUP_FORM` (S7, S11)<br>Ziel: `charts/data/order.ts`

| Symbol            | Art       | Urteil    | Ziel                                                            | Stück   | Quelle  |
| ----------------- | --------- | --------- | --------------------------------------------------------------- | ------- | ------- |
| `SortChoice`      | Typ       | entfällt  | die Optionen tragen `ChartSort` und `ChartLimit` direkt (C9)    | S7, S11 | manuell |
| `LimitChoice`     | Typ       | entfällt  | die Optionen tragen `ChartSort` und `ChartLimit` direkt (C9)    | S7, S11 | manuell |
| `SORT_OPTIONS`    | Konstante | bleibt    | Werte sind `ChartSort`, `getKey` ist `getSortKey`               | S7, S11 | manuell |
| `toSortChoice`    | Funktion  | umbenannt | `getSortKey`, der `getKey` des Selects (6.6)                    | S7, S11 | manuell |
| `fromSortChoice`  | Funktion  | entfällt  | die Optionen tragen `ChartSort` und `ChartLimit` direkt (C9)    | S7, S11 | manuell |
| `toLimitChoice`   | Funktion  | umbenannt | `getLimitKey`, der `getKey` des Selects (6.6)                   | S7, S11 | manuell |
| `fromLimitChoice` | Funktion  | entfällt  | die Optionen tragen `ChartSort` und `ChartLimit` direkt (C9)    | S7, S11 | manuell |
| `getLimitOptions` | Funktion  | bleibt    | Werte sind `ChartLimit` oder `null`, `getKey` ist `getLimitKey` | S7, S11 | manuell |

**`chartData.tsx`** – **ersetzt** → `setup` im `chartDefinition` (Daten) (S9, S11)<br>Ziel: keine eigene Datei (`setup` in `charts/chartDefinition.ts`)

| Symbol            | Art      | Urteil  | Ziel                       | Stück | Quelle  |
| ----------------- | -------- | ------- | -------------------------- | ----- | ------- |
| `renderChartData` | Funktion | ersetzt | `setup` im Bauplan (Daten) | S9    | Tabelle |

## `charts/echarts/`

**`chartTheme.ts`** – **entfällt** → Hülle ohne eigene Bedeutung: `style` direkt (S11)<br>Ziel: keine eigene Datei

| Symbol       | Art | Urteil   | Ziel                   | Stück | Quelle  |
| ------------ | --- | -------- | ---------------------- | ----- | ------- |
| `ChartTheme` | Typ | entfällt | `ResolvedStyle` direkt | S11   | manuell |

**`createAxesOptions.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createAxesOptions.ts`

| Symbol                    | Art         | Urteil | Ziel                                      | Stück | Quelle  |
| ------------------------- | ----------- | ------ | ----------------------------------------- | ----- | ------- |
| `CreateAxesOptionsParams` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `AxesOptions`             | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createAxesOptions`       | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createAxisLabelFormatter.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createAxisLabelFormatter.ts`

| Symbol                      | Art         | Urteil | Ziel                                      | Stück | Quelle  |
| --------------------------- | ----------- | ------ | ----------------------------------------- | ----- | ------- |
| `AxisLabelValue`            | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `AxisLabelFormatter`        | Typ         | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createAxisDateFormatter`   | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createAxisLabelFormatter`  | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createAxisNumberFormatter` | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createBrushOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createBrushOption.ts`

| Symbol              | Art      | Urteil | Ziel                                      | Stück | Quelle  |
| ------------------- | -------- | ------ | ----------------------------------------- | ----- | ------- |
| `createBrushOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `syncBrush`         | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createContinuousColorVisualMap.test.ts`** – **bleibt**<br>Ziel: `charts/echarts/createContinuousColorVisualMap.test.ts`

**`createContinuousColorVisualMap.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createContinuousColorVisualMap.ts`

| Symbol                                 | Art         | Urteil | Ziel                                      | Stück | Quelle  |
| -------------------------------------- | ----------- | ------ | ----------------------------------------- | ----- | ------- |
| `CreateContinuousColorVisualMapParams` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `getVisualMapColors`                   | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createContinuousColorVisualMap`       | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createEChartOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createEChartOption.ts`

| Symbol                | Art         | Urteil | Ziel                                      | Stück | Quelle  |
| --------------------- | ----------- | ------ | ----------------------------------------- | ----- | ------- |
| `EChartOptionContext` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `EChartRender`        | Typ         | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createEChartOption`  | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createEffectOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createEffectOption.ts`

| Symbol               | Art         | Urteil | Ziel                                      | Stück | Quelle  |
| -------------------- | ----------- | ------ | ----------------------------------------- | ----- | ------- |
| `EffectOption`       | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createEffectOption` | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createFillOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createFillOption.ts`

| Symbol             | Art         | Urteil | Ziel                                      | Stück | Quelle  |
| ------------------ | ----------- | ------ | ----------------------------------------- | ----- | ------- |
| `FillOption`       | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createFillOption` | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createFormatHintFromEvent.ts`** – **entfällt** → Format-Klick (S6)<br>Ziel: keine eigene Datei

| Symbol                      | Art         | Urteil   | Ziel         | Stück | Quelle  |
| --------------------------- | ----------- | -------- | ------------ | ----- | ------- |
| `ChartFormatHint`           | Typ, intern | entfällt | Format-Klick | S6    | manuell |
| `createFormatHintFromEvent` | Funktion    | entfällt | Format-Klick | S6    | manuell |

**`createGridOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createGridOption.ts`

| Symbol             | Art      | Urteil | Ziel                                      | Stück | Quelle  |
| ------------------ | -------- | ------ | ----------------------------------------- | ----- | ------- |
| `createGridOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `getPlotInsets`    | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createLegendOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createLegendOption.ts`

| Symbol               | Art      | Urteil | Ziel                                      | Stück | Quelle  |
| -------------------- | -------- | ------ | ----------------------------------------- | ----- | ------- |
| `createLegendOption` | Funktion | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createPaintColor.test.ts`** – **bleibt**<br>Ziel: `charts/echarts/createPaintColor.test.ts`

**`createPaintColor.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createPaintColor.ts`

| Symbol             | Art         | Urteil | Ziel                                      | Stück | Quelle  |
| ------------------ | ----------- | ------ | ----------------------------------------- | ----- | ------- |
| `PaintColor`       | Typ         | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `ColorStops`       | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createPaintColor` | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createSelectionFromEvent.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createSelectionFromEvent.ts`

| Symbol                     | Art         | Urteil | Ziel                                      | Stück | Quelle  |
| -------------------------- | ----------- | ------ | ----------------------------------------- | ----- | ------- |
| `BrushEndEvent`            | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createSelectionFromEvent` | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createSelectionFromBrush` | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createSeriesLabelOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createSeriesLabelOption.ts`

| Symbol                       | Art         | Urteil | Ziel                                      | Stück | Quelle  |
| ---------------------------- | ----------- | ------ | ----------------------------------------- | ----- | ------- |
| `SeriesLabelOption`          | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `LabelParams`                | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createSeriesLabelOption`    | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createLabelNumberFormatter` | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createStrokeStyleOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createStrokeStyleOption.ts`

| Symbol                    | Art         | Urteil | Ziel                                      | Stück | Quelle  |
| ------------------------- | ----------- | ------ | ----------------------------------------- | ----- | ------- |
| `BorderOption`            | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `StrokeStyleOption`       | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createBorderOption`      | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createStrokeStyleOption` | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createTextStyleOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createTextStyleOption.ts`

| Symbol                  | Art         | Urteil | Ziel                                      | Stück | Quelle  |
| ----------------------- | ----------- | ------ | ----------------------------------------- | ----- | ------- |
| `TextStyleOption`       | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createTextStyleOption` | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createTooltipFormatter.ts`** – **bleibt** → gibt einen DOM-Knoten zurück; React zeichnet darin die Fläche (`SurfaceLayers`) (S10)<br>Ziel: `charts/echarts/createTooltipFormatter.ts`

| Symbol                         | Art         | Urteil | Ziel                           | Stück | Quelle  |
| ------------------------------ | ----------- | ------ | ------------------------------ | ----- | ------- |
| `TooltipValue`                 | Typ, intern | bleibt | DOM-Knoten mit `SurfaceLayers` | S10   | manuell |
| `TooltipParam`                 | Typ, intern | bleibt | DOM-Knoten mit `SurfaceLayers` | S10   | manuell |
| `TooltipFormatter`             | Typ         | bleibt | DOM-Knoten mit `SurfaceLayers` | S10   | manuell |
| `CreateTooltipFormatterParams` | Typ, intern | bleibt | DOM-Knoten mit `SurfaceLayers` | S10   | manuell |
| `createTooltipFormatter`       | Funktion    | bleibt | DOM-Knoten mit `SurfaceLayers` | S10   | manuell |

**`createTooltipOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/createTooltipOption.ts`

| Symbol                       | Art         | Urteil | Ziel                                      | Stück | Quelle  |
| ---------------------------- | ----------- | ------ | ----------------------------------------- | ----- | ------- |
| `CreateTooltipOptionsParams` | Typ, intern | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createTooltipOption`        | Funktion    | bleibt | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`getElementRect.ts`** – **entfällt** → Format-Klick (S6)<br>Ziel: keine eigene Datei

| Symbol           | Art         | Urteil   | Ziel         | Stück | Quelle  |
| ---------------- | ----------- | -------- | ------------ | ----- | ------- |
| `ChartElement`   | Typ, intern | entfällt | Format-Klick | S6    | manuell |
| `getElementRect` | Funktion    | entfällt | Format-Klick | S6    | manuell |

**`measureFocusRects.ts`** – **entfällt** → Format-Klick (S6)<br>Ziel: keine eigene Datei

| Symbol              | Art         | Urteil   | Ziel         | Stück | Quelle  |
| ------------------- | ----------- | -------- | ------------ | ----- | ------- |
| `ChartElement`      | Typ, intern | entfällt | Format-Klick | S6    | manuell |
| `ChartGroup`        | Typ, intern | entfällt | Format-Klick | S6    | manuell |
| `SeriesData`        | Typ, intern | entfällt | Format-Klick | S6    | manuell |
| `SeriesModel`       | Typ, intern | entfällt | Format-Klick | S6    | manuell |
| `ComponentModel`    | Typ, intern | entfällt | Format-Klick | S6    | manuell |
| `ChartInternals`    | Typ, intern | entfällt | Format-Klick | S6    | manuell |
| `measureFocusRects` | Funktion    | entfällt | Format-Klick | S6    | manuell |

**`resolveColor.ts`** – **umbenannt** → `createColor.ts` (S4, S11)<br>Ziel: `charts/echarts/createColor.ts`

| Symbol            | Art      | Urteil    | Ziel                                                             | Stück   | Quelle  |
| ----------------- | -------- | --------- | ---------------------------------------------------------------- | ------- | ------- |
| `resolveColor`    | Funktion | umbenannt | `createColor`: `Color` → ECharts-Farbe, `hex: null` = Datenfarbe | S4, S11 | manuell |
| `resolvePalette`  | Funktion | entfällt  | Palette ist `string[]`                                           | S4, S10 | manuell |
| `getPaletteColor` | Funktion | bleibt    |                                                                  |         | manuell |

## `charts/echarts/content/`

**`chartContentTypes.ts`** – **umbenannt** → `plotTypes.ts` (S11)<br>Ziel: `charts/echarts/plot/plotTypes.ts`

| Symbol                | Art | Urteil    | Ziel                                                              | Stück   | Quelle  |
| --------------------- | --- | --------- | ----------------------------------------------------------------- | ------- | ------- |
| `ChartContent`        | Typ | umbenannt | `PlotOption` (Name gehört der Komponente)                         | S11     | manuell |
| `ChartContentContext` | Typ | umbenannt | `PlotInput`: `data`, `appearance`, `result`, `selection`, `style` | S7, S11 | manuell |
| `ChartContentBuilder` | Typ | entfällt  | Auswahl nach Eigenschaften statt Tabelle nach Typnamen            | S7      | manuell |

**`createAggregatedChartContent.ts`** – **umbenannt** → `createAggregatedCartesianPlot.ts` (S11)<br>Ziel: `charts/echarts/plot/createAggregatedCartesianPlot.ts`

| Symbol                         | Art      | Urteil    | Ziel                            | Stück | Quelle  |
| ------------------------------ | -------- | --------- | ------------------------------- | ----- | ------- |
| `createAggregatedChartContent` | Funktion | umbenannt | `createAggregatedCartesianPlot` | S11   | manuell |

**`createAggregatedSeriesOption.ts`** – **bleibt** → neue Eingaben: aufgelöste Daten und Optik (S7)<br>Ziel: `charts/echarts/plot/createAggregatedSeriesOption.ts`

| Symbol                               | Art         | Urteil  | Ziel                                      | Stück | Quelle  |
| ------------------------------------ | ----------- | ------- | ----------------------------------------- | ----- | ------- |
| `AggregatedSeriesData`               | Typ         | bleibt  | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `AggregatedChartType`                | Typ, intern | ersetzt | `ChartMark` (`bar`, `line`)               | S7    | manuell |
| `CreateAggregatedSeriesOptionParams` | Typ, intern | bleibt  | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `AggregatedSeriesOption`             | Typ, intern | bleibt  | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |
| `createAggregatedSeriesOption`       | Funktion    | bleibt  | neue Eingaben: aufgelöste Daten und Optik | S7    | manuell |

**`createChartContent.test.ts`** – **umbenannt** → `createPlot.test.ts` (S11)<br>Ziel: `charts/echarts/plot/createPlot.test.ts`

**`createChartContent.ts`** – **umbenannt** → `createPlot.ts` (S11)<br>Ziel: `charts/echarts/plot/createPlot.ts`

| Symbol                 | Art               | Urteil    | Ziel                                                 | Stück   | Quelle  |
| ---------------------- | ----------------- | --------- | ---------------------------------------------------- | ------- | ------- |
| `chartContentBuilders` | Konstante, intern | entfällt  | `createPlot` wählt nach `dataMode` und `coordinates` | S7, S11 | manuell |
| `createChartContent`   | Funktion          | umbenannt | `createPlot`: nach `dataMode` und `coordinates`      | S7, S11 | manuell |

**`createPieChartContent.ts`** – **umbenannt** → `createAggregatedRadialPlot.ts` (S11)<br>Ziel: `charts/echarts/plot/createAggregatedRadialPlot.ts`

| Symbol                  | Art      | Urteil    | Ziel                         | Stück | Quelle  |
| ----------------------- | -------- | --------- | ---------------------------- | ----- | ------- |
| `createPieChartContent` | Funktion | umbenannt | `createAggregatedRadialPlot` | S11   | manuell |

**`createScatterChartContent.ts`** – **umbenannt** → `createPointsCartesianPlot.ts` (S11)<br>Ziel: `charts/echarts/plot/createPointsCartesianPlot.ts`

| Symbol                      | Art         | Urteil    | Ziel                        | Stück | Quelle  |
| --------------------------- | ----------- | --------- | --------------------------- | ----- | ------- |
| `ScatterValue`              | Typ, intern | umbenannt | `PointValue`                | S11   | manuell |
| `ScatterData`               | Typ, intern | umbenannt | `PointsData`                | S11   | manuell |
| `ScatterSymbolSize`         | Typ, intern | umbenannt | `PointSymbolSize`           | S11   | manuell |
| `CreateScatterSeriesParams` | Typ, intern | umbenannt | `CreatePointsSeriesParams`  | S11   | manuell |
| `createScatterChartContent` | Funktion    | umbenannt | `createPointsCartesianPlot` | S11   | manuell |

**`selectionStyle.ts`** – **bleibt**<br>Ziel: `charts/echarts/plot/selectionStyle.ts`

| Symbol                    | Art       | Urteil | Ziel | Stück | Quelle  |
| ------------------------- | --------- | ------ | ---- | ----- | ------- |
| `HIGHLIGHT_SERIES_PREFIX` | Konstante | bleibt |      |       | manuell |

## `charts/format/`

**`AxisElement.tsx`** – **ersetzt** → `createAxisSectionForm('x' | 'y')` (Daten) (S5, S11)<br>Ziel: keine eigene Datei (`createAxisSectionForm` in `charts/appearance/axes/axis.ts`)

| Symbol             | Art         | Urteil   | Ziel                        | Stück | Quelle  |
| ------------------ | ----------- | -------- | --------------------------- | ----- | ------- |
| `AxisElementProps` | Typ, intern | entfällt | `Section` zeichnet die Form | S11   | manuell |
| `AxisElement`      | Komponente  | ersetzt  | Sections der Achsen (Daten) | S11   | manuell |

**`AxisLabelsGroup.tsx`** – **ersetzt** → `createAxisLabelsGroupForm(channel)` (Daten; Achsen und Farbskala) (S7, S11)<br>Ziel: keine eigene Datei (`createAxisLabelsGroupForm` in `charts/appearance/axes/axisLabels.ts`)

| Symbol                 | Art         | Urteil   | Ziel                                                              | Stück   | Quelle  |
| ---------------------- | ----------- | -------- | ----------------------------------------------------------------- | ------- | ------- |
| `AxisLabelsParts`      | Typ, intern | entfällt | `Group` verdrahtet                                                | S11     | manuell |
| `AxisLabelsGroupProps` | Typ, intern | entfällt | `Group` verdrahtet                                                | S11     | manuell |
| `AxisLabelsGroup`      | Komponente  | ersetzt  | `createAxisLabelsGroupForm`; Zahlen- und Datumsformat über `when` | S7, S11 | manuell |

**`ColorScaleElement.tsx`** – **ersetzt** → `COLOR_SCALE_SECTION_FORM` (Daten) (S5, S11)<br>Ziel: keine eigene Datei (`COLOR_SCALE_SECTION_FORM` in `charts/appearance/colorScale/colorScale.ts`)

| Symbol                   | Art         | Urteil   | Ziel                        | Stück | Quelle  |
| ------------------------ | ----------- | -------- | --------------------------- | ----- | ------- |
| `ColorScaleElementProps` | Typ, intern | entfällt | `Section` zeichnet die Form | S11   | manuell |
| `ColorScaleElement`      | Komponente  | ersetzt  | `COLOR_SCALE_SECTION_FORM`  | S11   | manuell |

**`DataColorGroup.tsx`** – **ersetzt** → `DATA_COLOR_GROUP_FORM` (Daten; `when` je `colorMode`) (S7, S11)<br>Ziel: keine eigene Datei (`DATA_COLOR_GROUP_FORM` in `charts/appearance/marks/dataColor.ts`)

| Symbol           | Art        | Urteil  | Ziel                    | Stück | Quelle  |
| ---------------- | ---------- | ------- | ----------------------- | ----- | ------- |
| `DataColorGroup` | Komponente | ersetzt | `DATA_COLOR_GROUP_FORM` | S11   | manuell |

**`DataLabelsGroup.tsx`** – **ersetzt** → `DATA_LABELS_GROUP_FORM` (Daten) (S7, S11)<br>Ziel: keine eigene Datei (`DATA_LABELS_GROUP_FORM` in `charts/appearance/marks/dataLabels.ts`)

| Symbol                 | Art         | Urteil   | Ziel                                                        | Stück   | Quelle  |
| ---------------------- | ----------- | -------- | ----------------------------------------------------------- | ------- | ------- |
| `DataLabelsGroupProps` | Typ, intern | entfällt | `Group` verdrahtet                                          | S11     | manuell |
| `DataLabelsGroup`      | Komponente  | ersetzt  | `DATA_LABELS_GROUP_FORM`; Platzierungen über `options(ctx)` | S7, S11 | manuell |

**`LegendElement.tsx`** – **ersetzt** → `LEGEND_SECTION_FORM` (Daten) (S5, S11)<br>Ziel: keine eigene Datei (`LEGEND_SECTION_FORM` in `charts/appearance/legend/legend.ts`)

| Symbol               | Art         | Urteil   | Ziel                        | Stück | Quelle  |
| -------------------- | ----------- | -------- | --------------------------- | ----- | ------- |
| `LegendElementProps` | Typ, intern | entfällt | `Section` zeichnet die Form | S11   | manuell |
| `LegendElement`      | Komponente  | ersetzt  | `LEGEND_SECTION_FORM`       | S11   | manuell |

**`TooltipGroup.tsx`** – **ersetzt** → `TOOLTIP_SECTION_FORM` (Daten): eigene Section statt Group in den Marks (S7, S11)<br>Ziel: keine eigene Datei (`TOOLTIP_SECTION_FORM` in `charts/appearance/tooltip/tooltip.ts`)

| Symbol              | Art         | Urteil   | Ziel                        | Stück | Quelle  |
| ------------------- | ----------- | -------- | --------------------------- | ----- | ------- |
| `TooltipGroupProps` | Typ, intern | entfällt | `Section` zeichnet die Form | S11   | manuell |
| `TooltipGroup`      | Komponente  | ersetzt  | `TOOLTIP_SECTION_FORM`      | S11   | manuell |

**`chartFormatElements.tsx`** – **ersetzt** → `sections` im Bauplan: Liste der Chart-Sections (S3, S11)<br>Ziel: keine eigene Datei (`sections` in `charts/chartDefinition.ts`)

| Symbol                    | Art         | Urteil   | Ziel                            | Stück | Quelle  |
| ------------------------- | ----------- | -------- | ------------------------------- | ----- | ------- |
| `ChartFormatElementProps` | Typ, intern | entfällt | `Section` zeichnet die Form     | S11   | manuell |
| `ChartFormatElementEntry` | Typ, intern | ersetzt  | `SectionForm`                   | S11   | manuell |
| `VisibleAppearanceKey`    | Typ, intern | entfällt | Auge aus dem Modell             | S5    | manuell |
| `chartFormatElements`     | Konstante   | ersetzt  | `sections` im `chartDefinition` | S11   | manuell |

**`colorScaleSize.test.ts`** – **entfällt** → mit `colorScaleSize` (S11)<br>Ziel: keine eigene Datei

**`colorScaleSize.ts`** – **entfällt** → Length · Thickness direkt, ohne Umrechnung (S11)<br>Ziel: keine eigene Datei

| Symbol             | Art         | Urteil   | Ziel                      | Stück | Quelle  |
| ------------------ | ----------- | -------- | ------------------------- | ----- | ------- |
| `LayoutSize`       | Typ, intern | entfällt | Length · Thickness direkt | S11   | manuell |
| `SideSize`         | Typ, intern | entfällt | Length · Thickness direkt | S11   | manuell |
| `toLayoutSize`     | Funktion    | entfällt | Length · Thickness direkt | S11   | manuell |
| `toSideSize`       | Funktion    | entfällt | Length · Thickness direkt | S11   | manuell |
| `createSizeLayout` | Funktion    | entfällt | Length · Thickness direkt | S11   | manuell |

**`paletteOptions.css`** – **umbenannt** → zieht mit dem Streifen in `PalettePreview.css`<br>Ziel: `charts/appearance/marks/PalettePreview.css`

**`paletteOptions.test.ts`** – **bleibt**<br>Ziel: `charts/appearance/marks/paletteOptions.test.ts`

**`paletteOptions.tsx`** – **aufgeteilt** → Optionen und Key in `paletteOptions.ts`, der Streifen als Komponente in `PalettePreview.tsx` (Fast Refresh: eine `.tsx` exportiert nur Komponenten); Palette „Style“ heißt `null` (S10)<br>Ziel: `charts/appearance/marks/paletteOptions.ts`, `charts/appearance/marks/PalettePreview.tsx`

| Symbol                | Art      | Urteil   | Ziel                                            | Stück | Quelle  |
| --------------------- | -------- | -------- | ----------------------------------------------- | ----- | ------- |
| `getPaletteOptions`   | Funktion | ersetzt  | `PALETTE_OPTIONS`, Palette „Style“ heißt `null` | S10   | manuell |
| `toPaletteName`       | Funktion | ersetzt  | `getPaletteKey` (`getKey` des Selects)          | S10   | manuell |
| `toPaletteColors`     | Funktion | entfällt | der Wert einer Option sind ihre Farben          | S10   | manuell |
| `renderPaletteOption` | Funktion | ersetzt  | `PalettePreview` (`Preview` des Selects, 6.6)   | S10   | manuell |

## `charts/format/marks/`

**`MarksElement.tsx`** – **ersetzt** → `MARKS_SECTION_FORM` (Daten): Groups mit `when` nach `MARK_KEYS` (S7, S11)<br>Ziel: keine eigene Datei (`MARKS_SECTION_FORM` in `charts/appearance/marks/marks.ts`)

| Symbol                | Art               | Urteil  | Ziel                                                                       | Stück | Quelle  |
| --------------------- | ----------------- | ------- | -------------------------------------------------------------------------- | ----- | ------- |
| `MARK_GROUP_ORDER`    | Konstante, intern | ersetzt | eine Liste in `MARKS_SECTION_FORM`, jede Group mit `when` nach `MARK_KEYS` | S5    | Tabelle |
| `chartTypeMarkGroups` | Konstante, intern | ersetzt | eine Liste in `MARKS_SECTION_FORM`, jede Group mit `when` nach `MARK_KEYS` | S5    | Tabelle |
| `MarksElement`        | Komponente        | ersetzt | `MARKS_SECTION_FORM`                                                       | S11   | manuell |

**`barMarks.tsx`** – **ersetzt** → `BAR_SHAPE_GROUP_FORM` und eine Zeile in `MARK_KEYS` (S7, S11)<br>Ziel: keine eigene Datei (`barShape` mit Form in `charts/appearance/marks/barShape.ts`)

| Symbol             | Art      | Urteil  | Ziel                                   | Stück   | Quelle  |
| ------------------ | -------- | ------- | -------------------------------------- | ------- | ------- |
| `getBarMarkGroups` | Funktion | ersetzt | `MARK_KEYS` und `BAR_SHAPE_GROUP_FORM` | S7, S11 | manuell |

**`lineMarks.tsx`** – **ersetzt** → `LINE_SHAPE_GROUP_FORM` und eine Zeile in `MARK_KEYS` (S7, S11)<br>Ziel: keine eigene Datei (`lineShape` mit Form in `charts/appearance/marks/lineShape.ts`)

| Symbol              | Art         | Urteil   | Ziel                                     | Stück   | Quelle  |
| ------------------- | ----------- | -------- | ---------------------------------------- | ------- | ------- |
| `LineCurve`         | Typ, intern | zieht um | ins Modell: `lineShape.curve: LineCurve` | S11     | manuell |
| `getLineMarkGroups` | Funktion    | ersetzt  | `MARK_KEYS` und `LINE_SHAPE_GROUP_FORM`  | S7, S11 | manuell |

**`pieMarks.tsx`** – **ersetzt** → `SLICE_SHAPE_GROUP_FORM` und eine Zeile in `MARK_KEYS` (S7, S11)<br>Ziel: keine eigene Datei (`sliceShape` mit Form in `charts/appearance/marks/sliceShape.ts`)

| Symbol             | Art      | Urteil  | Ziel                                     | Stück   | Quelle  |
| ------------------ | -------- | ------- | ---------------------------------------- | ------- | ------- |
| `getPieMarkGroups` | Funktion | ersetzt | `MARK_KEYS` und `SLICE_SHAPE_GROUP_FORM` | S7, S11 | manuell |

**`scatterMarks.tsx`** – **ersetzt** → `POINT_SHAPE_GROUP_FORM` und eine Zeile in `MARK_KEYS` (S7, S11)<br>Ziel: keine eigene Datei (`pointShape` mit Form in `charts/appearance/marks/pointShape.ts`)

| Symbol                 | Art      | Urteil  | Ziel                                     | Stück   | Quelle  |
| ---------------------- | -------- | ------- | ---------------------------------------- | ------- | ------- |
| `getScatterMarkGroups` | Funktion | ersetzt | `MARK_KEYS` und `POINT_SHAPE_GROUP_FORM` | S7, S11 | manuell |

**`sharedMarkGroups.tsx`** – **entfällt** → eine `GroupForm` je Baustein (`FILL_GROUP_FORM`, `STROKE_GROUP_FORM`, `MARK_EFFECT_GROUP_FORM`) (S4)<br>Ziel: keine eigene Datei

| Symbol                      | Art       | Urteil   | Ziel                                        | Stück | Quelle  |
| --------------------------- | --------- | -------- | ------------------------------------------- | ----- | ------- |
| `MarkGroupKey`              | Typ       | ersetzt  | `keyof MarksAppearance`                     | S11   | manuell |
| `MarkGroups`                | Typ       | ersetzt  | `MARK_KEYS`                                 | S11   | manuell |
| `MarkGroupsProps`           | Typ       | entfällt | `Section` zeichnet die Form                 | S11   | manuell |
| `SCALED_MARK_PAINT_OPTIONS` | Konstante | entfällt | Panel bietet Datenfarbe nur, wo es sie gibt | S4    | manuell |
| `getFillGroup`              | Funktion  | ersetzt  | `FILL_GROUP_FORM`                           | S11   | manuell |
| `getEffectGroup`            | Funktion  | ersetzt  | `MARK_EFFECT_GROUP_FORM`                    | S11   | manuell |

## `dashboardStyle/`

**`StyleGallery.css`** – **aufgeteilt** → `StylePreview.css` und `GalleryControl.css` (Raster, Rahmen des aktiven) (S11)<br>Ziel: `style/StylePreview.css`, `shared/ui/controls/GalleryControl.css`

**`StyleGallery.tsx`** – **aufgeteilt** → `StylePreview.tsx` (Vorschau, liest `ResolvedStyle`) und `GalleryControl` in `shared/ui` (S10, S11)<br>Ziel: `style/StylePreview.tsx`, `shared/ui/controls/GalleryControl.tsx`

| Symbol                  | Art         | Urteil  | Ziel                                                                    | Stück | Quelle  |
| ----------------------- | ----------- | ------- | ----------------------------------------------------------------------- | ----- | ------- |
| `StyleGalleryProps`     | Typ, intern | ersetzt | `GalleryControlForm`                                                    | S11   | manuell |
| `StylePreviewProps`     | Typ, intern | bleibt  | in `StylePreview.tsx`                                                   | S11   | manuell |
| `PreviewContainerProps` | Typ, intern | bleibt  | zeichnet die Fläche wie alle anderen                                    | S10   | manuell |
| `StylePreviewStyle`     | Typ, intern | bleibt  | in `StylePreview.tsx`                                                   | S11   | manuell |
| `StyleGallery`          | Komponente  | ersetzt | `GalleryControl` (Radiogruppe) in `STYLE_SECTION_FORM`; aktiv über `id` | S11   | manuell |

**`applyDashboardStyle.ts`** – **entfällt** → ein `dashboard/update` mit `style` (S10)<br>Ziel: keine eigene Datei

| Symbol                    | Art      | Urteil  | Ziel                                                      | Stück | Quelle  |
| ------------------------- | -------- | ------- | --------------------------------------------------------- | ----- | ------- |
| `createApplyStyleActions` | Funktion | ersetzt | ein `dashboard/update` mit `style`; `null` folgt dem Stil | S10   | Tabelle |

**`materials.ts`** – **umbenannt** → `styleSurfaces.ts`, baut `StyleSurface` je Stelle (S10)<br>Ziel: `style/styleSurfaces.ts`

| Symbol                    | Art         | Urteil  | Ziel                  | Stück | Quelle  |
| ------------------------- | ----------- | ------- | --------------------- | ----- | ------- |
| `StyleContainer`          | Typ, intern | ersetzt | `StyleSurface`        | S10   | manuell |
| `createMaterialContainer` | Funktion    | ersetzt | `createStyleSurfaces` | S10   | manuell |

**`resolveStyle.ts`** – **bleibt** → neue Form von `ResolvedStyle` (S10)<br>Ziel: `style/resolveStyle.ts`

| Symbol          | Art              | Urteil  | Ziel                                                                | Stück | Quelle  |
| --------------- | ---------------- | ------- | ------------------------------------------------------------------- | ----- | ------- |
| `createCanvas`  | Funktion, intern | ersetzt | `page.background: null`, `resolvePage`, `DashboardPage`, `PageGlow` | S10   | Tabelle |
| `createTooltip` | Funktion, intern | ersetzt | `ResolvedStyle.surfaces`                                            | S10   | Tabelle |
| `resolveStyle`  | Funktion         | bleibt  |                                                                     | S10   | manuell |

**`styleColorPresets.ts`** – **bleibt** → Farben des Stils als feste Werte im Farbwähler (S10)<br>Ziel: `style/styleColorPresets.ts`

| Symbol                    | Art      | Urteil | Ziel                              | Stück | Quelle  |
| ------------------------- | -------- | ------ | --------------------------------- | ----- | ------- |
| `createStyleColorPresets` | Funktion | bleibt | neben „Auto“, nur die Datenfarben | S10   | manuell |

**`styleRecipes.ts`** – **bleibt**<br>Ziel: `style/styleRecipes.ts`

| Symbol          | Art       | Urteil | Ziel                           | Stück | Quelle  |
| --------------- | --------- | ------ | ------------------------------ | ----- | ------- |
| `GRAPHITE`      | Konstante | bleibt |                                |       | manuell |
| `STYLE_RECIPES` | Konstante | bleibt | jedes Rezept bekommt eine `id` | S11   | manuell |

**`types.ts`** – **aufgeteilt** → kein `types.ts`: `StyleRecipe` in `styleRecipes.ts`, `ResolvedStyle` in `resolveStyle.ts`, `MaterialPreset` in `styleSurfaces.ts` (S10, S11)<br>Ziel: `style/styleRecipes.ts`, `style/resolveStyle.ts`, `style/styleSurfaces.ts`

| Symbol            | Art         | Urteil    | Ziel                                                                                           | Stück        | Quelle  |
| ----------------- | ----------- | --------- | ---------------------------------------------------------------------------------------------- | ------------ | ------- |
| `ColorScheme`     | Typ         | bleibt    |                                                                                                |              | manuell |
| `StyleMaterial`   | Typ, intern | umbenannt | `MaterialPreset`                                                                               | S10          | manuell |
| `CanvasGlow`      | Typ         | umbenannt | `PageGlow`                                                                                     | S11          | manuell |
| `StyleRecipe`     | Typ         | bleibt    | `canvas` heißt `page`; neu `id`                                                                | S10, S11     | manuell |
| `DashboardCanvas` | Typ         | umbenannt | `DashboardPage` (`{ background: Paint[] \| null; spacing: Spacing }`), zieht zum Dashboard-Typ | S2, S10, S11 | manuell |
| `StyleColors`     | Typ         | bleibt    |                                                                                                |              | manuell |
| `ResolvedStyle`   | Typ         | bleibt    | neue Form mit `surfaces` und `page`                                                            | S10, S11     | manuell |

## `datasets/`

**`DataPanel.css`** – **zieht um** → `app/workspaces/DatasetsWorkspace.css` (S9, S11)<br>Ziel: `app/workspaces/DatasetsWorkspace.css`

**`DataPanel.tsx`** – **zieht um** → `app/workspaces/DatasetsWorkspace.tsx`: der Workspace „Datasets“ (S9, S11)<br>Ziel: `app/workspaces/DatasetsWorkspace.tsx`

| Symbol           | Art         | Urteil    | Ziel                     | Stück   | Quelle  |
| ---------------- | ----------- | --------- | ------------------------ | ------- | ------- |
| `DataPanelProps` | Typ, intern | umbenannt | `DatasetsWorkspaceProps` | S11     | manuell |
| `DataPanel`      | Komponente  | umbenannt | `DatasetsWorkspace`      | S9, S11 | manuell |

**`DataProfile.css`** – **bleibt** → gehört zu `DataProfile` (S11)<br>Ziel: `datasets/DataProfile.css`

**`DatasetProfileView.tsx`** – **umbenannt** → `DataProfile.tsx` (neben `DataTable`; ändert Feldrollen, also keine „View“) (S11)<br>Ziel: `datasets/DataProfile.tsx`

| Symbol                    | Art         | Urteil    | Ziel                                                            | Stück | Quelle  |
| ------------------------- | ----------- | --------- | --------------------------------------------------------------- | ----- | ------- |
| `DatasetProfileViewProps` | Typ, intern | umbenannt | `DataProfileProps`                                              | S11   | manuell |
| `DatasetStat`             | Typ, intern | bleibt    |                                                                 |       | manuell |
| `DatasetProfileView`      | Komponente  | umbenannt | `DataProfile`; bis zum Datasets-Stück `<details>` statt `Group` | S11   | manuell |

**`DatasetTile.css`** – **entfällt** → mit `DatasetTile` (S9)<br>Ziel: keine eigene Datei

**`DatasetTile.tsx`** – **entfällt** → Upload im Kopf des `NavigatorPanel` (S9)<br>Ziel: keine eigene Datei (Upload im Kopf des `NavigatorPanel`)

| Symbol             | Art         | Urteil   | Ziel                                | Stück | Quelle  |
| ------------------ | ----------- | -------- | ----------------------------------- | ----- | ------- |
| `DatasetTileProps` | Typ, intern | entfällt | mit `DatasetTile`                   | S9    | manuell |
| `DatasetTile`      | Komponente  | entfällt | Upload im Kopf des `NavigatorPanel` | S9    | manuell |

**`FieldList.css`** – **ersetzt** → `DatasetTree.css`, `FieldChip.css` (S9)<br>Ziel: `datasets/DatasetTree.css`, `datasets/FieldChip.css`

**`FieldList.tsx`** – **ersetzt** → `DatasetTree` (Tab „Data“, nutzt `TreeView`) und `FieldChip` (S9, S11)<br>Ziel: `datasets/DatasetTree.tsx`, `datasets/FieldChip.tsx`

| Symbol                    | Art                | Urteil  | Ziel                            | Stück   | Quelle  |
| ------------------------- | ------------------ | ------- | ------------------------------- | ------- | ------- |
| `FieldListProps`          | Typ, intern        | ersetzt | `DatasetTreeProps`              | S11     | manuell |
| `DraggableFieldChipProps` | Typ, intern        | ersetzt | `FieldChipProps`                | S6      | manuell |
| `DraggableFieldChip`      | Komponente, intern | ersetzt | `FieldDragOverlay`, `FieldChip` | S6      | Tabelle |
| `FieldList`               | Komponente         | ersetzt | `DatasetTree`                   | S9, S11 | manuell |

**`FieldProfileTile.tsx`** – **bleibt**<br>Ziel: `datasets/FieldProfileTile.tsx`

| Symbol                  | Art         | Urteil | Ziel | Stück | Quelle  |
| ----------------------- | ----------- | ------ | ---- | ----- | ------- |
| `FieldProfileTileProps` | Typ, intern | bleibt |      |       | manuell |
| `FieldProfileTile`      | Komponente  | bleibt |      |       | manuell |

**`StatTile.css`** – **bleibt**<br>Ziel: `datasets/StatTile.css`

**`StatTile.tsx`** – **bleibt**<br>Ziel: `datasets/StatTile.tsx`

| Symbol          | Art         | Urteil | Ziel | Stück | Quelle  |
| --------------- | ----------- | ------ | ---- | ----- | ------- |
| `StatTileProps` | Typ, intern | bleibt |      |       | manuell |
| `StatTile`      | Komponente  | bleibt |      |       | manuell |

**`datasetsApi.ts`** – **bleibt**<br>Ziel: `datasets/datasetsApi.ts`

| Symbol                | Art       | Urteil | Ziel | Stück | Quelle  |
| --------------------- | --------- | ------ | ---- | ----- | ------- |
| `DEMO_DATASET_ID`     | Konstante | bleibt |      |       | manuell |
| `uploadDataset`       | Funktion  | bleibt |      |       | manuell |
| `fetchDatasetSummary` | Funktion  | bleibt |      |       | manuell |
| `fetchDatasetProfile` | Funktion  | bleibt |      |       | manuell |

**`fieldDistribution.ts`** – **bleibt**<br>Ziel: `datasets/fieldDistribution.ts`

| Symbol                   | Art      | Urteil | Ziel | Stück | Quelle  |
| ------------------------ | -------- | ------ | ---- | ----- | ------- |
| `createDistributionBars` | Funktion | bleibt |      |       | manuell |

**`fieldGroups.ts`** – **bleibt** → Gruppen im Baum des Tabs „Data“ (S9)<br>Ziel: `datasets/fieldGroups.ts`

| Symbol                    | Art         | Urteil | Ziel | Stück | Quelle  |
| ------------------------- | ----------- | ------ | ---- | ----- | ------- |
| `FieldGroupKey`           | Typ, intern | bleibt |      | S9    | manuell |
| `FieldGroupDefinition`    | Typ         | bleibt |      | S9    | manuell |
| `FieldGroup`              | Typ         | bleibt |      | S9    | manuell |
| `getFieldGroupDefinition` | Funktion    | bleibt |      | S9    | manuell |
| `groupFields`             | Funktion    | bleibt |      | S9    | manuell |
| `groupFieldProfiles`      | Funktion    | bleibt |      | S9    | manuell |

**`semanticRoles.ts`** – **bleibt** → neu dazu: `isDateField`, `isCategoryField` (Feld-Prüfungen) (S11)<br>Ziel: `datasets/semanticRoles.ts`

| Symbol                       | Art       | Urteil | Ziel | Stück | Quelle  |
| ---------------------------- | --------- | ------ | ---- | ----- | ------- |
| `semanticRoleLabels`         | Konstante | bleibt |      |       | manuell |
| `applySemanticRoleOverrides` | Funktion  | bleibt |      |       | manuell |
| `getAllowedSemanticRoles`    | Funktion  | bleibt |      |       | manuell |
| `getSemanticRole`            | Funktion  | bleibt |      |       | manuell |

**`types.ts`** – **bleibt**<br>Ziel: `datasets/types.ts`

| Symbol                  | Art | Urteil    | Ziel                                                          | Stück | Quelle  |
| ----------------------- | --- | --------- | ------------------------------------------------------------- | ----- | ------- |
| `DataField`             | Typ | bleibt    |                                                               |       | manuell |
| `SemanticRoleOverrides` | Typ | bleibt    | gehören zum Datensatz                                         | S9    | manuell |
| `Dataset`               | Typ | bleibt    | mit `id`, `name`; Rollen angewandt, gespeichert nur Overrides | S9    | manuell |
| `DataRow`               | Typ | bleibt    |                                                               |       | manuell |
| `DataValue`             | Typ | bleibt    |                                                               |       | manuell |
| `FieldStatistics`       | Typ | bleibt    |                                                               |       | manuell |
| `DataView`              | Typ | umbenannt | `DatasetTab` (`'profile' \| 'table'`); „View“ ist Rollenwort  | S11   | manuell |

**`useDatasets.ts`** – **bleibt** → `useDatasets.tsx`: mehrere Datensätze, `dashboard.datasetIds`; `DatasetsProvider` für beide Workspaces (10.6) (S9); Hook und Provider getrennt (react-refresh)<br>Ziel: `datasets/useDatasets.ts`, `datasets/DatasetsProvider.tsx`

| Symbol               | Art         | Urteil    | Ziel                                      | Stück | Quelle  |
| -------------------- | ----------- | --------- | ----------------------------------------- | ----- | ------- |
| `useDatasetsResults` | Typ, intern | umbenannt | `UseDatasetsResult` (Typen in PascalCase) | S11   | manuell |
| `LoadedDataset`      | Typ, intern | bleibt    | mehrere Datensätze                        | S9    | manuell |
| `useDatasets`        | Hook        | bleibt    | mehrere Datensätze                        | S9    | manuell |

## `(src)/`

**`index.css`** – **bleibt** → Importe folgen den neuen Orten (S11)<br>Ziel: `index.css`

**`main.tsx`** – **bleibt**<br>Ziel: `main.tsx`

## `objects/`

**`ContainerElement.tsx`** – **ersetzt** → `CONTAINER_SECTION_FORM` (Daten, visuals/) (S5, S11)<br>Ziel: keine eigene Datei (`CONTAINER_SECTION_FORM` in `visuals/container.ts`)

| Symbol                  | Art         | Urteil   | Ziel                                        | Stück   | Quelle  |
| ----------------------- | ----------- | -------- | ------------------------------------------- | ------- | ------- |
| `ContainerElementProps` | Typ, intern | entfällt | `Section` zeichnet `CONTAINER_SECTION_FORM` | S5, S11 | manuell |
| `ContainerElement`      | Komponente  | ersetzt  | `CONTAINER_SECTION_FORM`                    | S5, S11 | manuell |

**`ObjectDropOverlay.css`** – **umbenannt** → `FieldDropOverlay.css` (S6)<br>Ziel: `visuals/FieldDropOverlay.css`

**`ObjectDropOverlay.tsx`** – **umbenannt** → `FieldDropOverlay.tsx` (S6)<br>Ziel: `visuals/FieldDropOverlay.tsx`

| Symbol                   | Art                | Urteil    | Ziel                                   | Stück | Quelle  |
| ------------------------ | ------------------ | --------- | -------------------------------------- | ----- | ------- |
| `ObjectDropOverlayProps` | Typ, intern        | umbenannt | `FieldDropOverlayProps`                | S6    | manuell |
| `DropSlotBoxProps`       | Typ, intern        | umbenannt | `FieldDropBoxProps`                    | S6    | manuell |
| `DropSlotBox`            | Komponente, intern | umbenannt | `FieldDropBox` (eine Box je Feld-Slot) | S6    | manuell |
| `ObjectDropOverlay`      | Komponente         | umbenannt | `FieldDropOverlay`                     | S6    | manuell |

**`ObjectFormatPanel.tsx`** – **ersetzt** → `InspectorPanel` (editor/) mit `VisualSetup` und `VisualFormat` (visuals/) (S5, S9)<br>Ziel: keine eigene Datei (`editor/InspectorPanel.tsx` mit `visuals/VisualSetup.tsx` und `visuals/VisualFormat.tsx`)

| Symbol                   | Art         | Urteil    | Ziel                                                           | Stück | Quelle  |
| ------------------------ | ----------- | --------- | -------------------------------------------------------------- | ----- | ------- |
| `ObjectFormatPanelProps` | Typ, intern | umbenannt | `InspectorPanelProps`                                          | S5    | manuell |
| `ObjectFormatPanel`      | Komponente  | ersetzt   | `InspectorPanel` mit den Tabs `VisualSetup` und `VisualFormat` | S5    | Tabelle |

**`ObjectFrame.tsx`** – **aufgeteilt** → `VisualView` (visuals/); `GridItem`, `VisualHandles`, `VisualMenu` (editor/) (S6)<br>Ziel: `visuals/VisualView.tsx`, `editor/GridItem.tsx`, `editor/VisualHandles.tsx`, `editor/VisualMenu.tsx`

| Symbol                 | Art                | Urteil     | Ziel                                                         | Stück   | Quelle  |
| ---------------------- | ------------------ | ---------- | ------------------------------------------------------------ | ------- | ------- |
| `FormatHint`           | Typ, intern        | entfällt   | Format-Klick                                                 | S6      | manuell |
| `FormatFocus`          | Typ, intern        | entfällt   | Format-Klick                                                 | S6      | manuell |
| `ObjectFrameStyle`     | Typ, intern        | entfällt   | `VisualView` setzt das CSS der Fläche und `--visual-padding` | S6, S10 | manuell |
| `ObjectFrameProps`     | Typ, intern        | aufgeteilt | `VisualViewProps`, `GridItemProps`                           | S6      | manuell |
| `LayoutHandleProps`    | Typ, intern        | umbenannt  | `VisualHandlesProps`                                         | S6      | manuell |
| `resizeEdgeLabels`     | Konstante, intern  | zieht um   | nach `VisualHandles`                                         | S6      | manuell |
| `layoutHandleModes`    | Konstante, intern  | zieht um   | nach `VisualHandles`                                         | S6      | manuell |
| `FORMAT_LABEL_OFFSET`  | Konstante, intern  | entfällt   | Format-Klick                                                 | S6      | manuell |
| `CLICK_TOLERANCE`      | Konstante, intern  | entfällt   | Format-Klick                                                 | S6      | manuell |
| `dataActionElements`   | Konstante, intern  | entfällt   | entfällt                                                     | S6      | Tabelle |
| `formatRegionLabels`   | Konstante, intern  | entfällt   | entfällt                                                     | S6      | Tabelle |
| `arrowKeyDeltas`       | Konstante, intern  | zieht um   | nach `GridItem`                                              | S6      | manuell |
| `keepFormatFocus`      | Funktion, intern   | entfällt   | Format-Klick                                                 | S6      | manuell |
| `getLayoutHandleLabel` | Funktion, intern   | zieht um   | nach `VisualHandles`                                         | S6      | manuell |
| `isFrameControl`       | Funktion, intern   | entfällt   | Format-Klick                                                 | S6      | manuell |
| `hasDataAction`        | Funktion, intern   | entfällt   | Format-Klick                                                 | S6      | manuell |
| `LayoutHandle`         | Komponente, intern | zieht um   | in `VisualHandles`                                           | S6      | manuell |
| `ObjectFrame`          | Komponente         | aufgeteilt | `VisualView`, `GridItem`, `VisualHandles`, `VisualMenu`      | S6      | manuell |

**`ObjectPicker.css`** – **ersetzt** → `VisualPicker.css` (S9)<br>Ziel: `visuals/VisualPicker.css`

**`ObjectPicker.tsx`** – **ersetzt** → `VisualPicker.tsx` (S9)<br>Ziel: `visuals/VisualPicker.tsx`

| Symbol                  | Art                | Urteil    | Ziel                            | Stück | Quelle  |
| ----------------------- | ------------------ | --------- | ------------------------------- | ----- | ------- |
| `ObjectPickerProps`     | Typ, intern        | umbenannt | `VisualPickerProps`             | S9    | manuell |
| `ObjectOptionTileProps` | Typ, intern        | entfällt  | Kacheln entfallen, `IconButton` | S9    | manuell |
| `ObjectOptionTile`      | Komponente, intern | entfällt  | `IconButton` im `VisualPicker`  | S9    | manuell |
| `ObjectPicker`          | Komponente         | ersetzt   | `VisualPicker`                  | S9    | manuell |

**`ObjectTitle.tsx`** – **umbenannt** → `VisualTitle.tsx` (S6)<br>Ziel: `visuals/VisualTitle.tsx`

| Symbol             | Art         | Urteil    | Ziel               | Stück | Quelle  |
| ------------------ | ----------- | --------- | ------------------ | ----- | ------- |
| `ObjectTitleProps` | Typ, intern | umbenannt | `VisualTitleProps` | S6    | manuell |
| `ObjectTitle`      | Komponente  | umbenannt | `VisualTitle`      | S6    | manuell |

**`elementRect.ts`** – **entfällt** → Format-Klick (S6)<br>Ziel: keine eigene Datei

| Symbol                     | Art         | Urteil   | Ziel         | Stück | Quelle  |
| -------------------------- | ----------- | -------- | ------------ | ----- | ------- |
| `ObjectFormatHintProps`    | Typ, intern | entfällt | Format-Klick | S6    | manuell |
| `getRectInFrame`           | Funktion    | entfällt | Format-Klick | S6    | manuell |
| `getObjectFormatHintProps` | Funktion    | entfällt | Format-Klick | S6    | manuell |
| `getRectStyle`             | Funktion    | entfällt | Format-Klick | S6    | manuell |

**`object.ts`** – **aufgeteilt** → Typen, Anlegen und Container nach `visuals/` (Dateien in Schritt 4) (S1–S6)<br>Ziel: `visuals/definition/visualDefinition.ts`, `visuals/container.ts`, `visuals/visual.ts`

| Symbol                     | Art         | Urteil    | Ziel                                   | Stück   | Quelle  |
| -------------------------- | ----------- | --------- | -------------------------------------- | ------- | ------- |
| `ObjectPosition`           | Typ         | ersetzt   | `Position`                             | S4, S6  | manuell |
| `ObjectSize`               | Typ         | ersetzt   | `Size`                                 | S3, S4  | manuell |
| `ObjectLayout`             | Typ, intern | entfällt  | `Size`, `Spacing`                      | S4      | manuell |
| `ObjectPlace`              | Typ         | ersetzt   | `Place`                                | S4, S6  | manuell |
| `ObjectContainer`          | Typ         | umbenannt | `VisualContainer`                      | S4      | manuell |
| `ObjectBase`               | Typ         | ersetzt   | `VisualBase` (mit `title`)             | S1      | Tabelle |
| `ElementRect`              | Typ         | entfällt  | entfällt                               | S6      | Tabelle |
| `ContainerFormatElement`   | Typ         | ersetzt   | `SectionKey<V>`                        | S5      | Tabelle |
| `TitleFormatElement`       | Typ         | entfällt  | `SectionKey<V>` enthält `'title'`      | S5, S11 | manuell |
| `ObjectFormatHint`         | Typ         | entfällt  | Format-Klick                           | S6      | manuell |
| `ShowFormatHint`           | Typ         | entfällt  | Format-Klick                           | S6      | manuell |
| `ObjectFormatFocus`        | Typ         | entfällt  | Format-Klick                           | S6      | manuell |
| `ShowFormatFocus`          | Typ         | entfällt  | Format-Klick                           | S6      | manuell |
| `createDefaultTitle`       | Funktion    | ersetzt   | `DEFAULT_TITLE`                        | S1, S10 | manuell |
| `createDefaultContainer`   | Funktion    | ersetzt   | `createContainer(place)`               | S1, S10 | manuell |
| `ObjectBaseAction`         | Typ         | ersetzt   | `visual/update`                        | S2      | Tabelle |
| `reduceObjectBase`         | Funktion    | ersetzt   | `updateVisual`                         | S2      | Tabelle |
| `ObjectActions`            | Typ         | entfällt  | entfallen                              | S2      | Tabelle |
| `createObjectActions`      | Funktion    | entfällt  | entfallen                              | S2      | Tabelle |
| `ObjectContentActionBase`  | Typ, intern | entfällt  | `visual/update`                        | S2      | manuell |
| `ObjectDispatch`           | Typ         | entfällt  | entfallen                              | S2      | Tabelle |
| `updateSpecPart`           | Funktion    | ersetzt   | `updateVisual`                         | S2      | Tabelle |
| `ObjectDropSlot`           | Typ         | ersetzt   | `FieldSlot`                            | S6      | manuell |
| `ObjectGroup`              | Typ         | ersetzt   | ein Abschnitt je Art                   | S3      | Tabelle |
| `ObjectPickerOption`       | Typ         | ersetzt   | `types`, abgeleitetes Label            | S3      | Tabelle |
| `ObjectContentProps`       | Typ         | ersetzt   | `VisualContentProps` + `VisualContext` | S6      | Tabelle |
| `ObjectPanelProps`         | Typ         | ersetzt   | `Section` zeichnet die Form            | S5      | Tabelle |
| `ObjectFormatElementEntry` | Typ         | ersetzt   | `sections`                             | S3      | Tabelle |
| `ObjectDefinition`         | Typ         | ersetzt   | `VisualDefinition<V>`                  | S3      | Tabelle |

**`objectFormatElement.ts`** – **entfällt** → Elementliste aus dem Modell (S5)<br>Ziel: keine eigene Datei

| Symbol                          | Art              | Urteil   | Ziel                        | Stück | Quelle  |
| ------------------------------- | ---------------- | -------- | --------------------------- | ----- | ------- |
| `getObjectFormatElementEntries` | Funktion, intern | entfällt | Elementliste aus dem Modell | S5    | manuell |
| `getObjectFormatElementOptions` | Funktion         | ersetzt  | `sections` im Bauplan       | S5    | Tabelle |
| `getObjectParentFormatElement`  | Funktion         | ersetzt  | `sections` im Bauplan       | S5    | Tabelle |
| `resolveObjectFormatElement`    | Funktion         | ersetzt  | `sections` im Bauplan       | S5    | Tabelle |

**`objectList.ts`** – **geht auf** → in `visuals/` (Schritt 4) (S1)<br>Ziel: keine eigene Datei (in `visuals/visual.ts`)

| Symbol       | Art      | Urteil    | Ziel                     | Stück | Quelle  |
| ------------ | -------- | --------- | ------------------------ | ----- | ------- |
| `findObject` | Funktion | umbenannt | `findVisual`             | S1    | manuell |
| `hasObject`  | Funktion | entfällt  | `findVisual(…) !== null` | S1    | manuell |

**`objectRegistry.ts`** – **umbenannt** → Registry in `visuals/` (Datei in Schritt 4) (S3)<br>Ziel: `visuals/registry.ts`

| Symbol                          | Art         | Urteil    | Ziel                      | Stück | Quelle  |
| ------------------------------- | ----------- | --------- | ------------------------- | ----- | ------- |
| `ObjectInstance`                | Typ         | ersetzt   | `Visual`                  | S1    | manuell |
| `ObjectKind`                    | Typ         | ersetzt   | `VisualKind`              | S1    | Tabelle |
| `ObjectTemplate`                | Typ         | entfällt  | entfallen                 | S1    | Tabelle |
| `ObjectContentAction`           | Typ         | ersetzt   | `visual/update`           | S2    | Tabelle |
| `ActionsOf`                     | Typ, intern | entfällt  | entfallen                 | S2    | Tabelle |
| `FormatElementOf`               | Typ, intern | entfällt  | entfallen                 | S3    | Tabelle |
| `ObjectFormatElement`           | Typ         | ersetzt   | `SectionKey<V>`           | S5    | Tabelle |
| `FormatTarget`                  | Typ         | entfällt  | entfallen                 | S5    | Tabelle |
| `ObjectDropTarget`              | Typ         | umbenannt | `DropTarget`              | S6    | manuell |
| `DefinitionOf`                  | Typ, intern | entfällt  | entfallen                 | S3    | Tabelle |
| `objectDefinitions`             | Konstante   | umbenannt | `visualDefinitions`       | S3    | manuell |
| `getObjectDefinition`           | Funktion    | umbenannt | `getVisualDefinition`     | S3    | manuell |
| `isObjectContentAction`         | Funktion    | ersetzt   | eine Regel in der History | S2    | Tabelle |
| `ObjectGroupDefinition`         | Typ, intern | ersetzt   | ein Abschnitt je Art      | S3    | Tabelle |
| `objectGroups`                  | Konstante   | ersetzt   | ein Abschnitt je Art      | S3    | Tabelle |
| `getGroupPickerOptions`         | Funktion    | ersetzt   | ein Abschnitt je Art      | S3    | Tabelle |
| `createObject`                  | Funktion    | ersetzt   | `createVisual`            | S1    | Tabelle |
| `getObjectTitle`                | Funktion    | ersetzt   | `resolveTitle`            | S3    | Tabelle |
| `reduceObjectContent`           | Funktion    | ersetzt   | `updateVisual`            | S2    | Tabelle |
| `groupsQuickObjectContentEdits` | Funktion    | ersetzt   | eine Regel in der History | S2    | Tabelle |

## `queries/`

**`aggregations.ts`** – **bleibt** → ohne `'none'` (S1)<br>Ziel: `queries/aggregations.ts`

| Symbol                  | Art       | Urteil    | Ziel           | Stück | Quelle  |
| ----------------------- | --------- | --------- | -------------- | ----- | ------- |
| `GROUP_AGGREGATIONS`    | Konstante | umbenannt | `AGGREGATIONS` | S1    | manuell |
| `getAggregationOptions` | Funktion  | bleibt    |                | S1    | manuell |
| `getAggregatedLabel`    | Funktion  | bleibt    |                | S1    | manuell |

**`types.ts`** – **aufgeteilt** → kein `types.ts`: `Aggregation` in `aggregations.ts`, `QueryFilter` in `queryFilter.ts` (S11)<br>Ziel: `queries/aggregations.ts`, `queries/queryFilter.ts`

| Symbol        | Art | Urteil | Ziel                                    | Stück | Quelle  |
| ------------- | --- | ------ | --------------------------------------- | ----- | ------- |
| `Aggregation` | Typ | bleibt | ohne `'none'`, gleicher Name im Backend | S1    | manuell |
| `QueryFilter` | Typ | bleibt |                                         |       | manuell |

## `queries/selection/`

**`dataSelection.test.ts`** – **bleibt**<br>Ziel: `queries/selection/dataSelection.test.ts`

**`dataSelection.ts`** – **bleibt** → `sourceVisualId` (S2)<br>Ziel: `queries/selection/dataSelection.ts`

| Symbol                     | Art      | Urteil | Ziel | Stück | Quelle  |
| -------------------------- | -------- | ------ | ---- | ----- | ------- |
| `getSelectionQueryFilters` | Funktion | bleibt |      |       | manuell |
| `isSameSelection`          | Funktion | bleibt |      |       | manuell |
| `matchesSelectionFilter`   | Funktion | bleibt |      |       | manuell |
| `isRowInSelection`         | Funktion | bleibt |      |       | manuell |
| `getRowSelection`          | Funktion | bleibt |      |       | manuell |
| `formatSelectionLabel`     | Funktion | bleibt |      |       | manuell |

**`types.ts`** – **aufgeteilt** → kein `types.ts`: in `dataSelection.ts`, neben ihren Funktionen; `sourceVisualId` (S2, S11)<br>Ziel: `queries/selection/dataSelection.ts`

| Symbol            | Art | Urteil | Ziel                                   | Stück | Quelle  |
| ----------------- | --- | ------ | -------------------------------------- | ----- | ------- |
| `SelectionFilter` | Typ | bleibt |                                        |       | manuell |
| `DataSelection`   | Typ | bleibt | `sourceVisualId` statt `sourceChartId` | S2    | manuell |

## `shared/`

**`alignment.ts`** – **bleibt**<br>Ziel: `shared/blocks/alignment.ts`

| Symbol      | Art | Urteil | Ziel         | Stück | Quelle  |
| ----------- | --- | ------ | ------------ | ----- | ------- |
| `Alignment` | Typ | bleibt | Auswahlliste | S4    | manuell |

**`colorValue.ts`** – **umbenannt** → `color.ts` (S4)<br>Ziel: `shared/blocks/color.ts`

| Symbol             | Art       | Urteil    | Ziel                             | Stück | Quelle  |
| ------------------ | --------- | --------- | -------------------------------- | ----- | ------- |
| `ColorValue`       | Typ       | ersetzt   | `Color` (`hex`, `opacity`)       | S4    | manuell |
| `SERIES_COLOR`     | Konstante | entfällt  | `hex: null`                      | S4    | manuell |
| `createColorValue` | Funktion  | entfällt  | `Color` ist ein einfaches Objekt | S4    | manuell |
| `isColorValue`     | Funktion  | entfällt  | nur für `takeStyleColors`        | S10   | manuell |
| `getColorCss`      | Funktion  | bleibt    | nimmt `Color`                    | S4    | manuell |
| `normalizeHex`     | Funktion  | bleibt    |                                  |       | manuell |
| `mixColorValues`   | Funktion  | umbenannt | `mixColors`                      | S4    | manuell |
| `getColorValueKey` | Funktion  | umbenannt | `getColorKey`                    | S4    | manuell |

**`config.ts`** – **bleibt**<br>Ziel: `shared/config.ts`

| Symbol   | Art       | Urteil | Ziel | Stück | Quelle  |
| -------- | --------- | ------ | ---- | ----- | ------- |
| `LOCALE` | Konstante | bleibt |      |       | manuell |

**`effect.ts`** – **aufgeteilt** → `Shadow` und `MarkEffect` je eigene Datei, Flächen-Bausteine zur Fläche; Datei in Schritt 4 (ein Baustein je Datei) (S4, S10)<br>Ziel: `shared/blocks/shadow.ts`, `shared/blocks/markEffect.ts`, `shared/blocks/surfaceShadow.ts`, `shared/blocks/material.ts`

| Symbol                 | Art               | Urteil     | Ziel                                                  | Stück   | Quelle  |
| ---------------------- | ----------------- | ---------- | ----------------------------------------------------- | ------- | ------- |
| `Shadow`               | Typ               | bleibt     | Deckkraft in `color`                                  | S4      | manuell |
| `Effect`               | Typ               | entfällt   | `MarkEffect`                                          | S4      | manuell |
| `MarkEffect`           | Typ               | bleibt     | mit Auge, Shadow oder Glow                            | S4      | manuell |
| `SurfaceEffect`        | Typ               | ersetzt    | `Material`, `SurfaceShadow`                           | S10     | manuell |
| `AnyEffect`            | Typ               | entfällt   | zwei getrennte Bausteine                              | S4, S10 | manuell |
| `SINGLE_EFFECTS`       | Konstante, intern | ersetzt    | `Material` (`fill`, `blur`, `grain`), `SurfaceShadow` | S10     | Tabelle |
| `DEFAULT_INNER_SHADOW` | Konstante         | bleibt     | Standard eines inneren `SurfaceShadow`                | S10     | manuell |
| `DEFAULT_NOISE_SIZE`   | Konstante         | ersetzt    | `DEFAULT_GRAIN`                                       | S10     | manuell |
| `createEffect`         | Funktion          | aufgeteilt | `createMarkEffect(kind)`, `createSurfaceShadow(type)` | S10     | manuell |
| `getShadowsCss`        | Funktion          | bleibt     | nimmt `SurfaceShadow[]`                               | S10     | manuell |
| `isEffectTaken`        | Funktion          | entfällt   | Blur und Grain sind keine Listeneinträge mehr         | S10     | manuell |
| `isMarkEffect`         | Funktion          | entfällt   | keine gemeinsame Union mehr                           | S10     | manuell |

**`fill.ts`** – **bleibt** → neue Form `{ visible, paint }` (S4)<br>Ziel: `shared/blocks/fill.ts`

| Symbol        | Art      | Urteil    | Ziel                                                 | Stück   | Quelle  |
| ------------- | -------- | --------- | ---------------------------------------------------- | ------- | ------- |
| `Fill`        | Typ      | bleibt    | neue Form `{ visible, paint }`; Deckkraft in `Paint` | S4, S11 | manuell |
| `addFill`     | Funktion | geht auf  | `ListControl`: neuer Eintrag oben (6.6)              | S10     | manuell |
| `getFillsCss` | Funktion | umbenannt | `getPaintsCss` (Page-Hintergrund, `material.fill`)   | S10     | manuell |

**`layout.ts`** – **aufgeteilt** → `size.ts`, `spacing.ts`; Datei in Schritt 4 (ein Baustein je Datei) (S4)<br>Ziel: `shared/blocks/size.ts`, `shared/blocks/spacing.ts`

| Symbol          | Art | Urteil  | Ziel              | Stück | Quelle  |
| --------------- | --- | ------- | ----------------- | ----- | ------- |
| `Layout`        | Typ | ersetzt | `Size`, `Spacing` | S4    | manuell |
| `PartialLayout` | Typ | ersetzt | `Size`, `Spacing` | S4    | Tabelle |

**`optionItem.ts`** – **bleibt**<br>Ziel: `shared/ui/primitives/optionItem.ts`

| Symbol       | Art | Urteil | Ziel                                     | Stück | Quelle  |
| ------------ | --- | ------ | ---------------------------------------- | ----- | ------- |
| `OptionItem` | Typ | bleibt | Wert beliebigen Typs, optional Untermenü |       | manuell |

**`paint.test.ts`** – **bleibt**<br>Ziel: `shared/blocks/paint.test.ts`

**`paint.ts`** – **bleibt** → Deckkraft nur in `Color` (S4)<br>Ziel: `shared/blocks/paint.ts`

| Symbol                    | Art         | Urteil    | Ziel                                                                     | Stück   | Quelle  |
| ------------------------- | ----------- | --------- | ------------------------------------------------------------------------ | ------- | ------- |
| `GradientType`            | Typ, intern | entfällt  | `kind` ist `linear` oder `radial`                                        | S11     | manuell |
| `GradientStop`            | Typ         | bleibt    |                                                                          | S4      | manuell |
| `RadialShape`             | Typ         | bleibt    |                                                                          | S4      | manuell |
| `Paint`                   | Typ         | bleibt    | `SolidPaint \| LinearPaint \| RadialPaint`, je mit `opacity` (wie Figma) | S4, S11 | manuell |
| `PaintType`               | Typ         | umbenannt | `PaintKind`                                                              | S11     | manuell |
| `PaintColors`             | Typ, intern | entfällt  | der Typ entscheidet: nur einfarbig heißt `Color`, sonst `Paint`          | S4, S11 | manuell |
| `PaintOptions`            | Typ         | entfällt  | der Typ entscheidet: nur einfarbig heißt `Color`, sonst `Paint`          | S4, S11 | manuell |
| `DEFAULT_GRADIENT_ANGLE`  | Konstante   | bleibt    |                                                                          | S4      | manuell |
| `DEFAULT_RADIAL_SHAPE`    | Konstante   | bleibt    |                                                                          | S4      | manuell |
| `PAINT_TYPES`             | Konstante   | umbenannt | `PAINT_KINDS`                                                            | S11     | manuell |
| `SURFACE_PAINT_OPTIONS`   | Konstante   | entfällt  | der Typ entscheidet: nur einfarbig heißt `Color`, sonst `Paint`          | S4, S11 | manuell |
| `STROKE_PAINT_OPTIONS`    | Konstante   | entfällt  | der Typ entscheidet: nur einfarbig heißt `Color`, sonst `Paint`          | S4, S11 | manuell |
| `SOLID_PAINT_OPTIONS`     | Konstante   | entfällt  | der Typ entscheidet: nur einfarbig heißt `Color`, sonst `Paint`          | S4, S11 | manuell |
| `PAINT_TYPE_LABELS`       | Konstante   | umbenannt | `PAINT_KIND_LABELS`                                                      | S11     | manuell |
| `createSolidPaint`        | Funktion    | bleibt    |                                                                          | S4      | manuell |
| `hasSeriesColor`          | Funktion    | umbenannt | `hasDataColor` (`hex: null`)                                             | S4      | manuell |
| `hasPaintChoice`          | Funktion    | entfällt  | der Typ entscheidet: nur einfarbig heißt `Color`, sonst `Paint`          | S4, S11 | manuell |
| `createLinearPaint`       | Funktion    | bleibt    |                                                                          | S4      | manuell |
| `getPaintColor`           | Funktion    | bleibt    |                                                                          | S4      | manuell |
| `getPaintType`            | Funktion    | entfällt  | `paint.kind` direkt                                                      | S11     | manuell |
| `createColorStops`        | Funktion    | bleibt    |                                                                          | S4      | manuell |
| `changePaintType`         | Funktion    | umbenannt | `changePaintKind`: Stopps bleiben beim Wechsel                           | S11     | manuell |
| `getSortedStops`          | Funktion    | bleibt    |                                                                          | S4      | manuell |
| `getGradientStopAt`       | Funktion    | bleibt    |                                                                          | S4      | manuell |
| `placeGradientStop`       | Funktion    | bleibt    |                                                                          | S4      | manuell |
| `getAddedStopPosition`    | Funktion    | bleibt    |                                                                          | S4      | manuell |
| `getGradientStopsCss`     | Funktion    | bleibt    |                                                                          | S4      | manuell |
| `getPaintCss`             | Funktion    | bleibt    |                                                                          | S4      | manuell |
| `getLinearGradientPoints` | Funktion    | bleibt    |                                                                          | S4      | manuell |

**`platform.ts`** – **bleibt** → ohne Format-Klick (S6)<br>Ziel: `shared/platform.ts`

| Symbol           | Art       | Urteil   | Ziel         | Stück | Quelle  |
| ---------------- | --------- | -------- | ------------ | ----- | ------- |
| `isMac`          | Konstante | bleibt   |              |       | manuell |
| `formatKeyLabel` | Konstante | entfällt | Format-Klick | S6    | manuell |
| `isFormatClick`  | Funktion  | entfällt | entfällt     | S6    | Tabelle |

**`position.ts`** – **aufgeteilt** → `position.ts` (`Position`), `anchor.ts` (`Anchor`, `Side`); Datei in Schritt 4 (ein Baustein je Datei) (S4)<br>Ziel: `shared/blocks/position.ts`, `shared/blocks/anchor.ts`

| Symbol               | Art      | Urteil    | Ziel                                              | Stück  | Quelle  |
| -------------------- | -------- | --------- | ------------------------------------------------- | ------ | ------- |
| `Side`               | Typ      | bleibt    | in `Anchor`                                       | S4     | manuell |
| `Orientation`        | Typ      | bleibt    |                                                   |        | manuell |
| `Position`           | Typ      | bleibt    | nur `{ x, y }`; Seite und Ausrichtung in `Anchor` | S4     | manuell |
| `PartialPosition`    | Typ      | ersetzt   | `Position`, `Anchor`                              | S4     | Tabelle |
| `getSideOrientation` | Funktion | bleibt    |                                                   |        | manuell |
| `isSide`             | Funktion | bleibt    |                                                   |        | manuell |
| `getPositionLabel`   | Funktion | umbenannt | `getAnchorLabel` („Right · Center“)               | S4, S5 | manuell |

**`strokeStyle.ts`** – **umbenannt** → `stroke.ts` (S4)<br>Ziel: `shared/blocks/stroke.ts`

| Symbol             | Art | Urteil  | Ziel     | Stück | Quelle  |
| ------------------ | --- | ------- | -------- | ----- | ------- |
| `LineStyle`        | Typ | bleibt  |          |       | manuell |
| `StrokeStyle`      | Typ | ersetzt | `Stroke` | S4    | manuell |
| `StrokeAppearance` | Typ | ersetzt | `Stroke` | S4    | manuell |

**`surface.ts`** – **bleibt** → Fläche: `Surface`, `Shape`, `Material`, `Grain`, `SurfaceShadow` und ihre CSS-Zeichnung (S4, S10)<br>Ziel: `shared/blocks/surface.ts`, `shared/blocks/shape.ts`, `shared/blocks/material.ts`, `shared/blocks/surfaceShadow.ts`

| Symbol                 | Art         | Urteil    | Ziel                                                                                    | Stück    | Quelle  |
| ---------------------- | ----------- | --------- | --------------------------------------------------------------------------------------- | -------- | ------- |
| `SurfaceShape`         | Typ         | umbenannt | `Shape`                                                                                 | S4       | manuell |
| `Surface`              | Typ         | bleibt    | neue Form: `shape`, `material`, `border`, `shadows`                                     | S10      | manuell |
| `SurfaceRenderer`      | Typ         | entfällt  | eine Zeichnung für alle Flächen                                                         | S10      | manuell |
| `SurfaceCapabilities`  | Typ, intern | entfällt  | eine Zeichnung für alle Flächen                                                         | S10      | manuell |
| `SurfaceStyle`         | Typ         | bleibt    | CSS-Variablen der Fläche                                                                | S10      | manuell |
| `SURFACE_CAPABILITIES` | Konstante   | entfällt  | eine Zeichnung für alle Flächen                                                         | S10      | manuell |
| `getSurfaceEffects`    | Funktion    | entfällt  | Material und Schatten sind getrennt                                                     | S10      | manuell |
| `getSurfaceStyle`      | Funktion    | bleibt    | die eine Zeichnung (Container, Legende, Galerie)                                        | S10      | manuell |
| `getSurfaceCssText`    | Funktion    | ersetzt   | `SurfaceLayers` im Tooltip: der Formatter gibt einen DOM-Knoten zurück, den React füllt | S10, S11 | manuell |

**`takeStyleColors.test.ts`** – **entfällt** → mit `takeStyleColors` (S10)<br>Ziel: keine eigene Datei

**`takeStyleColors.ts`** – **entfällt** → `null` folgt dem Stil (S10)<br>Ziel: keine eigene Datei

| Symbol            | Art      | Urteil  | Ziel                                                      | Stück | Quelle  |
| ----------------- | -------- | ------- | --------------------------------------------------------- | ----- | ------- |
| `takeStyleColors` | Funktion | ersetzt | ein `dashboard/update` mit `style`; `null` folgt dem Stil | S10   | Tabelle |

**`textStyle.ts`** – **bleibt** → ohne `textAlign`; Farbe ist `Color` (S4)<br>Ziel: `shared/blocks/textStyle.ts`

| Symbol               | Art       | Urteil  | Ziel                                                | Stück   | Quelle  |
| -------------------- | --------- | ------- | --------------------------------------------------- | ------- | ------- |
| `FontStyle`          | Typ       | ersetzt | `FontFace` (ein Wert)                               | S11     | manuell |
| `FontWeight`         | Typ       | ersetzt | `FontFace` (ein Wert)                               | S11     | manuell |
| `TextStyle`          | Typ       | bleibt  | ohne `textAlign`; `fontFace` statt Gewicht und Stil | S4, S11 | manuell |
| `PartialTextStyle`   | Typ       | ersetzt | `TextStyle` ohne Ausrichtung, `Title.alignment`     | S4      | Tabelle |
| `TextFace`           | Typ       | ersetzt | `FontFace` (ein Wert)                               | S11     | manuell |
| `FONT_WEIGHT_VALUES` | Konstante | ersetzt | `FONT_FACES` (Gewicht und kursiv je `FontFace`)     | S11     | manuell |
| `getTextFaceCss`     | Funktion  | bleibt  | liest `fontFace` über `FONT_FACES`                  | S11     | manuell |
| `getTextStyleCss`    | Funktion  | bleibt  |                                                     |         | manuell |

**`timeGrain.test.ts`** – **bleibt**<br>Ziel: `shared/blocks/timeGrain.test.ts`

**`timeGrain.ts`** – **bleibt**<br>Ziel: `shared/blocks/timeGrain.ts`

| Symbol         | Art      | Urteil | Ziel | Stück | Quelle  |
| -------------- | -------- | ------ | ---- | ----- | ------- |
| `toIsoDate`    | Funktion | bleibt |      |       | manuell |
| `addTimeGrain` | Funktion | bleibt |      |       | manuell |
| `getPeriodEnd` | Funktion | bleibt |      |       | manuell |

**`title.ts`** – **bleibt** → mit `alignment` (S4)<br>Ziel: `shared/blocks/title.ts`

| Symbol        | Art      | Urteil | Ziel                       | Stück   | Quelle  |
| ------------- | -------- | ------ | -------------------------- | ------- | ------- |
| `Title`       | Typ      | bleibt | mit `alignment` und `wrap` | S4, S11 | manuell |
| `toTitleText` | Funktion | bleibt |                            |         | manuell |

**`useDraftValue.ts`** – **bleibt**<br>Ziel: `shared/ui/primitives/useDraftValue.ts`

| Symbol          | Art  | Urteil | Ziel | Stück | Quelle  |
| --------------- | ---- | ------ | ---- | ----- | ------- |
| `useDraftValue` | Hook | bleibt |      |       | manuell |

**`useIsFormatKeyHeld.ts`** – **entfällt** → Format-Klick (S6)<br>Ziel: keine eigene Datei

| Symbol               | Art  | Urteil   | Ziel     | Stück | Quelle  |
| -------------------- | ---- | -------- | -------- | ----- | ------- |
| `useIsFormatKeyHeld` | Hook | entfällt | entfällt | S6    | Tabelle |

**`useQuery.ts`** – **bleibt**<br>Ziel: `shared/api/useQuery.ts`

| Symbol         | Art         | Urteil | Ziel                                               | Stück | Quelle  |
| -------------- | ----------- | ------ | -------------------------------------------------- | ----- | ------- |
| `QueryOptions` | Typ, intern | bleibt | Grundlage von `useChartResult` und `useCardResult` |       | manuell |
| `QueryState`   | Typ, intern | bleibt | Grundlage von `useChartResult` und `useCardResult` |       | manuell |
| `Query`        | Typ         | bleibt | Grundlage von `useChartResult` und `useCardResult` |       | manuell |
| `useQuery`     | Hook        | bleibt | Grundlage von `useChartResult` und `useCardResult` |       | manuell |

## `shared/api/`

**`client.ts`** – **bleibt**<br>Ziel: `shared/api/client.ts`

| Symbol           | Art         | Urteil | Ziel | Stück | Quelle  |
| ---------------- | ----------- | ------ | ---- | ----- | ------- |
| `RequestOptions` | Typ, intern | bleibt |      |       | manuell |
| `get`            | Funktion    | bleibt |      |       | manuell |
| `post`           | Funktion    | bleibt |      |       | manuell |
| `postJson`       | Funktion    | bleibt |      |       | manuell |

**`schema.ts`** – **bleibt** → wird aus dem Backend erzeugt; die Namen ziehen mit dem Backend mit (S9)<br>Ziel: `shared/api/schema.ts`

| Symbol                          | Art | Urteil    | Ziel                                | Stück | Quelle  |
| ------------------------------- | --- | --------- | ----------------------------------- | ----- | ------- |
| `paths`                         | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `webhooks`                      | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `components`                    | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `AiChartContext`                | Typ | umbenannt | `AiVisualContext` (im Backend)      | S9    | manuell |
| `AiChartRule`                   | Typ | umbenannt | `AiTypeRule` (im Backend)           | S9    | manuell |
| `AiCommandRequest`              | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `AiCommandResult`               | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `AiEncodingRule`                | Typ | geht auf  | in `AiTypeRule` (Feld-Slots je Typ) | S9    | manuell |
| `BodyCreateDatasetDatasetsPost` | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `CardQueryRequest`              | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `CardQueryResult`               | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `ChartEncoding`                 | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `ChartLimit`                    | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `ChartQueryPoint`               | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `ChartQueryRequest`             | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `ChartQueryResult`              | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `ChartSort`                     | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `ChartType`                     | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `DatasetProfile`                | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `DatasetSummary`                | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `DateRangeFilter`               | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `DimensionStatistics`           | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `Field`                         | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `FieldProfile`                  | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `FieldValues`                   | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `GroupAggregation`              | Typ | umbenannt | `Aggregation` (im Backend)          | S1    | manuell |
| `HttpValidationError`           | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `MeasureStatistics`             | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `PhysicalType`                  | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `PointsQueryRequest`            | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `PointsQueryResult`             | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `RangeFilter`                   | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `SemanticRole`                  | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `SortDirection`                 | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `TableQueryRequest`             | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `TableQueryResult`              | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `TableSort`                     | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `TemporalStatistics`            | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `TimeGrain`                     | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `ValidationError`               | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `ValueCount`                    | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `ValuesFilter`                  | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `$defs`                         | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |
| `operations`                    | Typ | bleibt    | erzeugt aus dem Backend             |       | manuell |

## `shared/format/`

**`capitalize.ts`** – **entfällt** → keine Nutzer mehr (Titel kommen aus den Formen); `knip` prüft (S11)<br>Ziel: keine eigene Datei (keine Nutzer mehr (Titel kommen aus den Formen); `knip` prüft)

| Symbol       | Art      | Urteil   | Ziel              | Stück | Quelle  |
| ------------ | -------- | -------- | ----------------- | ----- | ------- |
| `capitalize` | Funktion | entfällt | keine Nutzer mehr | S11   | manuell |

**`formatDate.test.ts`** – **bleibt**<br>Ziel: `shared/format/formatDate.test.ts`

**`formatDate.ts`** – **bleibt** → `DateFormat` ist `DatePreset | null` (S4)<br>Ziel: `shared/format/formatDate.ts`

| Symbol                | Art         | Urteil   | Ziel                                                             | Stück | Quelle  |
| --------------------- | ----------- | -------- | ---------------------------------------------------------------- | ----- | ------- |
| `DateFormatter`       | Typ         | bleibt   |                                                                  | S4    | manuell |
| `PresetFormat`        | Typ, intern | bleibt   |                                                                  | S4    | manuell |
| `parseDateValue`      | Funktion    | zieht um | nach `shared/blocks/timeGrain.ts`; `blocks` liegt unter `format` | S4    | manuell |
| `resolveDatePreset`   | Funktion    | bleibt   |                                                                  | S4    | manuell |
| `createDateFormatter` | Funktion    | bleibt   |                                                                  | S4    | manuell |
| `formatDate`          | Funktion    | bleibt   |                                                                  | S4    | manuell |

**`formatNumber.ts`** – **bleibt** → `NumberFormat.type` mit `null` (S4)<br>Ziel: `shared/format/formatNumber.ts`

| Symbol                  | Art      | Urteil | Ziel | Stück | Quelle  |
| ----------------------- | -------- | ------ | ---- | ----- | ------- |
| `NumberFormatter`       | Typ      | bleibt |      | S4    | manuell |
| `formatCompactNumber`   | Funktion | bleibt |      | S4    | manuell |
| `formatNumber`          | Funktion | bleibt |      | S4    | manuell |
| `formatPercent`         | Funktion | bleibt |      | S4    | manuell |
| `createNumberFormatter` | Funktion | bleibt |      | S4    | manuell |
| `resolveNumberFormat`   | Funktion | bleibt |      | S4    | manuell |

**`valueFormats.ts`** – **aufgeteilt** → `numberFormat.ts`, `dateFormat.ts`; Datei in Schritt 4 (ein Baustein je Datei) (S4)<br>Ziel: `shared/blocks/numberFormat.ts`, `shared/blocks/dateFormat.ts`, `shared/blocks/timeGrain.ts`

| Symbol                  | Art       | Urteil    | Ziel                                                      | Stück   | Quelle  |
| ----------------------- | --------- | --------- | --------------------------------------------------------- | ------- | ------- |
| `CurrencyCode`          | Typ       | bleibt    | ist selbst ein Wert von `NumberFormat.type`               | S11     | manuell |
| `DateFormat`            | Typ       | bleibt    | `DatePreset \| null`                                      | S4      | manuell |
| `DatePreset`            | Typ       | bleibt    |                                                           |         | manuell |
| `NumberFormat`          | Typ       | bleibt    | `type` statt `style`; Währung als `type`, kein `currency` | S4, S11 | manuell |
| `NumberStyle`           | Typ       | umbenannt | `NumberFormatType` (Schlüssel heißt `type`)               | S4, S11 | manuell |
| `ValueFormat`           | Typ       | ersetzt   | `NumberFormat.type` mit `null`                            | S4      | Tabelle |
| `DATE_PRESETS_BY_GRAIN` | Konstante | bleibt    |                                                           |         | manuell |
| `DEFAULT_DATE_FORMAT`   | Konstante | entfällt  | Standard ist `null`                                       | S4      | manuell |
| `DEFAULT_NUMBER_FORMAT` | Konstante | bleibt    | `type: null`                                              | S4      | manuell |
| `CURRENCY_OPTIONS`      | Konstante | bleibt    | Untermenü „Currency“ der Format-Auswahl                   | S11     | manuell |
| `TIME_GRAIN_OPTIONS`    | Konstante | bleibt    | Optionen von `TIME_GRAIN_CONTROL_FORM`                    | S9, S11 | manuell |

## `shared/ui/`

**`EditableText.css`** – **zieht um** → nach `primitives/` (S11); ab Slice 13 eigene Fassung, die alte liegt bis Slice 17 als Kopie in `legacy/`<br>Ziel: `shared/ui/primitives/EditableText.css`

**`EditableText.tsx`** – **zieht um** → nach `primitives/`: Titel und Name mit einem Klick bearbeiten (S11); ab Slice 13 eigene Fassung, die alte mit Doppelklick liegt bis Slice 17 als Kopie in `legacy/`<br>Ziel: `shared/ui/primitives/EditableText.tsx`

| Symbol              | Art         | Urteil | Ziel | Stück | Quelle  |
| ------------------- | ----------- | ------ | ---- | ----- | ------- |
| `EditableTextProps` | Typ, intern | bleibt |      |       | manuell |
| `EditableText`      | Komponente  | bleibt |      |       | manuell |

## `shared/ui/containers/`

**`Editor.css`** – **entfällt** → Rahmen gehört zu `Popover` (S11)<br>Ziel: keine eigene Datei

**`Editor.tsx`** – **entfällt** → Rahmen gehört zu `Popover` (S11)<br>Ziel: keine eigene Datei (`Popover`, Variante `details`)

| Symbol        | Art         | Urteil   | Ziel                       | Stück | Quelle  |
| ------------- | ----------- | -------- | -------------------------- | ----- | ------- |
| `EditorProps` | Typ, intern | entfällt | Rahmen gehört zu `Popover` | S11   | manuell |
| `Editor`      | Komponente  | entfällt | Rahmen gehört zu `Popover` | S11   | manuell |

**`EffectEditor.tsx`** – **ersetzt** → `MARK_EFFECT_GROUP_FORM`, `SURFACE_SHADOW_GROUP_FORM`, `SHADOW_GROUP_FORM` (Daten) (S10, S11)<br>Ziel: keine eigene Datei (Formen in `shared/blocks/markEffect.ts` und `shared/blocks/surfaceShadow.ts`)

| Symbol              | Art               | Urteil   | Ziel                                           | Stück | Quelle  |
| ------------------- | ----------------- | -------- | ---------------------------------------------- | ----- | ------- |
| `EffectEditorProps` | Typ, intern       | entfällt | Popover zeichnet die `GroupForm` des Schattens | S11   | manuell |
| `MIN_NOISE_SIZE`    | Konstante, intern | zieht um | als Grenzen in die `GroupForm`                 | S11   | manuell |
| `MAX_NOISE_SIZE`    | Konstante, intern | zieht um | als Grenzen in die `GroupForm`                 | S11   | manuell |
| `MAX_SHADOW_OFFSET` | Konstante, intern | zieht um | als Grenzen in die `GroupForm`                 | S11   | manuell |
| `EffectEditor`      | Komponente        | entfällt | Popover zeichnet die `GroupForm` des Schattens | S11   | manuell |

**`FormatPanel.css`** – **ersetzt** → CSS von `Tabs`, `Section` und `Group` (S11)<br>Ziel: keine eigene Datei (CSS von `shared/ui/primitives/Tabs`, `shared/ui/form/Section` und `shared/ui/form/Group`)

**`FormatPanel.tsx`** – **ersetzt** → `InspectorPanel` (editor/) und `VisualFormat` mit seinen Sections (S5, S11)<br>Ziel: keine eigene Datei (`editor/InspectorPanel.tsx` und `visuals/VisualFormat.tsx`)

| Symbol                | Art         | Urteil   | Ziel                                    | Stück   | Quelle  |
| --------------------- | ----------- | -------- | --------------------------------------- | ------- | ------- |
| `FormatElementOption` | Typ         | entfällt | Teile als Icon-Reihe statt Auswahlliste | S5, S11 | manuell |
| `FormatElementSelect` | Typ, intern | entfällt | Teile als Icon-Reihe statt Auswahlliste | S5, S11 | manuell |
| `FormatPanelProps`    | Typ, intern | entfällt | Teile als Icon-Reihe statt Auswahlliste | S5, S11 | manuell |
| `FormatPanel`         | Komponente  | entfällt | Teile als Icon-Reihe statt Auswahlliste | S5, S11 | manuell |

**`PaintEditor.css`** – **geht auf** → in das CSS von `PaintControl` (S11)<br>Ziel: `shared/ui/controls/PaintControl.css`

**`PaintEditor.tsx`** – **geht auf** → in `PaintControl` (Popover: Art, dann Farbe oder Stopps und Winkel) (S11)<br>Ziel: `shared/ui/controls/PaintControl.tsx`

| Symbol                | Art               | Urteil   | Ziel                       | Stück | Quelle  |
| --------------------- | ----------------- | -------- | -------------------------- | ----- | ------- |
| `PaintEditorProps`    | Typ, intern       | entfällt | Popover von `PaintControl` | S11   | manuell |
| `MAX_GRADIENT_ANGLE`  | Konstante, intern | zieht um | nach `PaintControl`        | S11   | manuell |
| `RADIAL_CENTER_RANGE` | Konstante, intern | zieht um | nach `PaintControl`        | S11   | manuell |
| `MAX_RADIAL_RADIUS`   | Konstante, intern | zieht um | nach `PaintControl`        | S11   | manuell |
| `PaintEditor`         | Komponente        | entfällt | Popover von `PaintControl` | S11   | manuell |

**`Panel.css`** – **zieht um** → nach `display/` (S11)<br>Ziel: `shared/ui/display/Panel.css`

**`Panel.tsx`** – **zieht um** → nach `display/`: Rahmen von `NavigatorPanel` und `InspectorPanel` (S9, S11)<br>Ziel: `shared/ui/display/Panel.tsx`

| Symbol       | Art         | Urteil | Ziel | Stück | Quelle  |
| ------------ | ----------- | ------ | ---- | ----- | ------- |
| `PanelSide`  | Typ, intern | bleibt |      | S9    | manuell |
| `PanelProps` | Typ, intern | bleibt |      | S9    | manuell |
| `Panel`      | Komponente  | bleibt |      | S9    | manuell |

## `shared/ui/controls/`

**`CheckList.css`** – **bleibt**<br>Ziel: `datasets/table/CheckList.css`

**`CheckList.tsx`** – **bleibt** → Filter der Datentabelle<br>Ziel: `datasets/table/CheckList.tsx`

| Symbol            | Art         | Urteil | Ziel | Stück | Quelle  |
| ----------------- | ----------- | ------ | ---- | ----- | ------- |
| `CheckListOption` | Typ         | bleibt |      |       | manuell |
| `CheckListSearch` | Typ, intern | bleibt |      |       | manuell |
| `CheckListProps`  | Typ, intern | bleibt |      |       | manuell |
| `CheckList`       | Komponente  | bleibt |      |       | manuell |

**`Control.css`** – **bleibt** → gemeinsamer Rahmen aller Controls<br>Ziel: `shared/ui/form/Control.css`

**`DetailsControl.tsx`** – **entfällt** → der Auslöser steckt in den Controls mit Popover (`ColorControl`, `PaintControl`, `ListControl`) (S11)<br>Ziel: keine eigene Datei

| Symbol                | Art         | Urteil   | Ziel                                 | Stück | Quelle  |
| --------------------- | ----------- | -------- | ------------------------------------ | ----- | ------- |
| `DetailsControlProps` | Typ, intern | entfällt | Auslöser in den Controls mit Popover | S11   | manuell |
| `DetailsControl`      | Komponente  | entfällt | Auslöser in den Controls mit Popover | S11   | manuell |

**`GradientBarControl.css`** – **umbenannt** → `StopsControl.css` (S11)<br>Ziel: `shared/ui/controls/StopsControl.css`

**`GradientBarControl.tsx`** – **umbenannt** → `StopsControl.tsx` (`kind: 'stops'`) (S11)<br>Ziel: `shared/ui/controls/StopsControl.tsx`

| Symbol                    | Art         | Urteil    | Ziel                | Stück | Quelle  |
| ------------------------- | ----------- | --------- | ------------------- | ----- | ------- |
| `GradientBarControlProps` | Typ, intern | umbenannt | `StopsControlProps` | S11   | manuell |
| `GradientBarControl`      | Komponente  | umbenannt | `StopsControl`      | S11   | manuell |

**`NumberControl.css`** – **bleibt**<br>Ziel: `shared/ui/controls/NumberControl.css`

**`NumberControl.tsx`** – **bleibt** → `kind: 'number'` (S11)<br>Ziel: `shared/ui/controls/NumberControl.tsx`

| Symbol               | Art         | Urteil | Ziel             | Stück | Quelle  |
| -------------------- | ----------- | ------ | ---------------- | ----- | ------- |
| `NumberControlProps` | Typ, intern | bleibt | `kind: 'number'` | S11   | manuell |
| `NumberControl`      | Komponente  | bleibt | `kind: 'number'` | S11   | manuell |

**`PaintControl.tsx`** – **bleibt** → `kind: 'paint'`; Popover aus `PaintEditor` (S11)<br>Ziel: `shared/ui/controls/PaintControl.tsx`

| Symbol              | Art         | Urteil | Ziel            | Stück | Quelle  |
| ------------------- | ----------- | ------ | --------------- | ----- | ------- |
| `PaintControlProps` | Typ, intern | bleibt | `kind: 'paint'` | S11   | manuell |
| `PaintControl`      | Komponente  | bleibt | `kind: 'paint'` | S11   | manuell |

**`RangeControl.css`** – **bleibt**<br>Ziel: `datasets/table/RangeControl.css`

**`RangeControl.tsx`** – **bleibt** → Bereich von bis im Filter der Datentabelle<br>Ziel: `datasets/table/RangeControl.tsx`

| Symbol              | Art         | Urteil | Ziel | Stück | Quelle  |
| ------------------- | ----------- | ------ | ---- | ----- | ------- |
| `RangeControlProps` | Typ, intern | bleibt |      |       | manuell |
| `RangeControlStyle` | Typ, intern | bleibt |      |       | manuell |
| `RangeControl`      | Komponente  | bleibt |      |       | manuell |

**`SegmentedControl.css`** – **bleibt**<br>Ziel: `shared/ui/controls/SegmentedControl.css`

**`SegmentedControl.tsx`** – **bleibt** → `kind: 'segmented'` (S11)<br>Ziel: `shared/ui/controls/SegmentedControl.tsx`

| Symbol                  | Art         | Urteil | Ziel                | Stück | Quelle  |
| ----------------------- | ----------- | ------ | ------------------- | ----- | ------- |
| `SegmentedControlProps` | Typ, intern | bleibt | `kind: 'segmented'` | S11   | manuell |
| `SegmentedControlStyle` | Typ, intern | bleibt | `kind: 'segmented'` | S11   | manuell |
| `SegmentedControl`      | Komponente  | bleibt | `kind: 'segmented'` | S11   | manuell |

**`SelectControl.css`** – **entfällt** → `SelectButton.css` und `SelectMenu.css` genügen<br>Ziel: keine eigene Datei

**`SelectControl.tsx`** – **bleibt** → `kind: 'select'`, auch ganze Bausteine als Wert (S11)<br>Ziel: `shared/ui/controls/SelectControl.tsx`

| Symbol                 | Art         | Urteil   | Ziel                                   | Stück | Quelle  |
| ---------------------- | ----------- | -------- | -------------------------------------- | ----- | ------- |
| `SelectControlVariant` | Typ, intern | entfällt | eine Form, ohne Variante               | S11   | manuell |
| `SelectControlProps`   | Typ, intern | entfällt | `ControlProps` mit `SelectControlForm` | S11   | manuell |
| `SelectControl`        | Komponente  | bleibt   | `kind: 'select'`                       | S11   | manuell |

**`VisibilityControl.tsx`** – **bleibt** → das Auge einer Section (in der Reihe der Teile) und einer Group (im Kopf) (S5)<br>Ziel: `shared/ui/form/VisibilityControl.tsx`

| Symbol                   | Art         | Urteil | Ziel           | Stück | Quelle  |
| ------------------------ | ----------- | ------ | -------------- | ----- | ------- |
| `VisibilityControlProps` | Typ, intern | bleibt | Auge aus `eye` | S11   | manuell |
| `VisibilityControl`      | Komponente  | bleibt | Auge aus `eye` | S11   | manuell |

**`colorPresets.ts`** – **bleibt** → Vorgaben in `ColorControl` (S10)<br>Ziel: `shared/ui/controls/colorPresets.ts`

| Symbol               | Art       | Urteil   | Ziel                                                                  | Stück | Quelle  |
| -------------------- | --------- | -------- | --------------------------------------------------------------------- | ----- | ------- |
| `ColorPreset`        | Typ       | bleibt   |                                                                       | S10   | manuell |
| `SharedColorPresets` | Konstante | geht auf | `FormProvider`: Controls und Farbvorgaben, im `InspectorPanel` (10.6) | S9    | manuell |
| `DATA_COLOR_PRESET`  | Konstante | entfällt | Auto im `ColorPicker`                                                 | S10   | manuell |
| `joinColorPresets`   | Funktion  | entfällt | Auto im `ColorPicker`                                                 | S10   | manuell |

**`numberUnits.test.ts`** – **bleibt**<br>Ziel: `shared/ui/controls/numberUnits.test.ts`

**`numberUnits.tsx`** – **bleibt**<br>Ziel: `shared/ui/controls/numberUnits.tsx`

| Symbol           | Art         | Urteil | Ziel | Stück | Quelle  |
| ---------------- | ----------- | ------ | ---- | ----- | ------- |
| `NumberUnit`     | Typ         | bleibt |      |       | manuell |
| `NumberUnitSpec` | Typ, intern | bleibt |      |       | manuell |
| `ShownNumber`    | Typ, intern | bleibt |      |       | manuell |
| `NUMBER_UNITS`   | Konstante   | bleibt |      |       | manuell |
| `getShownNumber` | Funktion    | bleibt |      |       | manuell |
| `toStoredNumber` | Funktion    | bleibt |      |       | manuell |

**`rangeSteps.test.ts`** – **bleibt**<br>Ziel: `datasets/table/rangeSteps.test.ts`

**`rangeSteps.ts`** – **bleibt**<br>Ziel: `datasets/table/rangeSteps.ts`

| Symbol          | Art      | Urteil | Ziel | Stück | Quelle  |
| --------------- | -------- | ------ | ---- | ----- | ------- |
| `toStepIndices` | Funktion | bleibt |      |       | manuell |
| `toStepRange`   | Funktion | bleibt |      |       | manuell |

**`useScrub.test.ts`** – **bleibt**<br>Ziel: `shared/ui/controls/useScrub.test.ts`

**`useScrub.ts`** – **bleibt**<br>Ziel: `shared/ui/controls/useScrub.ts`

| Symbol          | Art         | Urteil | Ziel | Stück | Quelle  |
| --------------- | ----------- | ------ | ---- | ----- | ------- |
| `ScrubOptions`  | Typ, intern | bleibt |      |       | manuell |
| `DragState`     | Typ, intern | bleibt |      |       | manuell |
| `getScrubValue` | Funktion    | bleibt |      |       | manuell |
| `useScrub`      | Hook        | bleibt |      |       | manuell |

## `shared/ui/display/`

**`EmptyState.css`** – **bleibt**<br>Ziel: `shared/ui/display/EmptyState.css`

**`EmptyState.tsx`** – **bleibt**<br>Ziel: `shared/ui/display/EmptyState.tsx`

| Symbol                  | Art         | Urteil | Ziel | Stück | Quelle  |
| ----------------------- | ----------- | ------ | ---- | ----- | ------- |
| `EmptyStateIconVariant` | Typ, intern | bleibt |      |       | manuell |
| `EmptyStateSize`        | Typ, intern | bleibt |      |       | manuell |
| `EmptyStateTone`        | Typ, intern | bleibt |      |       | manuell |
| `EmptyStateProps`       | Typ         | bleibt |      |       | manuell |
| `EmptyState`            | Komponente  | bleibt |      |       | manuell |

**`IconBadge.css`** – **bleibt**<br>Ziel: `shared/ui/display/IconBadge.css`

**`IconBadge.tsx`** – **bleibt**<br>Ziel: `shared/ui/display/IconBadge.tsx`

| Symbol           | Art         | Urteil | Ziel | Stück | Quelle  |
| ---------------- | ----------- | ------ | ---- | ----- | ------- |
| `IconBadgeProps` | Typ, intern | bleibt |      |       | manuell |
| `IconBadge`      | Komponente  | bleibt |      |       | manuell |

**`MiniHistogram.css`** – **zieht um** → nach `datasets/` (S11)<br>Ziel: `datasets/MiniHistogram.css`

**`MiniHistogram.tsx`** – **zieht um** → nach `datasets/` (nur dort genutzt; das Datasets-Stück entscheidet) (S11)<br>Ziel: `datasets/MiniHistogram.tsx`

| Symbol               | Art         | Urteil | Ziel | Stück | Quelle  |
| -------------------- | ----------- | ------ | ---- | ----- | ------- |
| `HistogramBar`       | Typ         | bleibt |      |       | manuell |
| `MiniHistogramProps` | Typ, intern | bleibt |      |       | manuell |
| `MiniHistogram`      | Komponente  | bleibt |      |       | manuell |

**`OptionLabel.css`** – **bleibt**<br>Ziel: `shared/ui/display/OptionLabel.css`

**`OptionLabel.tsx`** – **bleibt**<br>Ziel: `shared/ui/display/OptionLabel.tsx`

| Symbol             | Art         | Urteil | Ziel | Stück | Quelle  |
| ------------------ | ----------- | ------ | ---- | ----- | ------- |
| `OptionLabelProps` | Typ, intern | bleibt |      |       | manuell |
| `OptionLabel`      | Komponente  | bleibt |      |       | manuell |

**`Surface.css`** – **bleibt**<br>Ziel: `shared/ui/display/Surface.css`

**`SurfaceBorder.tsx`** – **bleibt** → die eine Zeichnung jeder Fläche (S10)<br>Ziel: `shared/ui/display/SurfaceBorder.tsx`

| Symbol               | Art         | Urteil | Ziel | Stück | Quelle  |
| -------------------- | ----------- | ------ | ---- | ----- | ------- |
| `SurfaceBorderProps` | Typ, intern | bleibt |      |       | manuell |
| `SurfaceBorderStyle` | Typ, intern | bleibt |      |       | manuell |
| `SurfaceBorder`      | Komponente  | bleibt |      |       | manuell |

**`SurfaceLayers.tsx`** – **bleibt** → die eine Zeichnung jeder Fläche (S10)<br>Ziel: `shared/ui/display/SurfaceLayers.tsx`

| Symbol               | Art         | Urteil | Ziel | Stück | Quelle  |
| -------------------- | ----------- | ------ | ---- | ----- | ------- |
| `SurfaceLayersProps` | Typ, intern | bleibt |      |       | manuell |
| `SurfaceLayers`      | Komponente  | bleibt |      |       | manuell |

## `shared/ui/groups/`

**`BackgroundGroup.tsx`** – **ersetzt** → `PAGE_BACKGROUND`: `kind: 'list'` mit `Paint`-Einträgen (Daten) (S11)<br>Ziel: keine eigene Datei (`background` in `dashboard/page.ts`)

| Symbol                 | Art         | Urteil   | Ziel                                                    | Stück | Quelle  |
| ---------------------- | ----------- | -------- | ------------------------------------------------------- | ----- | ------- |
| `BackgroundGroupProps` | Typ, intern | entfällt | mit der Komponente                                      | S11   | manuell |
| `BackgroundGroup`      | Komponente  | ersetzt  | `PAGE_BACKGROUND`: `kind: 'list'` mit `Paint`-Einträgen | S11   | manuell |

**`BorderGroup.tsx`** – **ersetzt** → `STROKE_GROUP_FORM` am Schlüssel `border` (Daten) (S11)<br>Ziel: keine eigene Datei (`STROKE_GROUP_FORM` in `shared/blocks/stroke.ts`)

| Symbol             | Art         | Urteil   | Ziel                                      | Stück | Quelle  |
| ------------------ | ----------- | -------- | ----------------------------------------- | ----- | ------- |
| `BorderGroupProps` | Typ, intern | entfällt | mit der Komponente                        | S11   | manuell |
| `BorderGroup`      | Komponente  | ersetzt  | `STROKE_GROUP_FORM` am Schlüssel `border` | S11   | manuell |

**`ColorGroup.css`** – **geht auf** → in das CSS von `ColorPicker` (S11)<br>Ziel: `shared/ui/controls/ColorPicker.css`

**`ColorGroup.tsx`** – **geht auf** → in `ColorPicker` (Vorgaben, Farbwähler; der Hex-Wert steht im Feld von `ColorControl`) (S11)<br>Ziel: `shared/ui/controls/ColorPicker.tsx`

| Symbol            | Art         | Urteil   | Ziel               | Stück | Quelle  |
| ----------------- | ----------- | -------- | ------------------ | ----- | ------- |
| `ColorGroupProps` | Typ, intern | entfällt | mit der Komponente | S11   | manuell |
| `ColorGroup`      | Komponente  | ersetzt  | `ColorPicker`      | S11   | manuell |

**`EffectsGroup.tsx`** – **ersetzt** → `shadows`: `kind: 'list'` mit `SURFACE_SHADOW_GROUP_FORM` (Daten) (S11)<br>Ziel: keine eigene Datei (`shadows` in `shared/blocks/surface.ts`)

| Symbol              | Art         | Urteil   | Ziel                                                      | Stück | Quelle  |
| ------------------- | ----------- | -------- | --------------------------------------------------------- | ----- | ------- |
| `EffectsGroupProps` | Typ, intern | entfällt | mit der Komponente                                        | S11   | manuell |
| `EffectsGroup`      | Komponente  | ersetzt  | `shadows`: `kind: 'list'` mit `SURFACE_SHADOW_GROUP_FORM` | S11   | manuell |

**`GradientStopsGroup.tsx`** – **geht auf** → in `StopsControl`: Balken, darunter der gewählte Stopp (S11)<br>Ziel: keine eigene Datei (in `shared/ui/controls/StopsControl.tsx`)

| Symbol                    | Art         | Urteil   | Ziel               | Stück | Quelle  |
| ------------------------- | ----------- | -------- | ------------------ | ----- | ------- |
| `GradientStopsGroupProps` | Typ, intern | entfällt | mit der Komponente | S11   | manuell |
| `GradientStopsGroup`      | Komponente  | ersetzt  | `StopsControl`     | S11   | manuell |

**`Group.css`** – **zieht um** → nach `form/` (S11)<br>Ziel: `shared/ui/form/Group.css`

**`Group.tsx`** – **zieht um** → nach `form/`: zeichnet nur eine `GroupForm`, ohne `children`, `collapsible`, `icon` (S11)<br>Ziel: `shared/ui/form/Group.tsx`

| Symbol             | Art         | Urteil    | Ziel                                                              | Stück    | Quelle  |
| ------------------ | ----------- | --------- | ----------------------------------------------------------------- | -------- | ------- |
| `FormatVisibility` | Typ         | entfällt  | `eye` in der Form                                                 | S5, S11  | manuell |
| `GroupProps`       | Typ, intern | bleibt    | `form` mit Wert und `onChange`; kein `children`                   | S11      | manuell |
| `GroupHeadProps`   | Typ         | umbenannt | `FormHeadProps`: Kopf einer Group                                 | S11      | manuell |
| `Group`            | Komponente  | bleibt    | zeichnet eine `GroupForm`: Kopf (Titel, Auge, Auto/eigen), Zeilen | S10, S11 | manuell |

**`LayoutGroup.tsx`** – **ersetzt** → Group „Layout“ je Section: Eintrag ohne `key` mit `position`, `anchor`, `size`, `spacing` (Daten) (S11)<br>Ziel: keine eigene Datei (Group „Layout“ je Section (Eintrag ohne `key`))

| Symbol             | Art         | Urteil   | Ziel                                                                                      | Stück | Quelle  |
| ------------------ | ----------- | -------- | ----------------------------------------------------------------------------------------- | ----- | ------- |
| `LayoutGroupProps` | Typ, intern | entfällt | mit der Komponente                                                                        | S11   | manuell |
| `LayoutGroup`      | Komponente  | ersetzt  | Group „Layout“ je Section: Eintrag ohne `key` mit `position`, `anchor`, `size`, `spacing` | S11   | manuell |

**`NumberFormatGroup.tsx`** – **ersetzt** → `NUMBER_FORMAT_GROUP_FORM` (Daten) (S11)<br>Ziel: keine eigene Datei (`NUMBER_FORMAT_GROUP_FORM` in `shared/blocks/numberFormat.ts`)

| Symbol                   | Art         | Urteil   | Ziel                       | Stück | Quelle  |
| ------------------------ | ----------- | -------- | -------------------------- | ----- | ------- |
| `FormatChoice`           | Typ, intern | entfällt | mit der Komponente         | S11   | manuell |
| `Notation`               | Typ, intern | entfällt | mit der Komponente         | S11   | manuell |
| `DateChoice`             | Typ, intern | entfällt | mit der Komponente         | S11   | manuell |
| `NumberFormatGroupProps` | Typ, intern | entfällt | mit der Komponente         | S11   | manuell |
| `NumberFormatGroup`      | Komponente  | ersetzt  | `NUMBER_FORMAT_GROUP_FORM` | S11   | manuell |

**`PositionGroup.css`** – **zieht um** → CSS von `AnchorControl` (S11)<br>Ziel: `shared/ui/controls/AnchorControl.css`

**`PositionGroup.tsx`** – **ersetzt** → `AnchorControl` in der Group „Layout“ (Daten) (S11)<br>Ziel: `shared/ui/controls/AnchorControl.tsx`

| Symbol               | Art         | Urteil   | Ziel                                  | Stück | Quelle  |
| -------------------- | ----------- | -------- | ------------------------------------- | ----- | ------- |
| `PointKey`           | Typ, intern | entfällt | mit der Komponente                    | S11   | manuell |
| `PositionSide`       | Typ, intern | entfällt | mit der Komponente                    | S11   | manuell |
| `PositionGroupProps` | Typ, intern | entfällt | mit der Komponente                    | S11   | manuell |
| `PositionGroup`      | Komponente  | ersetzt  | `AnchorControl` in der Group „Layout“ | S11   | manuell |

**`ShapeGroup.tsx`** – **ersetzt** → `SHAPE_GROUP_FORM` (ein Regler) (Daten) (S11)<br>Ziel: keine eigene Datei (`SHAPE_GROUP_FORM` in `shared/blocks/shape.ts`)

| Symbol            | Art         | Urteil   | Ziel                            | Stück | Quelle  |
| ----------------- | ----------- | -------- | ------------------------------- | ----- | ------- |
| `ShapeGroupProps` | Typ, intern | entfällt | mit der Komponente              | S11   | manuell |
| `ShapeGroup`      | Komponente  | ersetzt  | `SHAPE_GROUP_FORM` (ein Regler) | S11   | manuell |

**`StrokeGroup.css`** – **zieht um** → Vorschau der Strichart als Option von `SegmentedControl` (S11)<br>Ziel: `shared/ui/controls/SegmentedControl.css`

**`StrokeGroup.tsx`** – **ersetzt** → `STROKE_GROUP_FORM` (Daten) (S11)<br>Ziel: keine eigene Datei (`STROKE_GROUP_FORM` in `shared/blocks/stroke.ts`)

| Symbol             | Art               | Urteil   | Ziel                                              | Stück | Quelle  |
| ------------------ | ----------------- | -------- | ------------------------------------------------- | ----- | ------- |
| `StrokeGroupProps` | Typ, intern       | entfällt | mit der Komponente                                | S11   | manuell |
| `lineStyleOptions` | Konstante, intern | zieht um | `LINE_STYLE_OPTIONS` in `shared/blocks/stroke.ts` | S11   | manuell |
| `StrokeGroup`      | Komponente        | ersetzt  | `STROKE_GROUP_FORM`                               | S11   | manuell |

**`TextStyleGroup.tsx`** – **ersetzt** → `TEXT_STYLE_GROUP_FORM` (Daten) (S11)<br>Ziel: keine eigene Datei (`TEXT_STYLE_GROUP_FORM` in `shared/blocks/textStyle.ts`)

| Symbol                | Art         | Urteil   | Ziel                    | Stück | Quelle  |
| --------------------- | ----------- | -------- | ----------------------- | ----- | ------- |
| `TextStyleGroupProps` | Typ, intern | entfällt | mit der Komponente      | S11   | manuell |
| `TextStyleGroup`      | Komponente  | ersetzt  | `TEXT_STYLE_GROUP_FORM` | S11   | manuell |

**`TitleGroup.tsx`** – **ersetzt** → `TITLE_SECTION_FORM` (visuals/) (Daten) (S11)<br>Ziel: keine eigene Datei (`TITLE_GROUP_FORM` in `shared/blocks/title.ts`, `TITLE_SECTION_FORM` in `visuals/titleSection.ts`)

| Symbol            | Art         | Urteil   | Ziel                            | Stück | Quelle  |
| ----------------- | ----------- | -------- | ------------------------------- | ----- | ------- |
| `TitleParts`      | Typ, intern | entfällt | mit der Komponente              | S11   | manuell |
| `TitleGroupProps` | Typ, intern | entfällt | mit der Komponente              | S11   | manuell |
| `TitleGroup`      | Komponente  | ersetzt  | `TITLE_SECTION_FORM` (visuals/) | S11   | manuell |

**`alignmentOptions.ts`** – **zieht um** → nach `shared/blocks/alignment.ts`, neben `Alignment` (S11)<br>Ziel: `shared/blocks/alignment.ts`

| Symbol              | Art       | Urteil   | Ziel                              | Stück | Quelle  |
| ------------------- | --------- | -------- | --------------------------------- | ----- | ------- |
| `ALIGNMENT_OPTIONS` | Konstante | zieht um | nach `shared/blocks/alignment.ts` | S11   | manuell |

**`createParts.test.ts`** – **bleibt**<br>Ziel: `shared/ui/form/createParts.test.ts`

**`createParts.ts`** – **bleibt** → verteilt Werte in `Section` und `Group`<br>Ziel: `shared/ui/form/createParts.ts`

| Symbol        | Art      | Urteil | Ziel                                                    | Stück | Quelle  |
| ------------- | -------- | ------ | ------------------------------------------------------- | ----- | ------- |
| `Part`        | Typ      | bleibt | Props jedes Controls; genutzt von `Section` und `Group` | S11   | manuell |
| `createParts` | Funktion | bleibt | Props jedes Controls; genutzt von `Section` und `Group` | S11   | manuell |

**`fontFaceOptions.test.ts`** – **ersetzt** → Test von `FONT_FACES` (S11)<br>Ziel: `shared/blocks/textStyle.test.ts`

**`fontFaceOptions.ts`** – **ersetzt** → `FONT_FACES` (shared/textStyle) (S11)<br>Ziel: `shared/blocks/textStyle.ts`

| Symbol              | Art       | Urteil   | Ziel                                  | Stück | Quelle  |
| ------------------- | --------- | -------- | ------------------------------------- | ----- | ------- |
| `FontFaceKey`       | Typ       | ersetzt  | `FontFace`                            | S11   | manuell |
| `FONT_FACE_OPTIONS` | Konstante | ersetzt  | `FONT_FACES`                          | S11   | manuell |
| `toFontFaceKey`     | Funktion  | entfällt | ein Wert `fontFace`, keine Umrechnung | S11   | manuell |
| `fromFontFaceKey`   | Funktion  | entfällt | ein Wert `fontFace`, keine Umrechnung | S11   | manuell |

**`getVisibility.test.ts`** – **entfällt** → mit `getVisibility` (S11)<br>Ziel: keine eigene Datei

**`getVisibility.ts`** – **entfällt** → `eye` in der Form (S5, S11)<br>Ziel: keine eigene Datei

| Symbol          | Art      | Urteil   | Ziel              | Stück   | Quelle  |
| --------------- | -------- | -------- | ----------------- | ------- | ------- |
| `getVisibility` | Funktion | entfällt | `eye` in der Form | S5, S11 | manuell |

**`groupContext.ts`** – **entfällt** → `Group` zeichnet innere Bausteine selbst inline (S11)<br>Ziel: keine eigene Datei

| Symbol        | Art       | Urteil   | Ziel            | Stück | Quelle  |
| ------------- | --------- | -------- | --------------- | ----- | ------- |
| `InsideGroup` | Konstante | entfällt | `kind: 'group'` | S11   | manuell |

**`numberFields.tsx`** – **entfällt** → Zahlenfelder stehen in den Formen (S11)<br>Ziel: keine eigene Datei

| Symbol               | Art         | Urteil   | Ziel                              | Stück | Quelle  |
| -------------------- | ----------- | -------- | --------------------------------- | ----- | ------- |
| `NumberField`        | Typ         | entfällt | Zahlenfelder stehen in den Formen | S11   | manuell |
| `NumberFieldsParams` | Typ, intern | entfällt | Zahlenfelder stehen in den Formen | S11   | manuell |
| `renderNumberFields` | Funktion    | entfällt | Zahlenfelder stehen in den Formen | S11   | manuell |

**`paintParts.test.ts`** – **entfällt** → mit `paintParts` (S11)<br>Ziel: keine eigene Datei

**`paintParts.ts`** – **entfällt** → der Typ entscheidet (`Color` oder `Paint`) (S11)<br>Ziel: keine eigene Datei

| Symbol             | Art      | Urteil   | Ziel                | Stück | Quelle  |
| ------------------ | -------- | -------- | ------------------- | ----- | ------- |
| `toSolidPaintPart` | Funktion | entfällt | der Typ entscheidet | S11   | manuell |
| `toFillPart`       | Funktion | entfällt | der Typ entscheidet | S11   | manuell |

**`positionOptions.test.ts`** – **zieht um** → mit `positionOptions` (S11)<br>Ziel: `shared/ui/controls/anchorOptions.test.ts`

**`positionOptions.ts`** – **zieht um** → nach `AnchorControl` (Raster) (S11)<br>Ziel: `shared/ui/controls/anchorOptions.ts`

| Symbol               | Art      | Urteil   | Ziel                 | Stück | Quelle  |
| -------------------- | -------- | -------- | -------------------- | ----- | ------- |
| `GridPosition`       | Typ      | zieht um | nach `AnchorControl` | S11   | manuell |
| `PositionKey`        | Typ      | zieht um | nach `AnchorControl` | S11   | manuell |
| `toPositionKey`      | Funktion | zieht um | nach `AnchorControl` | S11   | manuell |
| `toPosition`         | Funktion | zieht um | nach `AnchorControl` | S11   | manuell |
| `getPositionOptions` | Funktion | zieht um | nach `AnchorControl` | S11   | manuell |

## `shared/ui/primitives/`

**`Button.css`** – **bleibt**<br>Ziel: `shared/ui/primitives/Button.css`

**`Button.tsx`** – **bleibt**<br>Ziel: `shared/ui/primitives/Button.tsx`

| Symbol          | Art         | Urteil | Ziel | Stück | Quelle  |
| --------------- | ----------- | ------ | ---- | ----- | ------- |
| `ButtonContent` | Typ, intern | bleibt |      |       | manuell |
| `ButtonKind`    | Typ, intern | bleibt |      |       | manuell |
| `ButtonSize`    | Typ         | bleibt |      |       | manuell |
| `ButtonVariant` | Typ         | bleibt |      |       | manuell |
| `ButtonOptions` | Typ         | bleibt |      |       | manuell |
| `ButtonProps`   | Typ, intern | bleibt |      |       | manuell |
| `Button`        | Komponente  | bleibt |      |       | manuell |

**`Chip.css`** – **bleibt**<br>Ziel: `shared/ui/primitives/Chip.css`

**`Chip.tsx`** – **bleibt**<br>Ziel: `shared/ui/primitives/Chip.tsx`

| Symbol      | Art         | Urteil | Ziel | Stück | Quelle  |
| ----------- | ----------- | ------ | ---- | ----- | ------- |
| `ChipProps` | Typ, intern | bleibt |      |       | manuell |
| `Chip`      | Komponente  | bleibt |      |       | manuell |

**`IconButton.css`** – **bleibt** → ab Slice 14 ohne den Innenrand des Browsers (#44), die alte liegt bis Slice 17 als Kopie in `legacy/`<br>Ziel: `shared/ui/primitives/IconButton.css`

**`IconButton.tsx`** – **bleibt**<br>Ziel: `shared/ui/primitives/IconButton.tsx`

| Symbol            | Art         | Urteil | Ziel | Stück | Quelle  |
| ----------------- | ----------- | ------ | ---- | ----- | ------- |
| `IconButtonProps` | Typ, intern | bleibt |      |       | manuell |
| `IconButton`      | Komponente  | bleibt |      |       | manuell |

**`Input.tsx`** – **bleibt**<br>Ziel: `shared/ui/primitives/Input.tsx`

| Symbol       | Art         | Urteil | Ziel | Stück | Quelle  |
| ------------ | ----------- | ------ | ---- | ----- | ------- |
| `InputMode`  | Typ, intern | bleibt |      |       | manuell |
| `InputProps` | Typ         | bleibt |      |       | manuell |
| `Input`      | Komponente  | bleibt |      |       | manuell |

**`NumberInput.css`** – **bleibt**<br>Ziel: `shared/ui/primitives/NumberInput.css`

**`NumberInput.tsx`** – **bleibt**<br>Ziel: `shared/ui/primitives/NumberInput.tsx`

| Symbol             | Art         | Urteil | Ziel | Stück | Quelle  |
| ------------------ | ----------- | ------ | ---- | ----- | ------- |
| `NumberInputProps` | Typ, intern | bleibt |      |       | manuell |
| `NumberInput`      | Komponente  | bleibt |      |       | manuell |

**`Popover.css`** – **bleibt**<br>Ziel: `shared/ui/primitives/Popover.css`

**`Popover.tsx`** – **bleibt** → Varianten `menu` und `details`; für `details` ein Kopf mit der Auswahl der Variante, ohne Titel und ✕ (S11)<br>Ziel: `shared/ui/primitives/Popover.tsx`

| Symbol                | Art         | Urteil | Ziel                                                | Stück | Quelle  |
| --------------------- | ----------- | ------ | --------------------------------------------------- | ----- | ------- |
| `PopoverRole`         | Typ, intern | bleibt |                                                     | S11   | manuell |
| `PopoverVariant`      | Typ, intern | bleibt | `'menu' \| 'details'` statt `'default' \| 'editor'` | S11   | manuell |
| `PopoverTriggerProps` | Typ         | bleibt |                                                     | S11   | manuell |
| `PopoverProps`        | Typ, intern | bleibt | mit dem Kopf                                        | S11   | manuell |
| `Popover`             | Komponente  | bleibt |                                                     | S11   | manuell |

**`SelectButton.css`** – **bleibt** → neue Form (10.7); `legacy/` behält eine Kopie der alten Datei<br>Ziel: `shared/ui/primitives/SelectButton.css`

**`SelectButton.tsx`** – **bleibt** → `isMuted` für Auto; `legacy/` behält eine Kopie der alten Datei<br>Ziel: `shared/ui/primitives/SelectButton.tsx`

| Symbol              | Art         | Urteil | Ziel | Stück | Quelle  |
| ------------------- | ----------- | ------ | ---- | ----- | ------- |
| `SelectButtonProps` | Typ, intern | bleibt |      |       | manuell |
| `SelectButton`      | Komponente  | bleibt |      |       | manuell |

**`SelectMenu.css`** – **bleibt**<br>Ziel: `shared/ui/primitives/SelectMenu.css`

**`SelectMenu.tsx`** – **bleibt** → neu über `Popover`, mit Untermenü (6.6)<br>Ziel: `shared/ui/primitives/SelectMenu.tsx`

| Symbol            | Art         | Urteil | Ziel | Stück | Quelle  |
| ----------------- | ----------- | ------ | ---- | ----- | ------- |
| `SelectMenuProps` | Typ, intern | bleibt |      |       | manuell |
| `SelectMenu`      | Komponente  | bleibt |      |       | manuell |

**`SwatchButton.css`** – **bleibt**<br>Ziel: `shared/ui/primitives/SwatchButton.css`

**`SwatchButton.tsx`** – **bleibt**<br>Ziel: `shared/ui/primitives/SwatchButton.tsx`

| Symbol              | Art         | Urteil | Ziel | Stück | Quelle  |
| ------------------- | ----------- | ------ | ---- | ----- | ------- |
| `SwatchButtonProps` | Typ, intern | bleibt |      |       | manuell |
| `SwatchButton`      | Komponente  | bleibt |      |       | manuell |

**`TextInput.css`** – **bleibt**<br>Ziel: `shared/ui/primitives/TextInput.css`

**`TextInput.tsx`** – **bleibt**<br>Ziel: `shared/ui/primitives/TextInput.tsx`

| Symbol             | Art         | Urteil | Ziel | Stück | Quelle  |
| ------------------ | ----------- | ------ | ---- | ----- | ------- |
| `TextInputVariant` | Typ, intern | bleibt |      |       | manuell |
| `TextInputProps`   | Typ, intern | bleibt |      |       | manuell |
| `TextInput`        | Komponente  | bleibt |      |       | manuell |

**`inputDraft.test.ts`** – **bleibt**<br>Ziel: `shared/ui/primitives/inputDraft.test.ts`

**`inputDraft.ts`** – **bleibt**<br>Ziel: `shared/ui/primitives/inputDraft.ts`

| Symbol              | Art      | Urteil | Ziel | Stück | Quelle  |
| ------------------- | -------- | ------ | ---- | ----- | ------- |
| `NumberBounds`      | Typ      | bleibt |      |       | manuell |
| `NumberDraft`       | Typ      | bleibt |      |       | manuell |
| `DraftKeyAction`    | Typ      | bleibt |      |       | manuell |
| `readNumberDraft`   | Funktion | bleibt |      |       | manuell |
| `boundNumber`       | Funktion | bleibt |      |       | manuell |
| `getArrowSteps`     | Funktion | bleibt |      |       | manuell |
| `getDraftKeyAction` | Funktion | bleibt |      |       | manuell |

**`popoverContext.ts`** – **bleibt**<br>Ziel: `shared/ui/primitives/popoverContext.ts`

| Symbol         | Art       | Urteil | Ziel | Stück | Quelle  |
| -------------- | --------- | ------ | ---- | ----- | ------- |
| `ClosePopover` | Konstante | bleibt |      |       | manuell |

## `shared/ui/rows/`

**`DateFormatRow.tsx`** – **entfällt** → `DateFormat` als Auswahl in der Form (Optionen je Zeitkorn) (S11)<br>Ziel: keine eigene Datei

| Symbol               | Art         | Urteil   | Ziel                | Stück | Quelle  |
| -------------------- | ----------- | -------- | ------------------- | ----- | ------- |
| `DateFormatRowProps` | Typ, intern | entfällt | Auswahl in der Form | S11   | manuell |
| `DateFormatChoice`   | Typ, intern | entfällt | Auswahl in der Form | S11   | manuell |
| `DateFormatRow`      | Komponente  | entfällt | Auswahl in der Form | S11   | manuell |

**`EffectRow.tsx`** – **entfällt** → `kind: 'list'` bzw. Auswahl mit Popover in der Form (S11)<br>Ziel: keine eigene Datei

| Symbol           | Art         | Urteil   | Ziel                           | Stück | Quelle  |
| ---------------- | ----------- | -------- | ------------------------------ | ----- | ------- |
| `EffectRowProps` | Typ, intern | entfällt | Liste oder Auswahl in der Form | S11   | manuell |
| `EffectRow`      | Komponente  | entfällt | Liste oder Auswahl in der Form | S11   | manuell |

**`PaintRow.tsx`** – **entfällt** → `kind: 'paint'` in einer normalen Zeile (S11)<br>Ziel: keine eigene Datei

| Symbol          | Art         | Urteil   | Ziel            | Stück | Quelle  |
| --------------- | ----------- | -------- | --------------- | ----- | ------- |
| `PaintRowProps` | Typ, intern | entfällt | `kind: 'paint'` | S11   | manuell |
| `PaintRow`      | Komponente  | entfällt | `kind: 'paint'` | S11   | manuell |

**`Row.css`** – **bleibt** → ohne die Variante mit Label links (S11)<br>Ziel: `shared/ui/form/Row.css`

**`Row.tsx`** – **bleibt** → ein Layout: ein Feld breit oder zwei als Paar, Labels darüber, ggf. − (S11)<br>Ziel: `shared/ui/form/Row.tsx`

| Symbol      | Art         | Urteil | Ziel                                        | Stück | Quelle  |
| ----------- | ----------- | ------ | ------------------------------------------- | ----- | ------- |
| `RowRemove` | Typ         | bleibt | ohne `label` links; Labels über den Feldern | S11   | manuell |
| `RowProps`  | Typ, intern | bleibt | ohne `label` links; Labels über den Feldern | S11   | manuell |
| `Row`       | Komponente  | bleibt | ohne `label` links; Labels über den Feldern | S11   | manuell |

**`effectKindOptions.ts`** – **entfällt** → Optionen in `MARK_EFFECT_GROUP_FORM` (Shadow, Glow) und `SURFACE_SHADOW_GROUP_FORM` (Drop, Inner) (S10, S11)<br>Ziel: keine eigene Datei

| Symbol                | Art       | Urteil   | Ziel                   | Stück    | Quelle  |
| --------------------- | --------- | -------- | ---------------------- | -------- | ------- |
| `EFFECT_KIND_OPTIONS` | Konstante | entfällt | Optionen in den Formen | S10, S11 | manuell |

## `shared/ui/tiles/`

**`Tile.css`** – **zieht um** → nach `datasets/` (S11)<br>Ziel: `datasets/Tile.css`

**`Tile.tsx`** – **zieht um** → nach `datasets/` (nur dort genutzt; das Datasets-Stück entscheidet) (S11)<br>Ziel: `datasets/Tile.tsx`

| Symbol        | Art         | Urteil    | Ziel                                    | Stück | Quelle  |
| ------------- | ----------- | --------- | --------------------------------------- | ----- | ------- |
| `WidgetProps` | Typ, intern | umbenannt | `TileProps` (Name passt zur Komponente) | S11   | manuell |
| `Tile`        | Komponente  | bleibt    |                                         |       | manuell |

## `styles/`

**`base.css`** – **zieht um** → nach `shared/ui/theme/` (Fundament des Designsystems) (S11)<br>Ziel: `shared/ui/theme/base.css`

**`glass.css`** – **entfällt** → seit Slice 13 nutzt sie nur noch `legacy/`; zieht mit Slice 14 dorthin, gelöscht mit Slice 17 (S11)<br>Ziel: keine eigene Datei

**`themes.css`** – **zieht um** → nach `shared/ui/theme/` (Fundament des Designsystems) (S11)<br>Ziel: `shared/ui/theme/themes.css`

**`tokens.css`** – **zieht um** → nach `shared/ui/theme/` (Fundament des Designsystems) (S11)<br>Ziel: `shared/ui/theme/tokens.css`

**`utilities.css`** – **zieht um** → nach `shared/ui/theme/` (Fundament des Designsystems) (S11)<br>Ziel: `shared/ui/theme/utilities.css`

## `styles/canvas/`

**`ChartItem.css`** – **ersetzt** → CSS von `VisualView` und `GridItem` (`visual-…`) (S6)<br>Ziel: `visuals/VisualView.css`, `editor/GridItem.css`

## `table/`

**`DataTable.css`** – **zieht um** → nach `datasets/table/`: Datentabelle des Workspace „Datasets“, keine Art von Visual (S11)<br>Ziel: `datasets/table/DataTable.css`

**`DataTable.tsx`** – **zieht um** → nach `datasets/table/`: Datentabelle des Workspace „Datasets“, keine Art von Visual (S11)<br>Ziel: `datasets/table/DataTable.tsx`

| Symbol           | Art         | Urteil | Ziel | Stück | Quelle  |
| ---------------- | ----------- | ------ | ---- | ----- | ------- |
| `DataTableProps` | Typ, intern | bleibt |      |       | manuell |
| `DataTable`      | Komponente  | bleibt |      |       | manuell |

**`DataTableColumnHeader.tsx`** – **zieht um** → nach `datasets/table/`: Datentabelle des Workspace „Datasets“, keine Art von Visual (S11)<br>Ziel: `datasets/table/DataTableColumnHeader.tsx`

| Symbol                       | Art         | Urteil | Ziel | Stück | Quelle  |
| ---------------------------- | ----------- | ------ | ---- | ----- | ------- |
| `DataTableColumnHeaderProps` | Typ, intern | bleibt |      |       | manuell |
| `DataTableColumnHeader`      | Komponente  | bleibt |      |       | manuell |

**`DataTableFilterControl.tsx`** – **zieht um** → nach `datasets/table/`: Datentabelle des Workspace „Datasets“, keine Art von Visual (S11)<br>Ziel: `datasets/table/DataTableFilterControl.tsx`

| Symbol                   | Art        | Urteil | Ziel | Stück | Quelle  |
| ------------------------ | ---------- | ------ | ---- | ----- | ------- |
| `DataTableFilterControl` | Komponente | bleibt |      |       | manuell |

**`DataTableFilterEditor.tsx`** – **zieht um** → nach `datasets/table/`: Datentabelle des Workspace „Datasets“, keine Art von Visual (S11)<br>Ziel: `datasets/table/DataTableFilterEditor.tsx`

| Symbol                       | Art         | Urteil | Ziel | Stück | Quelle  |
| ---------------------------- | ----------- | ------ | ---- | ----- | ------- |
| `DataTableFilterEditorProps` | Typ         | bleibt |      |       | manuell |
| `FilterFormProps`            | Typ, intern | bleibt |      |       | manuell |
| `DataTableFilterEditor`      | Komponente  | bleibt |      |       | manuell |

**`DataTableRow.tsx`** – **zieht um** → nach `datasets/table/`: Datentabelle des Workspace „Datasets“, keine Art von Visual (S11)<br>Ziel: `datasets/table/DataTableRow.tsx`

| Symbol              | Art         | Urteil | Ziel | Stück | Quelle  |
| ------------------- | ----------- | ------ | ---- | ----- | ------- |
| `DataTableRowProps` | Typ, intern | bleibt |      |       | manuell |
| `DataTableRow`      | Komponente  | bleibt |      |       | manuell |

**`DataTableToolbar.tsx`** – **zieht um** → nach `datasets/table/`: Datentabelle des Workspace „Datasets“, keine Art von Visual (S11)<br>Ziel: `datasets/table/DataTableToolbar.tsx`

| Symbol                  | Art         | Urteil | Ziel | Stück | Quelle  |
| ----------------------- | ----------- | ------ | ---- | ----- | ------- |
| `DataTableToolbarProps` | Typ, intern | bleibt |      |       | manuell |
| `DataTableToolbar`      | Komponente  | bleibt |      |       | manuell |

**`measureSteps.ts`** – **zieht um** → nach `datasets/table/`: Datentabelle des Workspace „Datasets“, keine Art von Visual (S11)<br>Ziel: `datasets/table/measureSteps.ts`

| Symbol               | Art      | Urteil | Ziel | Stück | Quelle  |
| -------------------- | -------- | ------ | ---- | ----- | ------- |
| `createMeasureSteps` | Funktion | bleibt |      |       | manuell |

**`tableApi.ts`** – **zieht um** → nach `datasets/table/`: Datentabelle des Workspace „Datasets“, keine Art von Visual (S11)<br>Ziel: `datasets/table/tableApi.ts`

| Symbol             | Art      | Urteil | Ziel | Stück | Quelle  |
| ------------------ | -------- | ------ | ---- | ----- | ------- |
| `fetchTableQuery`  | Funktion | bleibt |      |       | manuell |
| `fetchFieldValues` | Funktion | bleibt |      |       | manuell |

**`tableFilters.ts`** – **zieht um** → nach `datasets/table/`: Datentabelle des Workspace „Datasets“, keine Art von Visual (S11)<br>Ziel: `datasets/table/tableFilters.ts`

| Symbol              | Art      | Urteil | Ziel | Stück | Quelle  |
| ------------------- | -------- | ------ | ---- | ----- | ------- |
| `formatTableFilter` | Funktion | bleibt |      |       | manuell |
| `setFieldFilter`    | Funktion | bleibt |      |       | manuell |

**`temporalSteps.ts`** – **zieht um** → nach `datasets/table/`: Datentabelle des Workspace „Datasets“, keine Art von Visual (S11)<br>Ziel: `datasets/table/temporalSteps.ts`

| Symbol                | Art      | Urteil | Ziel | Stück | Quelle  |
| --------------------- | -------- | ------ | ---- | ----- | ------- |
| `createTemporalSteps` | Funktion | bleibt |      |       | manuell |

**`types.ts`** – **zieht um** → nach `datasets/table/`: Datentabelle des Workspace „Datasets“, keine Art von Visual (S11)<br>Ziel: `datasets/table/types.ts`

| Symbol            | Art | Urteil | Ziel | Stück | Quelle  |
| ----------------- | --- | ------ | ---- | ----- | ------- |
| `DataTableColumn` | Typ | bleibt |      |       | manuell |

**`useFieldValues.ts`** – **zieht um** → nach `datasets/table/`: Datentabelle des Workspace „Datasets“, keine Art von Visual (S11)<br>Ziel: `datasets/table/useFieldValues.ts`

| Symbol           | Art  | Urteil | Ziel | Stück | Quelle  |
| ---------------- | ---- | ------ | ---- | ----- | ------- |
| `useFieldValues` | Hook | bleibt |      |       | manuell |

**`useTableRows.ts`** – **zieht um** → nach `datasets/table/`: Datentabelle des Workspace „Datasets“, keine Art von Visual (S11)<br>Ziel: `datasets/table/useTableRows.ts`

| Symbol           | Art         | Urteil | Ziel | Stück | Quelle  |
| ---------------- | ----------- | ------ | ---- | ----- | ------- |
| `TableRowsState` | Typ, intern | bleibt |      |       | manuell |
| `TableRows`      | Typ         | bleibt |      |       | manuell |
| `useTableRows`   | Hook        | bleibt |      |       | manuell |

## `workspace/`

**`BuildPanel.css`** – **aufgeteilt** → wie `BuildPanel.tsx` (S9)<br>Ziel: keine eigene Datei; den Rahmen stylt `shared/ui/display/Panel.css`, die Inhalte ihre Komponenten

**`BuildPanel.tsx`** – **aufgeteilt** → `NavigatorPanel` (editor/) mit `DatasetTree` (datasets/), `VisualPicker`, `InspectorPanel` (S9)<br>Ziel: `editor/NavigatorPanel.tsx`, `editor/InspectorPanel.tsx`

| Symbol            | Art         | Urteil   | Ziel                                                                              | Stück | Quelle  |
| ----------------- | ----------- | -------- | --------------------------------------------------------------------------------- | ----- | ------- |
| `BuildPanelProps` | Typ, intern | entfällt | mit `BuildPanel`                                                                  | S9    | manuell |
| `BuildPanel`      | Komponente  | ersetzt  | `NavigatorPanel` links, `VisualPicker` im Insert-Popover, `InspectorPanel` rechts | S9    | Tabelle |

**`CanvasPanel.css`** – **zieht um** → nach `editor/` (S11)<br>Ziel: `editor/CanvasPanel.css`

**`CanvasPanel.tsx`** – **zieht um** → nach `editor/` (S11)<br>Ziel: `editor/CanvasPanel.tsx`

| Symbol               | Art         | Urteil   | Ziel                                                             | Stück  | Quelle  |
| -------------------- | ----------- | -------- | ---------------------------------------------------------------- | ------ | ------- |
| `CanvasPanelProps`   | Typ, intern | bleibt   |                                                                  |        | manuell |
| `DashboardPageStyle` | Typ, intern | entfällt | `styleToTokens` und `resolvePage`                                | S10    | manuell |
| `CanvasPanel`        | Komponente  | bleibt   | Arbeitsfläche: nur die Page; Toolbar und Name in `EditorToolbar` | S6, S9 | manuell |

**`ChartGrid.tsx`** – **umbenannt** → `editor/DashboardGrid.tsx` (S6, S11)<br>Ziel: `editor/DashboardGrid.tsx`

| Symbol            | Art               | Urteil    | Ziel                     | Stück | Quelle  |
| ----------------- | ----------------- | --------- | ------------------------ | ----- | ------- |
| `ObjectGridProps` | Typ, intern       | umbenannt | `DashboardGridProps`     | S6    | manuell |
| `PlacePreview`    | Typ, intern       | bleibt    | Vorschau lokal im Raster | S6    | manuell |
| `gridStyle`       | Konstante, intern | bleibt    | in `DashboardGrid`       | S6    | manuell |
| `getGridArea`     | Funktion, intern  | bleibt    | in `DashboardGrid`       | S6    | manuell |
| `getGridStep`     | Funktion, intern  | bleibt    | in `DashboardGrid`       | S6    | manuell |
| `isSamePreview`   | Funktion, intern  | bleibt    | in `DashboardGrid`       | S6    | manuell |
| `getDraggedPlace` | Funktion, intern  | bleibt    | in `DashboardGrid`       | S6    | manuell |
| `ObjectGrid`      | Komponente        | umbenannt | `DashboardGrid`          | S6    | manuell |

**`DashboardFormatPanel.tsx`** – **umbenannt** → `editor/DashboardFormat.tsx`: Sections Style und Page (S5, S9, S11)<br>Ziel: `editor/DashboardFormat.tsx`

| Symbol                      | Art         | Urteil    | Ziel                   | Stück  | Quelle  |
| --------------------------- | ----------- | --------- | ---------------------- | ------ | ------- |
| `DashboardFormatPanelProps` | Typ, intern | umbenannt | `DashboardFormatProps` | S5     | manuell |
| `DashboardFormatPanel`      | Komponente  | umbenannt | `DashboardFormat`      | S5, S9 | manuell |

**`DragPreviewOverlay.css`** – **umbenannt** → `editor/FieldDragOverlay.css` (S6, S11)<br>Ziel: `editor/FieldDragOverlay.css`

**`DragPreviewOverlay.tsx`** – **umbenannt** → `editor/FieldDragOverlay.tsx` (S6, S11)<br>Ziel: `editor/FieldDragOverlay.tsx`

| Symbol                    | Art         | Urteil    | Ziel                               | Stück | Quelle  |
| ------------------------- | ----------- | --------- | ---------------------------------- | ----- | ------- |
| `DragPreviewOverlayProps` | Typ, intern | umbenannt | `FieldDragOverlayProps`            | S6    | manuell |
| `DragPreviewOverlay`      | Komponente  | ersetzt   | `FieldDragOverlay` mit `FieldChip` | S6    | manuell |

**`chartLayout.ts`** – **zieht um** → `visuals/place.ts`; `Place` als Baustein nach `shared/blocks/place.ts` (S1, S6). Die Geometrie (`movePlace`, `resizePlace`, `getPlaceBounds`) kann ihm in Slice 11 folgen; `findFreePlace` bleibt in `visuals/`, weil es Visuals kennt<br>Ziel: `visuals/place.ts`, `shared/blocks/place.ts`

| Symbol                 | Art              | Urteil    | Ziel                                         | Stück | Quelle  |
| ---------------------- | ---------------- | --------- | -------------------------------------------- | ----- | ------- |
| `GridDelta`            | Typ              | ersetzt   | `Position` (als Verschiebung)                | S6    | manuell |
| `ContainerPlace`       | Typ              | ersetzt   | `Place` in `shared/blocks/place.ts`          | S6    | manuell |
| `ResizeEdges`          | Typ              | zieht um  | nach `visuals/place.ts`                      | S6    | manuell |
| `PlaceBounds`          | Typ              | zieht um  | nach `visuals/place.ts`                      | S6    | manuell |
| `CHART_GRID`           | Konstante        | umbenannt | `DASHBOARD_GRID` in `visuals/place.ts`       | S6    | manuell |
| `isOverlapping`        | Funktion, intern | zieht um  | nach `visuals/place.ts`                      | S6    | manuell |
| `clamp`                | Funktion, intern | zieht um  | nach `visuals/place.ts`                      | S6    | manuell |
| `compareReadingOrder`  | Funktion, intern | zieht um  | nach `visuals/place.ts`                      | S6    | manuell |
| `findFreePlace`        | Funktion         | zieht um  | nach `visuals/place.ts`                      | S6    | manuell |
| `findNeighborObjectId` | Funktion         | umbenannt | `findNeighborVisualId` in `visuals/place.ts` | S6    | manuell |
| `getPlaceBounds`       | Funktion         | zieht um  | nach `visuals/place.ts`                      | S6    | manuell |
| `movePlace`            | Funktion         | zieht um  | nach `visuals/place.ts`                      | S6    | manuell |
| `resizePlace`          | Funktion         | zieht um  | nach `visuals/place.ts`                      | S6    | manuell |

**`types.ts`** – **aufgeteilt** → kein `types.ts`: `Dashboard` in `dashboard/dashboard.ts`, `DashboardAction` in `dashboardReducer.ts`, `EditorState`/`EditorAction` in `editor/editorReducer.ts`, `DragPayload` in `useEditorDnd.ts` (S2, S11)<br>Ziel: `dashboard/dashboard.ts`, `dashboard/dashboardReducer.ts`, `editor/editorReducer.ts`, `editor/EditorDnd.tsx`

| Symbol                   | Art         | Urteil    | Ziel                                       | Stück   | Quelle  |
| ------------------------ | ----------- | --------- | ------------------------------------------ | ------- | ------- |
| `WorkspaceState`         | Typ         | umbenannt | `EditorState`, neue Form                   | S2, S11 | manuell |
| `WorkspaceAction`        | Typ         | umbenannt | `EditorAction`, neue Form                  | S2, S11 | manuell |
| `CanvasActions`          | Typ         | entfällt  | entfallen                                  | S2      | Tabelle |
| `WorkspaceSnapshot`      | Typ         | umbenannt | `EditorSnapshot`, neue Form                | S2, S11 | manuell |
| `WorkspaceHistoryState`  | Typ         | umbenannt | `EditorHistoryState`, neue Form            | S2, S11 | manuell |
| `WorkspaceHistoryAction` | Typ         | umbenannt | `EditorHistoryAction`, neue Form           | S2, S11 | manuell |
| `DashboardLayout`        | Typ         | ersetzt   | `page.spacing` (`Spacing`)                 | S2, S11 | manuell |
| `DashboardSpec`          | Typ         | umbenannt | `Dashboard`                                | S2      | manuell |
| `ObjectLayoutMode`       | Typ         | umbenannt | `PlaceMode`                                | S6      | manuell |
| `ObjectResizeDirection`  | Typ, intern | umbenannt | `ResizeDirection` in `getResizeCursor.ts`  | S6      | manuell |
| `DragPayload`            | Typ         | bleibt    | neue Form                                  | S6      | manuell |
| `ActiveDrag`             | Typ         | entfällt  | Alias ohne Mehrwert: `DragPayload \| null` |         | manuell |

**`useChartWorkspace.ts`** – **umbenannt** → `editor/useEditor.ts` mit Context und `editor/EditorProvider.tsx`; Hook und Provider getrennt (react-refresh) (S2, S11)<br>Ziel: `editor/EditorProvider.tsx`, `editor/useEditor.ts`

| Symbol                    | Art               | Urteil   | Ziel                                       | Stück   | Quelle  |
| ------------------------- | ----------------- | -------- | ------------------------------------------ | ------- | ------- |
| `UseChartWorkspaceParams` | Typ, intern       | entfällt | Datensätze über `dashboard.datasetIds`     | S9      | manuell |
| `EMPTY_DATASET`           | Konstante, intern | entfällt | Datensätze über `dashboard.datasetIds`     | S9      | manuell |
| `useChartWorkspace`       | Hook              | ersetzt  | `useEditor` mit `EditorProvider` (Context) | S2, S11 | manuell |

**`useWorkspaceDnd.ts`** – **umbenannt** → `editor/EditorDnd.tsx`: Komponente mit `DndContext` und Overlay, nur im Dashboards-Workspace (10.6) (S9, S11)<br>Ziel: `editor/EditorDnd.tsx`

| Symbol            | Art              | Urteil    | Ziel                                            | Stück   | Quelle  |
| ----------------- | ---------------- | --------- | ----------------------------------------------- | ------- | ------- |
| `getDragPayload`  | Funktion, intern | bleibt    |                                                 |         | manuell |
| `getDropTarget`   | Funktion, intern | bleibt    |                                                 |         | manuell |
| `useWorkspaceDnd` | Hook             | umbenannt | `EditorDnd`: Komponente mit `DndContext` (10.6) | S9, S11 | manuell |

**`workspaceHistory.test.ts`** – **umbenannt** → `editor/editorHistory.test.ts` (S2, S11)<br>Ziel: `editor/editorHistory.test.ts`

**`workspaceHistory.ts`** – **umbenannt** → `editor/editorHistory.ts` (S2, S11)<br>Ziel: `editor/editorHistory.ts`

| Symbol                    | Art               | Urteil    | Ziel                                                        | Stück | Quelle  |
| ------------------------- | ----------------- | --------- | ----------------------------------------------------------- | ----- | ------- |
| `COALESCE_WINDOW_MS`      | Konstante, intern | bleibt    |                                                             | S2    | manuell |
| `HISTORY_LIMIT`           | Konstante, intern | bleibt    |                                                             | S2    | manuell |
| `initialWorkspaceHistory` | Konstante         | umbenannt | `initialEditorHistory`                                      | S11   | manuell |
| `isUndoableAction`        | Funktion, intern  | entfällt  | ein Schritt entsteht, wenn sich `dashboard` ändert          | S2    | manuell |
| `getCoalesceKey`          | Funktion, intern  | bleibt    | eine Regel: `container`, `title`, `appearance`, `dashboard` | S2    | manuell |
| `createSnapshot`          | Funktion, intern  | bleibt    |                                                             | S2    | manuell |
| `restoreSnapshot`         | Funktion, intern  | bleibt    |                                                             | S2    | manuell |
| `applyAction`             | Funktion, intern  | ersetzt   | `applyActions`                                              | S2    | manuell |
| `applyBatch`              | Funktion, intern  | ersetzt   | `applyActions`                                              | S2    | manuell |
| `undo`                    | Funktion, intern  | bleibt    |                                                             | S2    | manuell |
| `redo`                    | Funktion, intern  | bleibt    |                                                             | S2    | manuell |
| `workspaceHistoryReducer` | Funktion          | umbenannt | `editorHistoryReducer`                                      | S11   | manuell |

**`workspaceReducer.test.ts`** – **umbenannt** → `editor/editorReducer.test.ts` (S2, S11)<br>Ziel: `dashboard/dashboardReducer.test.ts`, `editor/editorReducer.test.ts`

**`workspaceReducer.ts`** – **umbenannt** → `editor/editorReducer.ts` (S2, S11)<br>Ziel: `dashboard/dashboardReducer.ts`, `editor/editorReducer.ts`

| Symbol                  | Art              | Urteil    | Ziel                         | Stück   | Quelle  |
| ----------------------- | ---------------- | --------- | ---------------------------- | ------- | ------- |
| `ObjectUpdater`         | Typ, intern      | entfällt  | entfallen                    | S2      | Tabelle |
| `initialWorkspaceState` | Konstante        | umbenannt | `initialEditorState`         | S11     | manuell |
| `updateObject`          | Funktion, intern | ersetzt   | `updateVisual` (visuals/)    | S2      | manuell |
| `duplicateObject`       | Funktion, intern | ersetzt   | `copyVisual` + `visual/add`  | S2      | Tabelle |
| `workspaceReducer`      | Funktion         | umbenannt | `editorReducer`, ein Reducer | S2, S11 | manuell |

# Zielbild: Dateien und ihre Symbole

Jede Datei des Zielbilds mit ihrer Herkunft und den Symbolen, die in ihr
liegen (372 Dateien). Jedes Symbol steht in genau einer Datei.
**Slice** nennt den Slice, der die Datei anlegt (`FOUNDATION.md`, 16.2).

## `ai/`

| Datei                          | Slice | aus                                | Symbole                                                                                          |
| ------------------------------ | ----- | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| `Assistant.css`                | 17    | `ai/AskCevynBar.css`               |                                                                                                  |
| `Assistant.tsx`                | 17    | `ai/AskCevynBar.tsx`               | `Assistant`, `AssistantProps`                                                                    |
| `aiApi.ts`                     | 17    | `ai/aiApi.ts`                      | `postAiCommand`                                                                                  |
| `assistantActions.ts`          | 17    | `actions/types.ts`                 | `AssistantAction`, `AssistantActionError`, `AssistantActionParseResult`, `AssistantActionResult` |
| `parseAssistantActions.ts`     | 17    | `actions/parseCevynActions.ts`     | `ActionShapes`, `PropertyRule`, `parseAssistantActions`                                          |
| `translateAssistantActions.ts` | 17    | `actions/translateCevynActions.ts` | `translateAssistantActions`                                                                      |
| `useAssistant.ts`              | 17    | `ai/useAskCevyn.ts`                | `AssistantState`, `UseAssistantParams`, `useAssistant`                                           |
| `validateAssistantAction.ts`   | 17    | `actions/validateCevynAction.ts`   | `validateAssistantAction`                                                                        |

## `app/`

| Datei                 | Slice | aus                                          | Symbole                                                                      |
| --------------------- | ----- | -------------------------------------------- | ---------------------------------------------------------------------------- |
| `App.css`             | 12    | `app/App.css`                                |                                                                              |
| `App.tsx`             | 12    | `app/App.tsx`                                | `App`                                                                        |
| `NavigationRail.css`  | 12    | `app/NavigationRail.css`                     |                                                                              |
| `NavigationRail.tsx`  | 12    | `app/types.ts`, `app/NavigationRail.tsx`     | `NavigationRail`, `NavigationRailItem`, `NavigationRailProps`, `WorkspaceId` |
| `exampleDashboard.ts` | 13    | neu: Beispiel unter `?example`, bis Slice 15 | `createExampleDashboard`                                                     |
| `useDocumentTheme.ts` | 12    | `charts/useDocumentTheme.ts`                 | `DocumentTheme`, `useDocumentTheme`                                          |

## `app/workspaces/`

| Datei                     | Slice   | aus                                                           | Symbole                                       |
| ------------------------- | ------- | ------------------------------------------------------------- | --------------------------------------------- |
| `DashboardsWorkspace.tsx` | 12      | neu: Navigator, Canvas, Inspector aus `editor/`               | `DashboardsWorkspace`                         |
| `DatasetsWorkspace.css`   | 16      | `datasets/DataPanel.css`                                      |                                               |
| `DatasetsWorkspace.tsx`   | 12 / 16 | `datasets/DataPanel.tsx`                                      | `DatasetsWorkspace`, `DatasetsWorkspaceProps` |
| `Workspace.css`           | 12      | neu                                                           |                                               |
| `Workspace.tsx`           | 12      | neu: Rahmen beider Workspaces, Toolbar über dem Inhalt (10.6) | `Workspace`, `WorkspaceProps`                 |

## `cards/`

| Datei                    | Slice | aus                                                                   | Symbole                                                                                                                                   |
| ------------------------ | ----- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `CardContent.css`        | 10    | `cards/CardItem.css`                                                  |                                                                                                                                           |
| `CardContent.tsx`        | 10    | `cards/CardItem.tsx`                                                  | `CardContent`                                                                                                                             |
| `cardDefinition.test.ts` | 10    | neu: jeder Schlüssel von `data` genau einmal, Sections in Reihenfolge |                                                                                                                                           |
| `cardDefinition.ts`      | 10    | `cards/cardObject.ts`, `cards/types.ts`                               | `Card`, `CardAppearance`, `CardData`, `CardType`, `DEFAULT_CARD_APPEARANCE`, `DEFAULT_CARD_DATA`, `cardDefinition`, `cardTypeDefinitions` |

## `cards/appearance/`

| Datei                           | Slice | aus                                                        | Symbole                 |
| ------------------------------- | ----- | ---------------------------------------------------------- | ----------------------- |
| `resolveCardAppearance.test.ts` | 10    | neu: kein `null` aus dem Stil übrig, eigene Farben bleiben |                         |
| `resolveCardAppearance.ts`      | 10    | neu: Farben der Card aus dem Stil                          | `resolveCardAppearance` |

## `cards/appearance/value/`

| Datei           | Slice | aus                         | Symbole                                          |
| --------------- | ----- | --------------------------- | ------------------------------------------------ |
| `value.test.ts` | 10    | neu: Form der Section Value |                                                  |
| `value.ts`      | 10    | `cards/types.ts`            | `CardCaption`, `CardValue`, `VALUE_SECTION_FORM` |

## `cards/data/`

| Datei                    | Slice | aus                                             | Symbole                                                          |
| ------------------------ | ----- | ----------------------------------------------- | ---------------------------------------------------------------- |
| `cardFieldSlots.test.ts` | 10    | neu                                             |                                                                  |
| `cardFieldSlots.ts`      | 10    | `cards/cardDropSlots.ts`                        | `getCardFieldSlots`, `setCardField`                              |
| `cardsApi.ts`            | 10    | `cards/cardsApi.ts`                             | `fetchCardQuery`                                                 |
| `getCardTitle.test.ts`   | 10    | neu: Texte aus 9.1, „Filtered“, Card ohne Feld  |                                                                  |
| `getCardTitle.ts`        | 10    | `cards/getCardTitle.ts`                         | `getCardCaption`, `getDefaultCardCaption`, `getDefaultCardTitle` |
| `resolveCardData.ts`     | 10    | neu: `ResolvedCardData`, erlaubte Aggregationen | `ResolvedCardData`, `resolveCardData`                            |
| `useCardResult.ts`       | 10    | `cards/useCardQuery.ts`                         | `useCardResult`                                                  |

## `charts/`

| Datei                        | Slice     | aus                                                                                                | Symbole                                                                                                                                                                                                                              |
| ---------------------------- | --------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ChartContent.css`           | 9         | neu: Raster mit eigenen Bereichen für Achsentitel                                                  |                                                                                                                                                                                                                                      |
| `ChartContent.tsx`           | 9         | `charts/ChartItem.tsx`, `charts/EChartCanvas.tsx`                                                  | `ChartContent`                                                                                                                                                                                                                       |
| `EChart.css`                 | 9         | `charts/EChartCanvas.css`                                                                          |                                                                                                                                                                                                                                      |
| `EChart.tsx`                 | 9         | `charts/EChartCanvas.tsx`                                                                          | `EChart`, `EChartEmphasis`, `EChartProps`                                                                                                                                                                                            |
| `chartDefinition.test.ts`    | 9         | neu: jeder Schlüssel von `data` genau einmal bearbeitet; Labels beim Anlegen nur bei Pie und Donut |                                                                                                                                                                                                                                      |
| `chartDefinition.ts`         | 7 / 8 / 9 | `charts/chartObject.ts`, `charts/types.ts`                                                         | `Chart`, `ChartAppearance`, `ChartData`, `ChartDefinition`, `ChartFormContext`, `DEFAULT_CHART_APPEARANCE`, `DEFAULT_CHART_DATA`, `chartDefinition`                                                                                  |
| `chartIcons.ts`              | 7         | `charts/chartIcons.ts`                                                                             | `BarLabelInside`, `BarLabelTop`, `IconElement`, `PointLabelInside`, `PointLabelRight`, `PointLabelTop`, `SliceLabelInside`, `SliceLabelOutside`                                                                                      |
| `chartTypeDefinitions.ts`    | 7         | `charts/chartDefinitions.ts`, `charts/types.ts`                                                    | `ChartCoordinates`, `ChartDataMode`, `ChartEncoding`, `ChartMark`, `ChartType`, `ChartTypeDefinition`, `DataLabelPlacement`, `EncodingDefinition`, `EncodingKey`, `TooltipTrigger`, `chartTypeDefinitions`, `getChartTypeDefinition` |
| `getNumericDomain.ts`        | 9         | `charts/getNumericDomain.ts`                                                                       | `NumericDomain`, `getNumericDomain`                                                                                                                                                                                                  |
| `usePrefersReducedMotion.ts` | 9         | `charts/usePrefersReducedMotion.ts`                                                                | `usePrefersReducedMotion`                                                                                                                                                                                                            |

## `charts/appearance/axes/`

| Datei           | Slice | aus               | Symbole                                                     |
| --------------- | ----- | ----------------- | ----------------------------------------------------------- |
| `axis.ts`       | 8     | `charts/types.ts` | `AxisAppearance`, `createAxisSectionForm`                   |
| `axisLabels.ts` | 8     | `charts/types.ts` | `AxisLabels`, `createAxisLabelsGroupForm`, `getLabelValues` |

## `charts/appearance/colorScale/`

| Datei                        | Slice | aus                                 | Symbole                                                                            |
| ---------------------------- | ----- | ----------------------------------- | ---------------------------------------------------------------------------------- |
| `ChartColorScale.css`        | 9     | `charts/ChartColorScale.css`        |                                                                                    |
| `ChartColorScale.tsx`        | 9     | `charts/ChartColorScale.tsx`        | `ChartColorScale`, `ChartColorScaleProps`, `ScaleStyle`, `TickStyle`, `TicksStyle` |
| `colorScale.ts`              | 8     | `charts/types.ts`                   | `COLOR_SCALE_SECTION_FORM`, `ColorScaleAppearance`                                 |
| `getColorScaleRange.ts`      | 9     | `charts/getColorScaleRange.ts`      | `ColorScaleRangeParams`, `getColorScaleRange`                                      |
| `getColorScaleTicks.test.ts` | 9     | `charts/getColorScaleTicks.test.ts` |                                                                                    |
| `getColorScaleTicks.ts`      | 9     | `charts/getColorScaleTicks.ts`      | `getColorScaleTicks`                                                               |

## `charts/appearance/legend/`

| Datei             | Slice | aus                      | Symbole                                                   |
| ----------------- | ----- | ------------------------ | --------------------------------------------------------- |
| `ChartLegend.css` | 9     | `charts/ChartLegend.css` |                                                           |
| `ChartLegend.tsx` | 9     | `charts/ChartLegend.tsx` | `ChartLegend`, `ChartLegendProps`                         |
| `legend.ts`       | 8     | `charts/types.ts`        | `LEGEND_SECTION_FORM`, `LegendAppearance`, `LegendSymbol` |

## `charts/appearance/marks/`

| Datei                    | Slice | aus                                                           | Symbole                                                       |
| ------------------------ | ----- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `barShape.ts`            | 8     | `charts/types.ts`                                             | `BAR_SHAPE_GROUP_FORM`, `BarShape`                            |
| `dataColor.ts`           | 8     | `charts/types.ts`                                             | `DATA_COLOR_GROUP_FORM`, `DataColor`                          |
| `dataLabels.ts`          | 8     | `charts/types.ts`                                             | `DATA_LABELS_GROUP_FORM`, `DataLabels`, `getPlacementOptions` |
| `lineShape.ts`           | 8     | `charts/types.ts`                                             | `LINE_SHAPE_GROUP_FORM`, `LineCurve`, `LineShape`             |
| `marks.ts`               | 8     | `charts/types.ts`                                             | `MARKS_SECTION_FORM`, `MARK_KEYS`, `MarksAppearance`          |
| `PalettePreview.css`     | 8     | `charts/format/paletteOptions.css`                            |                                                               |
| `PalettePreview.tsx`     | 8     | `charts/format/paletteOptions.tsx`                            | `PalettePreview`                                              |
| `paletteOptions.test.ts` | 8     | `charts/format/paletteOptions.test.ts`                        |                                                               |
| `paletteOptions.ts`      | 8     | `charts/format/paletteOptions.tsx`, `charts/colorPalettes.ts` | `PALETTE_OPTIONS`, `getPaletteKey`                            |
| `pointShape.ts`          | 8     | `charts/types.ts`                                             | `POINT_SHAPE_GROUP_FORM`, `PointShape`                        |
| `sliceShape.ts`          | 8     | `charts/types.ts`                                             | `SLICE_SHAPE_GROUP_FORM`, `SliceShape`                        |

## `charts/appearance/`

| Datei                            | Slice | aus                                                                                                   | Symbole                               |
| -------------------------------- | ----- | ----------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `PartTitle.css`                  | 9     | `charts/ChartColorScale.css` (`.chart-color-scale-title`)                                             |                                       |
| `PartTitle.tsx`                  | 9     | neu: Achsentitel und Titel der Farbskala als HTML (8.5)                                               | `PartTitle`                           |
| `appearanceForms.test.ts`        | 8     | neu: Form-Regeln je Section, Groups je Mark                                                           |                                       |
| `getSidePlaceStyle.ts`           | 9     | neu: Platz von Legende und Farbskala an ihrer Seite; Padding, das auch Achsentitel am Plot ausrichtet | `getPlotPadding`, `getSidePlaceStyle` |
| `resolveChartAppearance.test.ts` | 8     | neu: kein `null` aus dem Stil übrig, Auto je Typ, eigene Werte bleiben                                |                                       |
| `resolveChartAppearance.ts`      | 8     | neu: macht jedes `null` aus Typ und Stil zu einem Wert; gibt `ChartAppearance` zurück (11.5)          | `resolveChartAppearance`              |
| `symbol.ts`                      | 8     | `charts/types.ts` (`ScatterSymbol`); Symbole von Punkten und Legende                                  | `CHART_SYMBOL_OPTIONS`, `ChartSymbol` |

## `charts/appearance/tooltip/`

| Datei              | Slice | aus                                                         | Symbole                                     |
| ------------------ | ----- | ----------------------------------------------------------- | ------------------------------------------- |
| `ChartTooltip.css` | 9     | `charts/EChartCanvas.css` (Tooltip-Zeilen)                  |                                             |
| `ChartTooltip.tsx` | 9     | neu: Fläche (`SurfaceLayers`) und Zeilen des Tooltips (8.5) | `ChartTooltip`                              |
| `tooltip.ts`       | 8     | `charts/types.ts`                                           | `TOOLTIP_SECTION_FORM`, `TooltipAppearance` |

## `charts/data/`

| Datei                      | Slice | aus                                                                                | Symbole                                                                                                       |
| -------------------------- | ----- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `chartFieldSlots.test.ts`  | 8     | neu: Slots je Typ, `fit`, Einstellungen je Slot, `setChartField`                   |                                                                                                               |
| `chartFieldSlots.ts`       | 8     | `charts/chartDropSlots.ts`, `charts/types.ts`                                      | `getChartFieldSlots`, `setChartField`                                                                         |
| `chartsApi.ts`             | 7     | `charts/chartsApi.ts`                                                              | `fetchChartQuery`, `fetchPointsQuery`                                                                         |
| `createChartQuery.test.ts` | 7     | `charts/createChartQuery.test.ts`                                                  |                                                                                                               |
| `createChartQuery.ts`      | 7     | `charts/createChartQuery.ts`                                                       | `createChartQuery`, `createHighlightQuery`, `createPointsQuery`                                               |
| `getChartTitle.test.ts`    | 7     | neu: Fälle von `getValueLabel`                                                     |                                                                                                               |
| `getChartTitle.ts`         | 7     | `charts/getChartTitle.ts`                                                          | `getDefaultAxisTitle`, `getDefaultChartTitle`, `getDefaultColorScaleTitle`, `getValueLabel`                   |
| `order.test.ts`            | 7     | `charts/data/categoryOrderOptions.test.ts`                                         |                                                                                                               |
| `order.ts`                 | 7     | `charts/data/categoryOrderOptions.ts`, `charts/types.ts`                           | `ChartLimit`, `ChartSort`, `ORDER_GROUP_FORM`, `SORT_OPTIONS`, `getLimitKey`, `getLimitOptions`, `getSortKey` |
| `resolveChartData.test.ts` | 7     | `charts/getEffectiveCategoryOrder.test.ts`, `charts/getEffectiveTimeGrain.test.ts` |                                                                                                               |
| `resolveChartData.ts`      | 7     | neu: macht `null` und Felder zu `ResolvedChartData`                                | `ColorMode`, `ResolvedChartData`, `resolveChartData`                                                          |
| `useChartResult.ts`        | 7 / 9 | neu: eine Abfrage je Chart; `ChartResult` exportiert für `PlotInput` (Slice 9)     | `ChartResult`, `useChartResult`                                                                               |

## `charts/echarts/`

| Datei                                    | Slice | aus                                                                                                   | Symbole                                                                                                                                      |
| ---------------------------------------- | ----- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `createAxesOptions.ts`                   | 9     | `charts/echarts/createAxesOptions.ts`                                                                 | `AxesOptions`, `CreateAxesOptionsParams`, `createAxesOptions`                                                                                |
| `createAxisLabelFormatter.ts`            | 9     | `charts/echarts/createAxisLabelFormatter.ts`                                                          | `AxisLabelFormatter`, `AxisLabelValue`, `createAxisDateFormatter`, `createAxisLabelFormatter`, `createAxisNumberFormatter`                   |
| `createBrushOption.ts`                   | 9     | `charts/echarts/createBrushOption.ts`                                                                 | `createBrushOption`, `syncBrush`                                                                                                             |
| `createColor.ts`                         | 9     | `charts/echarts/resolveColor.ts`                                                                      | `createColor`, `getPaletteColor`                                                                                                             |
| `createContinuousColorVisualMap.test.ts` | 9     | `charts/echarts/createContinuousColorVisualMap.test.ts`                                               |                                                                                                                                              |
| `createContinuousColorVisualMap.ts`      | 9     | `charts/echarts/createContinuousColorVisualMap.ts`                                                    | `CreateContinuousColorVisualMapParams`, `createContinuousColorVisualMap`, `getVisualMapColors`                                               |
| `createEChartOption.ts`                  | 9     | `charts/echarts/createEChartOption.ts`                                                                | `EChartOptionContext`, `EChartRender`, `createEChartOption`                                                                                  |
| `createEffectOption.ts`                  | 9     | `charts/echarts/createEffectOption.ts`                                                                | `EffectOption`, `createEffectOption`                                                                                                         |
| `createFillOption.ts`                    | 9     | `charts/echarts/createFillOption.ts`                                                                  | `FillOption`, `createFillOption`                                                                                                             |
| `createGridOption.test.ts`               | 13    | neu                                                                                                   |                                                                                                                                              |
| `createGridOption.ts`                    | 9     | `charts/echarts/createGridOption.ts`                                                                  | `createGridOption`, `getPlotInsets`                                                                                                          |
| `createLegendOption.ts`                  | 9     | `charts/echarts/createLegendOption.ts`                                                                | `LegendEntry`, `createLegendOption`                                                                                                          |
| `createPaintColor.test.ts`               | 9     | `charts/echarts/createPaintColor.test.ts`                                                             |                                                                                                                                              |
| `createPaintColor.ts`                    | 9     | `charts/echarts/createPaintColor.ts`                                                                  | `ColorStops`, `PaintColor`, `createPaintColor`                                                                                               |
| `createSelectionFromEvent.test.ts`       | 9     | neu: Kategorie, Zeitraum, Farbkategorie eines Punkts, Bereich aus dem Brush                           |                                                                                                                                              |
| `createSelectionFromEvent.ts`            | 9     | `charts/echarts/createSelectionFromEvent.ts`                                                          | `BrushEndEvent`, `createSelectionFromBrush`, `createSelectionFromEvent`                                                                      |
| `createSeriesLabelOption.ts`             | 9     | `charts/echarts/createSeriesLabelOption.ts`                                                           | `LabelParams`, `SeriesLabelOption`, `createLabelNumberFormatter`, `createSeriesLabelOption`                                                  |
| `createStrokeStyleOption.ts`             | 9     | `charts/echarts/createStrokeStyleOption.ts`                                                           | `BorderOption`, `StrokeStyleOption`, `createBorderOption`, `createStrokeStyleOption`                                                         |
| `createTextStyleOption.ts`               | 9     | `charts/echarts/createTextStyleOption.ts`                                                             | `TextStyleOption`, `createTextStyleOption`                                                                                                   |
| `createTooltipFormatter.test.ts`         | 9     | neu: Name und Format der Werte, ausgewählter Teil, Zeilen eines Punkts                                |                                                                                                                                              |
| `createTooltipFormatter.ts`              | 9     | `charts/echarts/createTooltipFormatter.ts`; liefert den Inhalt als Daten, `ChartTooltip` zeichnet ihn | `CreateTooltipFormatterParams`, `TooltipContent`, `TooltipFormatter`, `TooltipParam`, `TooltipRow`, `TooltipValue`, `createTooltipFormatter` |
| `createTooltipOption.ts`                 | 9     | `charts/echarts/createTooltipOption.ts`                                                               | `createTooltipOption`                                                                                                                        |

## `charts/echarts/plot/`

| Datei                              | Slice | aus                                                      | Symbole                                                                                                                |
| ---------------------------------- | ----- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `createAggregatedCartesianPlot.ts` | 9     | `charts/echarts/content/createAggregatedChartContent.ts` | `createAggregatedCartesianPlot`                                                                                        |
| `createAggregatedRadialPlot.ts`    | 9     | `charts/echarts/content/createPieChartContent.ts`        | `createAggregatedRadialPlot`                                                                                           |
| `createAggregatedSeriesOption.ts`  | 9     | `charts/echarts/content/createAggregatedSeriesOption.ts` | `AggregatedSeriesData`, `AggregatedSeriesOption`, `CreateAggregatedSeriesOptionParams`, `createAggregatedSeriesOption` |
| `createPlot.test.ts`               | 9     | `charts/echarts/content/createChartContent.test.ts`      |                                                                                                                        |
| `createPlot.ts`                    | 9     | `charts/echarts/content/createChartContent.ts`           | `createPlot`                                                                                                           |
| `createPointsCartesianPlot.ts`     | 9     | `charts/echarts/content/createScatterChartContent.ts`    | `CreatePointsSeriesParams`, `PointSymbolSize`, `PointValue`, `PointsData`, `createPointsCartesianPlot`                 |
| `plotTypes.ts`                     | 9     | `charts/echarts/content/chartContentTypes.ts`            | `PlotInput`, `PlotOption`                                                                                              |
| `selectionStyle.ts`                | 9     | `charts/echarts/content/selectionStyle.ts`               | `HIGHLIGHT_SERIES_PREFIX`                                                                                              |

## `dashboard/`

| Datei                      | Slice      | aus                                                      | Symbole                                              |
| -------------------------- | ---------- | -------------------------------------------------------- | ---------------------------------------------------- |
| `dashboard.ts`             | 11         | `workspace/types.ts`                                     | `Dashboard`, `DashboardContext`, `DEFAULT_DASHBOARD` |
| `dashboardReducer.test.ts` | 11         | `workspace/workspaceReducer.test.ts`                     |                                                      |
| `dashboardReducer.ts`      | 11         | `workspace/types.ts`, `workspace/workspaceReducer.ts`    | `DashboardAction`, `dashboardReducer`                |
| `migrations.ts`            | Persistenz | neu: baut ältere `Dashboard.version` beim Laden um       | `DASHBOARD_VERSION`, `migrateDashboard`              |
| `page.test.ts`             | 11         | neu: Form der Page, kein `null` übrig (11.5)             |                                                      |
| `page.ts`                  | 11         | neu: `DashboardPage`, `PAGE_SECTION_FORM`, `resolvePage` | `DashboardPage`, `PAGE_SECTION_FORM`, `resolvePage`  |

## `datasets/`

| Datei                  | Slice | aus                                   | Symbole                                                                                                                            |
| ---------------------- | ----- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `DataProfile.css`      | 16    | `datasets/DataProfile.css`            |                                                                                                                                    |
| `DataProfile.tsx`      | 16    | `datasets/DatasetProfileView.tsx`     | `DataProfile`, `DataProfileProps`, `DatasetStat`                                                                                   |
| `DatasetsProvider.tsx` | 6     | `datasets/useDatasets.ts`             | `DatasetsProvider`                                                                                                                 |
| `DatasetTree.css`      | 15    | `datasets/FieldList.css`              |                                                                                                                                    |
| `DatasetTree.tsx`      | 15    | `datasets/FieldList.tsx`              | `DatasetTree`, `DatasetTreeProps`                                                                                                  |
| `FieldChip.css`        | 15    | `datasets/FieldList.css`              |                                                                                                                                    |
| `FieldChip.tsx`        | 15    | `datasets/FieldList.tsx`              | `FieldChip`, `FieldChipProps`                                                                                                      |
| `FieldProfileTile.tsx` | 16    | `datasets/FieldProfileTile.tsx`       | `FieldProfileTile`, `FieldProfileTileProps`                                                                                        |
| `MiniHistogram.css`    | 16    | `shared/ui/display/MiniHistogram.css` |                                                                                                                                    |
| `MiniHistogram.tsx`    | 16    | `shared/ui/display/MiniHistogram.tsx` | `HistogramBar`, `MiniHistogram`, `MiniHistogramProps`                                                                              |
| `StatTile.css`         | 16    | `datasets/StatTile.css`               |                                                                                                                                    |
| `StatTile.tsx`         | 16    | `datasets/StatTile.tsx`               | `StatTile`, `StatTileProps`                                                                                                        |
| `Tile.css`             | 16    | `shared/ui/tiles/Tile.css`            |                                                                                                                                    |
| `Tile.tsx`             | 16    | `shared/ui/tiles/Tile.tsx`            | `Tile`, `TileProps`                                                                                                                |
| `datasetsApi.ts`       | 6     | `datasets/datasetsApi.ts`             | `DEMO_DATASET_ID`, `fetchDatasetProfile`, `fetchDatasetSummary`, `uploadDataset`                                                   |
| `fieldDistribution.ts` | 16    | `datasets/fieldDistribution.ts`       | `createDistributionBars`                                                                                                           |
| `fieldGroups.ts`       | 6     | `datasets/fieldGroups.ts`             | `FieldGroup`, `FieldGroupDefinition`, `FieldGroupKey`, `getFieldGroupDefinition`, `groupFieldProfiles`, `groupFields`              |
| `semanticRoles.ts`     | 6     | `datasets/semanticRoles.ts`           | `applySemanticRoleOverrides`, `getAllowedSemanticRoles`, `getSemanticRole`, `isCategoryField`, `isDateField`, `semanticRoleLabels` |
| `types.ts`             | 6     | `datasets/types.ts`                   | `DataField`, `DataRow`, `DataValue`, `Dataset`, `DatasetTab`, `FieldStatistics`, `SemanticRoleOverrides`                           |
| `useDatasets.ts`       | 6     | `datasets/useDatasets.ts`             | `LoadedDataset`, `UseDatasetsResult`, `useDatasets`                                                                                |

## `datasets/table/`

| Datei                        | Slice | aus                                     | Symbole                                                                  |
| ---------------------------- | ----- | --------------------------------------- | ------------------------------------------------------------------------ |
| `CheckList.css`              | 16    | `shared/ui/controls/CheckList.css`      |                                                                          |
| `CheckList.tsx`              | 16    | `shared/ui/controls/CheckList.tsx`      | `CheckList`, `CheckListOption`, `CheckListProps`, `CheckListSearch`      |
| `DataTable.css`              | 16    | `table/DataTable.css`                   |                                                                          |
| `DataTable.tsx`              | 16    | `table/DataTable.tsx`                   | `DataTable`, `DataTableProps`                                            |
| `DataTableColumnHeader.tsx`  | 16    | `table/DataTableColumnHeader.tsx`       | `DataTableColumnHeader`, `DataTableColumnHeaderProps`                    |
| `DataTableFilterControl.tsx` | 16    | `table/DataTableFilterControl.tsx`      | `DataTableFilterControl`                                                 |
| `DataTableFilterEditor.tsx`  | 16    | `table/DataTableFilterEditor.tsx`       | `DataTableFilterEditor`, `DataTableFilterEditorProps`, `FilterFormProps` |
| `DataTableRow.tsx`           | 16    | `table/DataTableRow.tsx`                | `DataTableRow`, `DataTableRowProps`                                      |
| `DataTableToolbar.tsx`       | 16    | `table/DataTableToolbar.tsx`            | `DataTableToolbar`, `DataTableToolbarProps`                              |
| `RangeControl.css`           | 16    | `shared/ui/controls/RangeControl.css`   |                                                                          |
| `RangeControl.tsx`           | 16    | `shared/ui/controls/RangeControl.tsx`   | `RangeControl`, `RangeControlProps`, `RangeControlStyle`                 |
| `measureSteps.ts`            | 16    | `table/measureSteps.ts`                 | `createMeasureSteps`                                                     |
| `rangeSteps.test.ts`         | 16    | `shared/ui/controls/rangeSteps.test.ts` |                                                                          |
| `rangeSteps.ts`              | 16    | `shared/ui/controls/rangeSteps.ts`      | `toStepIndices`, `toStepRange`                                           |
| `tableApi.ts`                | 16    | `table/tableApi.ts`                     | `fetchFieldValues`, `fetchTableQuery`                                    |
| `tableFilters.ts`            | 16    | `table/tableFilters.ts`                 | `formatTableFilter`, `setFieldFilter`                                    |
| `temporalSteps.ts`           | 16    | `table/temporalSteps.ts`                | `createTemporalSteps`                                                    |
| `types.ts`                   | 16    | `table/types.ts`                        | `DataTableColumn`                                                        |
| `useFieldValues.ts`          | 16    | `table/useFieldValues.ts`               | `useFieldValues`                                                         |
| `useTableRows.ts`            | 16    | `table/useTableRows.ts`                 | `TableRows`, `TableRowsState`, `useTableRows`                            |

## `editor/`

| Datei                   | Slice   | aus                                                   | Symbole                                                                                                                                   |
| ----------------------- | ------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `CanvasPanel.css`       | 13      | `workspace/CanvasPanel.css`                           |                                                                                                                                           |
| `CanvasPanel.tsx`       | 13      | `workspace/CanvasPanel.tsx`                           | `CanvasPanel`, `CanvasPanelProps`                                                                                                         |
| `DashboardFormat.tsx`   | 14      | `workspace/DashboardFormatPanel.tsx`                  | `DashboardFormat`, `DashboardFormatProps`                                                                                                 |
| `DashboardGrid.css`     | 13      | `workspace/CanvasPanel.css`                           |                                                                                                                                           |
| `DashboardGrid.tsx`     | 13      | `workspace/ChartGrid.tsx`                             | `DashboardGrid`, `DashboardGridProps`, `PlacePreview`                                                                                     |
| `EditorDnd.tsx`         | 13 / 15 | `workspace/types.ts`, `workspace/useWorkspaceDnd.ts`  | `DragPayload`, `DropTarget`, `EditorDnd`                                                                                                  |
| `EditorProvider.tsx`    | 12      | `workspace/useChartWorkspace.ts`                      | `EditorProvider`                                                                                                                          |
| `EditorToolbar.tsx`     | 12 / 13 | neu: aus `workspace/CanvasPanel.tsx` (Kopf)           | `EditorToolbar`, `EditorToolbarProps`                                                                                                     |
| `FieldDragOverlay.css`  | 15      | `workspace/DragPreviewOverlay.css`                    |                                                                                                                                           |
| `FieldDragOverlay.tsx`  | 15      | `workspace/DragPreviewOverlay.tsx`                    | `FieldDragOverlay`, `FieldDragOverlayProps`                                                                                               |
| `GridItem.css`          | 13      | `styles/canvas/ChartItem.css`                         |                                                                                                                                           |
| `GridItem.tsx`          | 13      | `objects/ObjectFrame.tsx`                             | `GridItem`, `GridItemProps`                                                                                                               |
| `InsertVisual.tsx`      | 13      | neu                                                   | `InsertVisual`, `InsertVisualProps`                                                                                                       |
| `InspectorPanel.tsx`    | 12 / 14 | `workspace/BuildPanel.tsx`                            | `InspectorPanel`, `InspectorPanelProps`, `InspectorTab`, `OpenSections`                                                                   |
| `NavigatorPanel.tsx`    | 12      | `workspace/BuildPanel.tsx`                            | `NavigatorPanel`, `NavigatorPanelProps`, `NavigatorTab`                                                                                   |
| `VisualProvider.tsx`    | 14      | neu: gibt Canvas und Inspector den `VisualContext`    | `VisualProvider`                                                                                                                          |
| `VisualHandles.css`     | 13      | `styles/canvas/ChartItem.css`                         |                                                                                                                                           |
| `VisualHandles.tsx`     | 13      | `objects/ObjectFrame.tsx`                             | `VisualHandles`, `VisualHandlesProps`                                                                                                     |
| `VisualMenu.css`        | 13      | neu                                                   |                                                                                                                                           |
| `VisualMenu.tsx`        | 13      | `objects/ObjectFrame.tsx`                             | `VisualMenu`, `VisualMenuProps`                                                                                                           |
| `editorHistory.test.ts` | 12      | `workspace/workspaceHistory.test.ts`                  |                                                                                                                                           |
| `editorHistory.ts`      | 12      | `workspace/workspaceHistory.ts`                       | `ApplyAction`, `EditorHistoryAction`, `EditorHistoryState`, `EditorSnapshot`, `QuickEdit`, `editorHistoryReducer`, `initialEditorHistory` |
| `editorReducer.test.ts` | 12      | `workspace/workspaceReducer.test.ts`                  |                                                                                                                                           |
| `editorReducer.ts`      | 12      | `workspace/types.ts`, `workspace/workspaceReducer.ts` | `EditorAction`, `EditorState`, `editorReducer`, `initialEditorState`                                                                      |
| `findCanvas.ts`         | 13      | neu                                                   | `findCanvas`                                                                                                                              |
| `useEditor.ts`          | 12      | `workspace/useChartWorkspace.ts`                      | `EditorContext`, `UseEditorResult`, `useEditor`                                                                                           |
| `useWorkspaceLayout.ts` | 12      | `app/useWorkspaceLayout.ts`                           | `UseWorkspaceLayoutResult`, `useWorkspaceLayout`                                                                                          |

## `editor/commands/`

| Datei                    | Slice   | aus                           | Symbole                                                                                 |
| ------------------------ | ------- | ----------------------------- | --------------------------------------------------------------------------------------- |
| `CommandButton.tsx`      | 12      | `app/CommandButton.tsx`       | `CommandButton`, `CommandButtonProps`                                                   |
| `commands.ts`            | 12 / 13 | `app/types.ts`                | `CommandScope`, `CommandShortcut`, `EditorCommand`, `EditorCommandId`, `EditorCommands` |
| `formatShortcut.ts`      | 12      | `app/formatShortcut.ts`       | `formatShortcut`                                                                        |
| `isEditableTarget.ts`    | 13      | `app/useCommandShortcuts.ts`  | `isEditableTarget`                                                                      |
| `useCommandShortcuts.ts` | 12      | `app/useCommandShortcuts.ts`  | `useCommandShortcuts`                                                                   |
| `useEditorCommands.ts`   | 12 / 13 | `app/useWorkspaceCommands.ts` | `useEditorCommands`                                                                     |

## `(src)/`

| Datei       | Slice | aus         | Symbole |
| ----------- | ----- | ----------- | ------- |
| `index.css` | 1     | `index.css` |         |
| `main.tsx`  | 1     | `main.tsx`  |         |

## `queries/`

| Datei             | Slice | aus                                           | Symbole                                                                                                                                                         |
| ----------------- | ----- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aggregations.ts` | 6 / 7 | `queries/types.ts`, `queries/aggregations.ts` | `AGGREGATIONS`, `AGGREGATION_CONTROL_FORM`, `Aggregation`, `MEASURE_AGGREGATION_CONTROL_FORM`, `getAggregatedLabel`, `getAggregationOptions`, `getAggregations` |
| `queryFilter.ts`  | 6     | `queries/types.ts`                            | `QueryFilter`                                                                                                                                                   |

## `queries/selection/`

| Datei                   | Slice | aus                                                                | Symbole                                                                                                                                                                    |
| ----------------------- | ----- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dataSelection.test.ts` | 6     | `queries/selection/dataSelection.test.ts`                          |                                                                                                                                                                            |
| `dataSelection.ts`      | 6     | `queries/selection/types.ts`, `queries/selection/dataSelection.ts` | `DataSelection`, `SelectionFilter`, `formatSelectionLabel`, `getRowSelection`, `getSelectionQueryFilters`, `isRowInSelection`, `isSameSelection`, `matchesSelectionFilter` |

## `shared/api/`

| Datei         | Slice | aus                    | Symbole                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------- | ----- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `client.ts`   | 1     | `shared/api/client.ts` | `RequestOptions`, `get`, `post`, `postJson`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `schema.ts`   | 1     | `shared/api/schema.ts` | `$defs`, `AiCommandRequest`, `AiCommandResult`, `AiTypeRule`, `AiVisualContext`, `BodyCreateDatasetDatasetsPost`, `CardQueryRequest`, `CardQueryResult`, `ChartQueryPoint`, `ChartQueryRequest`, `ChartQueryResult`, `DatasetProfile`, `DatasetSummary`, `DateRangeFilter`, `DimensionStatistics`, `Field`, `FieldProfile`, `FieldValues`, `HttpValidationError`, `MeasureStatistics`, `PhysicalType`, `PointsQueryRequest`, `PointsQueryResult`, `RangeFilter`, `SemanticRole`, `SortDirection`, `TableQueryRequest`, `TableQueryResult`, `TableSort`, `TemporalStatistics`, `TimeGrain`, `ValidationError`, `ValueCount`, `ValuesFilter`, `components`, `operations`, `paths`, `webhooks` |
| `useQuery.ts` | 1     | `shared/useQuery.ts`   | `Query`, `QueryOptions`, `QueryState`, `useQuery`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

## `shared/blocks/`

| Datei                | Slice | aus                                                                                   | Symbole                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| -------------------- | ----- | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `alignment.ts`       | 3 / 4 | `shared/alignment.ts`, `shared/ui/groups/alignmentOptions.ts`                         | `ALIGNMENT_LABELS`, `ALIGNMENT_OPTIONS`, `Alignment`, `VERTICAL_ALIGNMENT_OPTIONS`                                                                                                                                                                                                                                                                                                                                                                          |
| `anchor.ts`          | 3 / 4 | `shared/position.ts`                                                                  | `ANCHOR_CONTROL_FORM`, `Anchor`, `Orientation`, `Side`, `getAnchorLabel`, `getSideOrientation`, `isSide`                                                                                                                                                                                                                                                                                                                                                    |
| `blockForms.test.ts` | 4     | neu                                                                                   |                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `color.ts`           | 3     | `shared/colorValue.ts`                                                                | `Color`, `fillColor`, `getColorCss`, `getColorKey`, `mixColors`, `normalizeHex`                                                                                                                                                                                                                                                                                                                                                                             |
| `dateFormat.ts`      | 4     | `shared/format/valueFormats.ts`                                                       | `DATE_PRESETS_BY_GRAIN`, `DATE_PRESET_LABELS`, `DateFormat`, `DatePreset`, `createDateFormatControlForm`                                                                                                                                                                                                                                                                                                                                                    |
| `fill.ts`            | 4     | `shared/fill.ts`                                                                      | `FILL_GROUP_FORM`, `Fill`, `NEW_PAINT`, `getPaintsCss`                                                                                                                                                                                                                                                                                                                                                                                                      |
| `markEffect.test.ts` | 4     | neu                                                                                   |                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `markEffect.ts`      | 4     | `shared/effect.ts`                                                                    | `MARK_EFFECT_GROUP_FORM`, `MarkEffect`, `createMarkEffect`                                                                                                                                                                                                                                                                                                                                                                                                  |
| `material.ts`        | 4     | `shared/effect.ts`, `shared/surface.ts`                                               | `DEFAULT_GRAIN`, `Grain`, `MATERIAL_GROUP_FORM`, `Material`                                                                                                                                                                                                                                                                                                                                                                                                 |
| `numberFormat.ts`    | 4     | `shared/format/valueFormats.ts`                                                       | `CURRENCY_OPTIONS`, `CurrencyCode`, `DEFAULT_NUMBER_FORMAT`, `NOTATION_OPTIONS`, `NUMBER_FORMAT_GROUP_FORM`, `NumberFormat`, `NumberFormatType`                                                                                                                                                                                                                                                                                                             |
| `paint.test.ts`      | 4     | `shared/paint.test.ts`                                                                |                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `paint.ts`           | 3 / 4 | `shared/paint.ts`                                                                     | `DEFAULT_GRADIENT_ANGLE`, `DEFAULT_RADIAL_SHAPE`, `GradientStop`, `LinearPaint`, `PAINT_KINDS`, `PAINT_KIND_LABELS`, `Paint`, `PaintKind`, `RadialPaint`, `RadialShape`, `SolidPaint`, `changePaintKind`, `createColorStops`, `createLinearPaint`, `createSolidPaint`, `getAddedStopPosition`, `getGradientStopAt`, `getGradientStopsCss`, `getLinearGradientPoints`, `getPaintColor`, `getPaintCss`, `getSortedStops`, `hasDataColor`, `placeGradientStop` |
| `place.ts`           | 6     | `workspace/chartLayout.ts`                                                            | `Place`                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `position.ts`        | 4     | `shared/position.ts`                                                                  | `POSITION_GROUP_FORM`, `Position`                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `shadow.ts`          | 4     | `shared/effect.ts`                                                                    | `DEFAULT_SHADOW`, `SHADOW_GROUP_FORM`, `Shadow`                                                                                                                                                                                                                                                                                                                                                                                                             |
| `shape.ts`           | 4     | `shared/surface.ts`                                                                   | `DEFAULT_SHAPE`, `SHAPE_GROUP_FORM`, `Shape`                                                                                                                                                                                                                                                                                                                                                                                                                |
| `size.ts`            | 4     | `shared/layout.ts`                                                                    | `SIZE_GROUP_FORM`, `Size`                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `spacing.ts`         | 4     | `shared/layout.ts`                                                                    | `DEFAULT_SPACING`, `SPACING_GROUP_FORM`, `Spacing`                                                                                                                                                                                                                                                                                                                                                                                                          |
| `stroke.ts`          | 4     | `shared/strokeStyle.ts`                                                               | `LINE_STYLE_OPTIONS`, `LineStyle`, `STROKE_GROUP_FORM`, `Stroke`                                                                                                                                                                                                                                                                                                                                                                                            |
| `surface.test.ts`    | 4     | neu                                                                                   |                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `surface.ts`         | 4     | `shared/surface.ts`                                                                   | `SURFACE_GROUP_ENTRIES`, `Surface`, `SurfaceStyle`, `getSurfaceStyle`                                                                                                                                                                                                                                                                                                                                                                                       |
| `surfaceShadow.ts`   | 4     | `shared/effect.ts`, `shared/surface.ts`                                               | `DEFAULT_INNER_SHADOW`, `SURFACE_SHADOW_GROUP_FORM`, `SURFACE_SHADOW_OPTIONS`, `SurfaceShadow`, `createSurfaceShadow`, `getShadowsCss`                                                                                                                                                                                                                                                                                                                      |
| `textStyle.test.ts`  | 4     | `shared/ui/groups/fontFaceOptions.test.ts`                                            |                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `textStyle.ts`       | 4     | `shared/textStyle.ts`, `shared/ui/groups/fontFaceOptions.ts`                          | `FONT_FACES`, `FontFace`, `TEXT_STYLE_GROUP_FORM`, `TextStyle`, `fillTextStyle`, `getTextFaceCss`, `getTextStyleCss`                                                                                                                                                                                                                                                                                                                                        |
| `timeGrain.test.ts`  | 4     | `shared/timeGrain.test.ts`                                                            |                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `timeGrain.ts`       | 4     | `shared/format/formatDate.ts`, `shared/format/valueFormats.ts`, `shared/timeGrain.ts` | `TIME_GRAIN_CONTROL_FORM`, `TIME_GRAIN_OPTIONS`, `addTimeGrain`, `getPeriodEnd`, `parseDateValue`, `toIsoDate`                                                                                                                                                                                                                                                                                                                                              |
| `title.test.ts`      | 9     | neu: `getTitleCss` mit und ohne `wrap`, Ausrichtung                                   |                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `title.ts`           | 4     | `shared/title.ts`; `getTitleCss` aus Slice 9                                          | `DEFAULT_TITLE`, `TITLE_GROUP_FORM`, `Title`, `fillTitle`, `getTitleCss`, `toTitleText`                                                                                                                                                                                                                                                                                                                                                                     |

## `shared/`

| Datei                | Slice | aus                                                                        | Symbole                                                      |
| -------------------- | ----- | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `config.ts`          | 1     | `shared/config.ts`                                                         | `LOCALE`                                                     |
| `mergePatch.test.ts` | 11    | neu                                                                        |                                                              |
| `mergePatch.ts`      | 11    | neu: gleicher Inhalt gibt dasselbe Objekt (3.3)                            | `mergePatch`                                                 |
| `pathIcons.ts`       | 8     | neu: `createLineIcon` aus `shared/blocks/stroke.ts`, Buchstaben X, Y, W, H | `LetterH`, `LetterW`, `LetterX`, `LetterY`, `createPathIcon` |
| `platform.ts`        | 12    | `shared/platform.ts`                                                       | `isMac`                                                      |

## `shared/format/`

| Datei                  | Slice | aus                                | Symbole                                                                                                                   |
| ---------------------- | ----- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `formatDate.test.ts`   | 4     | `shared/format/formatDate.test.ts` |                                                                                                                           |
| `formatDate.ts`        | 4     | `shared/format/formatDate.ts`      | `DateFormatter`, `PresetFormat`, `createDateFormatter`, `formatDate`, `resolveDatePreset`                                 |
| `formatNumber.test.ts` | 4     | neu                                |                                                                                                                           |
| `formatNumber.ts`      | 4     | `shared/format/formatNumber.ts`    | `NumberFormatter`, `createNumberFormatter`, `formatCompactNumber`, `formatNumber`, `formatPercent`, `resolveNumberFormat` |

## `shared/ui/controls/`

| Datei                       | Slice  | aus                                                                           | Symbole                                                                                           |
| --------------------------- | ------ | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `AnchorControl.css`         | 14     | `shared/ui/groups/PositionGroup.css`                                          |                                                                                                   |
| `AnchorControl.tsx`         | 3 / 14 | `shared/ui/groups/PositionGroup.tsx`                                          | `AnchorControl`, `AnchorControlForm`                                                              |
| `ColorControl.css`          | 14     | neu                                                                           |                                                                                                   |
| `ColorControl.tsx`          | 3 / 14 | neu: `kind: 'color'`                                                          | `ColorControl`, `ColorControlForm`                                                                |
| `ColorPicker.css`           | 14     | `shared/ui/groups/ColorGroup.css`                                             |                                                                                                   |
| `ColorPicker.tsx`           | 14     | `shared/ui/groups/ColorGroup.tsx`                                             | `ColorPicker`, `ColorPickerProps`                                                                 |
| `GalleryControl.css`        | 14     | `dashboardStyle/StyleGallery.css`                                             |                                                                                                   |
| `GalleryControl.tsx`        | 3 / 14 | `dashboardStyle/StyleGallery.tsx`                                             | `GalleryControl`, `GalleryControlForm`                                                            |
| `ListControl.tsx`           | 3 / 14 | neu: `kind: 'list'`                                                           | `ListControl`, `ListControlForm`, `ListItemSummary`                                               |
| `NumberControl.css`         | 14     | `shared/ui/controls/NumberControl.css`                                        |                                                                                                   |
| `NumberControl.tsx`         | 3 / 14 | `shared/ui/controls/NumberControl.tsx`                                        | `NumberControl`, `NumberControlForm`                                                              |
| `PaintControl.css`          | 14     | `shared/ui/containers/PaintEditor.css`                                        |                                                                                                   |
| `PaintControl.tsx`          | 3 / 14 | `shared/ui/containers/PaintEditor.tsx`, `shared/ui/controls/PaintControl.tsx` | `PaintControl`, `PaintControlForm`, `PaintControlProps`                                           |
| `SegmentedControl.css`      | 14     | `shared/ui/controls/SegmentedControl.css`, `shared/ui/groups/StrokeGroup.css` |                                                                                                   |
| `SegmentedControl.tsx`      | 3 / 14 | `shared/ui/controls/SegmentedControl.tsx`                                     | `SegmentedControl`, `SegmentedControlForm`                                                        |
| `SelectControl.tsx`         | 3 / 14 | `shared/ui/controls/SelectControl.tsx`                                        | `SelectControl`, `SelectControlForm`                                                              |
| `SliderControl.css`         | 14     | neu                                                                           |                                                                                                   |
| `SliderControl.tsx`         | 3 / 14 | neu: `kind: 'slider'`                                                         | `SliderControl`, `SliderControlForm`, `SliderStyle`                                               |
| `StopsControl.css`          | 14     | `shared/ui/controls/GradientBarControl.css`                                   |                                                                                                   |
| `StopsControl.tsx`          | 3 / 14 | `shared/ui/controls/GradientBarControl.tsx`                                   | `StopsControl`, `StopsControlForm`, `StopsControlProps`                                           |
| `TextControl.tsx`           | 3 / 14 | neu: `kind: 'text'`                                                           | `TextControl`, `TextControlForm`                                                                  |
| `ToggleControl.css`         | 14     | neu                                                                           |                                                                                                   |
| `ToggleControl.tsx`         | 3 / 14 | neu: `kind: 'toggle'`                                                         | `ToggleControl`, `ToggleControlForm`                                                              |
| `anchorOptions.test.ts`     | 14     | `shared/ui/groups/positionOptions.test.ts`                                    |                                                                                                   |
| `anchorOptions.ts`          | 14     | `shared/ui/groups/positionOptions.ts`                                         | `GridPosition`, `PositionKey`, `getPositionOptions`, `toPosition`, `toPositionKey`                |
| `colorPresets.ts`           | 3      | `shared/ui/controls/colorPresets.ts`                                          | `ColorPreset`                                                                                     |
| `controls.ts`               | 14     | neu: `CONTROLS`: kind → Komponente, über `FormProvider` gereicht              | `CONTROLS`                                                                                        |
| `createShownNumber.test.ts` | 14     | neu                                                                           |                                                                                                   |
| `createShownNumber.ts`      | 14     | neu: Zahl, Grenzen und Einheit für Zahlenfeld und Regler                      | `NumberForm`, `createShownNumber`                                                                 |
| `numberUnits.test.ts`       | 1      | `shared/ui/controls/numberUnits.test.ts`                                      |                                                                                                   |
| `numberUnits.tsx`           | 1      | `shared/ui/controls/numberUnits.tsx`                                          | `NUMBER_UNITS`, `NumberUnit`, `NumberUnitSpec`, `ShownNumber`, `getShownNumber`, `toStoredNumber` |
| `useScrub.test.ts`          | 1      | `shared/ui/controls/useScrub.test.ts`                                         |                                                                                                   |
| `useScrub.ts`               | 1      | `shared/ui/controls/useScrub.ts`                                              | `DragState`, `ScrubOptions`, `getScrubValue`, `useScrub`                                          |

## `shared/ui/display/`

| Datei                     | Slice | aus                                                                  | Symbole                                                                                      |
| ------------------------- | ----- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `EmptyState.css`          | 1     | `shared/ui/display/EmptyState.css`                                   |                                                                                              |
| `EmptyState.tsx`          | 1     | `shared/ui/display/EmptyState.tsx`                                   | `EmptyState`, `EmptyStateIconVariant`, `EmptyStateProps`, `EmptyStateSize`, `EmptyStateTone` |
| `ErrorBoundary.tsx`       | 12    | neu: fängt Renderfehler je Workspace und je Visual (10.6)            | `ErrorBoundary`, `ErrorBoundaryProps`, `ErrorBoundaryState`                                  |
| `IconBadge.css`           | 1     | `shared/ui/display/IconBadge.css`                                    |                                                                                              |
| `IconBadge.tsx`           | 1     | `shared/ui/display/IconBadge.tsx`                                    | `IconBadge`, `IconBadgeProps`                                                                |
| `OptionLabel.css`         | 1     | `shared/ui/display/OptionLabel.css`                                  |                                                                                              |
| `OptionLabel.tsx`         | 1     | `shared/ui/display/OptionLabel.tsx`                                  | `OptionLabel`, `OptionLabelProps`                                                            |
| `Panel.css`               | 12    | `shared/ui/containers/Panel.css`                                     |                                                                                              |
| `Panel.tsx`               | 12    | `shared/ui/containers/Panel.tsx`                                     | `Panel`, `PanelLayout`, `PanelProps`, `PanelSide`                                            |
| `Surface.css`             | 5     | `shared/ui/display/Surface.css`                                      |                                                                                              |
| `SurfaceBorder.tsx`       | 5     | `shared/ui/display/SurfaceBorder.tsx`                                | `SurfaceBorder`, `SurfaceBorderProps`, `SurfaceBorderStyle`                                  |
| `SurfaceLayers.tsx`       | 5     | `shared/ui/display/SurfaceLayers.tsx`                                | `SurfaceLayers`, `SurfaceLayersProps`                                                        |
| `getResizeCursor.test.ts` | 12    | neu                                                                  |                                                                                              |
| `getResizeCursor.ts`      | 12    | neu: Mauszeiger eines Griffs, an der Grenze nur eine Richtung (10.6) | `ResizeDirection`, `ResizeRoom`, `getResizeCursor`                                           |
| `Toolbar.css`             | 12    | neu                                                                  |                                                                                              |
| `Toolbar.tsx`             | 12    | neu: links, Mitte, rechts                                            | `Toolbar`, `ToolbarProps`                                                                    |

## `shared/ui/form/`

| Datei                   | Slice  | aus                                              | Symbole                                                                                                                             |
| ----------------------- | ------ | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `Control.css`           | 14     | `shared/ui/controls/Control.css`                 |                                                                                                                                     |
| `Control.tsx`           | 3 / 14 | neu: `ControlForm` + `Control`                   | `AnyControlForm`, `AnyFormContext`, `Control`, `ControlForm`, `ControlKind`, `ControlKindForm`, `ControlProps`, `ShownControlProps` |
| `FormHead.css`          | 14     | neu                                              |                                                                                                                                     |
| `FormHead.tsx`          | 14     | `shared/ui/groups/Group.tsx`                     | `FormHead`, `FormHeadProps`                                                                                                         |
| `Group.css`             | 14     | `shared/ui/groups/Group.css`                     |                                                                                                                                     |
| `Group.tsx`             | 3 / 14 | `shared/ui/groups/Group.tsx`                     | `AnyGroupForm`, `AnyLimits`, `BooleanKeyOf`, `Group`, `GroupEntry`, `GroupForm`, `GroupProps`                                       |
| `Row.css`               | 14     | `shared/ui/rows/Row.css`                         |                                                                                                                                     |
| `Row.tsx`               | 3 / 14 | `shared/ui/rows/Row.tsx`                         | `AnyRow`, `Row`, `RowForm`, `RowProps`, `RowRemove`                                                                                 |
| `Section.css`           | 14     | neu                                              |                                                                                                                                     |
| `Section.tsx`           | 3 / 14 | neu: `SectionForm` + `Section`                   | `AnyGroupEntry`, `AnySectionForm`, `GetLimits`, `Section`, `SectionForm`, `SectionProps`                                            |
| `VisibilityControl.tsx` | 14     | `shared/ui/controls/VisibilityControl.tsx`       | `VisibilityControl`, `VisibilityControlProps`                                                                                       |
| `autoValue.test.ts`     | 14     | neu                                              |                                                                                                                                     |
| `autoValue.ts`          | 14     | neu: wo es Auto gibt und was dann gälte (11.7)   | `AutoSource`, `AutoState`, `getAutoState`                                                                                           |
| `createParts.test.ts`   | 14     | `shared/ui/groups/createParts.test.ts`           |                                                                                                                                     |
| `createParts.ts`        | 14     | `shared/ui/groups/createParts.ts`                | `Block`, `ChangeOptions`, `Part`, `PartSource`, `createPart`, `createParts`, `getBlock`                                             |
| `form.test.ts`          | 3      | neu: Typ-Test der Grammatik                      |                                                                                                                                     |
| `formEnvironment.ts`    | 14     | neu: Context mit den Controls                    | `ControlTable`, `FormEnvironment`, `FormProvider`, `useFormEnvironment`                                                             |
| `formRules.test.ts`     | 3      | neu                                              |                                                                                                                                     |
| `formRules.ts`          | 3      | neu: Regeln der Form-Tests (13.1)                | `getGroupFormIssues`, `getSectionFormIssues`                                                                                        |
| `getShownRows.test.ts`  | 14     | neu                                              |                                                                                                                                     |
| `getShownRows.ts`       | 14     | neu: welche Zeilen eine Group gerade zeigt (6.3) | `GroupSource`, `ShownControl`, `ShownRow`, `getShownRows`, `getVariantRows`                                                         |

## `shared/ui/primitives/`

| Datei                   | Slice   | aus                                                                                 | Symbole                                                                                                                 |
| ----------------------- | ------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Button.css`            | 1       | `shared/ui/primitives/Button.css`                                                   |                                                                                                                         |
| `Button.tsx`            | 1       | `shared/ui/primitives/Button.tsx`                                                   | `Button`, `ButtonContent`, `ButtonKind`, `ButtonOptions`, `ButtonProps`, `ButtonSize`, `ButtonVariant`                  |
| `Chip.css`              | 1       | `shared/ui/primitives/Chip.css`                                                     |                                                                                                                         |
| `Chip.tsx`              | 1       | `shared/ui/primitives/Chip.tsx`                                                     | `Chip`, `ChipProps`                                                                                                     |
| `EditableText.css`      | 1 / 13  | `shared/ui/EditableText.css`                                                        |                                                                                                                         |
| `EditableText.tsx`      | 1       | `shared/ui/EditableText.tsx`                                                        | `EditableText`, `EditableTextProps`                                                                                     |
| `IconButton.css`        | 1 / 14  | `shared/ui/primitives/IconButton.css`                                               |                                                                                                                         |
| `IconButton.tsx`        | 1       | `shared/ui/primitives/IconButton.tsx`                                               | `IconButton`, `IconButtonProps`                                                                                         |
| `Input.tsx`             | 1       | `shared/ui/primitives/Input.tsx`                                                    | `Input`, `InputMode`, `InputProps`                                                                                      |
| `NumberInput.css`       | 1       | `shared/ui/primitives/NumberInput.css`                                              |                                                                                                                         |
| `NumberInput.tsx`       | 1       | `shared/ui/primitives/NumberInput.tsx`                                              | `NumberInput`, `NumberInputProps`                                                                                       |
| `Menu.css`              | 13      | neu                                                                                 |                                                                                                                         |
| `Menu.tsx`              | 13      | neu: Aktionen, kein Select (6.6)                                                    | `Menu`, `MenuItem`, `MenuProps`                                                                                         |
| `Popover.css`           | 13 / 14 | `shared/ui/primitives/Popover.css`                                                  |                                                                                                                         |
| `Popover.tsx`           | 13 / 14 | `shared/ui/primitives/Popover.tsx`                                                  | `Popover`, `PopoverProps`, `PopoverRole`, `PopoverTriggerProps`, `PopoverVariant`                                       |
| `SelectButton.css`      | 1 / 14  | `shared/ui/primitives/SelectButton.css`                                             |                                                                                                                         |
| `SelectButton.tsx`      | 1 / 14  | `shared/ui/primitives/SelectButton.tsx`                                             | `SelectButton`, `SelectButtonProps`                                                                                     |
| `SelectMenu.css`        | 14      | `shared/ui/primitives/SelectMenu.css`                                               |                                                                                                                         |
| `SelectMenu.tsx`        | 14      | `shared/ui/primitives/SelectMenu.tsx`                                               | `OptionListProps`, `OptionRowProps`, `SelectMenu`, `SelectMenuProps`                                                    |
| `SwatchButton.css`      | 1       | `shared/ui/primitives/SwatchButton.css`                                             |                                                                                                                         |
| `SwatchButton.tsx`      | 1       | `shared/ui/primitives/SwatchButton.tsx`                                             | `SwatchButton`, `SwatchButtonProps`                                                                                     |
| `Tabs.css`              | 12 / 14 | neu; bis Slice 14 in `editor/`                                                      |                                                                                                                         |
| `Tabs.tsx`              | 12 / 14 | neu; bis Slice 14 in `editor/`                                                      | `TabItem`, `Tabs`, `TabsProps`                                                                                          |
| `TextInput.css`         | 1       | `shared/ui/primitives/TextInput.css`                                                |                                                                                                                         |
| `TextInput.tsx`         | 1       | `shared/ui/primitives/TextInput.tsx`                                                | `TextInput`, `TextInputProps`, `TextInputVariant`                                                                       |
| `TreeView.tsx`          | 15      | neu: Baum mit Tastatur (WAI-ARIA Tree)                                              | `TreeView`                                                                                                              |
| `getFocusIndex.test.ts` | 13      | neu                                                                                 |                                                                                                                         |
| `getFocusIndex.ts`      | 13      | neu: Pfeiltasten in Tabs und Menü                                                   | `getFocusIndex`                                                                                                         |
| `inputDraft.test.ts`    | 1       | `shared/ui/primitives/inputDraft.test.ts`                                           |                                                                                                                         |
| `inputDraft.ts`         | 1       | `shared/ui/primitives/inputDraft.ts`                                                | `DraftKeyAction`, `NumberBounds`, `NumberDraft`, `boundNumber`, `getArrowSteps`, `getDraftKeyAction`, `readNumberDraft` |
| `optionItem.test.ts`    | 8 / 14  | neu: `createAutoOption`, `findOption`                                               |                                                                                                                         |
| `moveFocus.ts`          | 14      | neu: aus `Menu.tsx`, Pfeiltasten in `Menu` und `SelectMenu`                         | `moveFocus`                                                                                                             |
| `optionItem.ts`         | 1 / 14  | `shared/optionItem.ts`; `createAutoOption` neu in Slice 8, `findOption` in 14 (6.6) | `OptionItem`, `Primitive`, `createAutoOption`, `findOption`                                                             |
| `popoverContext.ts`     | 1 / 14  | `shared/ui/primitives/popoverContext.ts`                                            | `ClosePopover`, `OpenedByHover`                                                                                         |
| `useDraftValue.ts`      | 1       | `shared/useDraftValue.ts`                                                           | `useDraftValue`                                                                                                         |

## `shared/ui/theme/`

| Datei           | Slice | aus                    | Symbole |
| --------------- | ----- | ---------------------- | ------- |
| `base.css`      | 1     | `styles/base.css`      |         |
| `themes.css`    | 1     | `styles/themes.css`    |         |
| `tokens.css`    | 1     | `styles/tokens.css`    |         |
| `utilities.css` | 1     | `styles/utilities.css` |         |

## `style/`

| Datei                    | Slice | aus                                                                        | Symbole                                                                                                    |
| ------------------------ | ----- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `StylePreview.css`       | 5     | `dashboardStyle/StyleGallery.css`                                          |                                                                                                            |
| `StylePreview.tsx`       | 5     | `dashboardStyle/StyleGallery.tsx`                                          | `PreviewContainerProps`, `StylePreview`, `StylePreviewProps`, `StylePreviewStyle`                          |
| `getNullPaths.ts`        | 10    | `resolveChartAppearance.test.ts`: Helfer für die Tests der Resolver (11.5) | `getNullPaths`                                                                                             |
| `resolveStyle.ts`        | 5     | `dashboardStyle/types.ts`, `dashboardStyle/resolveStyle.ts`                | `ResolvedStyle`, `resolveStyle`                                                                            |
| `resolveSurface.test.ts` | 5     | neu: kein `null` übrig (11.5)                                              |                                                                                                            |
| `resolveSurface.ts`      | 5     | neu: Fläche je Stelle aus dem Stil (`material`, `border`, `shadows`)       | `resolveSurface`                                                                                           |
| `styleColorPresets.ts`   | 5     | `dashboardStyle/styleColorPresets.ts`                                      | `createStyleColorPresets`                                                                                  |
| `styleRecipes.test.ts`   | 5     | neu: Form und Kontext der Stil-Section                                     |                                                                                                            |
| `styleRecipes.ts`        | 5     | `dashboardStyle/types.ts`, `dashboardStyle/styleRecipes.ts`                | `ColorScheme`, `GRAPHITE`, `PageGlow`, `STYLE_RECIPES`, `STYLE_SECTION_FORM`, `StyleColors`, `StyleRecipe` |
| `styleSurfaces.ts`       | 5     | `dashboardStyle/types.ts`, `dashboardStyle/materials.ts`                   | `MaterialPreset`, `StyleSurface`, `SurfacePlace`, `createStyleSurfaces`                                    |
| `styleToTokens.test.ts`  | 5     | neu                                                                        |                                                                                                            |
| `styleToTokens.ts`       | 5     | neu: CSS-Variablen aus dem Stil für alles auf der Page                     | `styleToTokens`                                                                                            |

## `visuals/`

| Datei                    | Slice | aus                                                                                                 | Symbole                                                                                                                                                                          |
| ------------------------ | ----- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `FieldControl.tsx`       | 15    | neu: ein Feld-Slot                                                                                  | `FieldControl`, `FieldControlProps`                                                                                                                                              |
| `FieldDropOverlay.css`   | 15    | `objects/ObjectDropOverlay.css`                                                                     |                                                                                                                                                                                  |
| `FieldDropOverlay.tsx`   | 15    | `objects/ObjectDropOverlay.tsx`                                                                     | `FieldDropBoxProps`, `FieldDropOverlay`, `FieldDropOverlayProps`                                                                                                                 |
| `VisualFormat.tsx`       | 14    | neu: Format-Tab: Sections aus dem Bauplan                                                           | `VisualFormat`, `VisualFormatProps`                                                                                                                                              |
| `VisualPicker.css`       | 13    | `objects/ObjectPicker.css`                                                                          |                                                                                                                                                                                  |
| `VisualPicker.tsx`       | 13    | `objects/ObjectPicker.tsx`                                                                          | `VisualPicker`, `VisualPickerProps`                                                                                                                                              |
| `VisualSetup.tsx`        | 15    | neu: Setup-Tab: Feld-Slots, ihre Einstellungen, `setup`                                             | `VisualSetup`, `VisualSetupProps`                                                                                                                                                |
| `VisualTitle.tsx`        | 13    | `objects/ObjectTitle.tsx`                                                                           | `TitleEditing`, `VisualTitle`, `VisualTitleProps`                                                                                                                                |
| `VisualView.css`         | 13    | `styles/canvas/ChartItem.css`                                                                       |                                                                                                                                                                                  |
| `VisualView.tsx`         | 13    | `objects/ObjectFrame.tsx`                                                                           | `VisualView`, `VisualViewProps`                                                                                                                                                  |
| `container.ts`           | 11    | `objects/object.ts`                                                                                 | `CONTAINER_SECTION_FORM`, `createContainer`, `resolveContainer`                                                                                                                  |
| `place.test.ts`          | 11    | neu: fünf Cards in einer Zeile, Grenzen beim Verschieben und Ziehen                                 |                                                                                                                                                                                  |
| `place.ts`               | 11    | `workspace/chartLayout.ts`                                                                          | `DASHBOARD_GRID`, `PlaceBounds`, `PlaceMode`, `ResizeEdges`, `dragPlace`, `findFreePlace`, `findNeighborVisualId`, `getPlaceBounds`, `getResizeRoom`, `movePlace`, `resizePlace` |
| `registry.ts`            | 11    | `objects/objectRegistry.ts`                                                                         | `getVisualDefinition`, `visualDefinitions`                                                                                                                                       |
| `titleSection.ts`        | 11    | neu: `TITLE_SECTION_FORM`                                                                           | `TITLE_SECTION_FORM`, `resolveTitle`                                                                                                                                             |
| `visual.test.ts`         | 11    | neu: Anlegen, Ändern, Kopieren; Formen und Auflösen von Container und Titel; Typ-Tests der Registry |                                                                                                                                                                                  |
| `visual.ts`              | 11    | `objects/object.ts`                                                                                 | `Visual`, `VisualData`, `VisualKind`, `copyVisual`, `createVisual`, `findVisual`, `updateVisual`                                                                                 |
| `visualSections.test.ts` | 14    | neu                                                                                                 |                                                                                                                                                                                  |
| `visualSections.ts`      | 14    | neu: Teile eines Visuals und ihr Patch (6.3)                                                        | `SectionValues`, `VisualSection`, `createFormContext`, `createSectionPatch`, `getVisualSections`, `resolveSections`                                                              |

## `visuals/definition/`

| Datei                     | Slice | aus                                                                         | Symbole                                                                                                                                                                                 |
| ------------------------- | ----- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `VisualContext.tsx`       | 6     | neu: Umgebung für den Inhalt: Datensätze, Stil, Datenauswahl                | `VisualContext`                                                                                                                                                                         |
| `useVisualEnvironment.ts` | 10    | neu: Datensatz, Datenauswahl und Stil eines Visuals aus dem `VisualContext` | `useVisualEnvironment`                                                                                                                                                                  |
| `visualDefinition.ts`     | 6     | `objects/object.ts`                                                         | `AnyVisual`, `FieldSlot`, `FormContext`, `SectionKey`, `SetupContext`, `VisualBase`, `VisualContainer`, `VisualContentProps`, `VisualDefinition`, `VisualPatch`, `VisualTypeDefinition` |
