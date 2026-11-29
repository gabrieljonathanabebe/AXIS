import type { Part } from './createParts'
import type { FormatVisibility } from './Group'

/**
 * Eye of a part that keeps its own `visible`, e.g. a stroke or the title
 * of an axis: it shows the visibility of the part and saves the part with
 * the other one, so its values stay.
 * @param part Value with its visibility and handler, e.g. `part('title')`.
 * @returns Visibility for the eye of a group or a panel.
 */
export function getVisibility<TValue extends { visible: boolean }>({
  value,
  onChange,
}: Pick<Part<TValue>, 'value' | 'onChange'>): FormatVisibility {
  return {
    visible: value.visible,
    onChange: (visible) => onChange({ ...value, visible }),
  }
}
