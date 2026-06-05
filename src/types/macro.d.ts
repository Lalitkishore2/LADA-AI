/**
 * Build-time macro declarations for the LADA CLI.
 *
 * MACRO is injected by the Bun bundler at build time via bun:bundle.
 * This file provides TypeScript type declarations for MACRO so the
 * type checker can resolve MACRO.VERSION, MACRO.PACKAGE_URL, etc.
 *
 * This file is intentionally a script (no imports/exports) so that
 * `declare const MACRO` becomes a global ambient declaration.
 */

declare const MACRO: {
  /** Current package version from package.json, e.g. "1.2.3" */
  readonly VERSION: string;
  /** Unix timestamp ISO string of the build, e.g. "2026-05-22T00:00:00Z" */
  readonly BUILD_TIME: string;
  /** npm package specifier, e.g. "@anthropic-ai/claude-code" */
  readonly PACKAGE_URL: string;
  /** Internal feedback channel, e.g. "#lada-code-feedback" */
  readonly FEEDBACK_CHANNEL: string;
  /** Internal build identifier */
  readonly BUILD_ID?: string;
  /** Platform targeted by the build, e.g. "darwin", "linux", "win32" */
  readonly BUILD_PLATFORM?: string;
  /** Variant of the build, e.g. "native", "server" */
  readonly BUILD_VARIANT?: string;
};
