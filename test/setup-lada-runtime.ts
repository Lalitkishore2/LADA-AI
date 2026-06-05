// Vitest runtime setup hook referenced by multiple vitest configs.
// This repo currently has the shared runtime setup in `test/setup-openclaw-runtime.ts`.
// Keep this file as a thin delegating shim so `pnpm test` works.

import "./setup-openclaw-runtime.js";
