---
"add-issue-links": patch
---

Fix the action not waiting for the pull request update and the issue assignment. A failing pull request fetch or update now fails the step through `core.setFailed` with its error, instead of crashing with an unhandled rejection, and the issue assignment is no longer attempted after such a failure. A failed assignment itself still only logs a warning and comments on the pull request, as before.
