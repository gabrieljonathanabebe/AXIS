import { ArrowDownToLine, ArrowUpToLine } from 'lucide-react'

import { getCategoricalPalettes } from '@/charts/colorPalettes'
import { getColorEncodingMode } from '@/charts/getColorEncodingMode'
import {
  createLinearPaint,
  createSolidPaint,
  getPaintColor,
  SOLID_PAINT_OPTIONS,
} from '@/shared/paint'
import Editor from '@/shared/ui/containers/Editor'
import PaintEditor from '@/shared/ui/containers/PaintEditor'
import NumberControl from '@/shared/ui/controls/NumberControl'
import PaintControl from '@/shared/ui/controls/PaintControl'
import SelectControl from '@/shared/ui/controls/SelectControl'
import GradientStopsGroup from '@/shared/ui/groups/GradientStopsGroup'
import Group from '@/shared/ui/groups/Group'
import Row from '@/shared/ui/rows/Row'
import {
  getPaletteOptions,
  renderPaletteOption,
  toPaletteColors,
  toPaletteName,
} from './paletteOptions'

import type { ReactNode } from 'react'
import type {
  ChartFormatProps,
  DataColor,
  DataColorScale,
} from '@/charts/types'
import type { Paint } from '@/shared/paint'

// ===== COMPONENT =============================================================
/**
 * Group "Data color" of the marks: what the data color is, by the color
 * encoding: one own color, a palette for categories, or the scale of a
 * continuous field, whose popover holds its range and stops. Fill, area
 * and line draw with it through their swatch "Data".
 * @param props Actions, chart, fields and style of the chart.
 */
function DataColorGroup({ actions, chart, fields, style }: ChartFormatProps) {
  // ===== LOCAL CONSTANTS =====================================================
  const { dataColor } = chart.spec.appearance
  const { scale } = dataColor
  const mode = getColorEncodingMode(
    chart.type,
    chart.spec.data.encoding,
    fields,
  )

  // ===== FUNCTIONS ===========================================================
  /**
   * Saves changed parts of the data color, e.g. its palette.
   * @param changes Changed parts.
   */
  function setDataColor(changes: Partial<DataColor>): void {
    actions.setAppearance('dataColor', { ...dataColor, ...changes })
  }

  /**
   * Saves changed fields of the color scale, e.g. its minimum.
   * @param changes Changed fields.
   */
  function setScale(changes: Partial<DataColorScale>): void {
    setDataColor({ scale: { ...scale, ...changes } })
  }

  /**
   * Saves the one color from its solid paint.
   * @param paint Changed paint of the color.
   */
  function setColorPaint(paint: Paint): void {
    setDataColor({ color: getPaintColor(paint) })
  }

  /**
   * Control of the data color by the color encoding.
   * @returns A paint control, the palette select or the scale.
   */
  function getControl(): ReactNode {
    if (mode === 'constant') {
      const paint = createSolidPaint(dataColor.color)
      return (
        <PaintControl label="Data color" value={paint} onChange={setColorPaint}>
          <PaintEditor
            label="Data color"
            options={SOLID_PAINT_OPTIONS}
            value={paint}
            onChange={setColorPaint}
          />
        </PaintControl>
      )
    }
    if (mode === 'categorical') {
      const palettes = getCategoricalPalettes(style)
      const { palette } = dataColor
      return (
        <SelectControl
          label="Categorical color palette"
          options={getPaletteOptions(palettes)}
          placeholder="Custom"
          renderOption={(option) => renderPaletteOption(option, palettes)}
          value={toPaletteName(palette.colors, palettes)}
          onChange={(name) => {
            const colors = toPaletteColors(name, palettes)
            if (colors) {
              setDataColor({ palette: { ...palette, colors } })
            }
          }}
        />
      )
    }
    return (
      <PaintControl
        label="Color scale"
        name="Scale"
        value={createLinearPaint(scale.stops)}
      >
        <Editor title="Color scale">
          <Group title="Range">
            <Row>
              <NumberControl
                icon={<ArrowDownToLine size={14} />}
                label="Color scale minimum"
                value={scale.min}
                onAuto={() => setScale({ min: null })}
                onValueChange={(min) => setScale({ min })}
              />
              <NumberControl
                icon={<ArrowUpToLine size={14} />}
                label="Color scale maximum"
                value={scale.max}
                onAuto={() => setScale({ max: null })}
                onValueChange={(max) => setScale({ max })}
              />
            </Row>
          </Group>
          <GradientStopsGroup
            label="Color scale"
            renderColorEditor={(value, onChange) => (
              <PaintEditor
                label="Color scale stop"
                options={SOLID_PAINT_OPTIONS}
                value={value}
                onChange={onChange}
              />
            )}
            value={scale.stops}
            onChange={(stops) => setScale({ stops })}
          />
        </Editor>
      </PaintControl>
    )
  }

  // ===== JSX RETURN ==========================================================
  return (
    <Group title="Data color">
      <Row>{getControl()}</Row>
    </Group>
  )
}

export default DataColorGroup
