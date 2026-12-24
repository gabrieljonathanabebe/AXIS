import { DecimalsArrowRight } from 'lucide-react'

import type { GroupForm } from '@/shared/ui/form/Group'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'

// ===== TYPES =================================================================
/** A currency; its code is a type of number format itself. */
export type CurrencyCode = 'EUR' | 'USD' | 'GBP' | 'JPY'

/** Kind of number: plain, a percentage or an amount in a currency. */
export type NumberFormatType = 'number' | 'percent' | CurrencyCode

/**
 * How a number is shown. `type` null is Auto: the place that shows it
 * decides; `decimals` null lets the type decide how many show.
 */
export type NumberFormat = {
  compact: boolean
  decimals: number | null
  prefix: string
  suffix: string
  type: NumberFormatType | null
}

// ===== CONSTANTS =============================================================
/** Format a number starts with: Auto, without extra text. */
export const DEFAULT_NUMBER_FORMAT: NumberFormat = {
  compact: false,
  decimals: null,
  prefix: '',
  suffix: '',
  type: null,
}

/** The currencies with their symbol. */
export const CURRENCY_OPTIONS: OptionItem<CurrencyCode>[] = [
  { label: '€ EUR', value: 'EUR' },
  { label: '$ USD', value: 'USD' },
  { label: '£ GBP', value: 'GBP' },
  { label: '¥ JPY', value: 'JPY' },
]

/** Whether a number is compact; the labels show 1200 in both ways. */
export const NOTATION_OPTIONS: OptionItem<boolean>[] = [
  { label: '1,200', value: false },
  { label: '1.2K', value: true },
]

// ===== FORM ==================================================================
/** Edits a number format; a percentage has no compact notation. */
export const NUMBER_FORMAT_GROUP_FORM: GroupForm<NumberFormat> = {
  controls: {
    compact: {
      enabled: ({ type }) => type !== 'percent',
      kind: 'segmented',
      label: 'Notation',
      options: NOTATION_OPTIONS,
    },
    decimals: {
      icon: DecimalsArrowRight,
      kind: 'number',
      label: 'Decimals',
      max: 6,
      min: 0,
    },
    prefix: { kind: 'text', label: 'Prefix' },
    suffix: { kind: 'text', label: 'Suffix' },
    type: {
      kind: 'select',
      label: 'Format',
      options: [
        { label: 'Auto', value: null },
        { label: 'Number', value: 'number' },
        { label: 'Percent', value: 'percent' },
        { label: 'Currency', options: CURRENCY_OPTIONS, value: 'EUR' },
      ],
    },
  },
  rows: [['type'], ['decimals', 'compact'], ['prefix', 'suffix']],
}
