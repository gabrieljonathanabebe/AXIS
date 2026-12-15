import type { ObjectDispatch } from '@/legacy/objects/object'
import type { CardAction, CardActions } from './types'

// ===== FUNCTION ==============================================================
/**
 * Turns format panel edits into actions on one card.
 * @param cardId Id of the card the actions change.
 * @param dispatch Sends the actions to the workspace.
 * @returns Actions of the card.
 */
export function createCardActions(
  cardId: string,
  dispatch: ObjectDispatch<CardAction>,
): CardActions {
  return {
    setAppearance: (key, value) => {
      dispatch({
        type: 'card/updateAppearance',
        objectId: cardId,
        patch: { [key]: value },
      })
    },
    setData: (patch) => {
      dispatch({ type: 'card/updateData', objectId: cardId, patch })
    },
  }
}
