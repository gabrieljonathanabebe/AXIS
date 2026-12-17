import type { TimeGrain } from '@/shared/api/schema'
import type { ControlForm } from '@/shared/ui/form/Control'
import type { OptionItem } from '@/shared/ui/primitives/optionItem'

// ===== CONSTANTS =============================================================
/** Year, month and day at the start of an ISO text, as written. */
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})/

/** Length of the coarse grains; the others are counted in days. */
const MONTHS_BY_GRAIN: Partial<Record<TimeGrain, number>> = {
  month: 1,
  quarter: 3,
  year: 12,
}

/** Time grains from the finest to the coarsest. */
export const TIME_GRAIN_OPTIONS: OptionItem<TimeGrain>[] = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Quarter', value: 'quarter' },
  { label: 'Year', value: 'year' },
]

// ===== FUNCTIONS =============================================================
/**
 * Reads a date value as wall-clock date: year, month and day as written,
 * without converting a time zone; numbers are timestamps.
 * @param value ISO text such as "2025-03-01T00:30:00", or a timestamp.
 * @returns The date at UTC midnight, or null for values that are no date.
 */
export function parseDateValue(value: string | number): Date | null {
  if (typeof value === 'number') {
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? null : date
  }
  const match = ISO_DATE_PATTERN.exec(value)
  if (!match) {
    return null
  }
  const [year, month, day] = match.slice(1).map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  return date.getUTCDate() === day ? date : null
}

/** ISO date part of a date, e.g. "2025-03-14". */
export function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10)
}

/**
 * The date one grain later: months for coarse grains, else days.
 * @param date Start date in UTC, as read by parseDateValue.
 * @param grain Time grain; without one a day.
 * @returns A new date.
 */
export function addTimeGrain(date: Date, grain: TimeGrain | null): Date {
  const next = new Date(date)
  const months = grain ? MONTHS_BY_GRAIN[grain] : undefined
  if (months) {
    next.setUTCMonth(next.getUTCMonth() + months)
  } else {
    next.setUTCDate(next.getUTCDate() + (grain === 'week' ? 7 : 1))
  }
  return next
}

/**
 * Last day of the period that starts at a date, e.g. "2025-03-31" for the
 * month from "2025-03-01".
 * @param start First day of the period, as ISO text.
 * @param grain Time grain of the period.
 * @returns The last day as ISO date, or null if start is no date.
 */
export function getPeriodEnd(start: string, grain: TimeGrain): string | null {
  const date = parseDateValue(start)
  if (!date) {
    return null
  }
  const next = addTimeGrain(date, grain)
  next.setUTCDate(next.getUTCDate() - 1)
  return toIsoDate(next)
}

// ===== FORM ==================================================================
/** Edits a time grain; Auto takes it from the range of the dates. */
export const TIME_GRAIN_CONTROL_FORM: ControlForm<TimeGrain | null> = {
  kind: 'select',
  label: 'Time grain',
  options: [{ label: 'Auto', value: null }, ...TIME_GRAIN_OPTIONS],
}
