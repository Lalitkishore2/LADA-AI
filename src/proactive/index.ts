/**
 * Proactive mode module stub.
 * The real implementation is only bundled when the PROACTIVE or KAIROS
 * feature flag is active (bun:bundle feature() gate). This stub provides
 * the TypeScript type surface for the conditional lazy import in
 * src/utils/systemPrompt.ts and src/utils/prompts.ts.
 *
 * In non-proactive builds, the require() is elided by dead-code elimination
 * and this module is never actually loaded.
 */

/**
 * Returns true if the proactive agent is currently active for this session.
 * In the real implementation this checks the agent's state machine.
 */
export function isProactiveActive(): boolean {
  return false;
}

/**
 * Returns the proactive system prompt prefix for the current session.
 * Used in systemPrompt.ts to build the full system prompt in PROACTIVE/KAIROS mode.
 */
export function getProactiveSystemPromptPrefix(): string {
  return "";
}

/**
 * Returns any additional proactive context to inject into the system prompt.
 */
export function getProactiveContext(): string | null {
  return null;
}
