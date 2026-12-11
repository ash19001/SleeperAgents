import { ImageResponse } from "next/og";

// The preview shown when the link is shared (Open Graph; Twitter falls back
// to it): the letterhead with the mark, then one question and its answer with
// the change highlighted, as on the page. The figures are the preview
// household's January gas answer.
export const alt = "Why My Bill: why did my gas bill go up in January? Up £19.77: seven more days on the bill and colder weather.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAVY = "#13224a";
const YELLOW = "#ffde3b";
const QUESTION = "Why did my gas bill go up in January?";
const FIGURE = "£19.77";
const REST = "seven more days on the bill and colder weather. Every number opens the query behind it.";

// Libre Franklin, subset to the letters drawn here. Without the network the
// image falls back to the renderer's own font rather than failing the build.
async function franklin(weight: 400 | 800, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@${weight}&text=${encodeURIComponent(text)}`).then((r) => r.text());
    const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return src ? await fetch(src).then((r) => r.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

export default async function Image() {
  const [bold, regular] = await Promise.all([franklin(800, `Why My Bill${QUESTION}${FIGURE}`), franklin(400, `Up: ${REST}`)]);
  const fonts = [
    ...(bold ? [{ name: "Libre Franklin", data: bold, weight: 800 as const, style: "normal" as const }] : []),
    ...(regular ? [{ name: "Libre Franklin", data: regular, weight: 400 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ffffff", color: "#0b1530", fontFamily: "Libre Franklin" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, background: NAVY, borderBottom: `14px solid ${YELLOW}`, color: "#ffffff", padding: "26px 56px", fontSize: 46, fontWeight: 800, letterSpacing: -0.7 }}>
          {/* The mark, as in TopBar: a bill with one line highlighted. */}
          <svg width="82" height="82" viewBox="0 0 32 32">
            <rect x="8" y="5" width="16" height="22" rx="2" fill="#fff" />
            <rect x="11" y="9" width="10" height="2" rx="1" fill={NAVY} />
            <rect x="9.5" y="14" width="13" height="5" rx="1" fill={YELLOW} />
            <rect x="11" y="15.5" width="8" height="2" rx="1" fill={NAVY} />
            <rect x="11" y="22" width="6" height="2" rx="1" fill={NAVY} />
          </svg>
          Why My Bill
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 30, padding: "0 64px" }}>
          <div style={{ fontSize: 74, fontWeight: 800, lineHeight: 1.12, letterSpacing: -1.1 }}>{QUESTION}</div>
          {/* One flex item per word, so the sentence wraps like text around the highlighted figure. */}
          <div style={{ display: "flex", flexWrap: "wrap", columnGap: 11, fontSize: 42, lineHeight: 1.4, color: "#3c4760" }}>
            <span>Up</span>
            <span style={{ display: "flex" }}>
              <span style={{ background: YELLOW, color: NAVY, fontWeight: 800, padding: "0 7px", borderRadius: 3 }}>{FIGURE}</span>:
            </span>
            {REST.split(" ").map((word, i) => (
              <span key={i}>{word}</span>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
