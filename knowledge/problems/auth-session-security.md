---
schema_version: "1.0.0"
slug: "auth-session-security"
title: "Web & API Authentication, Session Cookies & Token Hardening"
domain: "application-security"
summary: "Avoid session hijacking, XSS token theft, CSRF, and OAuth misconfigurations when implementing authentication with Better Auth, Clerk, or custom OAuth2/OIDC flows."
symptoms:
  - "Access or refresh tokens stored in localStorage can be exfiltrated by any third-party script or XSS bug."
  - "Logout does not actually invalidate stolen stateless JWTs until their long expiration window lapses."
  - "Cross-site POST requests succeed using ambient cookies because CSRF tokens or Origin checks were skipped."
pitfalls:
  - title: "Storing bearer session tokens in browser localStorage"
    detail: "Any injected script or compromised npm widget can read localStorage directly; prefer HttpOnly, Secure, SameSite=Lax cookies for browser sessions."
  - title: "Long-lived stateless JWTs without revocation"
    detail: "Issuing 30-day stateless JWTs prevents instant session revocation on password reset, compromised account, or role downgrade."
  - title: "Skipping OAuth2 state and PKCE verification"
    detail: "Omitting cryptographic state validation enables login CSRF, while omitting PKCE exposes authorization codes on mobile and SPA redirects."
  - title: "Weak password hashing or missing rate limits"
    detail: "Using unsalted SHA-256 or unthrottled login endpoints permits rapid credential stuffing; use Argon2id or scrypt plus per-IP and per-account throttling."
recommended_patterns:
  - "Store browser sessions in HttpOnly, Secure, SameSite=Lax cookies backed by server-side revocable session IDs (or short 5-15 minute JWTs paired with rotated HttpOnly refresh tokens)."
  - "Rotate session identifiers upon login and privilege elevation (MFA step-up, password change) to prevent session fixation."
  - "Validate Origin/Referer headers and anti-CSRF tokens on every cookie-authenticated state-changing endpoint."
  - "Use Argon2id (or scrypt/bcrypt) for password hashing, enforce OAuth2 PKCE + state + strict redirect URI allowlists, and verify JWT alg/iss/aud claims explicitly."
related_resource_ids:
  - "tech:better-auth"
  - "tech:clerk"
  - "resource:owasp-asvs"
  - "tech:semgrep"
  - "tech:nextjs"
verification_checklist:
  - "Inspect Set-Cookie headers in DevTools Network tab to confirm HttpOnly, Secure, and SameSite=Lax (or Strict)."
  - "Verify password reset and sign-out immediately invalidate active sessions on subsequent API requests."
  - "Confirm state-changing cookie endpoints reject cross-origin POST requests without valid CSRF proof."
  - "Verify login, password-reset, and OTP verification endpoints enforce rate limiting and constant-time secret comparisons."
sources:
  - label: "OWASP Session Management Cheat Sheet"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html"
  - label: "OWASP ASVS Authentication & Session Verification"
    url: "https://owasp.org/www-project-application-security-verification-standard/"
last_reviewed_at: "2026-12-01"
---

# Web & API Authentication, Session Cookies & Token Hardening

## Cookies vs localStorage for browser apps
For browser applications (SPAs and SSR frameworks alike), **HttpOnly, Secure cookies** remain the safest default session transport because JavaScript cannot read them even if an XSS vulnerability occurs. Reserve `Authorization: Bearer` headers for non-browser API clients, mobile apps using OS Keychain/Keystore (`expo-secure-store`), or server-to-server service tokens.

## Hardened cookie baseline
```http
Set-Cookie: __Host-session=<opaque-high-entropy-token>; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800
```
- The `__Host-` prefix forces browsers to require `Secure`, `Path=/`, and zero `Domain` attribute (preventing subdomain cookie tossing).
- Pair with a strict Content-Security-Policy (CSP) and server-side session lookup in PostgreSQL or Redis/Valkey so compromised sessions can be revoked instantaneously.

## Critical invariants to test in CI
1. **Session rotation:** Logging in issues a brand-new session token and discards any pre-authentication token.
2. **Explicit JWT verification:** Always pass an explicit algorithm allowlist (`algorithms: ["EdDSA"]` or `["RS256"]`), issuer (`iss`), and audience (`aud`); never accept `alg: "none"`.
3. **OAuth redirect safety:** Match `redirect_uri` against exact pre-registered origins rather than substring or wildcard matches to prevent open-redirect token theft.
