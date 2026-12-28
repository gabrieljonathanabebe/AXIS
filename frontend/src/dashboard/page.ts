import { File } from 'lucide-react'

import { NEW_PAINT } from '@/shared/blocks/fill'
import { SPACING_GROUP_FORM } from '@/shared/blocks/spacing'

import type { Paint } from '@/shared/blocks/paint'
import type { Spacing } from '@/shared/blocks/spacing'
import type { SectionForm } from '@/shared/ui/form/Section'
import type { ResolvedStyle } from '@/style/resolveStyle'
import type { DashboardContext } from './dashboard'

// ===== TYPES =================================================================
/**
 * The sheet the visuals lie on. `background` lists its paints, top first,
 * null is that of the style; `gap` is the room between two visuals.
 */
export type DashboardPage = { background: Paint[] | null; spacing: Spacing }

// ===== FUNCTIONS =============================================================
/**
 * Fills in the background a page leaves to the style.
 * @param page Page as stored.
 * @param style Resolved style of the dashboard.
 * @returns The page to draw and to show behind Auto.
 */
export function resolvePage(
  page: DashboardPage,
  style: ResolvedStyle,
): DashboardPage {
  return { ...page, background: page.background ?? style.page }
}

// ===== FORM ==================================================================
/** Edits the page: its room, then the paints of its background. */
export const PAGE_SECTION_FORM: SectionForm<
  DashboardPage,
  DashboardContext,
  'page'
> = {
  groups: [
    {
      form: {
        controls: { spacing: { form: SPACING_GROUP_FORM, kind: 'group' } },
        rows: [['spacing']],
      },
      title: 'Layout',
    },
    {
      form: {
        controls: {
          background: {
            control: { kind: 'paint' },
            createItem: () => NEW_PAINT,
            kind: 'list',
            label: 'Background',
            show: 'inline',
          },
        },
        rows: [['background']],
      },
      title: 'Background',
    },
  ],
  icon: File,
  key: 'page',
  title: 'Page',
}
