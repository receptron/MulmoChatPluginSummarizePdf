# Declare `marked` as a runtime dependency

## Problem

The Vue entry imports `marked`. The build keeps that import because `vite.config.ts` lists `marked` as external, but `package.json` declares it only in `devDependencies`, so users do not get it.

## Decision

Move `marked` to `dependencies`, as `GUIChatPluginMarkdown` and `GUIChatPluginTextResponse` do.

- A peer dependency would impose an unnecessary version constraint on hosts and could require manual installation with some package managers.
- Bundling it would put a second copy into hosts that already use it.

## Test

Every package that `vite.config.ts` lists as external must be in `dependencies` or `peerDependencies`.

## Out of scope

The version bump and the npm release.
