import { useDndMonitor } from '@dnd-kit/core'
import { useRef, useState } from 'react'

import { createObjectActions } from '@/legacy/objects/object'
import ObjectDropOverlay from '@/legacy/objects/ObjectDropOverlay'
import ObjectFrame from '@/legacy/objects/ObjectFrame'
import { findObject } from '@/legacy/objects/objectList'
import {
  getObjectDefinition,
  getObjectTitle,
} from '@/legacy/objects/objectRegistry'
import ObjectTitle from '@/legacy/objects/ObjectTitle'
import { CHART_GRID, movePlace, resizePlace } from './chartLayout'

import type { DragEndEvent, DragMoveEvent } from '@dnd-kit/core'
import type { CSSProperties, PointerEvent, ReactNode } from 'react'
import type { WorkspaceCommands } from '@/legacy/app/types'
import type { ResolvedStyle } from '@/legacy/dashboardStyle/types'
import type { DataField, Dataset } from '@/legacy/datasets/types'
import type { ObjectDispatch, ObjectPlace } from '@/legacy/objects/object'
import type {
  FormatTarget,
  ObjectContentAction,
  ObjectInstance,
} from '@/legacy/objects/objectRegistry'
import type { DataSelection } from '@/legacy/queries/selection/types'
import type { ContainerPlace, GridDelta } from './chartLayout'
import type { CanvasActions, DragPayload, ObjectLayoutMode } from './types'

// ===== TYPES =================================================================
type ObjectGridProps = {
  actions: CanvasActions
  children?: ReactNode
  commands: WorkspaceCommands
  dataset: Dataset
  datasetId: string | null
  dispatch: ObjectDispatch<ObjectContentAction>
  gap: number
  draggedField: DataField | null
  formatTarget: FormatTarget | null
  objects: ObjectInstance[]
  selectedObjectId: string | null
  selection: DataSelection | null
  style: ResolvedStyle
  onFormatElement: (target: FormatTarget) => void
}

/** Place a dragged object would get on release. */
type PlacePreview = {
  objectId: string
  place: ContainerPlace
}

// ===== CONSTANTS =============================================================
const gridStyle: CSSProperties = {
  gridAutoRows: `${CHART_GRID.rowHeight}px`,
  gridTemplateColumns: `repeat(${CHART_GRID.columns}, minmax(0, 1fr))`,
}

// ===== HELPERS ===============================================================
function getGridArea({ layout, position }: ObjectPlace): CSSProperties {
  return {
    gridColumn: `${position.x + 1} / span ${layout.width}`,
    gridRow: `${position.y + 1} / span ${layout.height}`,
  }
}

function getGridStep(grid: HTMLElement): GridDelta {
  const styles = getComputedStyle(grid)
  const columnGap = Number.parseFloat(styles.columnGap)
  const rowGap = Number.parseFloat(styles.rowGap)
  const padding =
    Number.parseFloat(styles.paddingLeft) +
    Number.parseFloat(styles.paddingRight)
  const columnWidth =
    (grid.clientWidth - padding - columnGap * (CHART_GRID.columns - 1)) /
    CHART_GRID.columns
  return {
    x: columnWidth + columnGap,
    y: CHART_GRID.rowHeight + rowGap,
  }
}

/** Compares two previews, so an unchanged drag step does not re-render. */
function isSamePreview(
  first: PlacePreview | null,
  second: PlacePreview | null,
): boolean {
  return (
    first?.objectId === second?.objectId &&
    first?.place.position.x === second?.place.position.x &&
    first?.place.position.y === second?.place.position.y &&
    first?.place.layout.width === second?.place.layout.width &&
    first?.place.layout.height === second?.place.layout.height
  )
}

/**
 * Applies a handle drag to an object's place on the grid.
 * @param object Dragged object; its kind sets the minimum size.
 * @param mode Whether the object moves or which edges it resizes.
 * @param delta Drag distance in grid cells.
 * @returns The place the object would get on release.
 */
function getDraggedPlace(
  object: ObjectInstance,
  mode: ObjectLayoutMode,
  delta: GridDelta,
): ContainerPlace {
  if (mode === 'move') {
    return movePlace(object.container, delta)
  }
  return resizePlace(
    object.container,
    delta,
    {
      bottom: mode.includes('s'),
      left: mode.includes('w'),
      right: mode.includes('e'),
      top: mode.includes('n'),
    },
    getObjectDefinition(object.kind).minSize,
  )
}

// ===== COMPONENT =============================================================
/**
 * Lays out the objects of the dashboard on the grid: each in its frame,
 * with the title for every kind and the content from its blueprint.
 * Handle drags show the new place live and commit it on release.
 */
function ObjectGrid({
  actions,
  children,
  commands,
  dataset,
  datasetId,
  dispatch,
  gap,
  draggedField,
  formatTarget,
  objects,
  selectedObjectId,
  selection,
  style,
  onFormatElement,
}: ObjectGridProps) {
  const [placePreview, setPlacePreview] = useState<PlacePreview | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  /**
   * Turns a handle drag into the place the object would get on release.
   * @param event Drag event with the pointer offset in pixels.
   * @returns The object and its new place, or null for other drags.
   */
  function getPlacePreview(
    event: DragMoveEvent | DragEndEvent,
  ): PlacePreview | null {
    const payload: DragPayload | undefined = event.active.data.current?.payload
    if (payload?.kind !== 'object-layout' || !gridRef.current) {
      return null
    }
    const object = findObject(objects, payload.objectId)
    if (!object) {
      return null
    }
    const step = getGridStep(gridRef.current)
    const delta = {
      x: Math.round(event.delta.x / step.x),
      y: Math.round(event.delta.y / step.y),
    }
    return {
      objectId: object.id,
      place: getDraggedPlace(object, payload.mode, delta),
    }
  }

  useDndMonitor({
    onDragCancel() {
      setPlacePreview(null)
    },
    onDragEnd(event) {
      const preview = getPlacePreview(event)
      setPlacePreview(null)
      if (preview) {
        createObjectActions(preview.objectId, dispatch).updateContainer(
          preview.place,
        )
      }
    },
    onDragMove(event) {
      const preview = getPlacePreview(event)
      setPlacePreview((current) => {
        return isSamePreview(current, preview) ? current : preview
      })
    },
  })
  /** Selects the dashboard when the empty grid is pressed. */
  function handlePointerDown(event: PointerEvent<HTMLDivElement>): void {
    if (event.target === event.currentTarget) {
      actions.selectObject(null)
    }
  }

  return (
    <div
      className="chart-grid"
      ref={gridRef}
      style={{ ...gridStyle, gap }}
      onPointerDown={handlePointerDown}
    >
      {objects.map((object) => {
        const place =
          object.id === placePreview?.objectId
            ? placePreview.place
            : object.container
        const formattedElement =
          formatTarget?.objectId === object.id ? formatTarget.element : null
        const { Content } = getObjectDefinition(object.kind)
        const objectActions = createObjectActions(object.id, dispatch)
        return (
          <ObjectFrame
            actions={actions}
            commands={commands}
            formattedElement={formattedElement}
            isSelected={object.id === selectedObjectId}
            key={object.id}
            label={getObjectTitle(object, dataset.fields)}
            object={object}
            objectActions={objectActions}
            selection={selection}
            style={getGridArea(place)}
            onFormatElement={(element) =>
              onFormatElement({ element, objectId: object.id })
            }
          >
            {(showFormatHint, showFormatFocus) => (
              <>
                {draggedField ? (
                  <ObjectDropOverlay field={draggedField} object={object} />
                ) : null}
                <Content
                  actions={actions}
                  dataset={dataset}
                  datasetId={datasetId}
                  formattedElement={formattedElement}
                  object={object}
                  selection={selection}
                  style={style}
                  onFormatFocus={showFormatFocus}
                  onFormatHint={showFormatHint}
                />
                <ObjectTitle
                  actions={objectActions}
                  fields={dataset.fields}
                  object={object}
                  onFormatHint={showFormatHint}
                />
              </>
            )}
          </ObjectFrame>
        )
      })}
      {children}
    </div>
  )
}

export default ObjectGrid
