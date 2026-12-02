import { postJson } from '@/shared/api/client'

import type { AiCommandRequest, AiCommandResult } from '@/shared/api/schema'

export type { AiChartContext, AiChartRule } from '@/shared/api/schema'

/**
 * Asks Claude for actions that fulfil a prompt.
 * @param datasetId Dataset the charts read from.
 * @param request Prompt with the current charts, fields and chart rules.
 * @returns Proposed actions, still to be validated, and a status message.
 */
export function postAiCommand(
  datasetId: string,
  request: AiCommandRequest,
): Promise<AiCommandResult> {
  return postJson<AiCommandResult>(
    `/datasets/${datasetId}/ai-commands`,
    request,
  )
}
