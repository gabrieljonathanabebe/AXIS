import { DragOverlay } from '@dnd-kit/core'

import type { ActiveDrag } from './types'

type DragPreviewOverlayProps = {
  activeDrag: ActiveDrag
}

function DragPreviewOverlay({ activeDrag }: DragPreviewOverlayProps) {
  return (
    <DragOverlay>
      {activeDrag?.kind === 'field' ? (
        <div className="chip field-chip cluster full-width drag-overlay-chip">
          <span className="field-chip-label">{activeDrag.field.name}</span>
        </div>
      ) : null}
    </DragOverlay>
  )
}

export default DragPreviewOverlay
