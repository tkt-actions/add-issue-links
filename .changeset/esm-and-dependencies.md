---
"add-issue-links": patch
---

Update the dependencies to their latest versions, including the ESM-only `@actions/core`@3 and `@actions/github`@9. The action is now built as an ES module; its inputs and behavior are unchanged. `typescript` stays on 6.x in this change and moves to 7.1 in a separate change in this release, and `@types/node` stays on 24.x to match the Node 24 runtime.
