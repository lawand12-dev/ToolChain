/**
 * Single source of truth for the MCP server identity.
 *
 * The version is read from this package's `package.json` so the stdio and HTTP
 * transports can never drift from the published package or `server.json`.
 */
import pkg from "../package.json";

export const SERVER_NAME = "toolchain-catalog";
export const SERVER_VERSION: string = pkg.version;
