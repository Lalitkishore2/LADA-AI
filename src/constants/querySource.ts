/**
 * Query source constants — used to identify the originator of a model query.
 * This helps with routing, telemetry, and specialized handling (compact, session_memory, etc.).
 */

export type QuerySource =
  | "sdk"
  | "repl_main_thread"
  | "compact"
  | "session_memory"
  | `agent:${string}`
  | "headless"
  | "doctor"
  | "auto_memory"
  | "tool_result_summary"
  | "advisor"
  | "title"
  | "auto_mode_critique"
  | "vision_loop"
  | "skill_expansion"
  | "background_check";
