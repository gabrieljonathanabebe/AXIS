import type { ResolvedStyle } from '@/legacy/dashboardStyle/types'

/**
 * What a chart draws with besides its spec: the dashboard style for brush,
 * dimming and tooltip.
 */
export type ChartTheme = {
  style: ResolvedStyle
}
