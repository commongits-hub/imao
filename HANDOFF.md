# Handoff

## Read First

1. `PROJECT_CONTEXT.md`
2. `README.md`
3. `docs/work-log.md`
4. `app/page.tsx`

## Current State

The homepage pairs the original puppy with a custom IMAO wordmark on a blue sky. The first caption remains “he knows. but he is just dog.” Clicking the puppy or Next meme cycles through six jokes. Save meme creates a square PNG locally. About contains the Robinhood Chain context and non-affiliation notice.

Use [IMAO on GitHub Pages](https://commongits-hub.github.io/imao/) as the primary link. The [public repository](https://github.com/commongits-hub/imao) uses `main` for source and `gh-pages` for the static site. The older Sites origin has a separate history. See [decision 0003](docs/decisions/0003-release-targets.md).

## Last Completed Work

- 2026-12-18 — Switched the primary link to GitHub Pages. The account plan required a public repository. Adam selected public visibility for the existing source and history. GitHub serves the static branch at `/imao/` over HTTPS.

- 2026-12-18 — Made the homepage public at Adam’s request and checked anonymous access, caption changes and PNG download. GitHub was private at this stage.

- 2026-12-18 — Rebuilt the home page as a responsive meme poster. See `docs/decisions/0002-interactive-poster.md`. Local previews and six exported PNGs are in the ignored `outputs/imao-renewal/` directory.

- 2026-09-09: Scaffolded the Sites app and replaced the starter page with the IMAO homepage.
- 2026-09-09: Created the Sites project and prepared owner-only publishing.
- 2026-09-09: Reduced homepage copy and shifted to a more visual meme-first layout.

## Next Steps

1. Add final token links after contract or launchpad details are known.
2. Create NFT trait direction later, after the base meme identity is settled.
3. Add a custom social preview image later if the default puppy preview is not enough.

## Verification

The local production build and standalone HTML passed Chrome checks for 12 viewport sizes, keyboard interaction, reduced motion, and downloads of all six captions.

```powershell
pnpm run build
```

## Do Not Break

- Keep the base puppy image unclothed until Adam asks for trait/NFT variants.
- Do not imply affiliation with Robinhood Markets, Inc.
- Do not add real contract, trading, or investment claims without verified links.

## Open Questions

- Final ticker: `$IMAO` remains the current working choice.
- Launch destination: not chosen yet.

## Notes For Next Codex

Use Caveman mode. This is an early meme homepage, not a full NFT collection site yet. Use `node scripts/build-pages.mjs` for GitHub Pages. The older Sites instance at `https://imao-dog.adam-kim491824.chatgpt.site` has its own release process.
