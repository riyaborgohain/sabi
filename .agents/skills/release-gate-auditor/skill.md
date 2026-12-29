---
name: release-gate-auditor
description: Use when manually invoked (MANUAL) to audit a finished feature slice, verify PRD launch gates and open questions, or compile the Walkthrough report across the repository.
---

Load when: Explicitly invoked by the user (`/release-gate-auditor` or named in chat) before closing a feature slice or cutting a Pilot release.
Skip when: Not explicitly requested by the user, or during active feature coding.

## Purpose
Verify a finished feature slice or Pilot release against automated checks, diff boundaries, privacy and legal gates, and open PRD blockers, then output the Walkthrough report.

## Instructions
1. Confirm the feature ID is in approved Pilot scope (`PRD 3.1`, `PRD 3.2`) and scan `PRD 5.3` (`OQ-1` to `OQ-17`) and `PRD Launch gates` for any blocking dependency.
2. For any Pilot release involving real students, verify `PRD 4.1 Privacy gates` and `Provider use` (`OQ-8`, `OQ-9`, `OQ-10`) are signed off; if open, mark the release `BLOCKED`.
3. Run the full verification command set from `AGENTS.md` Layer 5 Definition of Done plus the `AGENTS.md` Layer 4 diff and secret-scan checks.
4. Evaluate each condition in the feature's `PRD 3.2` row one by one and record `PASS` or `FAIL` with exact test or command evidence.
5. List every unverified manual check from `AGENTS.md` Layer 2 item 8 (and any open `OQ-17` fixture test) under `NOT RUN`.
6. Write the Walkthrough report in the exact field order defined in `AGENTS.md` Layer 5.

## Done checklist
- [ ] All required `AGENTS.md` Layer 4 and Layer 5 commands exited 0 with tails recorded.
- [ ] Diff meets `AGENTS.md` Layer 4 limits and 0 unplanned files changed.
- [ ] Every `PRD 3.2` condition for the feature ID is marked `PASS` or `FAIL` with evidence.
- [ ] Privacy/legal blockers (`OQ-8` to `OQ-10`), open OQs, and manual `NOT RUN` checks are explicitly listed.
- [ ] Walkthrough report matches `AGENTS.md` Layer 5 field order.

## Example
**Task:** Audit `B3` before closing `feat/B3-retry-recovery`.
- Run all `AGENTS.md` Layer 4 and Layer 5 checks and record exit codes and diff count.
- Mark `PRD 3.2 B3` conditions `PASS` via `src/chat/B3.test.ts`.
- List manual viewports and accessibility checks (`AGENTS.md` Layer 2 item 8) under `NOT RUN` and flag `OQ-1` if Pilot scope is still open.
