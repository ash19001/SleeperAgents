# Design checklist: Why My Bill
Mode: Review · 9 Dec 2026 · second pass 11 Dec 2026, against the current checklist (K1 added, R10 removed, U/A/M/P are suggestions)

Scope: the Next.js app in `src/` (one page, `/`). `video/` and `docs/` are out of scope.
Looked at: `/` in preview mode at 375, 390, 768, 1280 and 1440 px wide: the opening answer, the three answer tabs, the evidence drawer (side sheet and phone bottom sheet), a saved note, a clarifying question, a bill with no preview answer, and a 14px blur test. Live mode (the agents' progress rows, the add-a-bill form, the triage view) needs API keys, so those screens were judged from the code. The recorded replay answers in `eval/answers/` were searched for copy tells.
K, S, R, H and C are required. U, A, M and P are suggestions: ADAPTED means the app does it differently, or leaves it out, on purpose.
After the review (11 Dec): the user approved 10 cards and rejected 2. The 10 are built on branch `premium-design-checklist-2026-12-09` and marked FIXED; S10 and R24 are KEPT. The built fixes wait for a re-check of all 116 points. Cards and decisions stay in `.design-review/`.

## K · Key point
- [x] K1 Unique through research — PASS: the app has an idea of its own, "the bill, highlighted": the household's own statement gone over with a yellow highlighter, where every highlighted figure opens the query that produced it, so the highlight is both the emphasis and the proof (DESIGN.md "Creative North Star", PRODUCT.md Positioning; seen on screen). Looked at: PRODUCT.md and DESIGN.md; web searches for UK bill explainers, bill-explaining apps and the rival entry Kilowhy (nothing public found for it); read British Gas "A handy guide to your energy bill", Citizens Advice "If you think you've been charged too much for your energy" and So Energy "Why is my energy bill so high?". All three are general articles or checklists with stock photos that never use the reader's own figures or show where a number comes from, so this idea could not be moved onto them unchanged. DESIGN.md also names the category default it refuses (an assistant chat beside KPI tiles on grey cards)

## S · AI slop
- [x] S1 Gradients by default — PASS: no gradient anywhere; flat navy, white, blue-grey and yellow fills (src/app/globals.css; seen at 1280 and 390)
- [x] S2 Gradient hero text — PASS: no `bg-clip-text` or `text-transparent` in src/; headings are solid ink
- [x] S3 Emoji in the UI — PASS: none in components, labels, the sample answers (data/sample/preview_SAMPLE.json) or the recorded replay answers (eval/answers/)
- [x] S4 Default fonts — PASS: Libre Franklin, chosen as the "statement face" with tabular figures (src/app/layout.tsx:6, DESIGN.md Typography); not on the default list. The system mono stack is used only for SQL, hashes and IDs
- [x] S5 Colored border cards — PASS: no coloured single-side borders; the timeline's left line is a grey rail, not a callout (AnswerSheet.tsx:558)
- [x] S6 Glassmorphism as a default — PASS: no `backdrop-blur` or translucent panels; the drawer backdrop is flat navy at 45% (globals.css:41)
- [x] S7 Low-contrast text — PASS: muted #59647a is 5.9:1 on white and 5.3:1 on the rail; mist #c3cbe0 on navy is 9.5:1; navy on yellow 11.6:1; brick on its wash 5.7:1; link blue 6.9:1 (globals.css:13-36; checked on screen)
- [x] S8 3 icon boxes in a row — PASS: no feature boxes; the empty state is a plain two-column tick list (AnswerSheet.tsx:47-58)
- [x] S9 Pills and badges — PASS: nothing sits above a headline; the only tags are verdicts and confidence (4px corners, one per cause), which carry the test result and tell "Supported" from "Not enough data" in one list (AnswerSheet.tsx:461-478)
- [x] S10 Lucide icons everywhere — KEPT (rejected on the review site, 11 Dec, no note): lucide-react is the only icon set, 17 icons across 8 components (AnswerSheet.tsx:3, BillsCard.tsx:3, NotesCard.tsx:3, EvidenceDrawer.tsx:3, AddBillForm.tsx:3, LiveProgress.tsx:3, TraceList.tsx:1, TriageCard.tsx:1)
- [x] S11 Untouched shadcn and Tailwind defaults — PASS: no shadcn; every colour, radius and shadow is a project token (globals.css:7-84, components/ui.ts)
- [x] S13 Cursor-following beam — PASS: no `mousemove` handlers; pointer events only drive the chart tooltip (BillsChart.tsx:60-61)
- [x] S14 Buttons fade on hover — PASS: hovers change fill and border (ui.ts:5-11); opacity is used only for disabled and busy
- [x] S15 Inconsistent spacing — PASS: all spacing is on Tailwind's scale with the 4px rhythm written down in DESIGN.md (8/12 in rows, 16 between controls, 24/32/40 between blocks); a few 6, 10 and 14px half-steps inside rows
- [x] S16 Em dashes everywhere — PASS: none in the copy, the sample answers or the recorded replay answers; "—" appears only as the empty-value mark in the answer line (AnswerSheet.tsx:297-299)
- [x] S17 Buzzwords and AI vocabulary — PASS: searched components, labels, sample answers and recorded replay answers for the list; no hits. Copy is concrete ("The unit rate fell from 6.29p to 5.93p per kWh on 1 January")
- [x] S18 Serif italic accents — PASS: one sans family, no italics (DESIGN.md "Weight Not Face Rule")
- [x] S20 Grain over a gradient — PASS: no noise, grain or `feTurbulence`

## R · AI-slop signs from research
- [x] R2 Rounded corners on everything — PASS: radii are chosen per element: 2px marker, 3-4px tags, 6px controls, 12px sheet top; sections have no corners. The one nested pair (the 6px Close button inside the phone sheet's 12px corner) keeps to half the outer radius (DESIGN.md Shapes; seen on screen)
- [x] R4 No type hierarchy — FIXED (approved 11 Dec, built on the review branch; awaiting the re-check): body text is 16px (globals.css), cause explanations 1rem, verdict tags and note IDs 13px, citations and chart labels 12px; the smallest text on the opening screen at 1280 is now 12px (was 10.9px), and chart months fit at 375 (commit bc655aa; DESIGN.md updated)
- [x] R5 All-caps eyebrow labels — PASS: no `uppercase` in src/; labels are sentence case
- [x] R6 Monospace as a costume — PASS: mono only on SQL, hashes, receipts, contract IDs and column names (EvidenceDrawer.tsx:140,150; TraceList.tsx:39; TriageCard.tsx:54-70)
- [x] R7 The same shadow on every card — PASS: one shadow token, used only on the tooltip and the drawer, which float (globals.css:42,184; BillsChart.tsx:126)
- [x] R8 Dark and glowing by default — PASS: light only by the owner's decision (PRODUCT.md Brand Commitments); no glows
- [x] R12 Textbook page skeleton — PASS: a tool, not a landing page: ask box, answer, then bills and notes; no FAQ. The numbered rows in "How this answer was made" are the real order of the agents' steps (TraceList.tsx:28)
- [x] R13 Card soup — PASS: no cards; two planes, rules and space do the grouping (BillDesk.tsx:143-190; seen at 1280)
- [x] R14 Everything the same weight — PASS: the ask box and the answer line lead; the rail is quieter and narrower; the content takes the width
- [x] R15 Sections that don't match — PASS: one token set and one set of button and field classes (components/ui.ts) across every block
- [x] R16 Misalignment, overflow and broken on phones — FIXED (approved 11 Dec, built on the review branch; awaiting the re-check): the tab row's line is an inset shadow and the tabs no longer hang below it, so there is nothing to scroll vertically: at 1280 the row measures 42/42 with no scrollbar (AnswerSheet.tsx; commit 08a63a0). No horizontal overflow at 375, 390 or 1280. The tiny citation tap targets are fixed under U13 and R4
- [x] R17 Decorative clutter — PASS: no ornaments; each line of helper text explains a control or the data
- [x] R19 Three-tier pricing with a glowing middle — PASS: no pricing
- [x] R20 Stat banners — PASS: no banner of boasts. The answer line (From / To / Days / Change) is the answer's own content: the two bills being compared, real figures, no count-up (AnswerSheet.tsx:290-321)
- [x] R21 Stock dashboard shell — PASS: no icon sidebar, card grid or donut; a letterhead over two planes
- [x] R22 Logo strips and borrowed logos — PASS: no logos; the footer names the technology the app really uses, in text (BillDesk.tsx:195)
- [x] R24 Icon tiles and stock metaphors — KEPT (rejected on the review site, 11 Dec, no note): a shield, one of the stock metaphors, marks "Checked in code" (AnswerSheet.tsx:455) and the verified contract (TriageCard.tsx:73, where it sits beside a tick that says the same thing). No icon tiles anywhere
- [x] R26 Fake live indicators — PASS: no pulsing dots; the spinner in LiveProgress.tsx:59 tracks real streamed steps and the "Preview" label is the real mode
- [x] R28 Flat button hierarchy — PASS: a large yellow Ask, a quiet outlined style and a small quiet size (ui.ts); no one-off styles and no wrapping labels at 390. The screen does carry two yellow buttons, one per form (Ask, and Save note at NotesCard.tsx:91); the C3 card proposes making Save note quiet
- [x] R50 Stock charts and widgets — PASS: the bills chart and the £ split are hand-built bars in palette colours, drawn to one £ scale from real data (BillsChart.tsx, AnswerSheet.tsx:393-439)
- [x] R29 Stock headline formulas — PASS: headings are the user's own question or plain labels ("Ask why a bill changed", "Where the £19.77 went")
- [x] R30 Contrast and negation tics — PASS: none in the copy, the sample answers or the recorded replay answers
- [x] R31 Too much text — PASS: 2-4 sentence answers, one-line helper text, detail behind tabs; the footer is two lines
- [x] R32 Flat, rhythmless voice — PASS: plain British English with specifics (dates, pence, kWh); `lang="en-GB"` (layout.tsx:24)
- [x] R34 Placeholder content — PASS: no lorem, Acme or example.com; the made-up household is labelled in the footer (BillDesk.tsx:15-19)
- [x] R35 Chatbot leftovers — PASS: no raw Markdown or assistant phrases on screen, in the sample answers or in the nine recorded replay answers; `{F#}` and `[E#]` placeholders are filled in by code (AnswerSheet.tsx:337-371). Live answers come from a model and could not be run here
- [x] R51 Cheerleader copy and pointless toasts — PASS: no exclamation marks or pep; status lines are calm ("Saved as M1.") and there are no toasts
- [x] R36 AI-generated images — PASS: no images
- [x] R37 Generic stock imagery — PASS: no images
- [x] R38 Blobs, orbs and mesh backgrounds — PASS: flat planes only
- [x] R39 No real imagery — PASS: a working tool whose content is the household's own bills, chart and queries; no fake screenshots and no business premises to photograph
- [x] R40 Animation soup — PASS: three animations, each with a job: the highlighter draws onto the answer's figures, the drawer slides in, the citation swipe marks what is clickable (globals.css:100-133,189-215; Chip.tsx:16)
- [x] R41 Hover effects on everything — PASS: hover states only on buttons, tabs, bars, links and evidence rows, all clickable
- [x] R42 Heavy effects — PASS: no parallax, scroll-jacking, carousels or animated backgrounds; reduced motion is honoured (globals.css:217)
- [x] R44 Things that do nothing — PASS: clicked every control in preview mode: example questions, Ask, bars, tabs, highlighted figures, citations, drawer Back and Close, Copy SQL, Save note, the heat pump example, thumbs; all respond. No "#" links
- [x] R45 Default leftovers, titles and previews — FIXED (approved 11 Dec, built on the review branch; awaiting the re-check): Open Graph and Twitter tags (layout.tsx) and a generated 1200 × 630 preview image in the app's look, with the January gas question and £19.77 highlighted (app/opengraph-image.tsx); twitter:image falls back to it. SITE_URL, if set, makes the image URL absolute; without it Next.js uses localhost (commit 965bd64)
- [x] R47 Invented proof — PASS: no testimonials, stats or logos; the household is made up and the footer says so (PRODUCT.md "Evidence on Hand")
- [x] R48 Missing real business details — N/A: a hackathon entry with no business, premises or contact route behind it
- [x] R49 Did anyone decide? — PASS: measured against K1's idea, each major element has a one-line reason: navy and yellow are the letterhead and the highlighter, Libre Franklin is the statement face with tabular money, the first screen is the ask box over the marked-up answer, the order is ask, answer, then bills, and the copy is plain British English (DESIGN.md; the screen matches it)

## H · Hero sections
- [x] H1 Not generic — PASS: the first screen is a navy letterhead over the ask box and a marked-up statement, not a centred title, subtitle and button (seen at 1280 and 390)
- [x] H3 A signature idea — PASS: own idea, "the bill, highlighted": a supplier's statement gone over with a yellow highlighter, where each highlighted figure opens the query behind it
- [x] H4 Choose by fit, not habit — PASS: built around the product's one question; the answer's £ figures are the centrepiece

## C · Colour
- [x] C1 60/30/10 — PASS: white and blue-grey planes, navy letterhead, footer and ink, yellow for the action and the highlighter; brick and blue appear only on signed money (globals.css:7-45). The number of yellow elements is counted under C3
- [x] C3 Count your accent: three max — FIXED (approved 11 Dec, built on the review branch; awaiting the re-check): yellow at rest on the opening screen at 1280 is down to three: the mark's highlighted line, Ask and the change figure. The letterhead rule is letterhead mist, the figures in the sentence are bold and take the highlighter on hover or focus, the selected bar has no yellow cap, Save note is a quiet button (TopBar.tsx, AnswerSheet.tsx, BillsChart.tsx, NotesCard.tsx, ui.ts; commit e0c371e; DESIGN.md's Yellow Rule updated)
- [x] C4 Tint your grays — PASS: every neutral leans to the letterhead navy on purpose (#eef1f6, #f5f7fa, #dce1ea, ink #0b1530); none is an untinted grey. They follow the navy rather than the yellow accent, which keeps the page cool beside the letterhead
- [x] C5 Blur test — PASS: at 14px blur the 1440 screen reads as three flat zones (navy band, white page, blue-grey rail) with small yellow spots; their number is the C3 conflict

## U · UI patterns
- [x] U1 Skeleton loaders — ADAPTED: no skeletons. While a question is answered the last answer stays and dims (BillDesk.tsx:153), and in live mode the agents' rows fill in as they report with a running clock (LiveProgress.tsx): showing the agents' work is one of the product's principles, so the real progress replaces a placeholder
- [x] U2 Optimistic updates — FIXED (approved 11 Dec, built on the review branch; awaiting the re-check): Save note shows the note at once, marked "Saving", and the saved note takes the same row; on failure it comes out and the text goes back in the field (NotesCard.tsx). A thumb un-presses if its feedback isn't saved (AnswerSheet.tsx; commit c658904)
- [x] U3 Command menu — ADAPTED: left out on purpose. The page has one main action and the ask box is already the place to type what you want; DESIGN.md's "Ask and Answer First Rule" keeps the question field in one place only
- [x] U4 Shortcut hints — N/A: no menus of actions
- [x] U5 Undo toasts — N/A: nothing can be deleted; a flagged note is brought back with "Keep"
- [x] U6 Stale-while-revalidate — PASS: while a question is answered the last answer stays on screen, dimmed, then swaps (BillDesk.tsx:153; seen on screen)
- [x] U7 Pre-rendering — N/A: a single page with no links to other pages
- [x] U8 BlurHash placeholders — N/A: no images
- [x] U9 View transitions — N/A: no cards or thumbnails that open into a detail view
- [x] U10 Swipe-to-dismiss sheets — FIXED (approved 11 Dec, built on the review branch; awaiting the re-check): on phones the drawer's navy strip has a grab handle and drags the sheet down: it follows the finger, closes past 90px or on a flick, springs back otherwise (EvidenceDrawer.tsx; commit 8303fc3)
- [x] U11 Interruptible animations — PASS: hover and press use CSS transitions, which reverse from where they are; nothing blocks input while it plays
- [x] U13 Hit slop — FIXED (approved 11 Dec, built on the review branch; awaiting the re-check): citations have 5px more room each side and an invisible tap area 46px tall that reaches 9px past the ends of a run (Chip.tsx; commit d6f09a7)
- [x] U14 Safe area insets — PASS: `viewportFit: "cover"` (layout.tsx:16) with `env(safe-area-inset-*)` on the gutter, the root and the drawer (globals.css:87-93,137-138; EvidenceDrawer.tsx:44,57)
- [x] U15 One-time code autofill — N/A: no sign-in or codes
- [x] U16 Tabular numbers — PASS: `font-variant-numeric: tabular-nums` on body (globals.css:146); money columns align on screen
- [x] U17 Balanced headlines — PASS: `text-wrap: balance` on h1-h3 (globals.css:153-155); the question heading wraps evenly at 390
- [x] U18 Continuous corners — ADAPTED: corners are plain arcs, kept small and nearly square on purpose (2px marker, 3-4px tags, 6px controls; DESIGN.md Shapes) for the look of a printed statement. At those sizes a squircle makes no visible difference, so nothing is gained here
- [x] U20 Amazon safe triangle — N/A: no menus or submenus

## A · Animation
- [x] A1 Ease-out for entrances — PASS: the highlighter and the drawer enter on `cubic-bezier(0.16, 1, 0.3, 1)`; the citation swipe uses ease-out (globals.css:108,190; Chip.tsx:16)
- [x] A2 Dropdowns at 150–250ms — N/A: no dropdowns or menus
- [x] A3 Stagger list rows by 30ms — N/A: no list animates in row by row
- [x] A4 Scale to 0.97 on press — ADAPTED: buttons nudge down 1px on press instead of scaling (`active:translate-y-px`, ui.ts:5,8,11). DESIGN.md chose it ("press nudges down 1px") for plain, solid, office-form buttons. Tabs, bars and example links answer a press by changing state at once
- [x] A5 Stretch moving knobs 12% — N/A: no toggles or knobs
- [x] A6 Stagger as details settle — PASS: the highlighter starts 200ms after the answer lands and runs figure by figure (globals.css:109)
- [x] A7 Arcs for object movement — N/A: nothing travels across the screen
- [x] A8 Pulse to confirm success — ADAPTED: a saved note is confirmed by the note itself appearing in the list just above the form and a calm line, "Saved as M1." (NotesCard.tsx:44). The page keeps its one drawn-in highlight for the answer's figures, and a second yellow flash would work against C3
- [x] A9 Ease-in-out for moves — N/A: nothing moves from one place to another
- [x] A10 Start popovers at 0.95 — PASS: nothing grows from scale 0; the chart tooltip appears in place and the drawer is a sheet that slides (globals.css:204-215)
- [x] A11 Enter from the trigger — PASS: the drawer enters from the edge it is docked to (right on wide screens, bottom on phones); the tooltip sits on its bar
- [x] A12 Exit to the trigger — FIXED (approved 11 Dec, built on the review branch; awaiting the re-check): on Close, Escape or a tap on the backdrop the drawer leaves the way it came (down on phones, out to the right on wide screens) in 200ms while the backdrop fades; reduced motion closes at once (globals.css, EvidenceDrawer.tsx; commit 8c34d36)
- [x] A13 No bounce on everyday UI — PASS: no overshoot in any curve
- [x] A14 Don't tween while held — N/A: nothing can be dragged today (applies once U10 is fixed)
- [x] A15 Make exits 20% shorter — N/A: nothing has an animated exit to time; the drawer's missing exit is A12's card, whose fix uses 200ms out against 260ms in
- [x] A16 Overlap old & new states — PASS: the old answer stays, dimmed, until the new one replaces it; there is no blank beat (BillDesk.tsx:153)
- [x] A17 Masks for reveals & colour — PASS: the highlighter is a masked reveal: a cover slides off the yellow band while the ink changes (globals.css:100-133)
- [x] A18 Crossfade icons + blur — ADAPTED: in the live progress list a finished agent's spinner is replaced by an ink tick in one step (LiveProgress.tsx:56-60), like ticking off a row in a printed list. A blurred, scaling crossfade doesn't suit a page that is flat at rest with ink status marks (DESIGN.md). Judged from the code: live mode needs keys
- [x] A19 Rubber band past bounds — N/A: no carousels or scroll-snapped tracks

## M · Animation hacks
- [x] M3 Shake on error — FIXED (approved 11 Dec, built on the review branch; awaiting the re-check): an empty Save note, or a bill the server turns down, marks the field it is about brick red (aria-invalid), shakes it once (360ms, not with reduced motion) and focuses it; the message turns the same red; typing clears it (ui.ts, NotesCard.tsx, AddBillForm.tsx; commits bf99f3e, 58c1508)
- [x] M4 Directional slides — N/A: no stepper or multi-step flow
- [x] M5 Smooth height: auto — FIXED (approved 11 Dec, built on the review branch; awaiting the re-check): "How this answer was made" and "Memory audit" animate their height in 250ms with interpolate-size and ::details-content, in step with the chevron; unsupported browsers and reduced motion keep the snap (globals.css; commit 214f9d7)
- [x] M6 Transform, not left — PASS: every animation moves with `transform` (globals.css:116-127,204-215; Chip.tsx:16)
- [x] M7 Instant theme switch — N/A: one light theme by the owner's decision (PRODUCT.md)
- [x] M8 Tooltip skip delay — ADAPTED: the only custom tooltip is the chart's value readout, which shows with no delay as the pointer moves from bar to bar (BillsChart.tsx:60-63): it is the way to read the chart, so a 600ms wait would get in the way. Citation hints use the browser's own `title` delay
- [x] M9 Velocity springs — N/A: no drag or flick gestures today (applies once U10 is fixed)

## P · Polish
- [x] P1 Auto-submit when complete — PASS: single-choice steps act on tap (the "Which bill do you mean?" options, the thumbs, chart bars); the long add-a-bill form keeps its button; no codes or PINs
- [x] P2 Borders only where they mean something — ADAPTED: fields keep a 1px outline at rest (`border border-control`, ui.ts:17) on purpose: DESIGN.md sets it so a field's edge has 3:1 contrast, and PRODUCT.md commits to WCAG 2.2 AA. A borderless fill here would be about 1.1:1
- [x] P3 Design every state — ADAPTED: the busy state lives in the answer area rather than on the button: the last answer dims, or in live mode the agents' rows and a clock take over, while Ask is disabled (BillDesk.tsx:62-63,153; ui.ts:8). Lists have an empty state (NotesCard.tsx:75). The two gaps left are on other cards: saving a note (U2) and field errors (M3). The add-a-bill button swaps its label to "Saving…" (AddBillForm.tsx:164), live mode only
- [x] P4 Dark mode is designed, not inverted — N/A: no dark theme by the owner's decision (`color-scheme: only light`, globals.css:44)
- [x] P5 Theme switch from the tap point — N/A: no theme switch
- [x] P6 Stagger by distance — N/A: no action changes a grid of things at once
- [x] P7 Drag to scrub between states — N/A: no day/night or before/after spectrum to scrub
