---
"add-issue-links": patch
---

Update devDependencies (`@changesets/cli`, `@changesets/changelog-github`, `npm-run-all2`, `@vercel/ncc`, `globals`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `typescript-eslint`) to their latest versions, including the `@changesets/cli`@3 and `@changesets/changelog-github`@1 majors (now Node ^22.11 || ^24 || >=26 only, matching this action's Node 24 runtime) and the `npm-run-all2`@9 major (now that the action targets Node 24, satisfying its `^24.15.0` requirement).

Left to separate changes in this release: `@actions/core`@3 and `@actions/github`@9, which are ESM-only and come with building the action as an ES module, and `typescript`@7, which comes as TypeScript 7.1. `@types/node` stays on the latest 24.x release to match the Node 24 runtime rather than jumping to the 26.x major.
