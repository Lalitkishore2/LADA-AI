/**
 * History snip projection module.
 * This module is conditionally loaded only when the HISTORY_SNIP feature is enabled.
 * Determines which messages are snip boundaries in history projection.
 */
import type { Message } from "../../types/message.js";

export function isSnipBoundaryMessage(message: Message): boolean {
  return (
    message.type === "system" && "subtype" in message && message.subtype === "compact_boundary"
  );
}

export function projectSnipHistory(messages: Message[]): Message[] {
  return messages;
}
