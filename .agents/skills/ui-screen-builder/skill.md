---
name: ui-screen-builder
description: Use when building or editing Pilot UI screens (S1 to S5, S7, S10 to S12), React components, copy files, responsive layouts, or accessibility markup in src/, src/copy/, public/, and e2e/.
---

Load when: Creating or editing Pilot screens, React components, copy modules, static assets, or Playwright layout specs in `src/`, `src/copy/`, `public/`, or `e2e/`. For screens with chat streaming or retries (such as `S4`), load alongside `low-data-resilience`.
Skip when: Editing server endpoints (`functions/`), database files (`supabase/`), or Later screens (`S6`, `S8`, `S9`) unless the owner unlocks them per `PRD 5.3 OQ-1`.

## Purpose
Build Sabi's Pilot mobile-first screens so every user-facing string stays isolated, layouts fit 360 CSS px phones without clipping, and page weight meets PRD limits.

## Instructions
1. Check `PRD 3.1` and `PRD 5.3 OQ-1` to confirm the target screen is in Pilot scope. Stop and ask if the task touches a Later screen (`S6`, `S8`, `S9`).
2. Read the screen row in `PRD 3.4`, the feature done-when in `PRD 3.2`, and the Speed, Accessibility, and Responsiveness rows in `PRD 4.1`.
3. Put all visible strings in `src/copy/` before writing JSX (`AGENTS.md` Layer 3 rule 7). Copy exact PRD wording where given (for example `PRD 3.2 E4`).
4. Build semantic React components in `src/<name>/` with Tailwind CSS. Implement every loading, empty, error, and offline state in `PRD 3.4`, plus signed-in email visibility for shared phones (`PRD 3.4 S10`, `PRD 5.4`).
5. Verify headings, lists, and tables wrap at 360 CSS px (`PRD 3.2 B4`) and add non-colour error cues and accessible labels (`PRD 4.1 Accessibility`).
6. Add `e2e/<ID>.spec.ts` for the new or changed screen (`AGENTS.md` Layer 3 rule 10), then run the UI Definition of Done commands in `AGENTS.md` Layer 5 (after Task 0 creates the scripts).

## Done checklist
- [ ] Target screen is in approved Pilot scope (`PRD 3.1`, `OQ-1`).
- [ ] Every state in the matching `PRD 3.4` row renders and is covered by tests.
- [ ] `e2e/<ID>.spec.ts` passes `pnpm test:layout` and `pnpm check:size` exits 0.
- [ ] Shared-phone email display and 360 CSS px wrapping are verified where applicable (`PRD 3.2 B4`, `S10`).
- [ ] Manual viewport and accessibility checks are listed as `NOT RUN` (`AGENTS.md` Layer 2 item 8).

## Example
**Task:** Build `S3` (First-use notice) for `E4`.
- Put the exact `PRD 3.2 E4` sentence and Continue button label in `src/copy/s3.ts`.
- Render `src/onboarding/FirstUseNotice.tsx` reading only `src/copy/s3.ts`, disabling Continue when offline (`PRD 3.4 S3`).
- Add `e2e/E4.spec.ts` checking layout and one-time acknowledgement, then run the `AGENTS.md` Layer 5 checks.