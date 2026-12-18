# IMAO Homepage

[Open IMAO on GitHub Pages](https://commongits-hub.github.io/imao/)

> In My Alpha Opinion, he is definitely just dog.

Tap the puppy or **Next meme** to cycle through six captions. **Save meme** exports the current design as a 1600 × 1600 PNG in the browser.

## Run

```powershell
pnpm install
pnpm run dev
```

## GitHub Pages

```powershell
node scripts/build-pages.mjs
```

The static site is written to `outputs/imao-pages/`. The root of the `gh-pages` branch contains only the generated site, artwork, fonts and licenses. The `main` branch holds the source. Check the page under `/imao/` and test **Save meme** before publishing.

Use `pnpm run build` for the separate Vinext build.

## Notes

- The puppy is the base character.
- Clothing, traits, and Cash Cat-style NFT variants are planned for later.
- The site is not affiliated with Robinhood Markets, Inc.
