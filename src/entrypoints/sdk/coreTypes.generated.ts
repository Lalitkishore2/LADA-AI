/**
 * SDK Core Generated Types
 * Auto-generated from coreSchemas.ts - do not edit manually.
 * Run: bun scripts/generate-sdk-types.ts to regenerate.
 */

import type { z } from "zod/v4";
import type {
  SDKAssistantMessageSchema,
  SDKUserMessageSchema,
  SDKUserMessageReplaySchema,
  SDKResultMessageSchema,
  SDKResultSuccessSchema,
  SDKResultErrorSchema,
  SDKSystemMessageSchema,
  SDKPartialAssistantMessageSchema,
  SDKCompactBoundaryMessageSchema,
  SDKStatusMessageSchema,
  SDKAPIRetryMessageSchema,
  SDKLocalCommandOutputMessageSchema,
  SDKHookStartedMessageSchema,
  SDKHookProgressMessageSchema,
  SDKHookResponseMessageSchema,
  SDKToolProgressMessageSchema,
  SDKAuthStatusMessageSchema,
  SDKTaskNotificationMessageSchema,
  SDKTaskStartedMessageSchema,
  SDKTaskProgressMessageSchema,
  SDKSessionStateChangedMessageSchema,
  SDKFilesPersistedEventSchema,
  SDKToolUseSummaryMessageSchema,
  SDKRateLimitEventSchema,
  SDKElicitationCompleteMessageSchema,
  SDKPromptSuggestionMessageSchema,
  SDKMessageSchema,
  SDKPermissionDenialSchema,
  SDKStatusSchema,
  ModelUsageSchema,
  PermissionModeSchema,
  PermissionResultSchema,
  HookEventSchema,
  McpServerStatusSchema,
  McpServerConfigForProcessTransportSchema,
  SDKRateLimitInfoSchema,
  SDKSessionInfoSchema,
  SDKSessionSchema,
} from "./coreSchemas.js";

// ============================================================================
// Inferred Types from Schemas
// ============================================================================

export type SDKAssistantMessage = z.infer<ReturnType<typeof SDKAssistantMessageSchema>>;
export type SDKUserMessage = z.infer<ReturnType<typeof SDKUserMessageSchema>>;
export type SDKUserMessageReplay = z.infer<ReturnType<typeof SDKUserMessageReplaySchema>>;
export type SDKResultMessage = z.infer<ReturnType<typeof SDKResultMessageSchema>>;
export type SDKResultSuccess = z.infer<ReturnType<typeof SDKResultSuccessSchema>>;
export type SDKResultError = z.infer<ReturnType<typeof SDKResultErrorSchema>>;
export type SDKSystemMessage = z.infer<ReturnType<typeof SDKSystemMessageSchema>>;
export type SDKPartialAssistantMessage = z.infer<
  ReturnType<typeof SDKPartialAssistantMessageSchema>
>;
export type SDKCompactBoundaryMessage = z.infer<ReturnType<typeof SDKCompactBoundaryMessageSchema>>;
export type SDKStatusMessage = z.infer<ReturnType<typeof SDKStatusMessageSchema>>;
export type SDKAPIRetryMessage = z.infer<ReturnType<typeof SDKAPIRetryMessageSchema>>;
export type SDKLocalCommandOutputMessage = z.infer<
  ReturnType<typeof SDKLocalCommandOutputMessageSchema>
>;
export type SDKPermissionDenial = z.infer<ReturnType<typeof SDKPermissionDenialSchema>>;
export type SDKStatus = z.infer<ReturnType<typeof SDKStatusSchema>>;
export type ModelUsage = z.infer<ReturnType<typeof ModelUsageSchema>>;
export type PermissionMode = z.infer<ReturnType<typeof PermissionModeSchema>>;
export type PermissionResult = z.infer<ReturnType<typeof PermissionResultSchema>>;
export type HookEvent = z.infer<ReturnType<typeof HookEventSchema>>;
export type McpServerStatus = z.infer<ReturnType<typeof McpServerStatusSchema>>;
export type McpServerConfigForProcessTransport = z.infer<
  ReturnType<typeof McpServerConfigForProcessTransportSchema>
>;
export type SDKRateLimitInfo = z.infer<ReturnType<typeof SDKRateLimitInfoSchema>>;
export type SDKSessionInfo = z.infer<ReturnType<typeof SDKSessionInfoSchema>>;
export type SDKSession = z.infer<ReturnType<typeof SDKSessionSchema>>;

// Hook message types - derive from schema unions
export type SDKHookStartedMessage = {
  type: "system";
  subtype: "hook_started";
  hook_name: string;
  uuid: string;
  session_id: string;
};
export type SDKHookProgressMessage = {
  type: "system";
  subtype: "hook_progress";
  hook_name: string;
  data: unknown;
  uuid: string;
  session_id: string;
};
export type SDKHookResponseMessage = {
  type: "system";
  subtype: "hook_response";
  hook_name: string;
  data: unknown;
  uuid: string;
  session_id: string;
};
export type SDKToolProgressMessage = {
  type: "system";
  subtype: "tool_progress";
  tool_name: string;
  data: unknown;
  uuid: string;
  session_id: string;
};
export type SDKAuthStatusMessage = {
  type: "system";
  subtype: "auth_status";
  authenticated: boolean;
  uuid: string;
  session_id: string;
};
export type SDKTaskNotificationMessage = {
  type: "system";
  subtype: "task_notification";
  message: string;
  uuid: string;
  session_id: string;
};
export type SDKTaskStartedMessage = {
  type: "system";
  subtype: "task_started";
  task_id: string;
  uuid: string;
  session_id: string;
};
export type SDKTaskProgressMessage = {
  type: "system";
  subtype: "task_progress";
  task_id: string;
  progress: number;
  uuid: string;
  session_id: string;
};
export type SDKSessionStateChangedMessage = {
  type: "system";
  subtype: "session_state_changed";
  state: string;
  uuid: string;
  session_id: string;
};
export type SDKFilesPersistedEvent = {
  type: "system";
  subtype: "files_persisted";
  files: string[];
  uuid: string;
  session_id: string;
};
export type SDKToolUseSummaryMessage = {
  type: "system";
  subtype: "tool_use_summary";
  summary: string;
  uuid: string;
  session_id: string;
};
export type SDKRateLimitEvent = z.infer<ReturnType<typeof SDKRateLimitEventSchema>>;
export type SDKElicitationCompleteMessage = {
  type: "system";
  subtype: "elicitation_complete";
  result: unknown;
  uuid: string;
  session_id: string;
};
export type SDKPromptSuggestionMessage = {
  type: "system";
  subtype: "prompt_suggestion";
  suggestion: string;
  uuid: string;
  session_id: string;
};

// The main union type
export type SDKMessage = z.infer<ReturnType<typeof SDKMessageSchema>>;

// Additional types referenced in the codebase
export type ModelInfo = {
  id: string;
  name: string;
  maxContextWindow: number;
  maxOutputTokens: number;
  costPerInputToken: number;
  costPerOutputToken: number;
};

export type RewindFilesResult = {
  rewindedFiles: string[];
  skippedFiles: string[];
};

export type HookInput = {
  session_id: string;
  transcript_path: string;
  cwd: string;
  hook_event_name: string;
  [key: string]: unknown;
};

export type HookJSONOutput = {
  continue?: boolean;
  stopReason?: string;
  suppressOutput?: boolean;
  decision?: "approve" | "block";
  reason?: string;
  [key: string]: unknown;
};
