import BackgroundGroup from '@/shared/ui/groups/BackgroundGroup'
import BorderGroup from '@/shared/ui/groups/BorderGroup'
import { createParts } from '@/shared/ui/groups/createParts'
import EffectsGroup from '@/shared/ui/groups/EffectsGroup'
import LayoutGroup from '@/shared/ui/groups/LayoutGroup'
import PositionGroup from '@/shared/ui/groups/PositionGroup'
import ShapeGroup from '@/shared/ui/groups/ShapeGroup'
import { getPlaceBounds } from '@/workspace/chartLayout'

import type { Part } from '@/shared/ui/groups/createParts'
import type { ObjectContainer, ObjectSize } from './objectBase'

type ContainerElementProps = Part<ObjectContainer> & {
  minSize: ObjectSize
}

/**
 * Groups of a container in the fixed order Position → Layout → Shape →
 * Background → Border → Effects, one per part of the container. X | Y
 * and W | H are grid cells, limited like dragging.
 * @param props Name, container, its handler and the smallest size.
 */
function ContainerElement({
  label,
  minSize,
  value,
  onChange,
}: ContainerElementProps) {
  const part = createParts({ label, value, onChange })
  const bounds = getPlaceBounds(value, minSize)
  return (
    <>
      <PositionGroup bounds={bounds.position} {...part('position')} />
      <LayoutGroup bounds={bounds.layout} {...part('layout')} />
      <ShapeGroup {...part('shape')} />
      <BackgroundGroup {...part('background')} />
      <BorderGroup {...part('border')} />
      <EffectsGroup {...part('effects')} />
    </>
  )
}

export default ContainerElement
