/**
 * History snip compaction module.
 * This module is conditionally loaded only when the HISTORY_SNIP feature is enabled.
 * Provides conversation history snipping to reduce context window usage.
 */
import type { Message } from "../../types/message.js";

export type SnipResult = {
  executed: boolean;
  messages: Message[];
};

export type SnipCompactOptions = {
  force?: boolean;
  maxMessages?: number;
};

export function createSnipReplayCallback(): (
  message: Message,
  messages: Message[],
) => SnipResult | undefined {
  return () => undefined;
}

export function snipCompactIfNeeded(
  messages: Message[],
  _options?: SnipCompactOptions,
): SnipResult {
  return { executed: false, messages };
}
