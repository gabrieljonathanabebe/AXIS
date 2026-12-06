import ContainerElement from '@/objects/ContainerElement'
import { getObjectDefinition } from '@/objects/objectRegistry'
import FormatPanel from '@/shared/ui/containers/FormatPanel'
import CardSelectionGroup from './CardSelectionGroup'
import CardValueElement from './CardValueElement'
import { getCardAggregations } from './getCardAggregations'
import { getDefaultCardTitle } from './getCardTitle'

import type { ReactNode } from 'react'
import type { DataField } from '@/datasets/types'
import type { FormatElementOption } from '@/shared/ui/containers/FormatPanel'
import type { CanvasActions } from '@/workspace/types'
import type { CardFormatElement, CardInstance } from './types'

// ===== TYPES =================================================================
type CardFormatPanelProps = {
  actions: CanvasActions
  card: CardInstance
  element: CardFormatElement
  fields: DataField[]
  isCollapsed: boolean
  revealedGroup?: string | null
  onElementChange: (element: CardFormatElement) => void
  onToggleCollapse: () => void
}

// ===== CONSTANTS =============================================================
const elementOptions: FormatElementOption<CardFormatElement>[] = [
  { label: 'Card', value: 'container' },
  { label: 'Value', value: 'value' },
]

// ===== HELPERS ===============================================================
/**
 * Lists the format groups of one card element, one below the other.
 * @param element Element shown in the panel.
 * @param props Card, its fields and the actions that change it.
 * @returns The groups of the element, each wired to its card action.
 */
function getFormatGroups(
  element: CardFormatElement,
  { actions, card, fields }: CardFormatPanelProps,
): ReactNode {
  const { appearance, data } = card.spec
  switch (element) {
    case 'container':
      return (
        <ContainerElement
          defaultTitle={getDefaultCardTitle(data)}
          label="Container"
          minSize={getObjectDefinition(card.kind).minSize}
          value={card.container}
          onChange={(container) => {
            actions.updateObjectContainer(card.id, container)
          }}
        />
      )
    case 'value':
      return (
        <>
          <CardValueElement
            aggregation={data.aggregation}
            aggregations={getCardAggregations(
              fields.find((field) => field.name === data.field),
            )}
            value={appearance.value}
            onAggregationChange={(aggregation) =>
              actions.updateCardData(card.id, { aggregation })
            }
            onChange={(value) =>
              actions.updateCardAppearance(card.id, 'value', value)
            }
          />
          <CardSelectionGroup
            value={appearance.selectionLabel}
            onChange={(value) =>
              actions.updateCardAppearance(card.id, 'selectionLabel', value)
            }
          />
        </>
      )
  }
}

// ===== COMPONENT =============================================================
/**
 * Shows the format group of one card element in the format panel.
 * The element select switches between the card, with its title, and the
 * value.
 */
function CardFormatPanel(props: CardFormatPanelProps) {
  const {
    element,
    isCollapsed,
    revealedGroup,
    onElementChange,
    onToggleCollapse,
  } = props
  return (
    <FormatPanel
      elementSelect={{
        element,
        options: elementOptions,
        onChange: onElementChange,
      }}
      isCollapsed={isCollapsed}
      label="Card format"
      revealedGroup={revealedGroup}
      onToggleCollapse={onToggleCollapse}
    >
      {getFormatGroups(element, props)}
    </FormatPanel>
  )
}

export default CardFormatPanel
