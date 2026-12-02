import { ImageResponse } from "next/og";
import { getContent, isLocale, locales } from "@/content";

export const alt = "Társis Barreto — Software Engineer Full Stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const NODES: [number, number][] = [
  [860, 150],
  [1040, 260],
  [930, 420],
  [1100, 520],
  [760, 330],
  [1010, 90],
];
const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [0, 4],
  [4, 2],
  [0, 5],
  [5, 1],
];

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const c = getContent(isLocale(lang) ? lang : "pt");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          background: "radial-gradient(circle at 80% 20%, #1b2f7a 0%, #0b1224 45%, #070b18 100%)",
          color: "#e6ecf7",
          position: "relative",
        }}
      >
        <svg width="1200" height="630" style={{ position: "absolute", inset: 0 }}>
          {EDGES.map(([a, b], i) => (
            <line
              key={i}
              x1={NODES[a][0]}
              y1={NODES[a][1]}
              x2={NODES[b][0]}
              y2={NODES[b][1]}
              stroke="#0ea5a4"
              strokeOpacity="0.55"
              strokeWidth="2"
            />
          ))}
          {NODES.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 2 ? 14 : 9} fill={i === 2 ? "#b9f24a" : "#2f5bff"} />
          ))}
        </svg>
        <div style={{ display: "flex", fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
          {c.profile.name}
        </div>
        <div style={{ display: "flex", fontSize: 34, marginTop: 20, color: "#94a3bf", maxWidth: 820 }}>
          {c.profile.title}
        </div>
        <div style={{ display: "flex", fontSize: 28, marginTop: 28, color: "#b9f24a" }}>{c.profile.tagline}</div>
      </div>
    ),
    size,
  );
}
