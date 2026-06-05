/**
 * SDK Runtime Types - Non-serializable types including callbacks, interfaces with methods,
 * and complex generics that cannot be expressed as Zod schemas.
 */

import type { z } from "zod/v4";
import type { McpServerConfigForProcessTransportSchema } from "./coreSchemas.js";
import type {
  SDKMessage,
  SDKResultMessage,
  SDKSessionInfo,
  SDKUserMessage,
} from "./coreTypes.generated.js";

// ============================================================================
// Re-export core types needed by consumers
// ============================================================================
export type { SDKMessage, SDKResultMessage, SDKSessionInfo, SDKUserMessage };

// ============================================================================
// Zod shape helper
// ============================================================================

export type AnyZodRawShape = { [key: string]: z.ZodType };
export type InferShape<T extends AnyZodRawShape> = { [K in keyof T]: z.infer<T[K]> };

// ============================================================================
// Tool definition
// ============================================================================

export type SdkMcpToolDefinition<Schema extends AnyZodRawShape = AnyZodRawShape> = {
  name: string;
  description: string;
  inputSchema: Schema;
  annotations?: Record<string, unknown>;
  searchHint?: string;
  alwaysLoad?: boolean;
};

// ============================================================================
// MCP Server types (runtime)
// ============================================================================

export type McpServerConfig = z.infer<ReturnType<typeof McpServerConfigForProcessTransportSchema>>;

export type McpSdkServerConfigWithInstance = {
  type: "sdk";
  name: string;
  instance?: unknown;
};

// ============================================================================
// Session types
// ============================================================================

export type SessionMessage = {
  role: "user" | "assistant";
  content: unknown;
  uuid: string;
  parentUuid?: string;
  timestamp?: string;
};

export type SDKSessionOptions = {
  model?: string;
  systemPrompt?: string;
  appendSystemPrompt?: string;
  maxTurns?: number;
  permissionMode?: string;
  cwd?: string;
  allowedTools?: string[];
  disallowedTools?: string[];
  mcpServers?: McpServerConfig[];
};

export type SDKSession = {
  sessionId: string;
  prompt(message: string | AsyncIterable<SDKUserMessage>): AsyncIterable<SDKMessage>;
  abort(): void;
};

// ============================================================================
// Query options
// ============================================================================

export type Options = {
  model?: string;
  systemPrompt?: string;
  appendSystemPrompt?: string;
  maxTurns?: number;
  permissionMode?: string;
  cwd?: string;
  allowedTools?: string[];
  disallowedTools?: string[];
  mcpServers?: McpServerConfig[];
  outputFormat?: { type: "json_schema"; schema: Record<string, unknown> };
  querySource?: string;
  agents?: unknown[];
  isNonInteractiveSession?: boolean;
  hasAppendSystemPrompt?: boolean;
};

/** @internal */
export type InternalOptions = Options & {
  _internalForceModels?: string[];
  _internalSkipPermissionCheck?: boolean;
};

export type Query = AsyncIterable<SDKMessage>;

/** @internal */
export type InternalQuery = AsyncIterable<SDKMessage>;

// ============================================================================
// Session management
// ============================================================================

export type ListSessionsOptions = {
  dir?: string;
  limit?: number;
  offset?: number;
};

export type GetSessionInfoOptions = {
  dir?: string;
};

export type GetSessionMessagesOptions = {
  dir?: string;
  limit?: number;
  offset?: number;
  includeSystemMessages?: boolean;
};

export type SessionMutationOptions = {
  dir?: string;
};

export type ForkSessionOptions = {
  dir?: string;
  upToMessageId?: string;
  title?: string;
};

export type ForkSessionResult = {
  sessionId: string;
};
