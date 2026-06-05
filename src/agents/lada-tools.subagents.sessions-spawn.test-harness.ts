/**
 * Spawn test harness for lada-tools subagents sessions tests.
 * Provides shared utilities for testing session spawn lifecycle.
 */
import { vi } from "vitest";

export const spawnSessionMock = vi.fn();

export function createSpawnTestHarness(opts?: { sessionKey?: string }) {
  return {
    sessionKey: opts?.sessionKey ?? "agent:main:main",
    spawnSession: spawnSessionMock,
  };
}

export function resetSpawnHarness(): void {
  spawnSessionMock.mockClear();
}
