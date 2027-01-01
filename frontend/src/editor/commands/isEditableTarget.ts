/** Fields without a text: a slider, a switch and a choice. */
const INPUTS_WITHOUT_TEXT = '[type="checkbox"], [type="radio"], [type="range"]'

/**
 * Whether an event belongs to a text the user is typing. After a slider,
 * for example, the shortcuts of the editor work again.
 * @param target Target of the event.
 */
export function isEditableTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      target.matches(`input:not(${INPUTS_WITHOUT_TEXT}), select, textarea`))
  )
}
