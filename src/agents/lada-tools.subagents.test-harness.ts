/**
 * Test harness for lada-tools subagents tests.
 * Provides mocks and utilities for testing the subagents tool implementation.
 */
import { vi } from "vitest";

export const callGatewayMock = vi.fn();

export function setSubagentsConfigOverride(config: unknown): void {
  // Override implementation for tests
  void config;
}
