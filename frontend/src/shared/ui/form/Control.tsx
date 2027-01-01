import { useFormEnvironment } from './formEnvironment'

import type { ComponentType } from 'react'
import type { Anchor } from '@/shared/blocks/anchor'
import type { Color } from '@/shared/blocks/color'
import type { GradientStop, Paint } from '@/shared/blocks/paint'
import type { AnchorControlForm } from '@/shared/ui/controls/AnchorControl'
import type { ColorControlForm } from '@/shared/ui/controls/ColorControl'
import type { GalleryControlForm } from '@/shared/ui/controls/GalleryControl'
import type { ListControlForm } from '@/shared/ui/controls/ListControl'
import type { NumberControlForm } from '@/shared/ui/controls/NumberControl'
import type { PaintControlForm } from '@/shared/ui/controls/PaintControl'
import type { SegmentedControlForm } from '@/shared/ui/controls/SegmentedControl'
import type { SelectControlForm } from '@/shared/ui/controls/SelectControl'
import type { SliderControlForm } from '@/shared/ui/controls/SliderControl'
import type { StopsControlForm } from '@/shared/ui/controls/StopsControl'
import type { TextControlForm } from '@/shared/ui/controls/TextControl'
import type { ToggleControlForm } from '@/shared/ui/controls/ToggleControl'
import type { ShownControl } from './getShownRows'
import type { AnyGroupForm, GroupForm } from './Group'

// ===== GRAMMAR ===============================================================
/**
 * Least a form knows about its place: that something was set up. A form
 * that reads more names its own context, e.g. that of a visual.
 */
export type AnyFormContext = { setup: unknown }

/** A block inside a block; its rows stand in the group of the outer one. */
type InnerGroupForm<TValue, TContext extends AnyFormContext> = {
  form: GroupForm<TValue, TContext>
  kind: 'group'
}

/** Controls that fit only one type of value; `TValue` is never null. */
type TypedControlForm<TValue, TContext extends AnyFormContext> = [
  TValue,
] extends [number]
  ? NumberControlForm | SliderControlForm
  : [TValue] extends [string]
    ? string extends TValue
      ? TextControlForm
      : never
    : [TValue] extends [boolean]
      ? ToggleControlForm
      : [TValue] extends [GradientStop[]]
        ? StopsControlForm
        : [TValue] extends [(infer TItem)[]]
          ? ListControlForm<TItem, TContext>
          : [TValue] extends [Paint]
            ? PaintControlForm
            : [TValue] extends [Color]
              ? ColorControlForm
              : [TValue] extends [Anchor]
                ? AnchorControlForm
                : InnerGroupForm<TValue, TContext>

/**
 * The kinds of control that can edit a value, without their label. Any
 * value can be picked from options; a segmented control has no Auto, so a
 * value that may be null cannot use it.
 */
export type ControlKindForm<TValue, TContext extends AnyFormContext> =
  | GalleryControlForm<TValue>
  | SelectControlForm<TValue, TContext>
  | (null extends TValue ? never : SegmentedControlForm<TValue>)
  | TypedControlForm<NonNullable<TValue>, TContext>

/** Every `kind` of control; each has one component. */
export type ControlKind =
  | AnchorControlForm['kind']
  | ColorControlForm['kind']
  | GalleryControlForm<unknown>['kind']
  | InnerGroupForm<unknown, AnyFormContext>['kind']
  | ListControlForm<unknown, AnyFormContext>['kind']
  | NumberControlForm['kind']
  | PaintControlForm['kind']
  | SegmentedControlForm<unknown>['kind']
  | SelectControlForm<unknown, unknown>['kind']
  | SliderControlForm['kind']
  | StopsControlForm['kind']
  | TextControlForm['kind']
  | ToggleControlForm['kind']

/** Adds the label every control needs; only an inner block has none. */
type Labeled<TForm> = TForm extends { kind: 'group' }
  ? TForm
  : TForm & { label: string }

/**
 * Describes the control of one value. Two rules also read other values of
 * its block: without `enabled` it is dimmed and cannot be used; `dimmed`
 * only dims it while it has no effect yet, e.g. the size of a grain of 0 %.
 * `when` hides it and reads only the setup.
 */
export type ControlForm<
  TValue,
  TContext extends AnyFormContext = AnyFormContext,
  TBlock = unknown,
> = Labeled<ControlKindForm<TValue, TContext>> & {
  dimmed?: (block: TBlock, context: TContext) => boolean
  enabled?: (block: TBlock, context: TContext) => boolean
  when?: (setup: TContext['setup']) => boolean
}

/**
 * What the components read of any control. Its functions are methods, so
 * the form of every value fits.
 */
export type AnyControlForm = {
  form?: AnyGroupForm
  icon?: unknown
  kind: ControlKind
  label?: string
  dimmed?(block: unknown, context: unknown): boolean
  enabled?(block: unknown, context: unknown): boolean
  when?(setup: unknown): boolean
}

// ===== TYPES =================================================================
/**
 * What the component of a kind gets: its form, the stored value, null on
 * Auto, the one that applies now, and what the form reads around it, e.g.
 * for the options of a select. `isWide` says that it has the row for itself.
 */
export type ControlProps<TForm, TValue, TContext = unknown> = {
  context: TContext
  form: TForm & { label: string }
  isWide: boolean
  resolved: TValue | null
  value: TValue | null
  onChange: (value: TValue) => void
}

type ShownControlProps = {
  control: ShownControl
  hasLabel: boolean
  isWide: boolean
}

// ===== COMPONENT =============================================================
/**
 * One control of a form in its place: its small label and the component of
 * its kind. One that has no effect now is dimmed; without `enabled` it
 * cannot be used either.
 * @param props Control, whether it has the row for itself and whether its
 *   label shows; it names itself by it either way.
 */
function Control({ control, hasLabel, isWide }: ShownControlProps) {
  const { controls } = useFormEnvironment()
  const { context, form, isDimmed, isEnabled, part } = control
  const KindControl = controls[form.kind] as ComponentType<
    Pick<ShownControl, 'context' | 'form'> & {
      isWide: boolean
    } & ShownControl['part']
  >
  return (
    <div
      className={isDimmed ? 'control is-dimmed' : 'control'}
      inert={!isEnabled}
    >
      {hasLabel ? <span className="control-label">{form.label}</span> : null}
      <KindControl {...part} context={context} form={form} isWide={isWide} />
    </div>
  )
}

export default Control
