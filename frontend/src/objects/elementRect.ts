import type { CSSProperties, PointerEvent } from 'react'
import type { ElementRect, ShowFormatHint } from './object'

/** Marks an HTML element as format element and reports it on hover. */
type ObjectFormatHintProps<TElement extends string> = {
  'data-format-element': TElement
  onPointerEnter: (event: PointerEvent<HTMLElement>) => void
  onPointerLeave: () => void
}

/**
 * Measures an HTML element inside the frame of its object, like the rects
 * that canvases such as ECharts report.
 * @param target Element under the pointer, e.g. a title.
 * @returns Its bounds in frame coordinates, or null outside of a frame.
 */
export function getRectInFrame(target: Element): ElementRect | null {
  const frame = target.closest<HTMLElement>('[data-object-id]')
  if (!frame) {
    return null
  }
  const targetRect = target.getBoundingClientRect()
  const frameRect = frame.getBoundingClientRect()
  return {
    height: targetRect.height,
    width: targetRect.width,
    x: targetRect.x - frameRect.x - frame.clientLeft,
    y: targetRect.y - frameRect.y - frame.clientTop,
  }
}

/**
 * Makes an HTML element a format element of its object, e.g. the title or
 * the value of a card: it carries its name for the format focus and
 * reports itself as format hint while the pointer is over it.
 * @param element Format element the HTML element shows.
 * @param onFormatHint Callback that takes the format hint.
 * @returns Attribute and pointer handlers to spread onto the element.
 */
export function getObjectFormatHintProps<TElement extends string>(
  element: TElement,
  onFormatHint: ShowFormatHint<TElement>,
): ObjectFormatHintProps<TElement> {
  return {
    'data-format-element': element,
    onPointerEnter: (event) => {
      const rect = getRectInFrame(event.currentTarget)
      if (rect) {
        onFormatHint({ element, rect })
      }
    },
    onPointerLeave: () => onFormatHint(null),
  }
}

/** Positions an overlay exactly over a rect. */
export function getRectStyle({
  height,
  width,
  x,
  y,
}: ElementRect): CSSProperties {
  return {
    height,
    left: x,
    top: y,
    width,
  }
}
