import { createDefaultContainer } from '@/legacy/objects/object'
import { createColorValue } from '@/legacy/shared/colorValue'
import { DEFAULT_NUMBER_FORMAT } from '@/legacy/shared/format/valueFormats'

import type { ResolvedStyle } from '@/legacy/dashboardStyle/types'
import type { ObjectPlace } from '@/legacy/objects/object'
import type { CardInstance, CardSpec } from './types'

type CreateCardInstanceParams = {
  place: ObjectPlace
  style: ResolvedStyle
  id?: string
}

/**
 * Creates the spec of an empty card, which counts all rows.
 * @param style Current dashboard style, source of the text colors.
 * @returns Spec of a new card.
 */
export function createDefaultCardSpec(style: ResolvedStyle): CardSpec {
  return {
    data: {
      field: null,
      aggregation: 'count',
    },
    appearance: {
      selectionLabel: {
        textStyle: {
          color: createColorValue(style.colors.accent),
          fontSize: 13,
          fontStyle: 'normal',
          fontWeight: 'medium',
        },
        visible: true,
      },
      value: {
        numberFormat: DEFAULT_NUMBER_FORMAT,
        textStyle: {
          color: createColorValue(style.colors.text),
          fontSize: 40,
          fontStyle: 'normal',
          fontWeight: 'bold',
        },
      },
    },
  }
}

/**
 * Creates a card object with the default spec, container and title.
 * @param params Place on the grid, current style and an optional ID.
 * @returns A new card in the current style.
 */
export function createCardInstance({
  place,
  style,
  id = crypto.randomUUID(),
}: CreateCardInstanceParams): CardInstance {
  return {
    id,
    kind: 'card',
    spec: createDefaultCardSpec(style),
    container: createDefaultContainer(style, place),
  }
}
