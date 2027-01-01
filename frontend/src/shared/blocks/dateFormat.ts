import type { TimeGrain } from '@/shared/api/schema'
import type { AnyFormContext, ControlForm } from '@/shared/ui/form/Control'

// ===== TYPES =================================================================
/** Ways to write a date, named after the time grain they fit. */
export type DatePreset =
  | 'day-medium'
  | 'day-numeric'
  | 'day-iso'
  | 'day-weekday'
  | 'week-start'
  | 'week-number'
  | 'month-short'
  | 'month-long'
  | 'month-numeric'
  | 'month-iso'
  | 'quarter'
  | 'quarter-short'
  | 'year'
  | 'year-short'

/**
 * How a date is shown; null is Auto and follows the time grain, as does a
 * preset that does not fit it.
 */
export type DateFormat = DatePreset | null

// ===== CONSTANTS =============================================================
/** Presets that fit each grain; the first is the one Auto takes. */
export const DATE_PRESETS_BY_GRAIN: Record<TimeGrain, DatePreset[]> = {
  day: ['day-medium', 'day-numeric', 'day-iso', 'day-weekday'],
  week: ['week-start', 'week-number'],
  month: ['month-short', 'month-long', 'month-numeric', 'month-iso'],
  quarter: ['quarter', 'quarter-short'],
  year: ['year', 'year-short'],
}

/** Each preset as an example, which is also its name in the select. */
export const DATE_PRESET_LABELS: Record<DatePreset, string> = {
  'day-medium': 'Mar 14, 2025',
  'day-numeric': '03/14/2025',
  'day-iso': '2025-03-14',
  'day-weekday': 'Fri, Mar 14',
  'week-start': 'Mar 10, 2025',
  'week-number': 'W11 2025',
  'month-short': 'Mar 2025',
  'month-long': 'March 2025',
  'month-numeric': '03/2025',
  'month-iso': '2025-03',
  quarter: 'Q1 2025',
  'quarter-short': "Q1 '25",
  year: '2025',
  'year-short': "'25",
}

// ===== FORM ==================================================================
/**
 * Creates the control of a date format, which offers only the presets
 * that fit the dates of its place; Auto names the first one.
 * @param getGrain Reads the time grain of the dates from the context;
 *   without one they show as days.
 * @returns The control, e.g. for the labels of an axis.
 */
export function createDateFormatControlForm<TContext extends AnyFormContext>(
  getGrain: (context: TContext) => TimeGrain | null,
): ControlForm<DateFormat, TContext> {
  return {
    kind: 'select',
    label: 'Date format',
    options: (context) => {
      const presets = DATE_PRESETS_BY_GRAIN[getGrain(context) ?? 'day']
      const options = presets.map((value) => ({
        label: DATE_PRESET_LABELS[value],
        value,
      }))
      const [{ label }] = options
      return [
        { label: `Auto (${label})`, shortLabel: label, value: null },
        ...options,
      ]
    },
  }
}
