import { createParts, getBlock } from './createParts'

import type { AnyControlForm, AnyFormContext } from './Control'
import type { Part } from './createParts'
import type { AnyGroupForm, AnyLimits } from './Group'

// ===== TYPES =================================================================
/**
 * A control in its place: its form with the bounds there, its value and what
 * the form reads around it.
 */
export type ShownControl = {
  context: AnyFormContext
  form: AnyControlForm
  isDimmed: boolean
  isEnabled: boolean
  key: string
  part: Part
}

/** One row as it is drawn: one control across, or two as a pair. */
export type ShownRow = { controls: ShownControl[]; label?: string }

/** A block with its form, its bounds and what the form reads around it. */
export type GroupSource = {
  context: AnyFormContext
  form: AnyGroupForm
  limits?: AnyLimits
  part: Part
}

// ===== FUNCTIONS =============================================================
/**
 * Lists the rows of a block with variants: the switch, which creates the
 * chosen variant from the current one, then the rows of the current one.
 * @param source Block with its form, bounds and context.
 * @param by Key that tells the variants apart, e.g. `kind`.
 */
function getVariantRows(source: GroupSource, by: string): ShownRow[] {
  const { createVariant, switch: switchForm, variants } = source.form
  const block = getBlock(source.part)
  const variant = variants?.[String(block[by])]
  const switchPart: Part = {
    ...createParts(source.part)(by),
    onChange: (kind) => source.part.onChange(createVariant?.(kind, block)),
  }
  return [
    ...(switchForm
      ? [
          {
            controls: [
              {
                context: source.context,
                form: switchForm,
                isDimmed: false,
                isEnabled: true,
                key: by,
                part: switchPart,
              },
            ],
          },
        ]
      : []),
    ...(variant ? getShownRows({ ...source, form: variant }) : []),
  ]
}

/**
 * Lists the rows a group shows now: without what the setup hides, and a
 * block inside the block by its own rows. So the group knows how much it
 * shows, and nothing below it asks the form again.
 * @param source Block with its form, bounds and context.
 * @returns The rows in their order, each with its controls.
 */
export function getShownRows(source: GroupSource): ShownRow[] {
  const { context, form, limits = {} } = source
  const { by, controls = {}, rows = [] } = form
  if (by) {
    return getVariantRows(source, by)
  }
  const block = getBlock(source.part)
  const part = createParts(source.part)

  /**
   * The control under a key, or none while the setup hides it.
   * @param key Key of the block, e.g. `width`.
   */
  function getShown(key: string): ShownControl[] {
    const control = controls[key]
    if (!control || control.when?.(context.setup) === false) {
      return []
    }
    const isDimmed = control.dimmed?.(block, context) ?? false
    const isEnabled = control.enabled?.(block, context) ?? true
    const form = { ...control, ...limits[key] }
    return [{ context, form, isDimmed, isEnabled, key, part: part(key) }]
  }

  return rows.flatMap((row) => {
    const shown = (Array.isArray(row) ? row : row.keys).flatMap(getShown)
    if (shown.length === 0) {
      return []
    }
    const [first] = shown
    if (first.form.kind !== 'group' || !first.form.form) {
      return [
        { controls: shown, label: Array.isArray(row) ? undefined : row.label },
      ]
    }
    return getShownRows({
      context,
      form: first.form.form,
      limits: limits[first.key] as AnyLimits | undefined,
      part: first.part,
    })
  })
}
