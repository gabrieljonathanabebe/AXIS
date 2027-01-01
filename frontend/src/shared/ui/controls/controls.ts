import NumberControl from './NumberControl'
import SegmentedControl from './SegmentedControl'
import SliderControl from './SliderControl'
import TextControl from './TextControl'
import ToggleControl from './ToggleControl'

import type { ControlTable } from '@/shared/ui/form/formEnvironment'

/**
 * The component of each kind of control; a kind without one is not drawn
 * yet.
 */
export const CONTROLS = {
  number: NumberControl,
  segmented: SegmentedControl,
  slider: SliderControl,
  text: TextControl,
  toggle: ToggleControl,
} satisfies ControlTable
