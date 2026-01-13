import { defineWorkspace } from 'vitest/config';

export default defineWorkspace([
  'packages/*/vitest.config.ts',
  // Sites no tienen unit tests, solo E2E
]);
