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
import type { GroupForm } from './Group'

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
  | GalleryControlForm<TValue, TContext>
  | SelectControlForm<TValue, TContext>
  | (null extends TValue ? never : SegmentedControlForm<TValue>)
  | TypedControlForm<NonNullable<TValue>, TContext>

/** Every `kind` of control; each has one component. */
export type ControlKind =
  | AnchorControlForm['kind']
  | ColorControlForm['kind']
  | GalleryControlForm<unknown, unknown>['kind']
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
 * Describes the control of one value. `enabled` dims it, also by other
 * values of its block; `when` hides it and reads only the setup.
 */
export type ControlForm<
  TValue,
  TContext extends AnyFormContext = AnyFormContext,
  TBlock = unknown,
> = Labeled<ControlKindForm<TValue, TContext>> & {
  enabled?: (block: TBlock, context: TContext) => boolean
  when?: (setup: TContext['setup']) => boolean
}
