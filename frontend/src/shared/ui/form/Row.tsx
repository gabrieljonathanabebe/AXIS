/**
 * One row: the key of one wide control, two as a pair, or a pair under
 * one label whose fields show only their icon, e.g. Position [X] · [Y].
 */
export type RowForm<TKey> =
  [TKey] | [TKey, TKey] | { keys: [TKey, TKey]; label: string }
