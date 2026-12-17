import { describe, expect, it } from "vitest";
import {
  isCopyleftSpdx,
  isOpenSourceSpdx,
  isPermissiveSpdx,
  isSourceAvailableSpdx,
} from "./license.js";

describe("SPDX Boolean expression evaluator", () => {
  it("handles simple permissive and copyleft identifiers", () => {
    expect(isPermissiveSpdx("MIT")).toBe(true);
    expect(isPermissiveSpdx("Apache-2.0")).toBe(true);
    expect(isPermissiveSpdx("BSD-3-Clause")).toBe(true);
    expect(isPermissiveSpdx("BSL-1.0")).toBe(true); // Boost Software License
    expect(isPermissiveSpdx("GPL-3.0-only")).toBe(false);
    expect(isPermissiveSpdx("BUSL-1.1")).toBe(false);

    expect(isCopyleftSpdx("GPL-3.0-only")).toBe(true);
    expect(isCopyleftSpdx("AGPL-3.0-or-later")).toBe(true);
    expect(isCopyleftSpdx("SSPL-1.0")).toBe(true);
    expect(isCopyleftSpdx("MIT")).toBe(false);
  });

  it("handles dual-licensed OR expressions accurately (chooses permissive branch)", () => {
    expect(isPermissiveSpdx("MIT OR GPL-3.0-only")).toBe(true);
    expect(isCopyleftSpdx("MIT OR GPL-3.0-only")).toBe(false);
    expect(isPermissiveSpdx("Apache-2.0 OR MIT")).toBe(true);
    expect(isCopyleftSpdx("GPL-2.0-only OR AGPL-3.0-only")).toBe(true);
  });

  it("handles conjunctive AND expressions conservatively", () => {
    expect(isPermissiveSpdx("MIT AND Apache-2.0")).toBe(true);
    expect(isPermissiveSpdx("MIT AND GPL-3.0-only")).toBe(false);
    expect(isCopyleftSpdx("MIT AND GPL-3.0-only")).toBe(true);
    expect(isPermissiveSpdx("(MIT OR GPL-3.0-only) AND Apache-2.0")).toBe(true);
    expect(isCopyleftSpdx("(MIT OR GPL-3.0-only) AND Apache-2.0")).toBe(false);
  });

  it("supports WITH exceptions without confusing exception names for licenses", () => {
    expect(isPermissiveSpdx("Apache-2.0 WITH LLVM-exception")).toBe(true);
    expect(isCopyleftSpdx("GPL-2.0-only WITH Classpath-exception-2.0")).toBe(true);
  });

  it("distinguishes OSI open-source from source-available and proprietary licenses", () => {
    expect(isOpenSourceSpdx("MIT")).toBe(true);
    expect(isOpenSourceSpdx("Apache-2.0")).toBe(true);
    expect(isOpenSourceSpdx("GPL-3.0-only")).toBe(true);
    expect(isOpenSourceSpdx("MPL-2.0")).toBe(true);
    expect(isOpenSourceSpdx("BSL-1.0")).toBe(true); // Boost
    expect(isOpenSourceSpdx("BSL-1.1")).toBe(false); // Business Source License
    expect(isOpenSourceSpdx("BUSL-1.1")).toBe(false);
    expect(isOpenSourceSpdx("SSPL-1.0")).toBe(false);
    expect(isOpenSourceSpdx("Elastic-2.0")).toBe(false);
    expect(isOpenSourceSpdx("FSL-1.1-MIT")).toBe(false);
    expect(isOpenSourceSpdx("Proprietary")).toBe(false);
    expect(isOpenSourceSpdx("Apache-2.0 OR Elastic-2.0")).toBe(true);
    expect(isSourceAvailableSpdx("BUSL-1.1")).toBe(true);
    expect(isSourceAvailableSpdx("MIT")).toBe(false);
  });
});
