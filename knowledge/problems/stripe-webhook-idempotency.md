---
schema_version: "1.0.0"
slug: "stripe-webhook-idempotency"
title: "Idempotent Stripe Billing & Webhook Processing"
domain: "payments-reliability"
summary: "Build crash-safe, duplicate-proof Stripe webhook handlers using raw-body HMAC verification, database event deduplication, and decoupled durable state updates."
symptoms:
  - "Duplicate customer emails, double credit grants, or conflicting subscription statuses when Stripe retries a webhook."
  - "Webhook signature verification fails in Next.js, Fastify, or Express because JSON body-parsing middleware altered raw bytes."
  - "Out-of-order events (for example, invoice.paid arriving before customer.subscription.created) leave subscription rows stale."
pitfalls:
  - title: "Parsing JSON before verifying Stripe-Signature"
    detail: "HMAC verification requires the exact raw UTF-8 request bytes; running express.json() or req.json() first breaks constructEvent()."
  - title: "Trusting webhook delivery to happen once and in order"
    detail: "Stripe explicitly guarantees at-least-once delivery and does not guarantee strict event ordering; handlers must be idempotent and state-reconciling."
  - title: "Doing slow external work before returning HTTP 200"
    detail: "Sending emails, calling third-party APIs, or running heavy reports inline causes webhook timeouts, triggering retry storms."
  - title: "Trusting redirect query strings on Checkout success pages"
    detail: "Never activate paid access from a client-side redirect URL alone; treat signed webhooks (or server-side Stripe API retrieval) as the source of truth."
recommended_patterns:
  - "Verify the raw request body with stripe.webhooks.constructEvent(rawBody, sig, STRIPE_WEBHOOK_SECRET) before touching any business logic."
  - "Persist event.id into a processed_webhook_events table with a PRIMARY KEY constraint inside the same database transaction as the state mutation (ON CONFLICT DO NOTHING)."
  - "Design updates as state convergence (fetch or upsert the canonical subscription object keyed by stripe_subscription_id and compare event.created timestamps) rather than blind counters."
  - "Pass deterministic Idempotency-Key headers on all outbound Stripe mutation calls (checkout sessions, refunds, transfers)."
related_resource_ids:
  - "tech:stripe-node"
  - "tech:postgresql"
  - "tech:nextjs"
  - "tech:temporal"
  - "tech:resend"
verification_checklist:
  - "Replay the exact same Stripe webhook event payload 3 times via Stripe CLI and confirm zero duplicate credits or side effects."
  - "Send a tampered payload or invalid Stripe-Signature header and verify the route returns HTTP 400 immediately."
  - "Confirm webhook response latency stays under 500ms by offloading email/provisioning work to a durable queue."
  - "Verify outbound Stripe charge/refund calls attach deterministic idempotency keys."
sources:
  - label: "Stripe Webhooks best practices and signature verification"
    url: "https://docs.stripe.com/webhooks"
  - label: "Stripe API Idempotent Requests guide"
    url: "https://docs.stripe.com/api/idempotent_requests"
last_reviewed_at: "2026-12-01"
---

# Idempotent Stripe Billing & Webhook Processing

## Core invariant
Every Stripe webhook can arrive twice, arrive late, or arrive out of order. A production billing handler must verify the raw HMAC signature, deduplicate `event.id` atomically in PostgreSQL, and reconcile canonical subscription state without blocking the HTTP response on slow downstream APIs.

## Transactional deduplication schema
```sql
CREATE TABLE processed_webhook_events (
  event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  processed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

## Raw-body route handler (Next.js App Router)
```ts
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: Request): Promise<Response> {
  const rawBody = await req.text(); // Must stay raw for HMAC check
  const sig = req.headers.get("stripe-signature");
  if (!sig) return new Response("Missing signature", { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  await db.transaction(async (tx) => {
    const inserted = await tx.execute(sql`
      INSERT INTO processed_webhook_events (event_id, event_type)
      VALUES (${event.id}, ${event.type})
      ON CONFLICT (event_id) DO NOTHING
      RETURNING event_id
    `);
    if (inserted.length === 0) return; // Already processed safely
    await applyBillingEvent(tx, event);
  });

  return Response.json({ received: true });
}
```

## Handling out-of-order events
Instead of incrementing balances blindly on `invoice.paid`, store the authoritative Stripe subscription status, `current_period_end`, and `last_event_created` timestamp, or call `stripe.subscriptions.retrieve(subId)` when reconciling ambiguous state transitions.
