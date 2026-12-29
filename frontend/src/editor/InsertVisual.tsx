import Popover from '@/shared/ui/primitives/Popover'
import { findFreePlace } from '@/visuals/place'
import { getVisualDefinition } from '@/visuals/registry'
import { createVisual } from '@/visuals/visual'
import VisualPicker from '@/visuals/VisualPicker'
import { useEditor } from './useEditor'

import type { Placement } from '@floating-ui/react'
import type { ReactNode } from 'react'
import type { PopoverTriggerProps } from '@/shared/ui/primitives/Popover'
import type { Visual, VisualKind } from '@/visuals/visual'

type InsertVisualProps = {
  placement?: Placement
  renderTrigger: (props: PopoverTriggerProps) => ReactNode
}

/**
 * Opens the picker and puts the picked visual into the first free place.
 * It starts with the first dataset of the dashboard and becomes active.
 * @param props The button that opens it and where the picker stands.
 */
function InsertVisual({ placement, renderTrigger }: InsertVisualProps) {
  const { dispatch, state } = useEditor()
  const { datasetIds, visuals } = state.dashboard

  /** Adds a visual of the picked type. */
  function handlePick(kind: VisualKind, type: Visual['type']): void {
    const [datasetId = null] = datasetIds
    const place = findFreePlace(visuals, getVisualDefinition(kind).defaultSize)
    const visual = createVisual(kind, type, { datasetId }, place)
    dispatch({ type: 'visual/add', visual })
  }

  return (
    <Popover
      label="Insert visual"
      placement={placement}
      renderTrigger={renderTrigger}
    >
      <VisualPicker onPick={handlePick} />
    </Popover>
  )
}

export default InsertVisual
