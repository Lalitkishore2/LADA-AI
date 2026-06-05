/**
 * SDK Control Types - Types for the control protocol between SDK implementations and the CLI.
 *
 * SDK consumers should use coreTypes.ts instead.
 * These are for SDK builders who need to implement the bridge protocol.
 */

import type { z } from "zod/v4";
import type { SDKMessage } from "../agentSdkTypes.js";
import type { SDKControlRequestSchema, SDKControlResponseSchema } from "./controlSchemas.js";

export type SDKControlRequest = z.infer<ReturnType<typeof SDKControlRequestSchema>>;
export type SDKControlResponse = z.infer<ReturnType<typeof SDKControlResponseSchema>>;

/**
 * Any message type that can be written to stdout or a WebSocket transport.
 * This is the union of all SDK output messages plus control responses.
 */
export type StdoutMessage =
  | SDKMessage
  | SDKControlResponse
  | SDKControlRequest
  | (SDKControlResponse & { session_id: string })
  | (SDKControlRequest & { session_id: string })
  | { type: string; [key: string]: unknown };
