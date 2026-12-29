---
name: ai-prompt-safety
description: Use when manually invoked (MANUAL) to write or edit AI system prompts, refusal logic, distress routing, citation guards, PII warnings, or safety tests in functions/.
---

Load when: Explicitly invoked by the user (`/ai-prompt-safety` or named in chat) for AI rules (`R1` to `R13`), safety (`E1`, `E2`), or prompt code in `functions/`.
Skip when: Not explicitly requested by the user, or when editing non-AI UI, auth, or network transport. Never edit `docs/` without `AGENTS.md` Layer 4 approval.

## Purpose
Turn Sabi's AI behaviour, citation honesty, PII warning, and distress rules into server prompts and category-level safety tests without unapproved AI spend or real student data leaks.

## Instructions
1. Read `PRD 3.3` (`R1` to `R13`), `PRD 3.2` (`E1`, `E2`), and `PRD 3.1` protected owner decisions (`OQ-4`: do not add academic-integrity refusals).
2. Check `PRD 4.3` for `docs/content-policy.md` and `docs/test-prompts.md`, plus `PRD 5.3` (`OQ-10`, `OQ-12`, `OQ-17`). If required files or approvals are missing, stop and ask before inventing copy or model IDs.
3. Build server prompt modules in `functions/` enforcing British English, Pidgin replies in English (`R10`), zero fabricated citations (`R3`), and PII warnings that never echo BVN, NIN, passwords, or card numbers (`R13`).
4. Route immediate danger separately from non-urgent distress (`PRD 3.2 E2`, `R8`) using exact approved copy from `docs/content-policy.md` and 0 unverified phone numbers (`OQ-12`).
5. Read the model ID from the server env variable (`AGENTS.md` Layer 3 rule 13). Never send real student messages to any provider until `PRD 4.1 Provider use` (`OQ-10`) is confirmed in writing.
6. Use mocked `<ID>.test.ts` tests first. Before running any live paid model test, stop for approval (`AGENTS.md` Layer 4 ASK FIRST) and report pass/fail per category (`PRD 3.2 E1`).

## Done checklist
- [ ] System prompts follow `PRD 3.3` and preserve the `PRD 3.1`/`OQ-4` writing decision.
- [ ] Urgent and non-urgent distress routes match approved copy with 0 unverified phone numbers (`OQ-12`).
- [ ] Unit tests verify `R3` (0 invented citations) and `R13` (0 echoed PII strings).
- [ ] Model ID comes from env config; 0 real student messages are sent before `OQ-10` sign-off.
- [ ] Live model tests ran only after owner approval and report results by category.

## Example
**Task:** Build `E2` distress routing in `functions/ai/safety.ts`.
- Split urgent immediate-danger detection from non-urgent distress and load approved copy from the policy module.
- Add `functions/ai/E2.test.ts` asserting exact approved copy, 0 method details, and regex-verified 0 unverified phone numbers before requesting approval for live tests.
