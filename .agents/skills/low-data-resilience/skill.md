---
name: low-data-resilience
description: Use when building streaming chat, connection-drop recovery, single-count retries, offline banners, or low-data mode in src/ and functions/ for B1, B3, B6, S4, and S12.
---

Load when: Editing chat streaming, `fetch` calls, draft retention, retry flows, offline states, or low-data mode in `src/` or `functions/`. For `S4` or `S12` UI changes, load alongside `ui-screen-builder`.
Skip when: Building static screens without network calls (`ui-screen-builder`) or auth/spend-cap logic (`server-endpoint-guard`).

## Purpose
Keep core chat working on 3G and unstable campus Wi-Fi by preserving typed drafts, stopping duplicate deductions on retry, and cutting transferred bytes.

## Instructions
1. Read `PRD 3.2` (`B1`, `B3`, `B6`), `PRD 3.4` (`S4`, `S12`), `PRD 4.1` (Speed, Reliability), and connection-drop rows in `PRD 5.4`.
2. Keep the student's typed text in client state before sending a request so a mid-flight network drop never clears the input box.
3. Attach a unique client `requestId` to each user turn. On the server (`functions/`), enforce deduplication with an atomic database/storage unique key on `requestId` (not worker memory) so parallel or repeated retries deduct no more than 1 daily unit (`PRD 3.2 B3`).
4. On stream drop or a timeout over 15 seconds (`PRD 4.1 Reliability`), keep any partial answer visible and show a Retry button wired to the same `requestId`, using direct `S12` error copy with 0 private data leaked.
5. When low-data mode (`B6`) is enabled, send the mode flag to `functions/` to enforce the `PRD 3.3 R11` word cap and omit optional response fields.
6. Write `<ID>.test.ts` (`AGENTS.md` Layer 3 rules 6 and 9) simulating offline drops, mid-stream aborts, and 10 consecutive retries.

## Done checklist
- [ ] Typed text and partial answers stay visible after a simulated connection drop.
- [ ] Atomic server deduplication on `requestId` deducts 1 unit across 10 simulated retries (`PRD 3.2 B3`).
- [ ] Timeout over 15 seconds triggers Retry and renders `PRD 3.4 S12` error copy without leaking private data.
- [ ] Low-data flag enforces the `PRD 3.3 R11` word cap in server tests; `PRD 3.2 B6` 150 KB live test is marked `NOT RUN` if `OQ-17` is open.
- [ ] `AGENTS.md` Layer 3 rule 6 failure tests pass for every `fetch`.

## Example
**Task:** Build `B3` retry recovery in `src/chat/useChatStream.ts` and `functions/api/chat.ts`.
- Create `requestId = crypto.randomUUID()` on Send and keep the draft until stream completion.
- Store `requestId` with a unique constraint in Supabase before deducting `D1`; if the stream drops, Retry sends the same `requestId`.
- Add `src/chat/B3.test.ts` simulating 10 drop-and-retry cycles and asserting 1 daily deduction and 0 duplicate replies.
