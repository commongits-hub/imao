# Decision 0003 — IMAO release targets

Accepted 2026-12-18.

Adam requested publication of the redesigned IMAO homepage and a GitHub copy under CommonGit.

- Use [GitHub Pages](https://commongits-hub.github.io/imao/) as the primary public address. The preexisting Sites deployment is separate and unchanged.
- Adam explicitly approved making the existing [commongits-hub/imao](https://github.com/commongits-hub/imao) repository public, including its source, project notes and history. The account's current plan requires a public repository for Pages. Preserve the GitHub owner's noreply identity.
- Keep source history on `main`. Build using `node scripts/build-pages.mjs` and publish the output from the root of the independent `gh-pages` branch. Keep asset URLs relative so both the browser and the PNG exporter resolve them beneath `/imao/`.
- Versioned source includes the build configuration, original character, font licenses and project notes. Exclude local previews, packages and credentials from Git.
