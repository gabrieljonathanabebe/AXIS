import { getPaintsCss } from '@/shared/blocks/fill'
import { getSurfaceStyle } from '@/shared/blocks/surface'
import SurfaceLayers from '@/shared/ui/display/SurfaceLayers'
import { resolveStyle } from './resolveStyle'
import { styleToTokens } from './styleToTokens'

import type { CSSProperties, ReactNode } from 'react'
import type { Surface } from '@/shared/blocks/surface'
import type { StyleRecipe } from './styleRecipes'

// ===== TYPES =================================================================
type StylePreviewProps = {
  value: StyleRecipe
}

type PreviewContainerProps = {
  children: ReactNode
  className?: string
  surface: Surface
}

type StylePreviewStyle = CSSProperties & {
  '--style-preview-page': string
}

// ===== CONSTANTS =============================================================
/** Corner radius of the containers in a preview, scaled to its size. */
const PREVIEW_RADIUS = 6

/** Data colors a preview shows as bars of its chart. */
const PREVIEW_BAR_COUNT = 4

// ===== COMPONENTS ============================================================
/**
 * One container of a preview with the real layers of the material, so
 * frosted blur, grain and the light edge of glass look as on the page.
 * @param props Surface of the style and the content of the container.
 */
function PreviewContainer({
  children,
  className = '',
  surface,
}: PreviewContainerProps) {
  return (
    <span
      className={`surface style-preview-container ${className}`}
      style={getSurfaceStyle(surface)}
    >
      <SurfaceLayers surface={surface}>{children}</SurfaceLayers>
    </span>
  )
}

/**
 * Mini dashboard of one style, drawn live from its recipe: its page, three
 * containers of its material and the colors of texts, data and accent
 * inside them. It reads the same tokens as the page.
 * @param props Recipe of the style.
 */
function StylePreview({ value }: StylePreviewProps) {
  const style = resolveStyle(value)
  const surface: Surface = {
    ...style.surfaces.container,
    shape: { borderRadius: PREVIEW_RADIUS },
  }
  const previewStyle: StylePreviewStyle = {
    ...styleToTokens(style),
    '--style-preview-page': getPaintsCss(style.page),
  }
  return (
    <span aria-hidden="true" className="style-preview" style={previewStyle}>
      <PreviewContainer className="is-chart" surface={surface}>
        <span className="style-preview-bars">
          {style.palette.slice(0, PREVIEW_BAR_COUNT).map((color) => (
            <span
              className="style-preview-bar"
              key={color}
              style={{ background: color }}
            />
          ))}
        </span>
      </PreviewContainer>
      <PreviewContainer surface={surface}>
        <span className="style-preview-text" />
        <span className="style-preview-text is-muted" />
      </PreviewContainer>
      <PreviewContainer surface={surface}>
        <span className="style-preview-accent" />
      </PreviewContainer>
    </span>
  )
}

export default StylePreview
