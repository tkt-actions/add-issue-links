---
"add-issue-links": patch
---

Update devDependencies (`@changesets/cli`, `eslint`, `typescript-eslint`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`) to their latest compatible versions.

Left to separate changes in this release: `@actions/core`@3 and `@actions/github`@9, which are ESM-only and come with building the action as an ES module, and `typescript`@7, which comes as TypeScript 7.1. `@types/node` stays on the latest 24.x release to match the Node 24 runtime rather than jumping to the 26.x major.
