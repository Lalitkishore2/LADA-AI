/**
 * Post-commit attribution hook installer.
 * Installs a prepare-commit-msg git hook to attribute commits to LADA AI sessions.
 * Only active when the COMMIT_ATTRIBUTION feature flag is enabled.
 */

import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { logForDebugging } from "./debug.js";

const HOOK_CONTENT = `#!/bin/sh
# LADA AI commit attribution hook
# Auto-generated — do not edit manually
COMMIT_MSG_FILE="$1"
if [ -n "$LADA_SESSION_ID" ]; then
  # Append attribution to commit message if not already present
  if ! grep -q "lada-session:" "$COMMIT_MSG_FILE" 2>/dev/null; then
    echo "" >> "$COMMIT_MSG_FILE"
    echo "lada-session: $LADA_SESSION_ID" >> "$COMMIT_MSG_FILE"
  fi
fi
`;

const HOOK_NAME = "prepare-commit-msg";

/**
 * Install the prepare-commit-msg hook in the given hooks directory.
 * If no hooksDir is provided, defaults to worktreePath/.git/hooks.
 */
export async function installPrepareCommitMsgHook(
  worktreePath: string,
  hooksDir?: string,
): Promise<void> {
  const targetDir = hooksDir ?? join(worktreePath, ".git", "hooks");

  try {
    await mkdir(targetDir, { recursive: true });
    const hookPath = join(targetDir, HOOK_NAME);
    await writeFile(hookPath, HOOK_CONTENT, { mode: 0o755 });
    logForDebugging(`Installed ${HOOK_NAME} hook at ${hookPath}`);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    logForDebugging(`Could not install ${HOOK_NAME} hook in ${targetDir}: ${message}`, {
      level: "warn",
    });
  }
}
