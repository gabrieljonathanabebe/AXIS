// ===== TYPES =================================================================
/**
 * How large an element is and how it spaces its content, the one source
 * of every layout. Each element keeps only the fields it has, e.g.
 * `Pick<Layout, 'gap' | 'padding'>` for a legend or width, height and
 * padding for a container.
 */
export type Layout = {
  /** Space between the items, e.g. the entries of a legend. */
  gap: number
  /** Height, in the unit of the element, e.g. grid cells. */
  height: number
  /** Space between the edge and the content. */
  padding: number
  /** Width, in the unit of the element, e.g. grid cells. */
  width: number
}

/** Any part of a layout, e.g. only the gap of a dashboard. */
export type PartialLayout = Partial<Layout>
