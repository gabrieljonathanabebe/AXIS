import type { TooltipComponentOption } from 'echarts'
import type { TooltipAppearance } from '@/charts/appearance/tooltip/tooltip'
import type { ChartTypeDefinition } from '@/charts/chartTypeDefinitions'

// ===== FUNCTION ==============================================================
/**
 * Creates the tooltip option. ECharts only places the element: it draws no
 * padding, border, background or shadow of its own, since the surface
 * comes wholly from the layers of the chart tooltip. The content comes
 * from the formatter `EChart` adds.
 * @param tooltip Resolved tooltip appearance.
 * @param type Type of the chart, which decides the trigger.
 * @returns Tooltip option without formatter.
 */
export function createTooltipOption(
  tooltip: TooltipAppearance,
  type: ChartTypeDefinition,
): TooltipComponentOption {
  return {
    appendTo: 'body',
    backgroundColor: 'transparent',
    borderWidth: 0,
    padding: 0,
    shadowBlur: 0,
    shadowColor: 'transparent',
    shadowOffsetX: 0,
    shadowOffsetY: 0,
    show: tooltip.visible,
    trigger: type.tooltipTrigger,
  }
}
