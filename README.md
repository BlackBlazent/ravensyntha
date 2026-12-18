# RavenSyntha

Extension SDK, generator and packer for **BlackMusic** (`.raven` packages). Zero runtime dependencies (Node ≥ 18).

```
npx ravensyntha create "My Extension"     # or: npx ravensyntha ui
npx ravensyntha validate
npx ravensyntha pack
```

- `bin/`, `lib/` — the CLI, the local browser generator form, the packer and the validator copy.
- `contract/` — the manifest + hook contract (TypeScript) that BlackMusic compiles into its host. **Source of truth**; `lib/manifest.mjs` is generated from `contract/manifest.ts` by BlackMusic's sync step.
- `docs/` — architecture, hook reference (generated from the code), and the BlackMusic ↔ RavenSyntha compatibility record.
- `SPLIT.md` — how BlackMusic consumes a release of this project.
