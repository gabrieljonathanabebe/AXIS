import BackgroundGroup from '@/legacy/shared/ui/groups/BackgroundGroup'
import BorderGroup from '@/legacy/shared/ui/groups/BorderGroup'
import { createParts } from '@/legacy/shared/ui/groups/createParts'
import EffectsGroup from '@/legacy/shared/ui/groups/EffectsGroup'
import { getVisibility } from '@/legacy/shared/ui/groups/getVisibility'
import LayoutGroup from '@/legacy/shared/ui/groups/LayoutGroup'
import PositionGroup from '@/legacy/shared/ui/groups/PositionGroup'
import ShapeGroup from '@/legacy/shared/ui/groups/ShapeGroup'
import TitleGroup from '@/legacy/shared/ui/groups/TitleGroup'
import { getPlaceBounds } from '@/legacy/workspace/chartLayout'

import type { Part } from '@/legacy/shared/ui/groups/createParts'
import type { ObjectContainer, ObjectSize } from './object'

type ContainerElementProps = Part<ObjectContainer> & {
  /** Title of the kind shown while the title text is empty. */
  defaultTitle: string
  minSize: ObjectSize
}

/**
 * Groups of a container in the fixed order Title → Position → Layout →
 * Shape → Background → Border → Effects, one per part of the container.
 * The title shows or hides by the eye in its group head; X | Y and W | H
 * are grid cells, limited like dragging.
 * @param props Name, container, its handler, default title and the
 *   smallest size.
 */
function ContainerElement({
  defaultTitle,
  label,
  minSize,
  value,
  onChange,
}: ContainerElementProps) {
  const part = createParts({ label, value, onChange })
  const bounds = getPlaceBounds(value, minSize)
  return (
    <>
      <TitleGroup
        defaultTitle={defaultTitle}
        group="title"
        {...part('title')}
        label="Title"
        maxFontSize={20}
        minFontSize={11}
        visibility={getVisibility(part('title'))}
      />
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
