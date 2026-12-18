---
'add-issue-links': patch
---

Update all dependencies to their latest versions, including the ESM-only `@actions/core`@3 and `@actions/github`@9. The action is now built as an ES module (`"type": "module"`, TypeScript `module: nodenext`, Jest in ESM mode); its inputs and behavior are unchanged.

Workflows now use `actions/checkout`@v7, `actions/setup-node`@v7, `changesets/action`@v2 (inputs and the `has-changesets` output renamed accordingly), `dependabot/fetch-metadata`@v3 and `kentaro-m/auto-assign-action`@v2.0.2. The `shell-quote` override is removed because every dependent now requires a patched version.

`typescript` stays on 6.0.x because `typescript-eslint` and `ts-jest` do not support TypeScript 7 yet, and `@types/node` stays on 24.x to match the Node 24 runtime.
