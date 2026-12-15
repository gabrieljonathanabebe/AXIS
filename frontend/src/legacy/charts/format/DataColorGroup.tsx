import { ArrowDownToLine, ArrowUpToLine } from 'lucide-react'

import { getCategoricalPalettes } from '@/legacy/charts/colorPalettes'
import { getColorEncodingMode } from '@/legacy/charts/getColorEncodingMode'
import { createLinearPaint, SOLID_PAINT_OPTIONS } from '@/legacy/shared/paint'
import Editor from '@/legacy/shared/ui/containers/Editor'
import PaintEditor from '@/legacy/shared/ui/containers/PaintEditor'
import NumberControl from '@/legacy/shared/ui/controls/NumberControl'
import PaintControl from '@/legacy/shared/ui/controls/PaintControl'
import SelectControl from '@/legacy/shared/ui/controls/SelectControl'
import { createParts } from '@/legacy/shared/ui/groups/createParts'
import GradientStopsGroup from '@/legacy/shared/ui/groups/GradientStopsGroup'
import Group from '@/legacy/shared/ui/groups/Group'
import { toSolidPaintPart } from '@/legacy/shared/ui/groups/paintParts'
import Row from '@/legacy/shared/ui/rows/Row'
import {
  getPaletteOptions,
  renderPaletteOption,
  toPaletteColors,
  toPaletteName,
} from './paletteOptions'

import type { ReactNode } from 'react'
import type { ChartFormatProps } from '@/legacy/charts/types'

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
  const mode = getColorEncodingMode(
    chart.type,
    chart.spec.data.encoding,
    fields,
  )
  const part = createParts({
    label: 'Data color',
    value: chart.spec.appearance.dataColor,
    onChange: (value) => actions.setAppearance('dataColor', value),
  })
  const scale = createParts(part('scale'))
  const [min, max, stops] = [scale('min'), scale('max'), scale('stops')]

  // ===== FUNCTIONS ===========================================================
  /**
   * Control of the data color by the color encoding.
   * @returns A paint control, the palette select or the scale.
   */
  function getControl(): ReactNode {
    if (mode === 'constant') {
      const color = toSolidPaintPart(part('color'))
      return (
        <PaintControl {...color}>
          <PaintEditor {...color} options={SOLID_PAINT_OPTIONS} />
        </PaintControl>
      )
    }
    if (mode === 'categorical') {
      const palettes = getCategoricalPalettes(style)
      const palette = part('palette')
      return (
        <SelectControl
          label="Categorical color palette"
          options={getPaletteOptions(palettes)}
          placeholder="Custom"
          renderOption={(option) => renderPaletteOption(option, palettes)}
          value={toPaletteName(palette.value.colors, palettes)}
          onChange={(name) => {
            const colors = toPaletteColors(name, palettes)
            if (colors) {
              palette.onChange({ ...palette.value, colors })
            }
          }}
        />
      )
    }
    return (
      <PaintControl
        label="Color scale"
        name="Scale"
        value={createLinearPaint(stops.value)}
      >
        <Editor title="Color scale">
          <Group title="Range">
            <Row>
              <NumberControl
                icon={<ArrowDownToLine size={14} />}
                label="Color scale minimum"
                value={min.value}
                onAuto={() => min.onChange(null)}
                onValueChange={min.onChange}
              />
              <NumberControl
                icon={<ArrowUpToLine size={14} />}
                label="Color scale maximum"
                value={max.value}
                onAuto={() => max.onChange(null)}
                onValueChange={max.onChange}
              />
            </Row>
          </Group>
          <GradientStopsGroup
            {...stops}
            label="Color scale"
            renderColorEditor={(stopColor) => (
              <PaintEditor {...stopColor} options={SOLID_PAINT_OPTIONS} />
            )}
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
