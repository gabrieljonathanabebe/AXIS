// ===== TYPES =================================================================
/** What the rules read of any control. */
type AnyControlForm = {
  form?: AnyGroupForm
  icon?: unknown
  kind: string
  options?: unknown
  when?: unknown
}

/** What the rules read of any row: keys, or a pair under one label. */
type AnyRow = string[] | { keys: string[]; label: string }

/** What the rules read of any group, with or without variants. */
type AnyGroupForm = {
  by?: string
  controls?: Record<string, AnyControlForm | undefined>
  eye?: string
  rows?: AnyRow[]
  switch?: { options: { value: string }[] }
  variants?: Record<string, AnyGroupForm>
}

/** What the rules read of one group of a section. */
type AnyGroupEntry = { form: AnyGroupForm; key?: string; title: string }

/** What the rules read of any section. */
type AnySectionForm = { eye?: string; groups: AnyGroupEntry[] }

/** A value of the model, read by key. */
type AnyBlock = Record<string, unknown>

// ===== CONSTANTS =============================================================
/** Title of the only group that gathers several blocks. */
const LAYOUT_TITLE = 'Layout'

/** Keys that stand in Layout and nowhere else, in this order. */
const LAYOUT_KEYS = ['position', 'anchor', 'size', 'spacing']

// ===== HELPERS ===============================================================
/**
 * Lists the keys of a row, also of a pair under one label.
 * @param row Row of a group, e.g. `['width', 'lineStyle']`.
 * @returns Its keys in their order.
 */
function getRowKeys(row: AnyRow): string[] {
  return Array.isArray(row) ? row : row.keys
}

/**
 * Whether a control says by icons alone what it is: by its own or by those
 * of all its options.
 * @param control Control under the label of a row.
 */
function hasIcons({ icon, options }: AnyControlForm): boolean {
  return Array.isArray(options)
    ? options.every((option: { icon?: unknown }) => option.icon)
    : Boolean(icon)
}

/**
 * Compares keys with those expected once each, e.g. a control that stands
 * in two rows.
 * @param keys Keys that were found.
 * @param expectedKeys Keys that should be there exactly once.
 * @param place Where they were found, for the message.
 * @returns One issue per key that is missing, repeated or unknown.
 */
function getCountIssues(
  keys: string[],
  expectedKeys: string[],
  place: string,
): string[] {
  return [...new Set([...expectedKeys, ...keys])].flatMap((key) => {
    const count = keys.filter((other) => other === key).length
    const expected = expectedKeys.includes(key) ? 1 : 0
    return count === expected
      ? []
      : [`"${key}": ${count} times in ${place}, expected ${expected}`]
  })
}

/**
 * Finds the form of the variant a value has, e.g. that of `glow`.
 * @param form Form of the block.
 * @param value Value of the block.
 * @returns The form, or undefined for a block without variants.
 */
function getVariant(
  form: AnyGroupForm,
  value: AnyBlock,
): AnyGroupForm | undefined {
  return form.by ? form.variants?.[String(value[form.by])] : undefined
}

/**
 * Lists every key a group edits: its eye, its switch and its controls,
 * with variants those of the variant the value has.
 * @param form Form of the group.
 * @param value Value the group edits.
 */
function getEditedKeys(form: AnyGroupForm, value: AnyBlock): string[] {
  const variant = getVariant(form, value)
  return [
    ...[form.eye, form.by].filter((key) => key !== undefined),
    ...Object.keys(form.controls ?? {}),
    ...(variant ? getEditedKeys(variant, value) : []),
  ]
}

/**
 * Checks the form inside a control, of an inner block or of the entries
 * of a list; without a value, e.g. an empty list, only its rows.
 * @param key Key of the control, for the message.
 * @param form Form inside the control.
 * @param value Value of the control.
 */
function getInnerIssues(
  key: string,
  form: AnyGroupForm,
  value: unknown,
): string[] {
  const block: unknown = Array.isArray(value) ? value[0] : value
  const issues = block
    ? getGroupFormIssues(form, block as AnyBlock)
    : getRowIssues(form, {})
  return issues.map((issue) => `${key} > ${issue}`)
}

/**
 * Checks the rows of a group and of everything inside: each control in
 * one row; a control that can be hidden, and an inner block, alone in it;
 * each field under a row label with an icon.
 * @param form Form of the group.
 * @param value Value the group edits.
 */
function getRowIssues(form: AnyGroupForm, value: AnyBlock): string[] {
  const { controls = {}, rows = [], variants = {} } = form
  const rowKeys = rows.map(getRowKeys)
  const pairedKeys = rowKeys.filter((keys) => keys.length > 1).flat()
  const labeledKeys = rows.flatMap((row) =>
    Array.isArray(row) ? [] : row.keys,
  )
  const chosenVariant = getVariant(form, value)

  return [
    ...getCountIssues(rowKeys.flat(), Object.keys(controls), 'rows'),
    ...pairedKeys
      .filter((key) => controls[key]?.when || controls[key]?.kind === 'group')
      .map((key) => `"${key}": must stand alone in its row`),
    ...labeledKeys
      .filter((key) => controls[key] && !hasIcons(controls[key]))
      .map((key) => `"${key}": needs an icon under the row label`),
    ...Object.entries(controls).flatMap(([key, control]) =>
      control?.form ? getInnerIssues(key, control.form, value[key]) : [],
    ),
    ...getCountIssues(
      form.switch?.options.map((option) => option.value) ?? [],
      Object.keys(variants),
      'switch',
    ),
    ...Object.entries(variants).flatMap(([name, variant]) =>
      getRowIssues(variant, variant === chosenVariant ? value : {}).map(
        (issue) => `${name} > ${issue}`,
      ),
    ),
  ]
}

/**
 * Checks that Layout holds only its own keys, in their order, and that no
 * other group holds one of them.
 * @param group Group of a section.
 */
function getLayoutIssues({ form, key, title }: AnyGroupEntry): string[] {
  const keys = key ? [key] : (form.rows ?? []).flatMap(getRowKeys)
  if (title !== LAYOUT_TITLE) {
    return keys
      .filter((other) => LAYOUT_KEYS.includes(other))
      .map((other) => `"${other}": belongs in ${LAYOUT_TITLE}`)
  }
  const expectedKeys = LAYOUT_KEYS.filter((other) => keys.includes(other))
  return keys.join() === expectedKeys.join()
    ? []
    : [`${keys.join(', ')}: expected only ${LAYOUT_KEYS.join(', ')}, in order`]
}

// ===== RULES =================================================================
/**
 * Checks the form of a block against a value of it: each key is edited
 * once and each control stands in one row. For tests.
 * @param form Form of the block, e.g. `STROKE_GROUP_FORM`.
 * @param value Any complete value of the block, e.g. its default.
 * @returns One text per broken rule; empty when the form is sound.
 */
export function getGroupFormIssues(
  form: AnyGroupForm,
  value: AnyBlock,
): string[] {
  return [
    ...getCountIssues(getEditedKeys(form, value), Object.keys(value), 'form'),
    ...getRowIssues(form, value),
  ]
}

/**
 * Checks the form of a section against a value of it: the rules of its
 * groups, each key in one group only, and what Layout may hold. For tests.
 * @param form Form of the section, e.g. `LEGEND_SECTION_FORM`.
 * @param value Any complete value of the section, e.g. its default.
 * @returns One text per broken rule; empty when the form is sound.
 */
export function getSectionFormIssues(
  form: AnySectionForm,
  value: AnyBlock,
): string[] {
  const editedKeys = form.groups.flatMap((group) =>
    group.key ? [group.key] : getEditedKeys(group.form, value),
  )

  return [
    ...getCountIssues(
      form.eye ? [form.eye, ...editedKeys] : editedKeys,
      Object.keys(value),
      'section',
    ),
    ...form.groups.flatMap((group) =>
      [
        ...getLayoutIssues(group),
        ...(group.key
          ? getInnerIssues(group.key, group.form, value[group.key])
          : getRowIssues(group.form, value)),
      ].map((issue) => `${group.title} > ${issue}`),
    ),
  ]
}
