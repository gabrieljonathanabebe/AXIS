import { TriangleAlert } from 'lucide-react'
import { useMemo } from 'react'

import { resolveCardAppearance } from '@/cards/appearance/resolveCardAppearance'
import { getCardCaption } from '@/cards/data/getCardTitle'
import { resolveCardData } from '@/cards/data/resolveCardData'
import { useCardResult } from '@/cards/data/useCardResult'
import { getTextStyleCss } from '@/shared/blocks/textStyle'
import { createNumberFormatter } from '@/shared/format/formatNumber'
import EmptyState from '@/shared/ui/display/EmptyState'
import { useVisualEnvironment } from '@/visuals/definition/useVisualEnvironment'

import type { NumberFormat } from '@/shared/blocks/numberFormat'
import type { VisualContentProps } from '@/visuals/definition/visualDefinition'
import type { Card } from './cardDefinition'

import './CardContent.css'

// ===== HELPERS ===============================================================
/**
 * Text of a card's value.
 * @param value Aggregated value, or null when no row has one.
 * @param format Number format of the card.
 * @returns E.g. "1.2M", or a dash without a value.
 */
function formatCardValue(value: number | null, format: NumberFormat): string {
  return value === null ? '–' : createNumberFormatter(format)(value)
}

// ===== COMPONENT =============================================================
/**
 * Content of a card in the steps of a chart: resolve its data and
 * appearance, load its result, draw. The value follows the selection and
 * the caption names it; a failed query shows the error.
 * @param props The card; it selects no data itself.
 */
function CardContent({ visual: card }: VisualContentProps<Card>) {
  // ===== CONSTANTS ===========================================================
  // Only the parts the card reads: a moved or resized card keeps its data
  // and appearance, so nothing is resolved anew.
  const { appearance: storedAppearance, data: storedData } = card
  const { dataset, selection, style } = useVisualEnvironment(
    storedData.datasetId,
  )
  const data = useMemo(
    () => resolveCardData({ data: storedData }, dataset?.fields ?? []),
    [dataset, storedData],
  )
  const { value } = useMemo(
    () => resolveCardAppearance({ appearance: storedAppearance }, data, style),
    [data, storedAppearance, style],
  )
  const { error, isLoading, result } = useCardResult(dataset, data, selection)

  // ===== RENDER ==============================================================
  if (error) {
    return (
      <div className="card-content">
        <EmptyState
          description={error}
          icon={<TriangleAlert />}
          size="sm"
          title="Card unavailable"
          tone="danger"
        />
      </div>
    )
  }
  return (
    <div
      className="card-content"
      style={{
        justifyContent: `safe ${value.verticalAlignment}`,
        textAlign: value.alignment,
      }}
    >
      <div className="card-value" style={getTextStyleCss(value.textStyle)}>
        {isLoading && !result
          ? '…'
          : formatCardValue(result?.value ?? null, value.numberFormat)}
      </div>
      {value.caption.visible ? (
        <div
          className="card-caption"
          style={getTextStyleCss(value.caption.textStyle)}
        >
          {getCardCaption(value.caption.text ?? '', selection)}
        </div>
      ) : null}
    </div>
  )
}

export default CardContent
