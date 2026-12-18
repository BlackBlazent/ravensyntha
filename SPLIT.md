# Splitting RavenSyntha out of BlackMusic

1. `git init` this folder, commit, push to its own repository, tag `v1.0.0`.
2. In BlackMusic, replace the in-repo `packages/ravensyntha` with a **pinned** release (npm dependency, git submodule or vendored release archive) and keep recording the pair in `docs/RAVENSYNTHA_COMPATIBILITY.md`.
3. Keep BlackMusic's host files (`src/lib/ravensyntha/*`) and this repo's `contract/*` identical for each release: change the contract here, bump `RAVENSYNTHA_API_VERSION` when behaviour changes, re-sync BlackMusic (`pnpm ravensyntha:sync`), run both test suites.
4. Production packaging keeps shipping ONE BlackMusic package: the build copies the pinned release into the app; end users never install RavenSyntha separately. Dev-only files (tests, caches, `.git`) stay out of the production copy.
