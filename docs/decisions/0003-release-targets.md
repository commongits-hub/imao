# Decision 0003 — IMAO release targets

Accepted 2026-12-18.

Adam requested publication of the redesigned IMAO homepage and a GitHub copy under CommonGit.

- Keep the existing IMAO Sites project as the hosting destination, with the current owner-only audience. Use the Sites workflow with the existing origin.
- The separate GitHub destination is the private [commongits-hub/imao](https://github.com/commongits-hub/imao) repository. Use HTTPS, verify that the authenticated owner is commongits-hub before writing, and use its noreply identity.
- The initial GitHub commit contains the same source tree as the Sites release with its own history. Preserve that history on future updates. Compare both Git tree IDs after uploading.
- Versioned source includes the build configuration, original character, font licenses and project notes. Exclude local previews, packages and credentials from Git.
