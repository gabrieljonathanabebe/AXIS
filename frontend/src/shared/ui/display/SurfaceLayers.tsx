import { getPaintCss } from '@/shared/blocks/paint'
import SurfaceBorder from './SurfaceBorder'

import type { ReactNode } from 'react'
import type { Surface } from '@/shared/blocks/surface'

// ===== TYPES =================================================================
type SurfaceLayersProps = {
  children?: ReactNode
  surface: Surface
}

// ===== COMPONENT =============================================================
/**
 * Layers of a surface around its content, from the bottom: background
 * blur, fill, grain and inner shadows under the content, the border above
 * it. The element around sets `getSurfaceStyle`; the drop shadow is its
 * own box-shadow. The blur layer mounts anew when the fill changes, e.g.
 * on a new style, since Chromium would keep blurring the old page until
 * the next repaint.
 * @param props Resolved surface and the content between its layers.
 */
function SurfaceLayers({ children, surface }: SurfaceLayersProps) {
  const { border, material, shadows, shape } = surface
  const hasInnerShadow = shadows?.some(({ type }) => type === 'inner')
  return (
    <>
      {material && material.blur > 0 ? (
        <span
          aria-hidden="true"
          className="surface-backdrop"
          key={getPaintCss(material.fill)}
        />
      ) : null}
      {material ? (
        <span aria-hidden="true" className="surface-background" />
      ) : null}
      {material && material.grain.opacity > 0 ? (
        <span aria-hidden="true" className="surface-grain" />
      ) : null}
      {hasInnerShadow ? (
        <span aria-hidden="true" className="surface-inner-shadow" />
      ) : null}
      {children}
      {border?.visible ? (
        <SurfaceBorder radius={shape.borderRadius} stroke={border} />
      ) : null}
    </>
  )
}

export default SurfaceLayers
