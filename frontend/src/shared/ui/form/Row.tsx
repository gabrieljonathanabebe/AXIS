import Control from './Control'

import type { ShownRow } from './getShownRows'

// ===== TYPES =================================================================
/**
 * One row: the key of one wide control, two as a pair, or a pair under
 * one label whose fields show only their icon, e.g. Position [X] · [Y].
 */
export type RowForm<TKey> =
  [TKey] | [TKey, TKey] | { keys: [TKey, TKey]; label: string }

/** What the components read of any row. */
export type AnyRow = string[] | { keys: string[]; label: string }

type RowProps = { hasLabels?: boolean; row: ShownRow }

// ===== COMPONENT =============================================================
/**
 * One row of a group: a control across, or two as a pair. A label of the
 * row stands above the pair, and its controls show only their icons.
 * @param props Row with its controls; without `hasLabels` the head of the
 *   group already names it.
 */
function Row({ hasLabels = true, row }: RowProps) {
  const { controls, label } = row
  const isWide = controls.length === 1
  return (
    <div className={isWide ? 'row is-wide' : 'row'}>
      {hasLabels && label ? (
        <span className="control-label">{label}</span>
      ) : null}
      {controls.map((control) => (
        <Control
          control={control}
          hasLabel={hasLabels && !label}
          isWide={isWide}
          key={control.key}
        />
      ))}
    </div>
  )
}

export default Row
