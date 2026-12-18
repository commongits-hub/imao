# Decision 0002 — IMAO interactive poster

Accepted 2026-12-18 for the local homepage.

## Decision

Keep the single route, original puppy and short opening joke from decision 0001. The visitor can change the punchline and save a square reaction image. Keep background information in About.

## Implementation

The homepage and PNG export share SVG artwork. The browser recomposes the square with its own spacing so saved images omit page controls and remain consistent across screens. The PNG and Latin webfonts are served with the app. The font licenses are in `public/fonts/`.

## Consequences

No account, server-side renderer, tracking or new service is required. Check the poster and the square download together after changing captions. The existing restrictions on token claims and character variants still apply.
