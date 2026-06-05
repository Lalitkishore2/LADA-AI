/**
 * SDK Utility Types - Mapped types that cannot be expressed as Zod schemas.
 *
 * These types complement the generated types in coreTypes.generated.ts.
 */

import type { BetaUsage as Usage } from "@anthropic-ai/sdk/resources/beta/messages/messages.mjs";

/**
 * Usage with all optional fields made required.
 * Used as the accumulator type for tracking token usage across API calls.
 */
export type NonNullableUsage = {
  input_tokens: number;
  cache_creation_input_tokens: number;
  cache_read_input_tokens: number;
  output_tokens: number;
  server_tool_use: {
    web_search_requests: number;
    web_fetch_requests: number;
  };
  service_tier: string;
  cache_creation: {
    ephemeral_1h_input_tokens: number;
    ephemeral_5m_input_tokens: number;
  };
  inference_geo: string;
  iterations: unknown[];
  speed: string;
};

export type {};
