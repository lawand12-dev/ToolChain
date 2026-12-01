// Thin ESM entry re-exporting the esbuild-bundled MCP HTTP handler built during `npm run build`.
export { GET, OPTIONS, POST } from "./_mcp-bundle.mjs";
