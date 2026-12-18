# Subagents

This project uses role-based subagents for complex work.

## Default Rule

Use the main agent for decisions and integration. Use subagents for bounded role-specific tasks when the work is parallel, read-heavy, risky, or split across independent modules.

Do not use subagents for small obvious edits.

## Project Roles

| Role | Agent Type | When To Use | Output |
| --- | --- | --- | --- |
| Context Auditor | `explorer` | When project state is unclear | Current state, stale docs, next risks |
| Security Reviewer | `explorer` | When secrets, auth, tokens, or external APIs are touched | Risks and required safeguards |
| Test Verifier | `worker` | When implementation needs verification | Commands run, failures, changed files |

## Prompt Template

```text
Role:
Task:
Scope:
Do not touch:
Output:
```

For code edits:

```text
You are not alone in the codebase. Do not revert edits made by others. Work only in the assigned files/modules and report changed paths.
```
