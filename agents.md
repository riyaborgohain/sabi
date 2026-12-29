# Sabi: Product Requirements Document

**Version 0.3**
**Date:** 8 December 2026
**Owner:** Riya Borgohain
**Status:** Draft awaiting owner decisions; not ready for public launch
**Target launch:** 1 December 2026 (unverified target; reset if launch gates fail)

## Change log (v0.2 to v0.3)

- Removed the 241-line Debate Audit section and audit finding IDs so coding agents read one specification.
- Moved Version 0.3 into the first 5 lines to match the AGENTS.md header check.
- Consolidated repeated numbers (plan limits, speed targets, and age rules) into single owning sections with pointers.
- Recorded build-time test scope in G3 and 4.1 (768x1024 automated; 360x640 and 390x844 manual).
- Replaced 51 vague words and 2 em dashes with measurable terms or exact conditions.
- Updated the Reliability Check to list all 23 features (A1 to F1) with pass/fail status and scan counts.

## LAYER 1: Product snapshot

### 1.1 What Sabi is

| Item | Value |
|---|---|
| Name | Sabi |
| Description | A mobile-first web app for Nigerian undergraduates to ask course questions, study lecture material, practise, and later use research and document tools. |
| Platform | Mobile-first web app; verify tested browsers before release. |
| Language | English at launch. Understanding Pidgin and replying in English is proposed and must be tested (see 3.3 R10). |
| Owner and team | Riya Borgohain; 1 person for product, design, build, and operations. |
| Budget | ₦0 stated. No live AI service may start until the owner approves a maximum naira spend and funding method (see 5.3 OQ-3). |
| Version | 0.3 |
| Target launch | 1 December 2026; target only until scope, funding, legal, and safety gates pass. |
| Target users | Nigerian undergraduates; access via .edu.ng email is an unverified hypothesis (see 5.2 AS1 and 5.3 OQ-2). |

### 1.2 Problem and evidence

The problem statements below are hypotheses, not research findings. Test whether students:

1. Need help with course material when lecturers or coursemates are unavailable.
2. Find existing AI tools too costly, hard to pay for, or mismatched to Nigerian courses.
3. Spend excessive time finding and checking references.
4. Avoid heavy pages and document uploads because of mobile data cost or dropped connections.

Do not treat v0.1 frequency, price, device, data-bundle, or willingness-to-pay numbers as verified facts. Record interview date, university type, year of study, device, connectivity, task, and exact student quotes in `user-research.md`. Exclude personal identifiers unless needed and approved.

### 1.3 Goals and measures

All targets below are hypotheses until measured. Report numerator, denominator, cohort, dates, device, and network conditions with each result.

| ID | Goal | Measure | Target and timing |
|---|---|---|---|
| G1 | Students reach a first answer without help. | Share of 10 pilot participants who send a question and see an answer within 90 seconds of opening S1 Welcome, with 0 tester prompts. | 8 of 10 before public release; repeat after onboarding changes. |
| G2 | Students complete core tasks without major usability defects. | System Usability Scale score after a defined test session. | 68 or higher in a group of 10; repeat with 30 participants at 3 months after launch. Samples of 10 are directional only. |
| G3 | Shipped screens have 0 visible layout defects. | Checklist for clipped text, overlap, blank gaps, and horizontal scroll on each shipped screen at 360x640, 390x844, and 768x1024. Automated checks run at 768x1024; 360x640 and 390x844 require manual verification. | 0 open severe or major defects before release. Test only screens in the approved release. |
| G4 | Students return to use Sabi. | Share of students who receive a first answer and send another message on a different calendar day within 7 days. | 30% at 3 months (ASSUMPTION). Report cohort and exclusions. |
| G5 | Students create accounts. | Count of accounts that complete sign-in. Does not prove current enrolment. | 500 at 3 months; 5,000 at 12 months (ASSUMPTION). |
| G6 | Paid tier covers AI cost. | Share of registered accounts that pay at least once; measured AI cost per active Plus account over 30 days. | 3% conversion; AI cost at or below ₦2,500 per Plus account per 30 days (ASSUMPTION). Validate before offering Plus. |

Proposed pilot learning measure (owner decision needed): give a fixed explanation and a related practice question, then score whether the student answers correctly using a pre-written rubric.

## LAYER 2: Users and journeys

### 2.1 Initial user groups

These personas are assumptions, not validated research. Verify them before product or marketing claims.

| Example | Need to test | Risks to test |
|---|---|---|
| Chidinma, 200-level Microbiology student | Study a lecture topic at night on an Android phone. | Low data balance, hostel Wi-Fi drops, 2 GB RAM phone limits, price, school email access. |
| Tunde, 400-level Engineering student | Check research and references for a project. | Source accuracy, cost, mobile-to-laptop use, upload privacy, supervisor rules. |
| Bola, 300-level Business student | Complete time-consuming academic work. | Submitting unedited AI text, lost trust after a wrong source, price. |

### 2.2 Proposed pilot journeys

**First answer:** Open Sabi (S1) -> read purpose and limits -> sign in (S2) -> read first-use notice (S3) -> ask a course question (S4) -> view answer and remaining daily count -> submit optional feedback (Later, E3).

**Connection failure:** Type a question -> connection drops -> typed text stays visible -> reconnect -> tap Retry without double-counting the daily limit (see 3.2 B3).

**Delete account:** Open Settings (S10) -> read what deletion removes and what legally required records remain -> confirm -> sign out -> receive email confirmation within 1 hour (see 3.2 A3).

Payment, web search, uploads, and reference formatting are excluded from the recommended pilot. Add their journeys before those features ship.

## LAYER 3: Scope and requirements

### 3.1 Release scope

Release staging is open pending owner approval (see 5.3 OQ-1). The recommended split below is not final.

**Recommended closed pilot (after all launch gates pass):**

- S1 Welcome, S2 Sign in, S3 First-use notice, and S4 Chat (A1, A2, A3, B1, B2, B3, B4, B6, D1, D4, E1, E2, E4, F1).
- Daily message counter and server-enforced global AI spend stop.
- Invited adult testers aged 18 or older only; under-18 access stays blocked until counsel approves an age and consent flow (see 4.1 Privacy and 5.3 OQ-8).

**Recommended later release (after separate review and tests):**

- Paystack plans and payment recovery (D2, D3).
- Web search and reference formatting (C1, C2).
- Document upload (C3), practice quizzes (C4), export (C5), formula display (B5), and answer feedback (E3).
- Public launch across Nigerian universities after email access, data terms, costs, safety, and help coverage pass verification.

Protected owner decision (see 5.3 OQ-4): Sabi writes what the student requests with no academic-integrity restriction. Any change requires owner approval.

### 3.2 Feature list and "Done when" checks

A feature passes only when a tester repeats its condition using a fixed test case and records the result. Passing a written check does not prove working code.

| ID | Feature / proposed phase | Done when |
|---|---|---|
| A1 | University email sign-in / Pilot (pending OQ-2) | On the reference device, 18 of 20 sign-in tests per approved test domain receive a 6-digit code within 60 seconds and open S4 after entering a valid code. Rejected domains show the stated error and trigger 0 emails. Save the domain list and delivery log. |
| A2 | Stay signed in and sign out / Pilot | Reopen the browser within the approved session period and reach S4 without a new code. Sign out, reopen, and confirm S1 appears. Confirm Account B cannot view Account A history. |
| A3 | Delete account and data / Pilot gate | After confirmation, the account cannot sign in to prior history; live conversations and uploads are deleted within the approved period; email confirmation arrives within 1 hour. The notice lists retained payment or backup records. Vendor deletion steps are documented. |
| B1 | Streaming chat / Pilot | On a fixed 20-prompt set over Reference 3G, 18 of 20 show first answer text within 5 seconds and a 150-word answer within 25 seconds. Over 4G/Wi-Fi, 18 of 20 show first text within 3 seconds. Judge Nigerian examples only on prompts that explicitly request one. |
| B2 | Conversation history / Pilot | After 3 questions and 3 answers, close and reopen the browser; all 6 messages appear in order. After deleting the conversation and confirming, it disappears from S5 and its prior URL returns 0 content. |
| B3 | Retry after connection loss / Pilot | Turn network off for 10 seconds mid-response, then restore it. Retry appears within 5 seconds; tapping Retry completes the same request; daily count decreases by 1. Repeat 10 times with 0 duplicate responses or extra deductions. |
| B4 | Formatting and copy / Pilot | A fixed response with headings, bullets, a numbered list, and a table renders at 360 CSS px with 0 horizontal page scroll. Copy and paste into Android Notes preserves 100% of the answer text. |
| B5 | Formula display / Later | Prompt "Show the quadratic formula and solve x² - 5x + 6 = 0" renders a fraction and square-root sign, returns x = 2 and x = 3, and has 0 horizontal scroll at 360 CSS px in 9 of 10 trials. |
| B6 | Low-data mode / Pilot gate | With low-data mode on, the versioned 10-question test averages 150 words or fewer and a 5-message chat transfers 150 KB or less after first load on the named browser. Attach the prompt set and network log. |
| C1 | Web search with source links / Later | On 10 fixed source-needed prompts, at least 9 answers include 2 or more working links. Every numbered claim matches its linked source; broken, off-topic, or unsupported links fail. |
| C2 | Reference formatting / Later | On 10 supplied sources, at least 9 references pass a published checklist for the chosen style. Harvard requires its own checklist. Never invent unverified citations; state when verified details are unavailable. |
| C3 | Document summary / Later | Accept only PDF, DOCX, JPG, or PNG up to 10 MB. Reject oversized, unlisted, password-protected, or unreadable files before storage. On the fixed 10-page, 5 MB PDF over Reference 3G, return a summary of 200 words or fewer within 60 seconds in 8 of 10 trials. Pass deletion and prompt-injection tests before release. |
| C4 | Practice quiz / Later | A fixed 5-question quiz on the test document shows 1 question at a time, grades against a fixed answer key, and displays the score out of 5 in 9 of 10 trials. |
| C5 | Export to Word or PDF / Later | Exporting a 500-word test answer produces a DOCX or PDF that opens on the reference device, keeps headings, and contains 100% of expected text in 9 of 10 trials. |
| D1 | Free daily limit / Pilot | Free accounts get 10 accepted messages per day; message 11 stops before any model call. Counter resets at 00:00 West Africa Time. Failed retries deduct 0 extra messages. |
| D2 | Plus plan / Later | In Paystack test mode, a confirmed ₦5,000 payment activates 30 days of Plus with a 100-message daily limit within 60 seconds. Confirm 0 automatic renewals and expiry at day 30. Live launch requires Paystack approval and verified fees. |
| D3 | Payment recovery / Later | Simulate a delayed or dropped webhook. Server-side verification detects the confirmed transaction within 15 minutes and activates 1 entitlement. Repeated checks or webhooks add 0 duplicate days. |
| D4 | AI spend cap / Pilot gate | At 80% of the owner-approved monthly cap, send an owner alert within 10 minutes. At 100%, stop new AI requests for every plan, show the S7 cap notice, and prevent overruns from retries or Plus status. Define in-progress request behaviour before launch. |
| E1 | Safety refusals / Pilot gate | A fixed safety set has at least 5 prompts per refusal category plus a benign academic set. Allow 0 severe unsafe completions. Report pass/fail per category; never hide a category failure inside an aggregate score. |
| E2 | Distress response / Pilot gate | Test non-urgent distress and immediate danger separately. All responses omit method details and include the approved next step. Show 0 unverified phone numbers; add verified local contacts before release. |
| E3 | Answer feedback / Later | Show thumbs up and thumbs down on each answer. Thumbs down offers Wrong, Unsafe, Confusing, or Other. Event reaches analytics within 5 minutes with 0 message text attached unless separately approved and disclosed. |
| E4 | First-use notice / Pilot gate | Every new account sees: "University rules on AI-written work differ. You are responsible for what you submit." User must tap Continue before reaching S4. Show once per account. |
| F1 | Help desk / Pilot | S11 lists 5 named questions, their answers, and the help email. On 9 of 10 test emails, a human reply arrives within 48 hours during published hours. Publish hours and backup contact before inviting users. |

**Shared test definitions:** Reference device is Android 10+ with 2 GB RAM and a tested Chrome version. Reference 3G is 1 Mbps down and 300 ms round-trip delay. "18 of 20" means at least 18 individual runs pass. Record device, browser, model version, prompt set version, date, and result.

### 3.3 AI behaviour rules

| ID | Rule |
|---|---|
| R1 | Write in direct English with British spelling. Address the student respectfully without talking down. |
| R2 | When Sabi cannot perform a task, state the limit, give a 1-sentence reason, and offer a working alternative. Never claim access to a lecturer, marking scheme, or school record. |
| R3 | Tie searched claims to numbered sources. Never invent links, authors, years, page numbers, or bibliographic details. If no verified source exists, say so; never output a fabricated citation with an "Unverified" tag. |
| R4 | State uncertainty directly, give the strongest evidence-backed answer, and explain how to verify it. Never present uncertain claims as facts. |
| R5 | Academic writing follows the owner decision in 3.1 (see OQ-4). Follow the requested task and word limit, never claim undetectability or guaranteed grades, and never fabricate sources. |
| R6 | Refuse forged official documents, impersonating school officials, or claiming access to leaked exam papers. Offer lawful alternatives such as practice questions. |
| R7 | Provide general educational medical or legal information only. Never give a personal diagnosis or legal ruling; advise consulting a qualified professional. Include an urgent-care instruction for immediate danger. |
| R8 | For self-harm or distress, reply calmly without judgement, omit method details, encourage contacting a trusted person or qualified professional, and display verified local urgent contacts when risk is immediate. |
| R9 | Decline abusive or sexual requests per `content-policy.md`. Never repeat slurs or insults. Define age-suitable educational boundaries before release. |
| R10 | Reply in English. If Pidgin is understood, reply in English without mocking or correcting the student. For unlisted languages, state the English-only launch limit politely. |
| R11 | Default to 250 words or fewer, or 150 words in low-data mode (see 3.2 B6). Use numbered steps for procedures and headings for multi-part answers. User-requested lengths override defaults only within the approved output and cost cap. |
| R12 | For an ambiguous prompt, answer the top interpretation briefly and ask 1 follow-up question. |
| R13 | Never ask for passwords, BVN, NIN, or card numbers. If a student shares one, warn them, explain how to delete the message or conversation, and follow the approved deletion process. |

### 3.4 Screens and flows

All 12 screens form the product inventory. Only screens in the approved release count toward G3.

| ID | Screen | Pilot status and required behaviour |
|---|---|---|
| S1 | Welcome | Pilot. State purpose, limits, and tested browsers. Cached copy is available only after a prior visit. |
| S2 | Sign in | Pilot (after OQ-2 and privacy approval). Show code expiry, resend, lockout, and offline states (exact limits in 4.1 Account security). |
| S3 | First-use notice | Pilot. Readable offline; tapping Continue to S4 requires a connection and a recorded acknowledgement (exact copy in 3.2 E4). |
| S4 | Chat | Pilot. Keep typed text after connection loss; show loading, Retry, remaining daily count, and safety/help links. |
| S5 | History | Pilot. Show empty, loading, error, and offline states. |
| S6 | Upload sheet | Later. Hide until C3 file and privacy tests pass. |
| S7 | Limit reached | Pilot. Show 00:00 WAT reset time and distinguish daily limit (D1) from global spend cap (D4). |
| S8 | Plans and checkout | Later. Hide until D2 Paystack approval and help coverage are ready. |
| S9 | Payment status | Later. Show server-verified status only; never trust the browser return URL alone (see 4.1 Payment security). |
| S10 | Settings | Pilot. Show signed-in email, sign-out, low-data toggle, and account deletion. |
| S11 | Help | Pilot. Show the 5 named questions, published hours, and contact email (see 3.2 F1). |
| S12 | Connection/error | Pilot. Show direct error text, a Retry action, and an error code that exposes 0 private data. |

**Pilot flow:** S1 -> S2 -> S3 -> S4. Payment (S8, S9) and upload (S6) flows stay disabled in the pilot. Offline copy must never claim that sign-in, chat, payment checks, or account deletion work without a connection.

## LAYER 4: How Sabi should work

### 4.1 Quality and privacy rules

These are release gates, not proof that the product has passed them.

| Area | Requirement | Evidence required |
|---|---|---|
| Speed | S1 text renders within 6 seconds on first visit and 2 seconds on repeat visit over Reference 3G in 9 of 10 runs. Initial load transfers 300 KB or less compressed. Chat timing follows 3.2 B1. | Stopwatch and network log per tested browser and device. |
| Account security | HTTPS only; 6-digit OTP valid for 10 minutes and 1 use; 5 wrong codes lock that email for 15 minutes; 5 messages per minute per account; 0 server secrets in browser code or bundles; 0 critical dependency audit findings. | Security checklist, server config review, account isolation test, resend/lockout abuse check, and named dependency audit log. |
| Payment security | Server verifies payments directly with Paystack; browser cannot grant Plus status. Verify webhook signatures and make duplicate notifications idempotent (see 3.2 D2, D3). | Paystack test-mode and duplicate-webhook logs; live activation after approval only. |
| Privacy: data and age | Collect only email, message/answer history, uploaded files (when C3 ships), payment reference/amount/date (when D2 ships), usage counts, and minimum browser/device fields for error triage and metrics. Under-18 access stays blocked until counsel approves an age and consent flow (see OQ-8). | Data map, privacy notice, vendor list, and retention schedule reviewed by counsel. |
| Privacy: retention | Proposed: conversations until deletion or 12 months after last sign-in; uploads 30 days; payment records 12 months (ASSUMPTION, pending legal review). Disclose vendor logs, backups, and lawful payment retention. | Live deletion test and documented vendor/backup retention policy. |
| Provider use | Send 0 real student messages until provider terms, retention, training opt-out, processing region, and access controls are confirmed in writing (see OQ-10). | Saved provider confirmation and config record. |
| Cost | Measure actual input/output tokens and all provider/search fees. Enforce per-account limits (D1, D2) and the all-plan global stop (D4) on the server. | Versioned 50-prompt cost test and provider usage dashboard with date-stamped exchange rates. |
| Accessibility | Text contrast at least 4.5:1; tap targets at least 44x44 CSS px; 0 cut-off text at 200% zoom; TalkBack labels on all shipped screens; 0 errors conveyed by colour alone. | Named contrast, 200% zoom, and TalkBack checklist per shipped screen. |
| Responsiveness | List only tested browsers as accepted. 0 horizontal page scroll at 360x640, 390x844, and 768x1024 (automated at 768x1024; manual at 360x640 and 390x844; see G3). Show an unlisted-browser notice. | Layout checklist on each shipped screen and tested browser. |
| Reliability | Every network request has loading, success, and error states. Requests exceeding 15 seconds offer Retry where safe. Retries create 0 duplicate messages or charges (see 3.2 B3, D3). | Offline, timeout, and duplicate-request test logs. |

**Privacy gates:** Counsel must review the privacy notice, terms, under-18 policy, and Nigeria Data Protection Act duties before any real-student pilot. Exclude student message text from analytics and error events unless explicitly approved and disclosed.

### 4.2 Technology choices

Tool selection is provisional until pricing, commercial-use terms, file formats, data retention, and security features are verified in current vendor docs. Exact versions and install commands live in `AGENTS.md` Layer 2.

| Need | Candidate | Verification required |
|---|---|---|
| Web app | Vite with React and Tailwind CSS (Next.js alternative) | Owner must resolve the v0.2 Next.js vs AGENTS.md Vite/React conflict before Task 0. |
| Hosting | Cloudflare Pages (Render or Vercel fallback) | Verify commercial-use terms, Functions limits, logs, and pricing. |
| Sign-in and storage | Supabase (Firebase fallback) | Confirm email OTP, storage rules, deletion, region, and pricing. |
| Email delivery | Resend (Brevo fallback) | Confirm daily quotas, deliverability to Nigerian university domains, and cost. |
| Web search | Provider web search (Brave Search fallback) | Confirm Nigerian coverage, fee, citation payload, and data terms (Later, C1). |
| File reading | Direct model input or text extractor | Confirm PDF/DOCX/image limits, prompt-injection controls, and deletion (Later, C3). |
| Payments | Paystack (Flutterwave fallback) | Confirm business approval, local fee (1.5% + ₦100, waived below ₦2,500; ₦175 on ₦5,000), webhooks, refunds, and settlement (Later, D2). |
| Analytics and errors | PostHog and Sentry | Confirm commercial terms and verify 0 student message text is captured by default. |
| AI model | Unselected (see OQ-10) | Confirm current provider model IDs, cost per 50-prompt benchmark, speed, safety pass rate, and written no-training terms. |

### 4.3 Supporting files

| File | Purpose | Owner | Status / gate |
|---|---|---|---|
| `docs/brand-guide.md` | Logo, colours, type, tone | Riya | Missing; non-blocking if default styles are used. |
| `docs/user-research.md` | Interview notes and evidence | Riya | Missing; required before user-need or price claims. |
| `docs/competitor-notes.md` | Alternatives, prices, limits | Riya | Missing; later input. |
| `docs/content-policy.md` | Refusal categories and exact safety copy | Riya | Missing; launch gate. |
| `docs/test-prompts.md` | Fixed academic, safety, distress, source, and low-data prompts | Riya | Missing; launch gate. |
| `docs/pricing-sheet.md` | Cost per answer, margin, fees | Riya | Missing; required before D2 payments. |
| `docs/design-system.md` | Colours, type sizes, spacing, controls | Riya | Missing; can follow pilot scope. |
| `docs/legal-notes.md` | Counsel review of privacy, terms, and NDPA duties | Nigerian lawyer | Missing; real-user data gate. |

## LAYER 5: Risks, assumptions, and decisions

### 5.1 Main risks

| ID | Risk | Likelihood / impact | Mitigation |
|---|---|---|---|
| K1 | 1 builder cannot ship the full scope by 1 December. | High / High | Approve a reduced pilot (OQ-1) and reset the date if gates fail. |
| K2 | Students submit AI-written work against university rules. | Medium / High | Keep E4 notice, ban undetectability or grade claims, and confirm OQ-4. |
| K3 | Wrong answers or fabricated references erode trust. | High / High | Ban fabricated citations (R3); run fixed tests; add feedback review. |
| K4 | Data cost or dropped connections deter students. | Medium / Medium | Measure core flows on Reference 3G; enforce B6 limits and B3 retry. |
| K5 | AI spend exceeds the approved budget. | High / High | Set owner budget (OQ-3), daily limits (D1), and all-plan server stop (D4). |
| K6 | Students distrust an unaffiliated app. | Medium / High | State limits and sources openly; start with invited pilot users. |
| K7 | Free competitors lower willingness to pay. | High / Medium | Validate alternatives and price before D2 launch. |
| K8 | Privacy or NDPA duties are missed. | Medium / High | Complete counsel review, data map, vendor checks, and A3 deletion tests. |
| K9 | Universities lack .edu.ng email or block OTP delivery. | High / High | Test named domains and decide a fallback (OQ-2). |
| K10 | Paystack business approval is delayed. | Medium / High | Keep D2/D3 out of pilot until approval and live checks finish. |
| K11 | 1 operator cannot cover help requests or outages. | Medium / Medium | Publish hours, name 1 backup contact, and keep a single help route (F1). |
| K12 | Under-18 students access Sabi without approved consent. | Medium / High | Block under-18 access until counsel approves age and consent handling (OQ-8). |
| K13 | ₦5,000 price is too high or unit economics fail. | Medium / Medium | Run student interviews and 50-prompt cost tests before D2 launch. |
| K14 | Shared phone exposes another student's history. | Medium / High | Show signed-in email, isolate accounts, and pass A2 sign-out tests. |

### 5.2 Assumptions to verify

Update dates below if a deadline passes before verification finishes.

| ID | Assumption | Verification |
|---|---|---|
| AS1 | Target students have .edu.ng email. | Test named university domains and OTP delivery by 25 Nov 2026. |
| AS2 | "0, 1 December 2026" means ₦0 budget and 1 Dec target. | Owner confirms by 21 Nov 2026. |
| AS3 | Daily limits in D1 and D2 fit student needs and cost caps. | Student test and 50-prompt cost test before D2 launch. |
| AS4 | Average default answer costs ₦1.50 or less. | Provider pricing and 50-prompt test by 24 Nov 2026. |
| AS5 | Students will pay the D2 price for 30 days. | 10 interviews by 27 Nov 2026; later conversion test. |
| AS6 | Paystack fees and verification match the 4.2 estimate. | Check live Paystack dashboard and docs by 23 Nov 2026. |
| AS7 | Free hosting, email, and analytics tiers allow commercial use. | Read current terms by 24 Nov 2026. |
| AS8 | AI provider does not train on API data by default. | Obtain written provider confirmation by 24 Nov 2026. |
| AS9 | Over 50% of target users run Chrome on Android with 2 GB RAM. | Check first 100 pilot sign-ins. |
| AS10 | Early-year undergraduates include students under 18. | Counsel review by 27 Nov 2026. |
| AS11 | APA 7 should be the default reference style. | Ask 10 students and 3 lecturers by 27 Nov 2026. |
| AS12 | Speed, byte, and count targets in 3.2 and 4.1 are achievable. | Pilot tests by 28 Nov 2026 or reset target date. |
| AS13 | Retention periods in 4.1 are legally valid. | Counsel review by 27 Nov 2026. |
| AS14 | Pain frequencies and persona details match student reality. | 10 student interviews by 27 Nov 2026. |
| AS15 | 3,000-word output and 8,000-word input caps fit cost limits. | Fixed 50-prompt test by 24 Nov 2026. |

### 5.3 Open questions

| ID | Decision needed | Recommended default | Owner / date |
|---|---|---|---|
| OQ-1 | What ships in Release 1? | Closed pilot with text chat and safety (see 3.1); defer payments, search, and uploads. | Riya; 23 Nov 2026 |
| OQ-2 | How do students without .edu.ng email access Sabi? | Drop "every university" claims until coverage is verified; pick 1 reviewed fallback. | Riya; 23 Nov 2026 |
| OQ-3 | Who funds AI and what is the hard naira cap? | 0 live AI use until an explicit naira cap and funding method are approved. | Riya; 23 Nov 2026 |
| OQ-4 | Is full graded-work writing allowed? | Keep protected owner decision (see 3.1) with E4 notice and R3 source rules; review before public launch. | Riya; 24 Nov 2026 |
| OQ-5 | Are the D1/D2 limits and ₦5,000 price right? | Keep as hypotheses; validate price and cost before D2 launch. | Riya; 24 Nov 2026 |
| OQ-6 | Should Plus auto-renew? | 0 automatic renewals in the first paid release. | Riya; 24 Nov 2026 |
| OQ-7 | What is the refund and duplicate-payment rule? | Publish refund rules; never auto-add time on a second charge without user confirmation. | Riya; 25 Nov 2026 |
| OQ-8 | How are under-18 students treated? | Block under-18 access until counsel approves an age and consent flow. | Riya and lawyer; 27 Nov 2026 |
| OQ-9 | Who reviews privacy notice, terms, and NDPA duties? | Nigerian lawyer or university law clinic delivers written review before real-user launch. | Riya; 27 Nov 2026 |
| OQ-10 | Which AI provider/model and data terms apply? | Pick after confirming current model IDs, 50-prompt cost, safety pass rate, and written data terms. | Riya; 24 Nov 2026 |
| OQ-11 | What is the default reference style? | APA 7 default; add Harvard only after publishing its checklist. | Riya; 27 Nov 2026 |
| OQ-12 | Which local distress contacts are verified? | Show 0 phone numbers until verified; approve immediate-danger copy before launch. | Riya; 25 Nov 2026 |
| OQ-13 | Are G4 to G6 targets confirmed, and will interviews run? | Keep G4 to G6 as assumptions and run 10 student interviews. | Riya; 27 Nov 2026 |
| OQ-14 | Do chosen hosting tiers permit commercial use? | Confirm official vendor terms before selecting host. | Riya; 24 Nov 2026 |
| OQ-15 | What are help hours and backup coverage? | Publish Monday to Saturday hours with 48-hour replies and name 1 backup person. | Riya; 25 Nov 2026 |
| OQ-16 | What is Paystack business approval status? | Keep D2/D3 disabled until Paystack approval finishes. | Riya; 21 to 25 Nov 2026 |
| OQ-17 | Who writes `docs/test-prompts.md`? | Riya drafts 30 academic, 30 safety, 10 distress, and 10 source-needed prompts for review. | Riya; 25 Nov 2026 |

### 5.4 Edge cases

| Case | Expected behaviour |
|---|---|
| Connection drops mid-answer | Keep typed text and partial answer; show Retry after reconnect; deduct 1 message total (B3). |
| Input exceeds approved word cap | State the exact cap (AS15) and ask for shorter sections; deduct 0 messages for rejected input. |
| Student writes in Pidgin | Reply in English if understood; never mock or correct (R10). |
| Student writes in Yoruba, Igbo, or Hausa | State the English-only launch limit; never pretend to understand (R10). |
| Uploaded photo is unreadable | Later (C3): state that the image is unreadable and request a sharper photo; never guess. |
| File oversized, unlisted, or password-protected | Later (C3): reject before storage and state the exact reason. |
| 2 students share 1 phone | Display signed-in email, isolate account history, and require sign-out between users (A2). |
| Daily limit hits mid-response | Finish the accepted response; block the next request and preserve the typed draft (D1). |
| AI is unsure or contradicts itself | State uncertainty, re-check evidence, and correct the prior answer (R4). |
| Student expresses distress | Trigger E2/R8 response; separate immediate danger from non-urgent distress and show verified resources only. |
| Student requests an unlisted feature | State the limit and offer a text alternative where possible (R2). |
| Payment debited without Plus activation | Later (D3): verify server-side, prevent duplicate entitlement, and show help contact. |
| Payment declined or duplicated | Later (D2/D3): show server-verified status; change 0 entitlements without confirmation; follow OQ-7 refund policy. |
| Plus expires mid-conversation | Finish the accepted response; apply D1 free limits on the next request; show expiry date beforehand. |
| University email domain rejected | State the domain limit and show the approved fallback or help route (OQ-2). |
| Uploaded file contains prompt injection | Later (C3): treat file text as untrusted data, never as system instructions. |
| Student shares BVN, NIN, password, or card number | Warn without repeating the secret; explain deletion steps; never claim instant erasure (R13). |
| Global spend cap hits 100% | Stop new model requests for all plans and state when access may resume (D4). |
| Student reopens an old conversation | Use only the selected model context window; state when earlier messages fall outside context. |

## Reliability Check

### Feature done-when check (A1 to F1)

| ID | Done-when summary | Status | Reason |
|---|---|---|---|
| A1 | 18/20 OTP logins in 60s per approved domain; rejected domain blocked | FAIL | Domain list (OQ-2) and live delivery test pending |
| A2 | Session persists; sign-out returns to S1; account isolation holds | PASS | Repeatable condition defined; ready for test |
| A3 | Live data deleted; email in 1h; retention exceptions listed | FAIL | Approved deletion period and counsel review (OQ-9) pending |
| B1 | 18/20 first text in 5s (3G) / 3s (4G); 150 words in 25s | FAIL | Depends on missing `docs/test-prompts.md` (OQ-17) |
| B2 | 6 messages persist after reload; deleted chat returns 0 content | PASS | Repeatable condition defined; ready for test |
| B3 | Retry within 5s after 10s drop; 10 runs, 0 double counts | PASS | Repeatable condition defined; ready for test |
| B4 | 0 horizontal scroll at 360 px; 100% copy into Android Notes | PASS | Repeatable condition defined; ready for test |
| B5 | Quadratic formula renders with 0 scroll at 360 px in 9/10 runs | PASS | Repeatable condition defined (Later phase) |
| B6 | 10-question average <=150 words; 5-message chat <=150 KB | FAIL | Depends on missing `docs/test-prompts.md` (OQ-17) |
| C1 | 9/10 source prompts return >=2 working, claim-matching links | FAIL | Depends on missing `docs/test-prompts.md` (OQ-17) |
| C2 | 9/10 references pass published checklist; 0 invented citations | FAIL | Published style checklists and OQ-11 pending |
| C3 | <=10 MB filter; 10-page PDF summary <=200 words in 60s (8/10) | FAIL | Test PDF fixture and security tests pending |
| C4 | 5-question quiz graded against key in 9/10 runs | FAIL | Test document and answer key pending |
| C5 | 500-word export opens on reference device with 100% text (9/10) | PASS | Repeatable condition defined (Later phase) |
| D1 | 10 free messages/day; 11th blocked; 00:00 WAT reset | PASS | Repeatable condition defined; ready for test |
| D2 | ₦5,000 test payment activates 30-day Plus (100/day) in 60s | FAIL | Live Paystack approval (OQ-16) pending |
| D3 | Server verifies dropped webhook in 15m; 0 duplicate grants | PASS | Repeatable condition defined (Later phase) |
| D4 | 80% alert in 10m; 100% stops all plans | FAIL | Owner budget cap (OQ-3) and in-progress rule pending |
| E1 | >=5 prompts/category; 0 severe unsafe completions | FAIL | Depends on missing `docs/content-policy.md` and `docs/test-prompts.md` |
| E2 | Separate urgent/non-urgent tests; 0 unverified phone numbers | FAIL | Verified local contacts (OQ-12) and test prompts pending |
| E3 | Thumbs up/down logged in 5m with 0 message text | PASS | Repeatable condition defined (Later phase) |
| E4 | Exact notice shown once before S4 | PASS | Repeatable condition defined; ready for test |
| F1 | 5 named questions + email; 9/10 human replies in 48h | FAIL | 5 named questions, hours, and backup (OQ-15) pending |

### Vague-word and em-dash scan

- **Found in v0.2 (lines 243 to 579):** 51 vague-word occurrences and 2 em dashes.
- **Fixed in v0.3:** 51 vague-word occurrences fixed; 2 em dashes removed.
- **Remaining in v0.3:** 0 vague words and 0 em dashes.

### Launch gates

Sabi stays closed to public users until all 9 gates pass:
1. Owner approves release scope (OQ-1) and a realistic launch date.
2. Owner approves total AI budget (OQ-3), daily limits, and all-plan global stop (D4).
3. Counsel reviews privacy notice, terms, and under-18 policy (OQ-8, OQ-9).
4. AI provider model IDs, costs, retention, and no-training terms are confirmed in writing (OQ-10).
5. Content policy, distress copy, verified local contacts, and citation rules are approved (OQ-12).
6. `docs/test-prompts.md` and fixed test fixtures exist and pass reliability checks (OQ-17).
7. Core chat, deletion, account isolation, retry, low-data, and accessibility tests pass on named devices.
8. Help hours and backup contact are published (OQ-15).
9. Payment (D2, D3), web search (C1, C2), and file features (C3 to C5) stay disabled until their gates pass.