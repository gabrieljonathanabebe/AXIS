import { Blend } from 'lucide-react'

import { hasPaintChoice } from '@/legacy/shared/paint'
import PaintEditor from '../containers/PaintEditor'
import NumberControl from '../controls/NumberControl'
import PaintControl from '../controls/PaintControl'
import Row from './Row'

import type { Fill } from '@/legacy/shared/fill'
import type { Paint, PaintOptions } from '@/legacy/shared/paint'
import type { RowRemove } from './Row'

// ===== TYPES =================================================================
type PaintRowProps<TValue extends Fill> = {
  label: string
  open?: boolean
  options: PaintOptions
  remove?: RowRemove
  value: TValue
  onChange: (value: TValue) => void
  onOpenChange?: (open: boolean) => void
}

// ===== COMPONENT =============================================================
/**
 * Row of the paint of a fill or stroke: its control, whose swatch opens
 * the `PaintEditor`, and the opacity of the whole paint. `options` say
 * which colors and types the place allows; with nothing to pick, e.g. the
 * data color under a color scale, the swatch only shows the paint.
 * `remove` puts a minus in the icon column, e.g. in a list; `open` and
 * `onOpenChange` let a list open the editor, e.g. right after adding the
 * fill.
 * @param props Fill or stroke, allowed colors and types, minus, open
 *   state and handlers.
 */
function PaintRow<TValue extends Fill>({
  label,
  open,
  options,
  remove,
  value,
  onChange,
  onOpenChange,
}: PaintRowProps<TValue>) {
  // ===== LOCAL CONSTANTS =====================================================
  const { paint } = value

  // ===== FUNCTIONS ===========================================================
  /**
   * Saves a changed paint; the opacity and the other fields stay.
   * @param nextPaint Changed paint.
   */
  function setPaint(nextPaint: Paint): void {
    onChange({ ...value, paint: nextPaint })
  }

  // ===== JSX RETURN ==========================================================
  return (
    <Row remove={remove}>
      <PaintControl
        label={label}
        open={open}
        value={paint}
        onChange={setPaint}
        onOpenChange={onOpenChange}
      >
        {hasPaintChoice(paint, options) ? (
          <PaintEditor
            label={label}
            options={options}
            value={paint}
            onChange={setPaint}
          />
        ) : null}
      </PaintControl>
      <NumberControl
        icon={<Blend size={14} />}
        label={`${label} opacity`}
        min={0.05}
        unit="fraction"
        value={value.opacity}
        onValueChange={(opacity) => {
          onChange({ ...value, opacity })
        }}
      />
    </Row>
  )
}

export default PaintRow
