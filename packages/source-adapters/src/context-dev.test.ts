import { describe, expect, it } from "vitest";
import {
  detectContextDevAnomalies,
  extractContextDevBrandAsset,
  selectBestIcon,
} from "./context-dev.js";

describe("context-dev adapter", () => {
  it("detects missing brand, title mismatch, placeholder phones, and address inconsistencies", () => {
    expect(detectContextDevAnomalies({}, "Next.js")).toEqual(["missing_brand_payload"]);

    const anomalies = detectContextDevAnomalies(
      {
        brand: {
          domain: "nextjs.org",
          title: "Vercel",
          phone: "0102030405",
          address: { city: "Ankara", country_code: "TR", state_code: "PA" },
        },
      },
      "Next.js",
    );
    expect(anomalies.some((a) => a.startsWith("brand_title_differs_from_resource_name"))).toBe(
      true,
    );
    expect(anomalies.some((a) => a.startsWith("placeholder_phone_detected"))).toBe(true);
    expect(anomalies.some((a) => a.startsWith("address_country_state_mismatch"))).toBe(true);

    const londonMismatch = detectContextDevAnomalies(
      {
        brand: {
          domain: "pydantic.dev",
          title: "Pydantic",
          address: { city: "London", country_code: "US", state_code: "CA" },
        },
      },
      "PydanticAI",
    );
    expect(londonMismatch).toEqual(["address_city_country_mismatch: city=London, country=US"]);
  });

  it("handles empty, non-HTTPS, SVG icon, and wordmark fallback logo selection", () => {
    expect(selectBestIcon(undefined)).toBeNull();
    expect(selectBestIcon([])).toBeNull();
    expect(selectBestIcon([{ url: "http://insecure.example/logo.png", type: "icon" }])).toBeNull();

    const chosen = selectBestIcon([
      {
        url: "https://media.brand.dev/wordmark.svg",
        type: "logo",
        mode: "light",
        resolution: { width: 400, height: 52, aspect_ratio: 7.69 },
      },
      {
        url: "https://media.brand.dev/icon.png",
        type: "icon",
        mode: "has_opaque_background",
        resolution: { width: 180, height: 180, aspect_ratio: 1 },
      },
      {
        url: "https://media.brand.dev/icon.svg",
        type: "icon",
        mode: "dark",
        resolution: { width: 256, height: 256 },
      },
    ]);
    expect(chosen?.url).toBe("https://media.brand.dev/icon.svg");

    const logoOnly = selectBestIcon([
      { url: "https://media.brand.dev/only-logo.svg", type: "logo", mode: "dark" },
    ]);
    expect(logoOnly?.url).toBe("https://media.brand.dev/only-logo.svg");
  });

  it("produces untrusted staging observations across dark, opaque, light, logo, and missing-asset cases", () => {
    const out = extractContextDevBrandAsset(
      "tech:nextjs",
      "Next.js",
      {
        request_id: "ce3f3e4f-65f6-460b-af03-63dd57dcb5ca",
        brand: {
          domain: "nextjs.org",
          title: "Vercel",
          logos: [
            {
              url: "https://media.brand.dev/068dd4f9-083b-4490-b584-a29fa54a79d7.png",
              mode: "light",
              type: "icon",
              resolution: { width: 144, height: 144, aspect_ratio: 1 },
            },
          ],
        },
      },
      "2026-12-02",
    );

    expect(out.observation.verification).toBe("unknown");
    expect(out.observation.confidence).toBe("low");
    expect(out.asset?.verification_status).toBe("extracted_pending_review");
    expect(out.asset?.mode).toBe("light");
    expect(out.asset?.context_dev_request_id).toBe("ce3f3e4f-65f6-460b-af03-63dd57dcb5ca");
    expect(out.anomalies).toHaveLength(1);

    const darkLogo = extractContextDevBrandAsset(
      "tech:sqlite",
      "SQLite",
      {
        brand: {
          domain: "sqlite.org",
          title: "SQLite",
          logos: [{ url: "https://media.brand.dev/sqlite.svg", mode: "dark", type: "logo" }],
        },
      },
      "2026-12-02",
    );
    expect(darkLogo.asset?.mode).toBe("dark");
    expect(darkLogo.asset?.asset_type).toBe("logo");
    expect(darkLogo.anomalies).toEqual([]);

    const opaque = extractContextDevBrandAsset(
      "tech:ts",
      "TypeScript",
      {
        brand: {
          domain: "typescriptlang.org",
          title: "TypeScript",
          logos: [
            {
              url: "https://media.brand.dev/ts.png",
              mode: "has_opaque_background",
              type: "icon",
              resolution: { width: 512, height: 512 },
            },
          ],
        },
      },
      "2026-12-02",
    );
    expect(opaque.asset?.mode).toBe("opaque");
    expect(opaque.asset?.resolution).toEqual({ width: 512, height: 512 });

    const missing = extractContextDevBrandAsset("tech:none", "None", {}, "2026-12-02");
    expect(missing.asset).toBeNull();
    expect(missing.observation.source_url).toBe("https://www.context.dev");
  });
});
