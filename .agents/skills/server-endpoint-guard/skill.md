---
name: server-endpoint-guard
description: Use when building or editing Cloudflare Pages Functions, OTP auth, account isolation, session deletion, rate limits, daily or global spend caps, or schema files in functions/ and supabase/.
---

Load when: Creating or editing backend API handlers, auth/OTP checks, deletion routes, usage counters, spend-cap guards, or database migrations in `functions/` or `supabase/`.
Skip when: Editing client-only UI (`src/`), AI prompt templates (`ai-prompt-safety`), or running release audits (`release-gate-auditor`).

## Purpose
Enforce auth, account isolation, rate limits, and hard AI spend caps on the server before any external AI or email API call executes.

## Instructions
1. Read the feature row in `PRD 3.2` (`A1` to `A3`, `D1`, `D4`) and Account security, Privacy, and Cost rows in `PRD 4.1`.
2. Stop and ask if a blocking open question applies (`OQ-2` domains, `OQ-3` naira cap, `OQ-8` under-18 block, `OQ-9` NDPA review in `PRD 5.3`).
3. Validate the session on every protected route and scope all database queries to the authenticated user ID so Account B gets 0 rows from Account A (`PRD 3.2 A2`).
4. Add OTP resend and lockout abuse guards (`PRD 4.1 Account security`). For account deletion (`PRD 3.2 A3`), revoke active sessions immediately and never state that backups or vendor logs are already erased.
5. Check rate limits, daily counts (`D1`), and the all-plan global cap (`D4`) on the server before calling any external API. Allow already accepted in-flight responses to finish (`PRD 5.4`).
6. Follow `AGENTS.md` Layer 3 rules 12 to 16 for server keys and telemetry. Add `<ID>.test.ts` beside the handler (`AGENTS.md` Layer 3 rule 9) covering invalid auth, cross-account reads, lockout, and 100% cap stop.

## Done checklist
- [ ] Blocking `PRD 5.3` open questions are resolved or flagged before live deployment.
- [ ] Automated `<ID>.test.ts` proves auth rejection, cross-account isolation, and 0 external calls at 100% cap.
- [ ] OTP resend/lockout abuse and immediate session revocation on deletion (`A3`) are tested.
- [ ] Accepted in-flight responses complete without abrupt cutoff when a limit hits (`PRD 5.4`).
- [ ] All `AGENTS.md` Layer 4 and Layer 5 security and audit commands exit 0.

## Example
**Task:** Build `D4` global spend guard in `functions/api/chat.ts`.
- Read monthly spend from server storage before calling the AI provider.
- At 80% (`PRD 3.2 D4`), send 1 owner alert; at 100%, return HTTP 503 with a typed cap code so `S7` shows the `PRD 3.4` notice for all plans.
- Add `functions/api/D4.test.ts` proving 0 provider calls execute at 100% spend.
