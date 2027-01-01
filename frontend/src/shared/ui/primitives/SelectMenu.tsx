import { Check, ChevronRight } from 'lucide-react'
import { use } from 'react'

import Button from './Button'
import { moveFocus } from './moveFocus'
import Popover from './Popover'
import { ClosePopover, OpenedByHover } from './popoverContext'

import type { ComponentProps, KeyboardEvent, ReactNode } from 'react'
import type { OptionItem } from './optionItem'

// ===== TYPES =================================================================
type OptionListProps<TValue> = {
  chosen: OptionItem<TValue> | undefined
  isSubmenu?: boolean
  label: string
  options: OptionItem<TValue>[]
  renderOption: (option: OptionItem<TValue>) => ReactNode
  onSelect: (value: TValue) => void
}

type OptionRowProps<TValue> = Omit<OptionListProps<TValue>, 'options'> & {
  hasFocus: boolean
  isChosen: boolean
  option: OptionItem<TValue>
}

type SelectMenuProps<TValue> = Omit<OptionListProps<TValue>, 'isSubmenu'> &
  Pick<ComponentProps<typeof Popover>, 'renderTrigger'>

// ===== COMPONENTS ============================================================
/**
 * Line of one choice; the chosen one has a check. The pointer moves the
 * focus, so only one line is lit. A choice with choices of its own opens
 * them beside it, on hover, by click or with the right arrow key.
 * @param props Choice, its state, and what its submenu needs.
 */
function OptionRow<TValue>({
  hasFocus,
  isChosen,
  option,
  ...listProps
}: OptionRowProps<TValue>) {
  const { renderOption, onSelect } = listProps
  const rowProps = {
    'aria-selected': isChosen,
    autoFocus: hasFocus,
    disabled: option.disabled,
    kind: 'row',
    role: 'option',
    tabIndex: -1,
    onPointerMove: (event) => event.currentTarget.focus(),
  } satisfies Partial<ComponentProps<typeof Button>>

  if (!option.options) {
    return (
      <Button {...rowProps} onClick={() => onSelect(option.value)}>
        {renderOption(option)}
        {isChosen ? (
          <Check aria-hidden="true" className="select-menu-mark" size={14} />
        ) : null}
      </Button>
    )
  }
  return (
    <Popover
      label={option.label}
      opensOnHover
      placement="right-start"
      role="listbox"
      renderTrigger={(triggerProps) => {
        const { 'aria-expanded': isOpen, onClick: toggle } = triggerProps
        const toggleKeys = isOpen ? ['ArrowLeft', 'Escape'] : ['ArrowRight']
        return (
          <Button
            {...rowProps}
            {...triggerProps}
            onClick={isOpen ? undefined : toggle}
            onKeyDown={({ key }) => {
              if (toggleKeys.includes(key)) {
                toggle()
              }
            }}
          >
            {renderOption(option)}
            <ChevronRight
              aria-hidden="true"
              className="select-menu-mark"
              size={14}
            />
          </Button>
        )
      }}
    >
      <OptionList {...listProps} isSubmenu options={option.options} />
    </Popover>
  )
}

/**
 * The lines of a menu or submenu. It opens with the focus on the chosen one,
 * or on the first, but not on hover; the left arrow key closes a submenu.
 * @param props Choices, the chosen one and the handler.
 */
function OptionList<TValue>({ options, ...rowProps }: OptionListProps<TValue>) {
  const { chosen, isSubmenu = false } = rowProps
  const close = use(ClosePopover)
  const isOpenedByHover = use(OpenedByHover)
  const chosenIndex = options.findIndex((option) => {
    return (option.options ?? [option]).some((choice) => choice === chosen)
  })

  /**
   * Closes a submenu or moves the focus.
   * @param event Key press in the list.
   */
  function handleKeyDown(event: KeyboardEvent<HTMLElement>): void {
    if (isSubmenu && event.key === 'ArrowLeft') {
      close()
    } else {
      moveFocus(event)
    }
  }

  return (
    <div
      className={isSubmenu ? 'select-menu is-submenu' : 'select-menu'}
      onKeyDown={handleKeyDown}
    >
      {options.map((option, index) => (
        <OptionRow
          {...rowProps}
          hasFocus={!isOpenedByHover && index === Math.max(chosenIndex, 0)}
          isChosen={index === chosenIndex}
          option={option}
          key={option.label}
        />
      ))}
    </div>
  )
}

/** Hands on a pick and closes the whole menu, also from a submenu. */
function SelectMenuContent<TValue>(props: OptionListProps<TValue>) {
  const close = use(ClosePopover)
  return (
    <OptionList
      {...props}
      onSelect={(value) => {
        close()
        props.onSelect(value)
      }}
    />
  )
}

/**
 * Menu of a select, below the field that opens it. It chooses a value and
 * is no `Menu`, which runs an action.
 * @param props Choices, the chosen one, how a choice looks, the field and
 *   the handler.
 */
function SelectMenu<TValue>({
  renderTrigger,
  ...listProps
}: SelectMenuProps<TValue>) {
  return (
    <Popover
      label={listProps.label}
      role="listbox"
      renderTrigger={renderTrigger}
    >
      <SelectMenuContent {...listProps} />
    </Popover>
  )
}

export default SelectMenu
