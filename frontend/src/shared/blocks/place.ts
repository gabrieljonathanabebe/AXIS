import type { Position } from './position'
import type { Size } from './size'

/**
 * Where something sits in the dashboard grid and how much room it takes,
 * e.g. a visual's container.
 */
export type Place = { position: Position; size: Size }
