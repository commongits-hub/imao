# Project Context

## Purpose

`giggle` is the homepage project for IMAO, a dog-centered meme token concept for Robinhood Chain.

## Current Status

The project is a Vinext/Next-style Sites app. The homepage is an interactive poster with the existing puppy, six short jokes, and client-side PNG export. Clothing, trait sets, and Cash Cat-style NFT variants remain deferred. The hosted version is still restricted.

## Operating Rules

- Keep secrets out of Git.
- Preserve existing user changes.
- Read `HANDOFF.md` before making changes.
- Update `docs/work-log.md` after meaningful work.
- Record major architecture or workflow choices in `docs/decisions`.
- Use direct communication: challenge risky assumptions, decide before acting, and do not agree automatically.

## Project Layout

```text
project/
  app/
    globals.css
    layout.tsx
    page.tsx
    artwork.tsx
    save-meme.ts
  public/
    fonts/
    imao-dog.png
  docs/
    decisions/
```

## Commands

```powershell
pnpm install
pnpm run dev
pnpm run build
```

## Important Files

- `app/page.tsx`
- `app/layout.tsx`
- `app/globals.css`
- `public/imao-dog.png`
- `HANDOFF.md`
- `docs/work-log.md`

## External Services

- Robinhood Chain is referenced as the meme setting.
- Sites hosts the owner-only homepage. GitHub holds the private project snapshot under `commongits-hub/imao`.

## Known Risks

- `IMAO` has some token/name noise outside Robinhood Chain; confirm final ticker availability before launch.
- The site currently has no contract address, mint link, or live market link.
- The dog clothing/NFT trait direction is intentionally not implemented yet.
