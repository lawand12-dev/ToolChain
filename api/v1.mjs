// Thin ESM entry re-exporting the esbuild-bundled REST v1 handlers built during `npm run build`.
export { REST_GET as GET, REST_OPTIONS as OPTIONS, REST_POST as POST } from "./_mcp-bundle.mjs";
