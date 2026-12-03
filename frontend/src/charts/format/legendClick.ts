import type { ChartInteractionSpec, LegendSelectionMode } from '@/charts/types'

// ===== TYPES =================================================================
/** What a click on a legend entry does, kept by the interaction of the chart. */
type LegendClick = ChartInteractionSpec['legend']

/** Choice in the panel: a selection mode, or off for no selection. */
export type LegendClickChoice = LegendSelectionMode | 'off'

// ===== FUNCTIONS =============================================================
/**
 * Reads the choice the panel shows for a click on a legend entry.
 * @param legend Click interaction of the legend.
 * @returns The selection mode, or off while the click selects nothing.
 */
export function getLegendClickChoice(legend: LegendClick): LegendClickChoice {
  return legend.enabled ? legend.selectionMode : 'off'
}

/**
 * Saves a choice for a click on a legend entry; off keeps the stored
 * selection mode.
 * @param legend Click interaction of the legend.
 * @param choice Choice in the panel.
 * @returns The click interaction with the choice applied.
 */
export function applyLegendClickChoice(
  legend: LegendClick,
  choice: LegendClickChoice,
): LegendClick {
  return choice === 'off'
    ? { ...legend, enabled: false }
    : { enabled: true, selectionMode: choice }
}
