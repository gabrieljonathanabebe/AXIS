// ===== TYPES =================================================================
type PalettePreviewProps = {
  /** What the preview reads for Auto: the palette of the style. */
  context: { style: { palette: string[] } }
  value: string[] | null
}

// ===== COMPONENT =============================================================
/**
 * Shows a palette as a strip of its colors; the select shows its name
 * next to it, in the button and in the menu.
 * @param props The colors, or null for those of the style, and the
 *   context that holds them.
 */
function PalettePreview({ context, value }: PalettePreviewProps) {
  const colors = value ?? context.style.palette
  return (
    <span className="palette-preview" aria-hidden="true">
      {colors.map((color, index) => (
        <span
          className="palette-preview-swatch"
          key={`${color}-${index}`}
          style={{ backgroundColor: color }}
        />
      ))}
    </span>
  )
}

export default PalettePreview
