/**
 * SDK Settings Types - generated from settings JSON schema.
 * This is a stub type until the full Settings type is generated from the schema.
 */

export type Settings = {
  model?: string;
  smallFastModel?: string;
  anthropicApiKey?: string;
  anthropicApiKeySource?: string;
  anthropicBaseURL?: string;
  customApiKeyCommands?: Record<string, unknown>;
  apiKeyHelper?: string;
  cleanupPeriodDays?: number;
  env?: Record<string, string>;
  permissions?: {
    allow?: string[];
    deny?: string[];
    additionalDirectories?: string[];
    defaultMode?: string;
  };
  hooks?: Record<string, unknown>;
  mcpServers?: Record<string, unknown>;
  includeCoAuthoredBy?: boolean;
  verbose?: boolean;
  maxTokens?: number;
  maxThinkingTokens?: number;
  thinking?: { type: string; budgetTokens?: number };
  outputFormat?: string;
  autoCompact?: {
    enabled?: boolean;
    threshold?: number;
  };
  defaultMode?: string;
  disableNonessentialTraffic?: boolean;
  bypassPermissionsUsePatterns?: string[];
  enableAllProjectMcpServers?: boolean;
  chat?: {
    defaultPrompt?: string;
  };
  [key: string]: unknown;
};
