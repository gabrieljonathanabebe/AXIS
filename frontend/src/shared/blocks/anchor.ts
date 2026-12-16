import type { Alignment } from './alignment'

/** Edge of a surface something is docked at. */
export type Side = 'top' | 'right' | 'bottom' | 'left'

/** Place of a docked element, e.g. a legend at the start of the top. */
export type Anchor = { alignment: Alignment; side: Side }
