import { Ellipsis } from 'lucide-react'

import Button from '@/shared/ui/primitives/Button'
import { getGroupPickerOptions } from './objectRegistry'

import type { ObjectGroup, ObjectPickerOption } from './object'
import type { ObjectTemplate } from './objectRegistry'

type ObjectPickerProps = {
  group: ObjectGroup
  showMore?: boolean
  onAddObject: (template: ObjectTemplate) => void
}

type ObjectOptionTileProps = {
  option: ObjectPickerOption<ObjectTemplate>
  onAddObject: (template: ObjectTemplate) => void
}

/** Adds its object on click, at the first free place of the grid. */
function ObjectOptionTile({ option, onAddObject }: ObjectOptionTileProps) {
  const { icon: Icon, label } = option
  return (
    <Button
      kind="tile"
      aria-label={option.addLabel}
      title={option.addLabel}
      className="chart-type-option stack center"
      onClick={() => onAddObject(option.template)}
    >
      <Icon size={20} />
      <span className="chart-type-option-label">{label}</span>
    </Button>
  )
}

/** Lists the objects of one picker section, from the registry. */
function ObjectPicker({
  group,
  showMore = false,
  onAddObject,
}: ObjectPickerProps) {
  return (
    <div className="chart-type-picker auto-grid">
      {getGroupPickerOptions(group).map((option) => (
        <ObjectOptionTile
          key={option.label}
          option={option}
          onAddObject={onAddObject}
        />
      ))}
      {showMore ? (
        <Button
          kind="tile"
          aria-label="More visuals"
          title="More visuals coming soon"
          className="chart-type-option chart-type-more stack center"
          disabled
        >
          <Ellipsis size={20} />
          <span className="chart-type-option-label">More</span>
        </Button>
      ) : null}
    </div>
  )
}

export default ObjectPicker
