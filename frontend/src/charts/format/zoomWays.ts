import type { ChartInteractionSpec } from '@/charts/types'

// ===== TYPES =================================================================
/** Zoom of the X axis, kept by the interaction of the chart. */
type Zoom = ChartInteractionSpec['zoom']

/** A way to zoom: scrolling inside the plot or a slider below it. */
export type ZoomWay = keyof Pick<Zoom, 'inside' | 'slider'>

// ===== FUNCTIONS =============================================================
/**
 * Tells whether a way of zooming is on; with the whole zoom off, none is.
 * @param zoom Zoom of the chart.
 * @param way Scrolling inside the plot or the slider.
 * @returns Whether the way is on.
 */
export function isZoomWayOn(zoom: Zoom, way: ZoomWay): boolean {
  return zoom.enabled && zoom[way]
}

/**
 * Turns one way of zooming on or off; the zoom is on while one way is.
 * @param zoom Zoom of the chart.
 * @param way Way to switch.
 * @returns The zoom with the way switched.
 */
export function toggleZoomWay(zoom: Zoom, way: ZoomWay): Zoom {
  const ways: Record<ZoomWay, boolean> = {
    inside: isZoomWayOn(zoom, 'inside'),
    slider: isZoomWayOn(zoom, 'slider'),
  }
  const next = { ...ways, [way]: !ways[way] }
  return {
    enabled: next.inside || next.slider,
    inside: next.inside,
    slider: next.slider,
  }
}
