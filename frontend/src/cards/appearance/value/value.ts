import type { Alignment } from '@/shared/blocks/alignment'
import type { NumberFormat } from '@/shared/blocks/numberFormat'
import type { TextStyle } from '@/shared/blocks/textStyle'
import type { Title } from '@/shared/blocks/title'

// ===== TYPES =================================================================
/**
 * How the value of a card looks. `caption` is the line below that says
 * what the number is; its text null names the data, e.g. "Sum of revenue".
 */
export type CardValue = {
  alignment: Alignment
  caption: Title
  numberFormat: NumberFormat
  textStyle: TextStyle
}
