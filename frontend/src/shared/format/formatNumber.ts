import { LOCALE } from '@/shared/config'

import type { NumberFormat } from '@/shared/blocks/numberFormat'

// ===== TYPES =================================================================
/** Turns a number into its text. */
export type NumberFormatter = (value: number) => string

// ===== CONSTANTS =============================================================
/** Smallest amount that compact notation shortens, e.g. 1200 → "1.2K". */
const COMPACT_START = 1000

const compactNumberFormat = new Intl.NumberFormat(LOCALE, {
  notation: 'compact',
})

const numberFormat = new Intl.NumberFormat(LOCALE, {
  maximumFractionDigits: 2,
})

const percentFormat = new Intl.NumberFormat(LOCALE, {
  maximumFractionDigits: 1,
  style: 'percent',
})

// ===== FUNCTIONS =============================================================
/** Formats a number in compact notation, e.g. 1200 → "1.2K". */
export function formatCompactNumber(value: number): string {
  return compactNumberFormat.format(value)
}

/** Formats a plain number, e.g. 1234.567 → "1,234.57". */
export function formatNumber(value: number): string {
  return numberFormat.format(value)
}

/** Formats a share as a percentage, e.g. 0.125 → "12.5%". */
export function formatPercent(value: number): string {
  return percentFormat.format(value)
}

/**
 * Intl options of a number format: its type, its decimals and whether it
 * is compact, e.g. 1.2K. Without decimals the type decides how many show;
 * a percentage is never compact.
 * @param format Number format of a value.
 * @returns Options for Intl.NumberFormat.
 */
function getIntlOptions({
  compact,
  decimals,
  type,
}: NumberFormat): Intl.NumberFormatOptions {
  const fixedDigits =
    decimals === null
      ? {}
      : {
          maximumFractionDigits: decimals,
          minimumFractionDigits: decimals,
        }
  if (type === 'percent') {
    return { maximumFractionDigits: 1, style: 'percent', ...fixedDigits }
  }
  return {
    ...(compact ? { notation: 'compact' } : { maximumFractionDigits: 2 }),
    ...(type === null || type === 'number'
      ? {}
      : { currency: type, currencyDisplay: 'narrowSymbol', style: 'currency' }),
    ...fixedDigits,
  }
}

/**
 * Formatter for a number format, e.g. the one chosen for an axis. Auto
 * formats like number; places with their own default resolve it first.
 * Compact starts at 1,000: below, Intl would round 78.104 to 78, so small
 * numbers keep the plain notation.
 * @param format Number format of a value.
 * @returns Function that turns a value into its text, with prefix and suffix.
 */
export function createNumberFormatter(format: NumberFormat): NumberFormatter {
  const intlFormat = new Intl.NumberFormat(LOCALE, getIntlOptions(format))
  const smallFormat = new Intl.NumberFormat(
    LOCALE,
    getIntlOptions({ ...format, compact: false }),
  )
  return (value) => {
    const { format: toText } =
      Math.abs(value) < COMPACT_START ? smallFormat : intlFormat
    return `${format.prefix}${toText(value)}${format.suffix}`
  }
}

/**
 * Fills in what a number format leaves to the place it follows, e.g. data
 * labels to the Y axis: on Auto the type and the decimals. Notation,
 * prefix and suffix have no Auto, so its own always count.
 * @param format Number format of the value.
 * @param fallback Number format it follows on Auto.
 * @returns The format the value is shown in.
 */
export function resolveNumberFormat(
  format: NumberFormat,
  fallback: NumberFormat,
): NumberFormat {
  return {
    ...format,
    decimals: format.decimals ?? fallback.decimals,
    type: format.type ?? fallback.type,
  }
}
