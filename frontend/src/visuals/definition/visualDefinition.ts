import type { LucideIcon } from 'lucide-react'
import type { ComponentType } from 'react'
import type { DataField } from '@/datasets/types'
import type { DataSelection } from '@/queries/selection/dataSelection'
import type { Place } from '@/shared/blocks/place'
import type { Size } from '@/shared/blocks/size'
import type { Spacing } from '@/shared/blocks/spacing'
import type { Surface } from '@/shared/blocks/surface'
import type { Title } from '@/shared/blocks/title'
import type { AnyFormContext, ControlForm } from '@/shared/ui/form/Control'
import type { GroupEntry } from '@/shared/ui/form/Group'
import type { SectionForm } from '@/shared/ui/form/Section'
import type { ResolvedStyle } from '@/style/resolveStyle'

// ===== VISUAL ================================================================
/** The hull of a visual: its surface, its place and the room inside. */
export type VisualContainer = Surface & Place & { spacing: Spacing }

/** What every visual has, whatever its kind. */
export type VisualBase = {
  id: string
  container: VisualContainer
  title: Title
}

/**
 * The shape every kind of visual fulfils by itself (`Chart` is one); the
 * contract takes `V extends AnyVisual` and never names a kind.
 */
export type AnyVisual = VisualBase & {
  kind: string
  type: string
  data: object
  appearance: object
}

/** A change to a visual; each part is merged into the visual's own. */
export type VisualPatch<V extends AnyVisual> = {
  type?: V['type']
  container?: Partial<VisualContainer>
  title?: Partial<Title>
  data?: Partial<V['data']>
  appearance?: Partial<V['appearance']>
}

/** Key of a Format section: the container, the title or a part of the look. */
export type SectionKey<V extends AnyVisual> =
  'container' | 'title' | (keyof V['appearance'] & string)

// ===== CONTEXT ===============================================================
/** A type of a kind as a button in the picker, e.g. Bar with its icon. */
export type VisualTypeDefinition = { icon: LucideIcon; label: string }

/**
 * What the Setup tab decides: the resolved data `D` and the type `T`; each
 * kind names both once, e.g. `ResolvedChartData`, `ChartTypeDefinition`.
 */
export type SetupContext<
  D = unknown,
  T extends VisualTypeDefinition = VisualTypeDefinition,
> = {
  data: D
  type: T
}

/** What a visual's section forms read: setup, visual, blueprint, style. */
export type FormContext<
  V extends AnyVisual,
  D = unknown,
  T extends VisualTypeDefinition = VisualTypeDefinition,
> = {
  definition: VisualDefinition<V, D, T>
  setup: SetupContext<D, T>
  style: ResolvedStyle
  visual: V
}

// ===== DATA ==================================================================
/**
 * A place for a field on a visual, e.g. X of a chart; the Setup tab and the
 * drop boxes on the canvas read the same list.
 */
export type FieldSlot<V extends AnyVisual> = {
  key: string
  label: string
  fieldName: string | null
  fit: (field: DataField) => 'recommended' | 'supported' | 'invalid'
  settings: (keyof V['data'])[]
}

/** What the content of a visual gets; the rest comes from `VisualContext`. */
export type VisualContentProps<V extends AnyVisual> = {
  visual: V
  onSelectData: (selection: DataSelection | null) => void
}

// ===== DEFINITION ============================================================
/** The value a section edits: container, title or a part of the look. */
type SectionValue<V extends AnyVisual, K> = K extends 'container'
  ? VisualContainer
  : K extends 'title'
    ? Title
    : K extends keyof V['appearance']
      ? V['appearance'][K]
      : never

/** A section of the Format tab, bound to the part its key names. */
type VisualSectionForm<V extends AnyVisual, C extends AnyFormContext> = {
  [K in SectionKey<V>]: SectionForm<SectionValue<V, K>, C, K>
}[SectionKey<V>]

/**
 * The blueprint of a kind: only what differs between kinds. `D` and `T`
 * are its resolved data and its type description (4.1).
 */
export type VisualDefinition<
  V extends AnyVisual,
  D = unknown,
  T extends VisualTypeDefinition = VisualTypeDefinition,
> = {
  kind: V['kind']
  label: string
  pluralLabel: string
  icon: LucideIcon
  types: Record<V['type'], T>
  defaultSize: Size
  minSize: Size
  defaultData: V['data']
  defaultAppearance: V['appearance']
  createAppearance?: (type: T) => V['appearance']
  resolveData: (visual: V, fields: DataField[]) => D
  resolveAppearance: (
    visual: V,
    data: D,
    style: ResolvedStyle,
  ) => V['appearance']
  getDefaultTitle: (data: D) => string
  Content: ComponentType<VisualContentProps<V>>
  sections: VisualSectionForm<V, FormContext<V, D, T>>[]
  setup: GroupEntry<V['data'], FormContext<V, D, T>>[]
  slotSettings: {
    [K in keyof V['data']]?: ControlForm<V['data'][K], FormContext<V, D, T>>
  }
  getFieldSlots: (visual: V, data: D) => FieldSlot<V>[]
  setField: (visual: V, slot: string, field: DataField | null) => VisualPatch<V>
}
