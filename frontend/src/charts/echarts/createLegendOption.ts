import type { LegendComponentOption } from 'echarts'

// ===== TYPES =================================================================
/**
 * One entry of the legend as the chart draws it: the name of a series or
 * category and its color, e.g. a palette color. `label` is the text shown
 * when it differs from the name, e.g. a formatted date.
 */
export type LegendEntry = {
  color: string
  label?: string
  name: string
}

// ===== FUNCTION ==============================================================
/**
 * Creates the hidden ECharts legend. The chart shows its legend as HTML;
 * ECharts only leaves out the series or pie segments switched off there.
 * @param hiddenNames Names of the entries switched off.
 * @returns Hidden legend that filters the marks.
 */
export function createLegendOption(
  hiddenNames: ReadonlySet<string>,
): LegendComponentOption {
  return {
    selected: Object.fromEntries([...hiddenNames].map((name) => [name, false])),
    show: false,
  }
}
