import { describe, expect, it } from "vitest";
import pkg from "../package.json";
import { SERVER_INFO } from "./server";
import { SERVER_NAME, SERVER_VERSION } from "./version";

describe("server identity", () => {
  it("sources the version from package.json", () => {
    expect(SERVER_VERSION).toBe(pkg.version);
    expect(SERVER_NAME).toBe("toolchain-catalog");
  });

  it("uses the shared identity in the stdio server info", () => {
    expect(SERVER_INFO.name).toBe(SERVER_NAME);
    expect(SERVER_INFO.version).toBe(SERVER_VERSION);
  });
});
