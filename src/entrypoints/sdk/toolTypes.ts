/**
 * SDK Tool Types - Tool-related types for the SDK.
 * @internal - all types marked internal until SDK API stabilizes
 */

// Tool input type constraint
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyObject = { [key: string]: any };

// Tool result type (from MCP SDK)
export type ToolResult = {
  content: Array<{
    type: "text" | "image" | "resource";
    text?: string;
    data?: string;
    mimeType?: string;
  }>;
  isError?: boolean;
};
