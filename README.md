# Vite Module Federation renderBuiltUrl Bug Reproduction

Minimal reproduction for the bug where `@module-federation/vite@1.9.5` incompletely implements Vite's `experimental.renderBuiltUrl` feature.

## Bug Description

When using `experimental.renderBuiltUrl` with `@module-federation/vite@1.9.5`, the plugin calls the function with an incomplete signature:

```javascript
// What the plugin does (WRONG):
renderBuiltUrl(file)

// What Vite expects (correct):
renderBuiltUrl(filename, { type: 'js' | 'asset' | 'public' })
```

This breaks compatibility with any `RenderBuiltAssetUrl` function that expects the options parameter, like `@bluekit-ui/module-federation`'s `getRenderBuiltUrl`.

## Steps to Reproduce

1. Install dependencies:
   ```bash
   npm install
   ```

2. Try to build:
   ```bash
   npm run build
   ```

3. Expected result: Build fails with one of these errors:
   - `Cannot destructure property of 'undefined'` (if the renderBuiltUrl expects options)
   - `src="[object Object]"` in generated HTML (if renderBuiltUrl returns an object)

## Files

- `vite.config.mjs` - Config demonstrating the bug
- `src/renderBuiltUrl.js` - Mock implementation of what `@bluekit-ui/module-federation` does
- `src/App.jsx` - Simple React component
- `src/main.jsx` - Entry point

## Root Cause

In `@module-federation/vite/lib/index.cjs` line 156, the `add-entry` plugin's `generateBundle` hook calls:

```javascript
renderBuiltUrl(file)
```

But Vite's `RenderBuiltAssetUrl` type signature is:

```typescript
type RenderBuiltAssetUrl = (filename: string, opts: RenderBuiltAssetUrlOptions) => string | RenderBuiltAssetUrlMeta
```

## Impact

- Any library that implements proper Vite `RenderBuiltAssetUrl` functions will break
- Users cannot use `experimental.renderBuiltUrl` with functions that depend on the options parameter
- Works fine with simple string-returning functions, but not with functions that need type information

## Versions Affected

- @module-federation/vite: 1.9.5 (and all versions since 1.2.0)

## Fix Needed

The plugin should pass the proper options object when calling renderBuiltUrl. See Vite's implementation for reference:
https://github.com/vitejs/vite/blob/main/packages/vite/src/node/plugins/html.ts#L348
