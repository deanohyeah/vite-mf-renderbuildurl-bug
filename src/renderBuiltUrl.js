/**
 * Mock reproduction of @bluekit-ui/module-federation's getRenderBuiltUrl
 * This is what causes the bug when used with @module-federation/vite@1.9.5
 */

export function getRenderBuiltUrl({ basePath, federatedModuleName }) {
  // Returns a RenderBuiltAssetUrl function that expects (filename, options)
  return (filename, options) => {
    // note mf vite plugin does not pass options
    if (options?.hostType === "js") {
      // For JS files, return a runtime function that will be called at runtime
      // to dynamically resolve URLs from window.REMOTE_URL_MAPPING
      return {
        runtime: `
(function() {
  const remoteUrl = window.REMOTE_URL_MAPPING?.["${federatedModuleName}"];

  if (typeof remoteUrl !== 'string') {
    return "${basePath}" + "${filename}";
  }

  try {
    new URL(remoteUrl);
    return remoteUrl + "${filename}";
  } catch (e) {
    return "${basePath}" + "${filename}";
  }
})()`,
      };
    }

    // For non-JS files, use relative paths
    return { relative: true };
  };
}
