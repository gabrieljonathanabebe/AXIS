import NumberControl from './NumberControl'

import type { ControlTable } from '@/shared/ui/form/formEnvironment'

/**
 * The component of each kind of control; a kind without one is not drawn
 * yet.
 */
export const CONTROLS = {
  number: NumberControl,
} satisfies ControlTable
