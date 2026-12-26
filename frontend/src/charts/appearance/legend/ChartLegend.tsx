import { getSidePlaceStyle } from '@/charts/appearance/getSidePlaceStyle'
import { getSideOrientation } from '@/shared/blocks/anchor'
import { getSurfaceStyle } from '@/shared/blocks/surface'
import { getTextStyleCss } from '@/shared/blocks/textStyle'
import SurfaceLayers from '@/shared/ui/display/SurfaceLayers'

import type { CSSProperties, ReactNode } from 'react'
import type { LegendEntry } from '@/charts/echarts/createLegendOption'
import type { Side } from '@/shared/blocks/anchor'
import type { LegendAppearance, LegendSymbol } from './legend'

import './ChartLegend.css'

// ===== TYPES =================================================================
type ChartLegendProps = {
  appearance: LegendAppearance
  entries: LegendEntry[]
  hiddenNames: ReadonlySet<string>
  inactiveColor: string
  plotInsets: Record<Side, number>
  onEmphasize: (name: string, isActive: boolean) => void
  onToggle: (name: string) => void
}

// ===== CONSTANTS =============================================================
/** Length of the line symbol to the size of the entries, 24 to 14. */
const LINE_LENGTH_RATIO = 24 / 14

/** Thickness of the line symbol in pixels. */
const LINE_THICKNESS = 3

// ===== HELPERS ===============================================================
/**
 * Size of the symbol of an entry: a square of the item size, the line
 * longer and thin, e.g. for a line chart.
 * @param symbol Symbol of the entries.
 * @param size Size of the entries in pixels.
 * @returns Width and height as inline style.
 */
function getSymbolSize(symbol: LegendSymbol, size: number): CSSProperties {
  if (symbol === 'line') {
    return {
      height: LINE_THICKNESS,
      width: Math.round(size * LINE_LENGTH_RATIO),
    }
  }
  return { height: size, width: size }
}

// ===== COMPONENT =============================================================
/**
 * Legend of a chart, as HTML in its place next to the canvas, on its own
 * surface. At the top or bottom the entries form a row, at the left or
 * right a column; both sit along the plot by the alignment of the anchor,
 * and too many entries scroll inside the surface. A click on an entry
 * hides or shows its marks; a hidden entry takes the inactive color.
 * @param props Appearance, entries and the hidden ones, the inactive
 *   color of the style, room around the plot, emphasis and toggling.
 * @returns The legend, or nothing while it is hidden or has no entries.
 */
function ChartLegend({
  appearance,
  entries,
  hiddenNames,
  inactiveColor,
  plotInsets,
  onEmphasize,
  onToggle,
}: ChartLegendProps) {
  const { anchor, items, spacing } = appearance
  if (!appearance.visible || !anchor || entries.length === 0) {
    return null
  }
  const isVertical = getSideOrientation(anchor.side) === 'vertical'
  const symbol = items.symbol ?? 'rect'
  const symbolSize = getSymbolSize(symbol, items.size)

  /**
   * One entry: its symbol and name, in the inactive color while hidden;
   * a button that hides or shows its marks.
   * @param entry Name and color of the entry.
   * @returns The entry.
   */
  function renderEntry(entry: LegendEntry): ReactNode {
    const isHidden = hiddenNames.has(entry.name)
    const text = entry.label ?? entry.name
    return (
      <button
        aria-pressed={!isHidden}
        className="chart-legend-entry"
        key={entry.name}
        style={isHidden ? { color: inactiveColor } : undefined}
        title={text}
        type="button"
        onClick={() => onToggle(entry.name)}
        onPointerEnter={() => onEmphasize(entry.name, true)}
        onPointerLeave={() => onEmphasize(entry.name, false)}
      >
        <span
          className={`chart-legend-symbol is-${symbol}`}
          style={{
            ...symbolSize,
            background: isHidden ? inactiveColor : entry.color,
          }}
        />
        <span className="chart-legend-text">{text}</span>
      </button>
    )
  }

  return (
    <div
      className={`chart-legend${isVertical ? ' is-vertical' : ''}`}
      style={getSidePlaceStyle(anchor, plotInsets)}
    >
      <div
        className="chart-legend-body surface"
        style={{
          ...getSurfaceStyle(appearance),
          ...getTextStyleCss(appearance.textStyle),
          padding: spacing.padding,
        }}
      >
        <SurfaceLayers surface={appearance}>
          <div className="chart-legend-entries" style={{ gap: spacing.gap }}>
            {entries.map(renderEntry)}
          </div>
        </SurfaceLayers>
      </div>
    </div>
  )
}

export default ChartLegend
