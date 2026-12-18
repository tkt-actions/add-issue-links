---
"add-issue-links": patch
---

Fix the action not waiting for the pull request update and the issue assignment. A failing GitHub API call now fails the step through `core.setFailed` with its error, instead of crashing with an unhandled rejection, and the "Added issue" message is printed only after the update succeeds.
