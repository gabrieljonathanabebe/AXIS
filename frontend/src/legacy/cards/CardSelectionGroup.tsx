import { getVisibility } from '@/legacy/shared/ui/groups/getVisibility'
import TextStyleGroup from '@/legacy/shared/ui/groups/TextStyleGroup'

import type { CardSelectionLabelAppearance } from './types'

// ===== TYPES =================================================================
type CardSelectionGroupProps = {
  value: CardSelectionLabelAppearance
  onChange: (value: CardSelectionLabelAppearance) => void
}

// ===== COMPONENT =============================================================
/**
 * Group of the label below the card value that names its selection: its
 * text style, with an eye that hides the label.
 * @param props Label and handler.
 */
function CardSelectionGroup({ value, onChange }: CardSelectionGroupProps) {
  return (
    <TextStyleGroup
      group="selectionLabel"
      label="Selection"
      title="Selection"
      value={value.textStyle}
      visibility={getVisibility({ value, onChange })}
      onChange={(textStyle) => onChange({ ...value, textStyle })}
    />
  )
}

export default CardSelectionGroup
