# Remotion runtime

`src/index.ts` and `src/Root.tsx` are the entry point and registered composition IDs. Source paths and `public/` asset addresses remain stable. App planning and source asset guides live under [apps](../apps/), and maintained helper scripts live under `scripts/`. Old one-offs are in [legacy](legacy/README.md).

With Node, FFmpeg (for muxing/QA), and the assets needed by the chosen composition:

```sh
cd remotion
npm ci
npm run typecheck
npm run studio
# Confirm the requested ID exists before rendering a frame.
npx --no-install remotion compositions src/index.ts
```

See [engine commands](../engine/README.md) for the supported PowerShell wrapper. Supply missing local media explicitly; a clean clone is not a backup of finished episodes.
