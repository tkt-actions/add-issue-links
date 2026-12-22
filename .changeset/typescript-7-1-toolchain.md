---
"add-issue-links": patch
---

Build with TypeScript 7.1. Replace ESLint (typescript-eslint) with oxlint and Jest (ts-jest) with Vitest, because typescript-eslint and ts-jest do not support TypeScript 7. The action's behavior is unchanged; the rebuilt `dist/` differs only in the names of temporary variables that TypeScript emits.
