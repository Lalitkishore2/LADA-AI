/**
 * Tool progress data type definitions.
 * These types represent the data carried in progress messages emitted during tool execution.
 * They live here to break circular dependencies between Tool.ts and the tool implementations.
 */

import type { NormalizedMessage } from "./message.js";

// ============================================================================
// Base Tool Progress Type
// ============================================================================

export type ToolProgressData =
  | AgentToolProgress
  | BashProgress
  | MCPProgress
  | REPLToolProgress
  | SkillToolProgress
  | TaskOutputProgress
  | WebSearchProgress
  | ShellProgress;

// ============================================================================
// Agent Tool Progress
// ============================================================================

export type AgentToolProgress = {
  type: "agent_progress";
  message: NormalizedMessage;
  toolUseId?: string;
  agentId?: string;
  subagentName?: string;
  taskId?: string;
  /** When true, this progress message came from an async (background) agent */
  isAsync?: boolean;
  /** Token count for display in the UI */
  tokenCount?: number;
  activityDescription?: string;
};

// ============================================================================
// Shell Progress (forwarded from sub-agent bash calls)
// ============================================================================

export type ShellProgress = {
  type: "shell_progress";
  output: string;
  toolUseId?: string;
};

// ============================================================================
// Bash Tool Progress
// ============================================================================

export type BashProgress = {
  type: "bash_progress";
  output: string;
  isStderr?: boolean;
};

// ============================================================================
// MCP Tool Progress
// ============================================================================

export type MCPProgress = {
  type: "mcp_progress";
  toolName: string;
  serverName: string;
  data: unknown;
};

// ============================================================================
// REPL Tool Progress
// ============================================================================

export type REPLToolProgress = {
  type: "repl_progress";
  output: string;
  isError?: boolean;
};

// ============================================================================
// Skill Tool Progress
// ============================================================================

export type SkillToolProgress = {
  type: "skill_progress";
  skillName: string;
  output: string;
};

// ============================================================================
// Task Output Progress
// ============================================================================

export type TaskOutputProgress = {
  type: "task_output_progress";
  taskId: string;
  output: string;
  isComplete?: boolean;
};

// ============================================================================
// Web Search Progress
// ============================================================================

export type WebSearchProgress = {
  type: "web_search_progress";
  query: string;
  numResults?: number;
};

// ============================================================================
// SDK Workflow Progress
// ============================================================================

/**
 * Represents a single workflow phase/step progress entry in the SDK event stream.
 * Clients upsert by `${type}:${index}` then group by phaseIndex to rebuild the
 * phase tree (same fold as collectFromEvents + groupByPhase in PhaseProgress).
 */
export type SdkWorkflowProgress = {
  /** Discriminant type identifying the kind of progress entry */
  type: string;
  /** Zero-based index of this entry within its phase */
  index: number;
  /** Zero-based phase index for grouping related steps */
  phaseIndex?: number;
  /** Human-readable label/title for this step */
  label?: string;
  /** Status of this step */
  status?: "pending" | "running" | "complete" | "error" | "skipped";
  /** Optional progress percentage (0–100) */
  progress?: number;
  /** Optional detail or error message */
  detail?: string;
};
