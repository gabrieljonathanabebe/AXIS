import type { SegmentedControlForm } from '@/shared/ui/controls/SegmentedControl'
import type { NumberBounds } from '@/shared/ui/primitives/inputDraft'
import type { AnyFormContext, ControlForm } from './Control'
import type { RowForm } from './Row'

// ===== KEYS ==================================================================
/** Keys of a block that hold yes or no, e.g. `visible` for the eye. */
export type BooleanKeyOf<T> = {
  [K in keyof T]-?: T[K] extends boolean ? K : never
}[keyof T]

/** Keys that hold a block of their own, neither a list nor a plain value. */
type BlockKeyOf<T> = {
  [K in keyof T]-?: NonNullable<T[K]> extends unknown[]
    ? never
    : NonNullable<T[K]> extends object
      ? K
      : never
}[keyof T]

/** Key whose value tells the variants of a block apart, e.g. `kind`. */
type DiscriminantOf<T> = {
  [K in keyof T]: T[K] extends string
    ? string extends T[K]
      ? never
      : K
    : never
}[keyof T]

/** Whether a block has variants, e.g. a mark effect: shadow or glow. */
type HasVariants<T, TAll = T> = T extends unknown
  ? [TAll] extends [T]
    ? false
    : true
  : never

// ===== GROUP =================================================================
/** The controls of some keys and the rows they stand in. */
type GroupRows<T, TContext extends AnyFormContext, TKey extends keyof T> = {
  controls: { [K in TKey]: ControlForm<T[K], TContext, T> }
  rows: RowForm<TKey>[]
}

/** A block with an eye in the head; the key of the eye has no control. */
type EyeGroupForm<
  T,
  TContext extends AnyFormContext,
  TEye extends keyof T,
> = TEye extends keyof T
  ? { eye: TEye } & GroupRows<T, TContext, Exclude<keyof T, TEye>>
  : never

/** A block with one set of rows. */
type PlainGroupForm<T, TContext extends AnyFormContext> =
  | ({ eye?: undefined } & GroupRows<T, TContext, keyof T>)
  | EyeGroupForm<T, TContext, BooleanKeyOf<T>>

/** Rows of one variant, without the keys of the switch and the eye. */
type VariantForm<T, TContext extends AnyFormContext, THead> = GroupRows<
  T,
  TContext,
  Exclude<keyof T, THead>
>

/** The variants of a block, by the value of the key `TBy`. */
type VariantForms<
  T,
  TContext extends AnyFormContext,
  TBy extends keyof T,
  THead,
> = {
  [V in T[TBy] & string]: VariantForm<
    Extract<T, Record<TBy, V>>,
    TContext,
    THead
  >
}

/**
 * A block with variants: the switch in the first row, then one of them.
 * `createVariant` makes the value of the chosen one and keeps what both
 * have, e.g. the blur of a glow that becomes a shadow.
 */
type VariantGroupForm<
  T,
  TContext extends AnyFormContext,
  TBy extends keyof T = DiscriminantOf<T>,
  TEye extends keyof T = BooleanKeyOf<T>,
> = {
  by: TBy
  createVariant: (kind: T[TBy], previous: T) => T
  switch: SegmentedControlForm<T[TBy]> & { label: string }
} & (
  | { eye?: undefined; variants: VariantForms<T, TContext, TBy, TBy> }
  | ([TEye] extends [never]
      ? never
      : { eye: TEye; variants: VariantForms<T, TContext, TBy, TBy | TEye> })
)

/**
 * Describes how one block is edited. Each key has exactly one control, or
 * is the eye in the head; a missing key is a type error.
 */
export type GroupForm<T, TContext extends AnyFormContext = AnyFormContext> =
  true extends HasVariants<T>
    ? VariantGroupForm<T, TContext>
    : PlainGroupForm<T, TContext>

// ===== ENTRY =================================================================
/** Other bounds for the numbers of a block, also of the blocks inside. */
type Limits<T> = {
  [K in keyof T]?: NonNullable<T[K]> extends number
    ? NumberBounds
    : NonNullable<T[K]> extends unknown[]
      ? never
      : NonNullable<T[K]> extends object
        ? Limits<NonNullable<T[K]>>
        : never
}

/** What every group of a section has; `T` is the value of the section. */
type GroupEntryBase<T, TContext extends AnyFormContext, TLimited> = {
  limits?:
    Limits<TLimited> | ((value: T, context: TContext) => Limits<TLimited>)
  title: string
  when?: (setup: TContext['setup']) => boolean
}

/** A group that edits the block under one key, e.g. `stroke`. */
type BlockGroupEntry<
  T,
  TContext extends AnyFormContext,
  TKey extends keyof T,
> = TKey extends keyof T
  ? GroupEntryBase<T, TContext, NonNullable<T[TKey]>> & {
      form: GroupForm<NonNullable<T[TKey]>, TContext>
      key: TKey
    }
  : never

/**
 * A group that edits some keys of the section itself, e.g. Layout. The
 * compiler cannot tell which are missing; `getSectionFormIssues` does.
 */
type KeysGroupEntry<T, TContext extends AnyFormContext> = GroupEntryBase<
  T,
  TContext,
  T
> & {
  form: {
    controls: { [K in keyof T]?: ControlForm<T[K], TContext, T> }
    eye?: BooleanKeyOf<T>
    rows: RowForm<keyof T>[]
  }
  key?: undefined
}

/** One group of a section and what is special about it there. */
export type GroupEntry<T, TContext extends AnyFormContext = AnyFormContext> =
  BlockGroupEntry<T, TContext, BlockKeyOf<T>> | KeysGroupEntry<T, TContext>
