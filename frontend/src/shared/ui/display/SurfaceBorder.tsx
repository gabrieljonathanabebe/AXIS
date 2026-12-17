import { useId } from 'react'

import { getLinearGradientPoints, getSortedStops } from '@/shared/blocks/paint'

import type { CSSProperties, ReactNode } from 'react'
import type { Paint } from '@/shared/blocks/paint'
import type { Stroke } from '@/shared/blocks/stroke'

// ===== TYPES =================================================================
type SurfaceBorderProps = {
  radius: number
  stroke: Stroke
}

type SurfaceBorderStyle = CSSProperties & {
  '--surface-border-inset': string
}

// ===== HELPERS ===============================================================
/**
 * Dash pattern of a line style, the same ECharts draws for marks and axes.
 * @param stroke Stroke of the border.
 * @returns Dash and gap lengths, or none for a solid line.
 */
function getDashArray({ lineStyle, width }: Stroke): string | undefined {
  if (lineStyle === 'dashed') {
    return `${4 * width} ${2 * width}`
  }
  return lineStyle === 'dotted' ? `${width}` : undefined
}

/**
 * SVG gradient the border paints with, inside the bounds of the shape; a
 * radial one is an ellipse around its center like in CSS.
 * @param id Id the rect refers to.
 * @param paint Paint of the border.
 * @returns Linear or radial gradient, or nothing for a solid color.
 */
function getGradientElement(id: string, paint: Paint): ReactNode {
  if (paint.kind === 'solid') {
    return null
  }
  const stops = getSortedStops(paint.stops).map(
    ({ color, position }, index) => (
      <stop
        key={index}
        offset={position}
        style={{
          stopColor: color.hex ?? 'currentColor',
          stopOpacity: color.opacity,
        }}
      />
    ),
  )
  if (paint.kind === 'radial') {
    return (
      <radialGradient
        cx={paint.centerX}
        cy={paint.centerY}
        id={id}
        r={paint.radius}
      >
        {stops}
      </radialGradient>
    )
  }
  const { x, x2, y, y2 } = getLinearGradientPoints(paint.angle)
  return (
    <linearGradient id={id} x1={x} x2={x2} y1={y} y2={y2}>
      {stops}
    </linearGradient>
  )
}

// ===== COMPONENT =============================================================
/**
 * Border of a surface as SVG, so a gradient, a dash pattern and the corner
 * radius work together, which a CSS border cannot. The rect sits half a
 * stroke inside the surface, so the stroke ends at its edge. The opacity
 * of the paint fades the whole drawing, so the colors leave it out.
 * @param props Stroke of the border and corner radius of the surface.
 */
function SurfaceBorder({ radius, stroke }: SurfaceBorderProps) {
  const gradientId = useId()
  const { paint, width } = stroke
  const style: SurfaceBorderStyle = {
    '--surface-border-inset': `${width / 2}px`,
    opacity: paint.opacity,
  }
  const strokeColor =
    paint.kind === 'solid'
      ? (paint.hex ?? 'currentColor')
      : `url(#${gradientId})`
  return (
    <svg aria-hidden="true" className="surface-border" style={style}>
      <defs>{getGradientElement(gradientId, paint)}</defs>
      <rect
        fill="none"
        height="100%"
        rx={Math.max(radius - width / 2, 0)}
        strokeDasharray={getDashArray(stroke)}
        strokeWidth={width}
        style={{ stroke: strokeColor }}
        width="100%"
      />
    </svg>
  )
}

export default SurfaceBorder
