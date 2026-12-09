# Design checklist: Why My Bill
Mode: Review · 9 Dec 2026

Scope: the Next.js app in `src/` (one page, `/`). `video/` and `docs/` are out of scope.
Looked at: `/` in preview mode at 375, 390, 768, 1280 and 1440 px wide: the opening answer, the three answer tabs, the evidence drawer (side sheet and phone bottom sheet), a saved note, a clarifying question, a bill with no preview answer, and a 14px blur test. Live mode (the agents' progress rows, the add-a-bill form, the triage view) needs API keys, so those screens were judged from the code.
`[ ]` lines are open conflicts. Each has a card on the review site (`.design-review/`, http://localhost:4333).

## S · AI slop
- [x] S1 Gradients by default — PASS: no gradient anywhere; flat navy, white, blue-grey and yellow fills (src/app/globals.css; seen at 1280 and 390)
- [x] S2 Gradient hero text — PASS: no `bg-clip-text` or `text-transparent` in src/; headings are solid ink
- [x] S3 Emoji in the UI — PASS: none in components, labels or the sample answers (data/sample/preview_SAMPLE.json)
- [x] S4 Default fonts — PASS: Libre Franklin, chosen as the "statement face" with tabular figures (src/app/layout.tsx:6, DESIGN.md Typography); not on the default list
- [x] S5 Colored border cards — PASS: no coloured single-side borders; the timeline's left line is a grey rail, not a callout (AnswerSheet.tsx:558)
- [x] S6 Glassmorphism as a default — PASS: no `backdrop-blur` or translucent panels; the drawer backdrop is flat navy at 45% (globals.css:41)
- [x] S7 Low-contrast text — PASS: muted #59647a is 5.9:1 on white and 5.2:1 on the rail; mist #c3cbe0 on navy is 9:1; navy on yellow 11.6:1 (globals.css:13-24; checked on screen)
- [x] S8 3 icon boxes in a row — PASS: no feature boxes; the empty state is a plain two-column tick list (AnswerSheet.tsx:47)
- [x] S9 Pills and badges — PASS: nothing sits above a headline; the only tags are verdicts and confidence (4px corners, one per cause), which carry the test result (AnswerSheet.tsx:461-478)
- [ ] S10 Lucide icons everywhere — CONFLICT: lucide-react is the only icon set, 17 icons across 8 components (AnswerSheet.tsx:3, BillsCard.tsx:3, NotesCard.tsx:3, EvidenceDrawer.tsx:3, AddBillForm.tsx:3, LiveProgress.tsx:3, TraceList.tsx:1, TriageCard.tsx:1)
- [x] S11 Untouched shadcn and Tailwind defaults — PASS: no shadcn; every colour, radius and shadow is a project token (globals.css:7-84, components/ui.ts)
- [x] S13 Cursor-following beam — PASS: no `mousemove` handlers; pointer events only drive the chart tooltip (BillsChart.tsx:60-61)
- [x] S14 Buttons fade on hover — PASS: hovers change fill and border (ui.ts:5-11); opacity is used only for disabled and busy
- [x] S15 Inconsistent spacing — PASS: all spacing is on Tailwind's scale with the 4px rhythm written down in DESIGN.md (8/12 in rows, 16 between controls, 24/32/40 between blocks); a few 10px and 14px half-steps inside rows
- [x] S16 Em dashes everywhere — PASS: none in the copy or sample answers; "—" appears only as the empty-value mark in the answer line (AnswerSheet.tsx:297-299)
- [x] S17 Buzzwords and AI vocabulary — PASS: searched components, labels and sample answers for the list; no hits. Copy is concrete ("The unit rate fell from 6.29p to 5.93p per kWh on 1 January")
- [x] S18 Serif italic accents — PASS: one sans family, no italics (DESIGN.md "Weight Not Face Rule")
- [x] S20 Grain over a gradient — PASS: no noise, grain or `feTurbulence`

## R · AI-slop signs from research
- [x] R2 Rounded corners on everything — PASS: radii are chosen per element: 2px marker, 3-4px tags, 6px controls, 12px sheet top; sections have no corners (DESIGN.md Shapes; seen on screen)
- [ ] R4 No type hierarchy — CONFLICT: body text is 15px (globals.css:144), below the 16px floor; 18 different sizes render on the opening screen, down to 10.9px citations (Chip.tsx:17) and 11px chart labels (BillsChart.tsx:99)
- [x] R5 All-caps eyebrow labels — PASS: no `uppercase` in src/; labels are sentence case
- [x] R6 Monospace as a costume — PASS: mono only on SQL, hashes, receipts, contract IDs and column names (EvidenceDrawer.tsx:140,150; TraceList.tsx:39; TriageCard.tsx:54-70)
- [x] R7 The same shadow on every card — PASS: one shadow token, used only on the tooltip and the drawer, which float (globals.css:42,184; BillsChart.tsx:126)
- [x] R8 Dark and glowing by default — PASS: light only by the owner's decision (PRODUCT.md Brand Commitments); no glows
- [x] R10 The "Claude look" — PASS: cool white and blue-grey with navy and yellow; no cream, serif or terracotta
- [x] R12 Textbook page skeleton — PASS: a tool, not a landing page: ask box, answer, then bills and notes; no numbered steps or FAQ
- [x] R13 Card soup — PASS: no cards; two planes, rules and space do the grouping (BillDesk.tsx:143-190; seen at 1280)
- [x] R14 Everything the same weight — PASS: the ask box and the answer line lead; the rail is quieter and narrower; the content takes the width
- [x] R15 Sections that don't match — PASS: one token set and one set of button and field classes (components/ui.ts) across every block
- [ ] R16 Misalignment, overflow and broken on phones — CONFLICT: the answer's tab row shows a stray vertical scroll stepper at its right edge at 768, 1280 and 1440 (the row is 39px tall with 40px of content because `overflow-x-auto` also makes it scroll vertically; AnswerSheet.tsx:241,253). No horizontal overflow at 375, 390, 768, 1280 or 1440
- [x] R17 Decorative clutter — PASS: no ornaments; each line of helper text explains a control or the data
- [x] R19 Three-tier pricing with a glowing middle — PASS: no pricing
- [x] R20 Stat banners and count-ups — PASS: the answer line (From / To / Days / Change) shows this bill's real figures with no count-up (AnswerSheet.tsx:290-321)
- [x] R21 Stock dashboard shell — PASS: no icon sidebar, card grid or donut; a letterhead over two planes
- [x] R22 Logo strips and borrowed logos — PASS: no logos; the footer names the technology the app really uses, in text (BillDesk.tsx:194-196)
- [ ] R24 Icon tiles and stock metaphors — CONFLICT: a shield icon marks "Checked in code" and the verified contract (AnswerSheet.tsx:455, TriageCard.tsx:76); shield is one of the stock metaphors. No icon tiles anywhere
- [x] R26 Fake live indicators — PASS: no pulsing dots; the spinner in LiveProgress.tsx:59 tracks real streamed steps and the "Preview" label is the real mode
- [x] R28 Flat button hierarchy — PASS: a large yellow Ask, a quiet outlined style and a small quiet size (ui.ts); no wrapping labels at 390. The second yellow button (Save note) is counted under C3
- [x] R50 Stock charts and widgets — PASS: the bills chart and the £ split are hand-built bars in palette colours, drawn to one £ scale from real data (BillsChart.tsx, AnswerSheet.tsx:393-439)
- [x] R29 Stock headline formulas — PASS: headings are the user's own question or plain labels ("Ask why a bill changed", "Where the £19.77 went")
- [x] R30 Contrast and negation tics — PASS: none in the copy or sample answers
- [x] R31 Too much text — PASS: 2-4 sentence answers, one-line helper text, detail behind tabs; the footer is two lines
- [x] R32 Flat, rhythmless voice — PASS: plain British English with specifics (dates, pence, kWh); `lang="en-GB"` (layout.tsx:24)
- [x] R34 Placeholder content — PASS: no lorem, Acme or example.com; the made-up household is labelled in the footer (BillDesk.tsx:15-19)
- [x] R35 Chatbot leftovers — PASS: no raw Markdown or assistant phrases on screen; `{F#}` and `[E#]` placeholders are rendered by code (AnswerSheet.tsx:337-371)
- [x] R51 Cheerleader copy and pointless toasts — PASS: no exclamation marks or pep; status lines are calm ("Saved as M1.") and there are no toasts
- [x] R36 AI-generated images — PASS: no images
- [x] R37 Generic stock imagery — PASS: no images
- [x] R38 Blobs, orbs and mesh backgrounds — PASS: flat planes only
- [x] R39 No real imagery — PASS: a working tool whose content is the household's own bills, chart and queries; no fake screenshots and no business premises to photograph
- [x] R40 Animation soup — PASS: three animations, each with a job: the highlighter draws onto the answer's figures, the drawer slides in, the citation swipe marks what is clickable (globals.css:100-133,189-215; Chip.tsx:17)
- [x] R41 Hover effects on everything — PASS: hover states only on buttons, tabs, bars, links and evidence rows, all clickable
- [x] R42 Heavy effects — PASS: no parallax, scroll-jacking, carousels or animated backgrounds; reduced motion is honoured (globals.css:217)
- [x] R44 Things that do nothing — PASS: clicked every control in preview mode: example questions, Ask, bars, tabs, highlighted figures, citations, drawer Back and Close, Copy SQL, Save note, the heat pump example, thumbs; all respond. No "#" links
- [ ] R45 Default leftovers, titles and previews — CONFLICT: no Open Graph or Twitter tags and no social preview image, so a shared link shows a bare title (layout.tsx:8-11; confirmed in the page head). Title, description and favicon are custom
- [x] R47 Invented proof — PASS: no testimonials, stats or logos; the household is made up and the footer says so (PRODUCT.md "Evidence on Hand")
- [x] R48 Missing real business details — N/A: a hackathon entry with no business, premises or contact route behind it
- [x] R49 Did anyone decide? — PASS: palette, type, layout, shapes and voice each have a written reason in DESIGN.md ("The Bill, Highlighted") and the screen matches it

## H · Hero sections
- [x] H1 Not generic — PASS: the first screen is a navy letterhead over the ask box and a marked-up statement, not a centred title, subtitle and button (seen at 1280 and 390)
- [x] H3 A signature idea — PASS: own idea, "the bill, highlighted": a supplier's statement gone over with a yellow highlighter, where each highlighted figure opens the query behind it
- [x] H4 Choose by fit, not habit — PASS: built around the product's one question; the answer's £ figures are the centrepiece

## C · Colour
- [x] C1 60/30/10 — PASS: white and blue-grey planes, navy letterhead, footer and ink, yellow for the action and the highlighter; brick and blue appear only on signed money (globals.css:7-45). The number of yellow elements is counted under C3
- [ ] C3 Count your accent: three max — CONFLICT: yellow sits on 8 elements on the opening screen at 1280: the letterhead rule, Ask, the change figure, three highlighted figures in the sentence, the selected bar's cap and Save note (TopBar.tsx:24, ui.ts:5-8, AnswerSheet.tsx:312,363, BillsChart.tsx:71, NotesCard.tsx:95)
- [x] C4 Tint your grays — PASS: every neutral leans to the letterhead navy on purpose (#eef1f6, #f5f7fa, #dce1ea, ink #0b1530); none is an untinted grey. They follow the navy rather than the yellow accent, which keeps the page cool
- [x] C5 Blur test — PASS: at 14px blur the 1440 screen reads as three flat zones (navy band, white page, blue-grey rail) with small yellow spots; their number is the C3 conflict

## U · UI patterns
- [x] U1 Skeleton loaders — PASS: no spinner stands in for content: in preview and replay the last answer stays and dims; live mode shows the agents' rows as they report (LiveProgress.tsx)
- [ ] U2 Optimistic updates — CONFLICT: a saved note appears only after the server answers (BillDesk.tsx:128-133, NotesCard.tsx:35-47; nothing changed on screen while the first save took 5 s in dev), and the thumbs stay pressed if saving fails (AnswerSheet.tsx:643-661)
- [x] U3 Command menu — N/A: one page with one main action; the ask box is already the place to type what you want
- [x] U4 Shortcut hints — N/A: no menus of actions
- [x] U5 Undo toasts — N/A: nothing can be deleted; a flagged note is brought back with "Keep"
- [x] U6 Stale-while-revalidate — PASS: while a question is answered the last answer stays on screen, dimmed, then swaps (BillDesk.tsx:153; seen on screen)
- [x] U7 Pre-rendering — N/A: a single page with no links to other pages
- [x] U8 BlurHash placeholders — N/A: no images
- [x] U9 View transitions — N/A: no cards or thumbnails that open into a detail view
- [ ] U10 Swipe-to-dismiss sheets — CONFLICT: on phones the evidence drawer is a bottom sheet (globals.css:174-185) that closes only with Close or a tap on the backdrop; it can't be dragged down (EvidenceDrawer.tsx:35-43)
- [x] U11 Interruptible animations — PASS: hover and press use CSS transitions, which reverse from where they are; nothing blocks input while it plays
- [ ] U13 Hit slop — CONFLICT: citation buttons (E1, E3…) measure 16 × 11 px with no larger tap area (Chip.tsx:17); two often sit side by side
- [x] U14 Safe area insets — PASS: `viewportFit: "cover"` (layout.tsx:16) with `env(safe-area-inset-*)` on the gutter, the root and the drawer (globals.css:87-93,137-138; EvidenceDrawer.tsx:45,58)
- [x] U15 One-time code autofill — N/A: no sign-in or codes
- [x] U16 Tabular numbers — PASS: `font-variant-numeric: tabular-nums` on body (globals.css:146); money columns align on screen
- [x] U17 Balanced headlines — PASS: `text-wrap: balance` on h1-h3 (globals.css:153-155); the question heading wraps evenly at 390
- [ ] U18 Continuous corners — CONFLICT: every rounded corner is a plain `border-radius` (buttons and fields in ui.ts:5-17, the sheet's 12px top corners in globals.css:181, the app icon's `rx="7"` in src/app/icon.svg)
- [x] U20 Amazon safe triangle — N/A: no menus or submenus

## A · Animation
- [x] A1 Ease-out for entrances — PASS: the highlighter and the drawer enter on `cubic-bezier(0.16, 1, 0.3, 1)`; the citation swipe uses ease-out (globals.css:108,190; Chip.tsx:17)
- [x] A2 Dropdowns at 150–250ms — N/A: no dropdowns or menus
- [x] A3 Stagger list rows by 30ms — N/A: no list animates in row by row
- [ ] A4 Scale to 0.97 on press — CONFLICT: buttons nudge down 1px on press (`active:translate-y-px`, ui.ts:5,8,11) instead of scaling to 0.97; tabs, bars and example links have no press feedback
- [x] A5 Stretch moving knobs 12% — N/A: no toggles or knobs
- [x] A6 Stagger as details settle — PASS: the highlighter starts 200ms after the answer lands and runs figure by figure (globals.css:109)
- [x] A7 Arcs for object movement — N/A: nothing travels across the screen
- [ ] A8 Pulse to confirm success — CONFLICT: saving a note is confirmed only by the text "Saved as M1." (NotesCard.tsx:46); the new note itself gives no signal
- [x] A9 Ease-in-out for moves — N/A: nothing moves from one place to another
- [x] A10 Start popovers at 0.95 — PASS: nothing grows from scale 0; the chart tooltip appears in place and the drawer is a sheet that slides (globals.css:204-215)
- [x] A11 Enter from the trigger — PASS: the drawer enters from the edge it is docked to (right on wide screens, bottom on phones); the tooltip sits on its bar
- [ ] A12 Exit to the trigger — CONFLICT: the evidence drawer has an entrance but no exit: on Close it vanishes in one frame, with its backdrop (globals.css:189-191 animates `[open]` only; EvidenceDrawer.tsx:27)
- [x] A13 No bounce on everyday UI — PASS: no overshoot in any curve
- [x] A14 Don't tween while held — N/A: nothing can be dragged today (applies once U10 is fixed)
- [ ] A15 Make exits 20% shorter — CONFLICT: the drawer takes 260ms to enter and 0ms to leave (globals.css:190); the exit should be about 200ms
- [x] A16 Overlap old & new states — PASS: the old answer stays, dimmed, until the new one replaces it; there is no blank beat (BillDesk.tsx:153)
- [x] A17 Masks for reveals & colour — PASS: the highlighter is a masked reveal: a cover slides off the yellow band while the ink changes (globals.css:100-133)
- [ ] A18 Crossfade icons + blur — CONFLICT: in the live progress list the spinner is swapped for a tick in one frame (LiveProgress.tsx:56-60); judged from the code, live mode needs keys
- [x] A19 Rubber band past bounds — N/A: no carousels or scroll-snapped tracks

## M · Animation hacks
- [ ] M3 Shake on error — CONFLICT: saving an empty note only prints "Write a note first." in grey (NotesCard.tsx:38-41); the add-a-bill form's errors are a line of red text (AddBillForm.tsx:176). No field turns red or shakes
- [x] M4 Directional slides — N/A: no stepper or multi-step flow
- [ ] M5 Smooth height: auto — CONFLICT: "How this answer was made" and "Memory audit" are `<details>` that snap open and shut (TraceList.tsx:18, NotesCard.tsx:114)
- [x] M6 Transform, not left — PASS: every animation moves with `transform` (globals.css:116-127,204-215; Chip.tsx:17)
- [x] M7 Instant theme switch — N/A: one light theme by the owner's decision (PRODUCT.md)
- [x] M8 Tooltip skip delay — PASS: the only custom tooltip is the chart's value readout, which follows the pointer from bar to bar with no delay on purpose (BillsChart.tsx:60-63); citation hints use the browser's own `title` delay
- [x] M9 Velocity springs — N/A: no drag or flick gestures today (applies once U10 is fixed)

## P · Polish
- [x] P1 Auto-submit when complete — PASS: single-choice steps act on tap (the "Which bill do you mean?" options, the thumbs, chart bars); the long add-a-bill form keeps its button; no codes or PINs
- [ ] P2 Borders only where they mean something — CONFLICT: every field has a 1px grey outline at rest (`border border-control`, ui.ts:17), where the point asks for a borderless fill that stands out by contrast. DESIGN.md keeps the outline for 3:1 control contrast
- [ ] P3 Design every state — CONFLICT: Ask's busy state is the same button at 60% opacity (ui.ts:8); Save note has no saving state (NotesCard.tsx:35-47); the add-a-bill button only swaps its label to "Saving…" (AddBillForm.tsx:160)
- [x] P4 Dark mode is designed, not inverted — N/A: no dark theme by the owner's decision (`color-scheme: only light`, globals.css:44)
- [x] P5 Theme switch from the tap point — N/A: no theme switch
- [x] P6 Stagger by distance — N/A: no action changes a grid of things at once
- [x] P7 Drag to scrub between states — N/A: no day/night or before/after spectrum to scrub
