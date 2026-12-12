/**
 * Context.dev brand-retrieve-unified normalization and provenance mapper.
 * Pure, zero-network functions: converts raw Context.dev API/MCP responses into
 * untrusted SourceObservations and BrandAssetEntry candidates with explicit anomaly flags.
 * Never auto-verifies or mutates canonical files.
 */
import type { BrandAssetEntry } from "@toolchain-run/catalog-schema";
import type { SourceObservation } from "./parse.js";

export type ContextDevLogo = {
  url: string;
  mode?: string;
  type?: string;
  resolution?: {
    width?: number;
    height?: number;
    aspect_ratio?: number;
  };
};

export type ContextDevBrandResponse = {
  status?: string;
  code?: number;
  request_id?: string;
  cache_metadata?: {
    status?: string;
    age_ms?: number;
  };
  brand?: {
    domain?: string;
    title?: string;
    description?: string;
    slogan?: string;
    logos?: ContextDevLogo[];
    address?: {
      city?: string;
      country?: string;
      country_code?: string;
      state_province?: string;
      state_code?: string;
    };
    socials?: { type?: string; url?: string }[];
    phone?: string | null;
    links?: Record<string, string | null | undefined>;
  };
};

export type ContextDevAssetExtraction = {
  resource_id: string;
  asset: BrandAssetEntry | null;
  observation: SourceObservation;
  anomalies: string[];
};

const PLACEHOLDER_PHONES = new Set(["0102030405", "1234567890", "0000000000", "5555555555"]);
const US_ONLY_STATE_CODES = new Set(["CA", "NY", "TX", "WA", "PA", "MA", "IL", "FL", "CO", "OR"]);

function normalizeMode(raw?: string): BrandAssetEntry["mode"] {
  if (raw === "dark") return "dark";
  if (raw === "has_opaque_background" || raw === "opaque") return "opaque";
  return "light";
}

function normalizeToken(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

/** Detect identity or metadata anomalies in a Context.dev brand payload before human review. */
export function detectContextDevAnomalies(
  response: ContextDevBrandResponse,
  expectedResourceName: string,
): string[] {
  const anomalies: string[] = [];
  const brand = response.brand;
  if (!brand) {
    anomalies.push("missing_brand_payload");
    return anomalies;
  }

  if (brand.title) {
    const exp = normalizeToken(expectedResourceName);
    const obs = normalizeToken(brand.title);
    if (exp && obs && !exp.includes(obs) && !obs.includes(exp)) {
      anomalies.push(
        `brand_title_differs_from_resource_name: observed "${brand.title}" for "${expectedResourceName}"`,
      );
    }
  }

  if (brand.phone && PLACEHOLDER_PHONES.has(brand.phone.replace(/\D/g, ""))) {
    anomalies.push(`placeholder_phone_detected: "${brand.phone}"`);
  }

  const addr = brand.address;
  if (addr) {
    if (
      addr.country_code &&
      addr.country_code !== "US" &&
      addr.state_code &&
      US_ONLY_STATE_CODES.has(addr.state_code)
    ) {
      anomalies.push(
        `address_country_state_mismatch: country=${addr.country_code}, state=${addr.state_code}`,
      );
    }
    if (addr.city?.toLowerCase() === "london" && addr.country_code && addr.country_code !== "GB") {
      anomalies.push(`address_city_country_mismatch: city=London, country=${addr.country_code}`);
    }
  }

  return [...new Set(anomalies)];
}

/** Pick the best square icon candidate from Context.dev logos[] for UI display. */
export function selectBestIcon(logos: ContextDevLogo[] | undefined): ContextDevLogo | null {
  if (!logos || logos.length === 0) return null;
  const icons = logos.filter((l) => l.type === "icon" && l.url?.startsWith("https://"));
  const pool = icons.length > 0 ? icons : logos.filter((l) => l.url?.startsWith("https://"));
  if (pool.length === 0) return null;

  const score = (l: ContextDevLogo): number => {
    let s = 0;
    if (l.type === "icon") s += 40;
    if (l.url.endsWith(".svg")) s += 15;
    const w = l.resolution?.width ?? 0;
    const h = l.resolution?.height ?? 0;
    if (w >= 128 && h >= 128) s += 20;
    const ratio = l.resolution?.aspect_ratio ?? (h > 0 ? w / h : 0);
    if (ratio >= 0.85 && ratio <= 1.15) s += 20;
    if (l.mode === "light" || l.mode === "dark") s += 5;
    return s;
  };

  return [...pool].sort((a, b) => score(b) - score(a))[0] ?? null;
}

/**
 * Convert a Context.dev brand-retrieve-unified response into an untrusted staging
 * SourceObservation and an optional BrandAssetEntry candidate with full provenance.
 */
export function extractContextDevBrandAsset(
  resourceId: string,
  expectedResourceName: string,
  response: ContextDevBrandResponse,
  observedAt: string,
): ContextDevAssetExtraction {
  const domain = response.brand?.domain ?? "unknown";
  const sourceUrl = domain !== "unknown" ? `https://${domain}` : "https://www.context.dev";
  const anomalies = detectContextDevAnomalies(response, expectedResourceName);
  const chosen = selectBestIcon(response.brand?.logos);

  const asset: BrandAssetEntry | null = chosen
    ? {
        url: chosen.url,
        mode: normalizeMode(chosen.mode),
        asset_type: chosen.type === "logo" ? "logo" : "icon",
        source_domain: domain,
        source_url: sourceUrl,
        source_provider: "context.dev brand-retrieve-unified",
        source_organization: response.brand?.title ?? null,
        source_classification: "official_domain_extracted",
        verification_status: "extracted_pending_review",
        ...(chosen.resolution?.width && chosen.resolution?.height
          ? {
              resolution: {
                width: chosen.resolution.width,
                height: chosen.resolution.height,
                ...(chosen.resolution.aspect_ratio
                  ? { aspect_ratio: chosen.resolution.aspect_ratio }
                  : {}),
              },
            }
          : {}),
        retrieved_at: observedAt,
        verified_at: null,
        attribution: `Trademark and brand mark belong to ${response.brand?.title ?? expectedResourceName} (${domain}).`,
        license_notes: "Third-party trademark; display for nominative identification only.",
        context_dev_request_id: response.request_id ?? null,
        observed_brand_title: response.brand?.title ?? null,
        ...(anomalies.length > 0 ? { anomalies } : {}),
      }
    : null;

  const observation: SourceObservation = {
    source_url: sourceUrl,
    source_type: "context_dev_brand_retrieve_unified",
    observed_at: observedAt,
    raw: {
      resource_id: resourceId,
      request_id: response.request_id ?? null,
      domain,
      observed_brand_title: response.brand?.title ?? null,
      selected_asset: asset,
      anomalies,
    },
    verification: "unknown",
    confidence: "low",
  };

  return { resource_id: resourceId, asset, observation, anomalies };
}
