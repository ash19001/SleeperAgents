// Shared class lists for buttons. The main action is yellow with navy text;
// quiet buttons are outlined. Each is complete on its own, so no two
// padding or size classes ever compete on one element.
export const BUTTON =
  "inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 font-semibold whitespace-nowrap text-primary-ink transition-colors hover:bg-primary-hover active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60";

export const BUTTON_LARGE =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-[1.05rem] font-bold whitespace-nowrap text-primary-ink transition-colors hover:bg-primary-hover active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60";

const QUIET =
  "inline-flex items-center gap-1.5 rounded-md border border-control bg-surface font-semibold text-ink transition-colors hover:border-ink-2 hover:bg-surface-2 active:translate-y-px aria-pressed:border-selected aria-pressed:bg-select";
export const BUTTON_QUIET = `${QUIET} h-10 px-4`;
export const BUTTON_QUIET_SMALL = `${QUIET} h-8 px-2.5 text-sm`;

// Fields share one look: white, a control border, a yellow focus ring. A field
// that needs attention (aria-invalid) takes a brick-red border and outline.
export const FIELD =
  "w-full rounded-md border border-control bg-surface px-3 text-ink placeholder:text-muted focus:border-selected focus:outline-3 focus:outline-offset-0 focus:outline-hl aria-invalid:border-rise aria-invalid:outline-3 aria-invalid:outline-offset-0 aria-invalid:outline-rise-wash aria-invalid:focus:border-rise aria-invalid:focus:outline-rise-wash";

// Shakes a field once (360ms) when it needs attention; not when the reader
// asks for less motion.
export function shake(el: HTMLElement | null) {
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.animate({ transform: ["translateX(0)", "translateX(-10px)", "translateX(10px)", "translateX(-6px)", "translateX(6px)", "translateX(-3px)", "translateX(0)"] }, { duration: 360 });
}

// Section headings inside the panels and the answer sheet.
export const HEADING = "text-[1.02rem] leading-snug font-bold text-ink";

// The yellow highlighter swipe for a figure that answers the question.
export const MARKER = "marker font-bold";

// An evidenced figure in the answer's sentence: bold at rest; the highlighter
// swipes in on hover or focus, as it does under a citation.
export const FIGURE =
  "relative isolate font-bold whitespace-nowrap before:absolute before:inset-y-0 before:-inset-x-[0.16em] before:-z-10 before:origin-left before:scale-x-0 before:rounded-[2px] before:bg-hl before:transition-transform before:duration-300 before:ease-out hover:text-hl-ink hover:before:scale-x-100 focus-visible:text-hl-ink focus-visible:before:scale-x-100";
