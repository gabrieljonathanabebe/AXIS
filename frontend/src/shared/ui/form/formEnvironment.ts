import { createContext, use } from 'react'

import type { FunctionComponent } from 'react'
import type { ControlKind } from './Control'

// ===== TYPES =================================================================
/**
 * The component of each kind of control. Which value it takes says its
 * kind; the forms are checked against the model where they are written.
 */
export type ControlTable = Partial<
  Record<ControlKind, FunctionComponent<never>>
>

/** What the parts of a form read around them. */
type FormEnvironment = { controls: ControlTable }

// ===== CONTEXT ===============================================================
/**
 * Hands the controls to the forms below. Imported there, they would close
 * a circle: a group draws controls, and a list control draws groups.
 */
export const FormProvider = createContext<FormEnvironment | null>(null)

/**
 * Reads what stands around a form.
 * @returns The component of each kind of control.
 */
export function useFormEnvironment(): FormEnvironment {
  const environment = use(FormProvider)
  if (!environment) {
    throw new Error('A form needs a FormProvider above it.')
  }
  return environment
}
