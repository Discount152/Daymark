<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Versioning (Daymark)

- During work: add entries to `CHANGELOG.md` under `[Unreleased]`.
- On capability PR merge: follow [`docs/workflows/release-cut-checklist.md`](docs/workflows/release-cut-checklist.md) (AtlasFront cut first if `@atlasfront/core` exports changed).
- Do not bump `package.json` on every commit — only as part of a release cut.
