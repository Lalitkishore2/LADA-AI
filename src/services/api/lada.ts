/**
 * LADA API service entry point.
 * Re-exports from the core API client implementation.
 *
 * This file exists because QueryEngine.ts imports from 'src/services/api/lada.js'
 * which maps to this file in the LADA project layout.
 */
export {
  accumulateUsage,
  updateUsage,
  queryHaiku,
  queryWithModel,
  addCacheBreakpoints,
  buildSystemPromptBlocks,
} from "./claude.js";
