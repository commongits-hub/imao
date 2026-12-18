# AGENTS.md

## Start Here

Before doing project work, read:

1. `PROJECT_CONTEXT.md`
2. `HANDOFF.md`
3. `README.md`
4. `docs/subagents.md`

Use those files as the current project memory. If they are stale, update them as part of the work.

## Working Mode

- Use Caveman mode.
- Do not agree automatically.
- Avoid validation framing; do not start by agreeing or reassuring before making the decision.
- For consequential choices, decide first.
- If the decision affects architecture, security, storage, repositories, live external actions, or multiple projects, record it in `docs/decisions/`.
- Use role-based subagents for complex or multi-domain work according to `docs/subagents.md`.
- Preserve existing user changes.
- Do not move or delete user files unless explicitly asked.
- GitHub uses PAT-only auth. Do not use SSH remotes unless the user explicitly changes this decision.
- Any new GitHub repository must be private unless the user explicitly asks for that specific repo to be public.

## Secrets

- Never write real secrets into docs, code, prompts, or Git.
- Use `.env.example` for variable names only.
- Use local ignored `.env` files or a secure vault for real values.

## Handoff

After meaningful work, update:

- `HANDOFF.md`
- `docs/work-log.md`
- `docs/decisions/` when a durable decision was made
