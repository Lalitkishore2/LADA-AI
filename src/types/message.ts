/**
 * Message type definitions for LADA's conversation model.
 *
 * All messages use `type` as the primary discriminant field.
 * System messages also have a `subtype` field for further discrimination.
 *
 * IMPORTANT: This must match the actual runtime message shapes produced by
 * utils/messages.ts and query.ts and consumed by QueryEngine.ts.
 */

import type { UUID } from "crypto";
import type {
  BetaContentBlock,
  BetaMessage,
  BetaRedactedThinkingBlock,
  BetaToolUseBlock,
} from "@anthropic-ai/sdk/resources/beta/messages/messages.mjs";
import type {
  ContentBlockParam,
  ToolResultBlockParam,
} from "@anthropic-ai/sdk/resources/index.mjs";
import type { SDKAssistantMessageError } from "../entrypoints/agentSdkTypes.js";
import type { NonNullableUsage } from "../entrypoints/sdk/sdkUtilityTypes.js";
import type { PermissionMode } from "../types/permissions.js";

// ============================================================================
// Shared helpers
// ============================================================================

/** How a user message was originated */
export type MessageOrigin =
  | { kind: "human" }
  | { kind: "channel"; server: string }
  | { kind: "coordinator" }
  | { kind: "task"; taskId?: string };

/** Compact summary metadata */
export type SummarizeMetadata = {
  messagesSummarized: number;
  userContext?: string;
  direction?: PartialCompactDirection;
};

// ============================================================================
// User message
// ============================================================================

export type UserMessage = {
  type: "user";
  /** The API-compatible message object */
  message: {
    role: "user";
    content: string | ContentBlockParam[];
  };
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  isVisibleInTranscriptOnly?: boolean;
  isVirtual?: boolean;
  isCompactSummary?: boolean;
  summarizeMetadata?: SummarizeMetadata;
  toolUseResult?: unknown;
  mcpMeta?: {
    _meta?: Record<string, unknown>;
    structuredContent?: Record<string, unknown>;
  };
  imagePasteIds?: number[];
  sourceToolAssistantUUID?: UUID;
  permissionMode?: PermissionMode;
  origin?: MessageOrigin;
  userType?: "external" | "injection";
};

/** Normalized user message (same as UserMessage — kept for compat) */
export type NormalizedUserMessage = UserMessage & {
  type: "user";
};

// ============================================================================
// Assistant message
// ============================================================================

export type AssistantMessage = {
  type: "assistant";
  /** The raw Anthropic API beta message */
  message: BetaMessage;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isSidechain?: boolean;
  requestId?: string;
  ttftMs?: number;
  durationMs?: number;
  apiError?: string;
  isApiErrorMessage?: boolean;
  error?: SDKAssistantMessageError;
  usage?: Partial<NonNullableUsage>;
  isMeta?: boolean;
  isVirtual?: boolean;
  isCompactSummary?: boolean;
};

/** Normalized assistant message with redacted thinking blocks */
export type NormalizedAssistantMessage = Omit<AssistantMessage, "message"> & {
  message: Omit<BetaMessage, "content"> & {
    content: Array<BetaContentBlock | BetaRedactedThinkingBlock>;
  };
};

export type NormalizedMessage = NormalizedUserMessage | NormalizedAssistantMessage;

// ============================================================================
// Tombstone (signals removal of messages from UI/transcript)
// ============================================================================

export type TombstoneMessage = {
  type: "tombstone";
  message: AssistantMessage;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
};

// ============================================================================
// System message levels
// ============================================================================

export type SystemMessageLevel = "info" | "warning" | "error" | "suggestion";

// ============================================================================
// System message subtypes — all share type:'system'
// ============================================================================

export type SystemInformationalMessage = {
  type: "system";
  subtype: "informational";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
  toolUseID?: string;
  preventContinuation?: boolean;
};

export type SystemAPIErrorMessage = {
  type: "system";
  subtype: "api_error";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
  error: import("@anthropic-ai/sdk").APIError;
  errorType?: string;
  requestId?: string;
  isRetryable?: boolean;
  /** Number of retry attempts made */
  retryAttempt?: number;
  maxRetries?: number;
  retryInMs?: number;
};

export type SystemApiMetricsMessage = {
  type: "system";
  subtype: "api_metrics";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
  model: string;
  durationMs: number;
  usage: NonNullableUsage;
  totalCostUSD: number;
};

export type SystemLocalCommandMessage = {
  type: "system";
  subtype: "local_command";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
  command?: string;
};

export type SystemMemorySavedMessage = {
  type: "system";
  subtype: "memory_saved";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
  path?: string;
};

export type SystemCompactBoundaryMessage = {
  type: "system";
  subtype: "compact_boundary";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
  trigger?: "manual" | "auto";
  preTokens?: number;
  compactMetadata?: {
    preservedSegment?: {
      tailUuid?: UUID;
    };
    [key: string]: unknown;
  };
};

export type SystemMicrocompactBoundaryMessage = {
  type: "system";
  subtype: "microcompact_boundary";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
};

export type SystemBridgeStatusMessage = {
  type: "system";
  subtype: "bridge_status";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
  url?: string;
  upgradeNudge?: string;
};

export type SystemPermissionRetryMessage = {
  type: "system";
  subtype: "permission_retry";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
  commands: string[];
  toolName?: string;
};

export type SystemStopHookSummaryMessage = {
  type: "system";
  subtype: "stop_hook_summary";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
  hookResults: StopHookInfo[];
  /** Pre-aggregated hook count — used by collapseReadSearch to accumulate into groups */
  hookCount?: number;
  /** Pre-aggregated hook infos — used by collapseReadSearch to accumulate into groups */
  hookInfos?: StopHookInfo[];
  /** Total duration for all hooks in this summary batch (ms) */
  totalDurationMs?: number;
  /** Which hook lifecycle label this summary belongs to (e.g. 'PreToolUse') */
  hookLabel?: string;
};

export type SystemScheduledTaskFireMessage = {
  type: "system";
  subtype: "scheduled_task_fire";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
  taskId?: string;
  prompt?: string;
};

export type SystemTurnDurationMessage = {
  type: "system";
  subtype: "turn_duration";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
  durationMs: number;
  numTurns: number;
};

export type SystemAgentsKilledMessage = {
  type: "system";
  subtype: "agents_killed";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
  agentIds: string[];
};

export type SystemAwaySummaryMessage = {
  type: "system";
  subtype: "away_summary";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
  summary: string;
};

/** Union of all system (type:'system') messages */
export type SystemMessage =
  | SystemInformationalMessage
  | SystemAPIErrorMessage
  | SystemApiMetricsMessage
  | SystemLocalCommandMessage
  | SystemMemorySavedMessage
  | SystemCompactBoundaryMessage
  | SystemMicrocompactBoundaryMessage
  | SystemBridgeStatusMessage
  | SystemPermissionRetryMessage
  | SystemStopHookSummaryMessage
  | SystemScheduledTaskFireMessage
  | SystemTurnDurationMessage
  | SystemAgentsKilledMessage
  | SystemAwaySummaryMessage;

// ============================================================================
// Tool use summary — type:'tool_use_summary'
// ============================================================================

export type ToolUseSummaryMessage = {
  type: "tool_use_summary";
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  summary: string;
  /** IDs of tool_use blocks covered by this summary */
  precedingToolUseIds: string[];
};

// ============================================================================
// Grouped tool use — type:'grouped_tool_use'
// Produced by groupMessages() in Messages.tsx to batch related tool pairs.
// ============================================================================

export type GroupedToolUseMessage = {
  type: "grouped_tool_use";
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  /** The canonical tool name for the group (matches first message's tool name) */
  toolName: string;
  /** The NormalizedAssistantMessage used for timestamps/model display */
  displayMessage: NormalizedAssistantMessage;
  /** All assistant+user message pairs within this group */
  messages: NormalizedAssistantMessage[];
};

/**
 * Messages that can appear inside a CollapsedReadSearchGroup.
 * These are the read/search tool uses and their results.
 */
export type CollapsibleMessage =
  | NormalizedUserMessage
  | NormalizedAssistantMessage
  | GroupedToolUseMessage;

// ============================================================================
// Collapsed read/search group — type:'collapsed_read_search'
// Produced by collapseReadSearchGroups() in collapseReadSearch.ts to batch
// consecutive read/search operations into a single expandable summary block.
// ============================================================================

export type CollapsedReadSearchGroup = {
  type: "collapsed_read_search";
  uuid: UUID;
  timestamp?: string;
  /** The first message in the group, for display purposes (timestamp, model) */
  displayMessage: CollapsibleMessage;
  /** All messages absorbed into this group */
  messages: CollapsibleMessage[];
  /** Number of search operations in this group */
  searchCount: number;
  /** Number of non-memory read operations */
  readCount: number;
  /** Number of directory-listing operations */
  listCount: number;
  /** Number of REPL invocations (sub-agent display only; always 0 for normal groups) */
  replCount: number;
  /** Memory-specific operation counts */
  memorySearchCount: number;
  memoryReadCount: number;
  memoryWriteCount: number;
  /** Team memory operation counts (optional, only set when TEAMMEM feature is enabled) */
  teamMemorySearchCount?: number;
  teamMemoryReadCount?: number;
  teamMemoryWriteCount?: number;
  /** Non-memory file paths that were read in this group */
  readFilePaths: string[];
  /** Non-memory search pattern arguments */
  searchArgs: string[];
  /** Optional display hint for the most recent operation */
  latestDisplayHint?: string;
  /** MCP server call counts (only set when > 0) */
  mcpCallCount?: number;
  mcpServerNames?: string[];
  /** Bash command counts (only set when fullscreen env is enabled and > 0) */
  bashCount?: number;
  gitOpBashCount?: number;
  commits?: { sha: string; kind: string }[];
  pushes?: { branch: string }[];
  branches?: { ref: string; action: string }[];
  prs?: { number: number; url?: string; action: string }[];
  /** Pre-hook timing aggregates */
  hookTotalMs?: number;
  hookCount?: number;
  hookInfos?: StopHookInfo[];
  /** Absorbed relevant_memories attachments (auto-injected, not explicit Reads) */
  relevantMemories?: { path: string; content: string; mtimeMs: number }[];
};

// ============================================================================
// Attachment messages — type:'attachment'
// ============================================================================

export type Attachment = {
  type: string;
  data?: unknown;
  name?: string;
  /** Attachment subtype (structured_output, max_turns_reached, queued_command, ...) */
  source?: {
    type: "base64" | "url";
    media_type?: string;
    data?: string;
    url?: string;
  };
  // max_turns_reached
  turnCount?: number;
  maxTurns?: number;
  // queued_command
  prompt?: string;
  source_uuid?: string;
};

export type AttachmentMessage = {
  type: "attachment";
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  attachment: Attachment;
};

export type HookResultMessage = {
  type: "system";
  subtype: "hook_result";
  content: string;
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  level: SystemMessageLevel;
  hookName: string;
  result: unknown;
};

// ============================================================================
// Progress message (generic, typed by tool progress data) — type:'progress'
// ============================================================================

export type ProgressMessage<P = Record<string, unknown>> = {
  type: "progress";
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
  isMeta?: boolean;
  isSidechain?: boolean;
  content: string;
  data: P;
  toolName?: string;
  toolUseId?: string;
  elapsedMs?: number;
  taskId?: string;
};

// ============================================================================
// Stream event wrapper (used in QueryEngine switch: case 'stream_event')
// ============================================================================

export type StreamEventWrapper = {
  type: "stream_event";
  /** The raw streaming event from the Anthropic API. See StreamEvent below. */
  event: {
    type: string;
    /** For message_start events */
    message?: { usage: Partial<NonNullableUsage>; [key: string]: unknown };
    /** For message_delta events */
    usage?: Partial<NonNullableUsage>;
    delta?: { stop_reason?: string | null; [key: string]: unknown };
    [key: string]: unknown;
  };
  uuid: UUID;
  parentUuid?: UUID | null;
  timestamp?: string;
};

// ============================================================================
// Stream request start event — type:'stream_request_start'
// ============================================================================

export type RequestStartEvent = {
  type: "stream_request_start";
  uuid?: UUID;
  parentUuid?: UUID | null;
  timestamp?: number;
  model?: string;
};

// ============================================================================
// Raw stream events (non-persisted, from Anthropic API streaming)
// ============================================================================

export type StreamEvent =
  | { type: "stream_request_start" }
  | { type: "text_delta"; delta: string }
  | { type: "thinking_delta"; delta: string }
  | { type: "tool_use_start"; tool: BetaToolUseBlock }
  | { type: "tool_use_input_delta"; toolUseId: string; delta: string }
  | { type: "tool_use_end"; toolUseId: string }
  | { type: "message_start"; message: { usage: Partial<NonNullableUsage> } }
  | {
      type: "message_delta";
      usage: Partial<NonNullableUsage>;
      delta: { stop_reason?: string | null };
    }
  | { type: "message_stop" };

export type PartialCompactDirection = "head" | "tail";

export type StopHookInfo = {
  hookName: string;
  exitCode: number;
  stdout: string;
  stderr: string;
};

// ============================================================================
// Main Message union (all persisted + yielded message types)
// ============================================================================

export type RenderableMessage =
  | UserMessage
  | AssistantMessage
  | SystemMessage
  | HookResultMessage
  | ToolUseSummaryMessage
  | AttachmentMessage
  | GroupedToolUseMessage
  | CollapsedReadSearchGroup
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  | ProgressMessage<any>;

/** All message types that can appear in the query loop */
export type Message =
  | UserMessage
  | AssistantMessage
  | SystemMessage
  | HookResultMessage
  | TombstoneMessage
  | ToolUseSummaryMessage
  | AttachmentMessage
  | StreamEventWrapper
  | RequestStartEvent
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  | ProgressMessage<any>;
