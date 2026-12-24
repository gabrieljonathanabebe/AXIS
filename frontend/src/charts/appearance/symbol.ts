import { Circle, Diamond, Square, Triangle } from 'lucide-react'

import type { OptionItem } from '@/shared/ui/primitives/optionItem'

// ===== TYPES =================================================================
/** Shape of a point and of a legend entry, e.g. of a scatter chart. */
export type ChartSymbol = 'circle' | 'rect' | 'triangle' | 'diamond'

// ===== OPTIONS ===============================================================
/** The symbols with their icons; points and the legend offer them. */
export const CHART_SYMBOL_OPTIONS: OptionItem<ChartSymbol>[] = [
  { icon: Circle, label: 'Circle', value: 'circle' },
  { icon: Square, label: 'Square', value: 'rect' },
  { icon: Triangle, label: 'Triangle', value: 'triangle' },
  { icon: Diamond, label: 'Diamond', value: 'diamond' },
]
