import { describe, expect, it } from "vitest";
import {
  detectContextDevAnomalies,
  extractContextDevBrandAsset,
  selectBestIcon,
} from "./context-dev.js";

describe("context-dev adapter", () => {
  it("detects brand title mismatch, placeholder phones, and address inconsistencies", () => {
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
  });

  it("prefers square HTTPS icon marks over wide wordmarks", () => {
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
    ]);
    expect(chosen?.url).toBe("https://media.brand.dev/icon.png");
  });

  it("produces untrusted staging observations with full provenance and never auto-verifies", () => {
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
    expect(out.asset?.context_dev_request_id).toBe("ce3f3e4f-65f6-460b-af03-63dd57dcb5ca");
    expect(out.anomalies).toHaveLength(1);
  });
});
