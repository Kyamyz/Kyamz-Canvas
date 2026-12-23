import { createElement as h, type CSSProperties } from "react";
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const dynamic = "force-dynamic";

const reactions = ["👍", "❤️", "😂", "😮", "😢", "🙏"];
const emojiAsset = (emoji: string) => {
  const code = Array.from(emoji)
    .map((char) => char.codePointAt(0)?.toString(16))
    .filter((part) => part && part !== "fe0f")
    .join("-");
  return `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/${code}.svg`;
}
const menuItems: [string, string, boolean][] = [
  ["Membalas", "↶", false],
  ["Teruskan", "↪", false],
  ["Salin", "▢", false],
  ["Beri Bintang", "☆", false],
  ["Hapus", "♜", true]
];

function unauthorized(request: Request) {
  const expected = process.env.IQC_API_KEY;
  if (!expected) return false;
  return request.headers.get("authorization") !== `Bearer ${expected}`;
}

function renderImage(text: string, time: string) {
  const rootStyle: CSSProperties = {
    width: "864px", height: "1536px", display: "flex", position: "relative",
    overflow: "hidden", color: "#f4f4f4", fontFamily: "Arial, sans-serif",
    background: "radial-gradient(ellipse 82% 23% at 27% 11%, rgba(91,96,89,.48), transparent 75%), radial-gradient(ellipse 73% 17% at 34% 43%, rgba(77,81,75,.4), transparent 80%), linear-gradient(90deg,#171a18 0%,#111413 56%,#050606 100%)"
  };
  const reactionStyle: CSSProperties = {
    position: "absolute", left: 38, top: 715, width: 716, height: 142,
    borderRadius: 100, background: "#282d2a", display: "flex",
    alignItems: "center", justifyContent: "space-evenly", padding: "0 12px"
  };
  const bubbleStyle: CSSProperties = {
    position: "absolute", left: 37, top: 879, width: 602, minHeight: 118,
    borderRadius: "27px 27px 27px 5px", background: "#202522",
    padding: "18px 20px 12px", display: "flex", flexDirection: "column",
    justifyContent: "space-between"
  };
  const menuStyle: CSSProperties = {
    position: "absolute", left: 37, top: 1023, width: 602, height: 510,
    borderRadius: 34, background: "#222624", overflow: "hidden",
    display: "flex", flexDirection: "column"
  };
  return new ImageResponse(
    h("div", { style: rootStyle },
      h("div", { style: reactionStyle },
        ...reactions.map((emoji) => h("img", { key: emoji, src: emojiAsset(emoji), width: 58, height: 58, style: { width: 58, height: 58, objectFit: "contain" } })),
        h("div", { style: {
          width: 112, height: 112, borderRadius: 60, background: "#1d2220",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 70, color: "#c8cfcb"
        } }, "＋")
      ),
      h("div", { style: bubbleStyle },
        h("div", { style: { fontSize: 36, lineHeight: 1.38, whiteSpace: "pre-wrap", overflowWrap: "break-word" } }, text),
        h("div", { style: { display: "flex", justifyContent: "flex-end", color: "#9ba19d", fontSize: 24, marginTop: 5 } }, time)
      ),
      h("div", { style: menuStyle },
        ...menuItems.map(([label, icon, danger], index) => h("div", {
          key: label,
          style: {
            height: 102, minHeight: 102, display: "flex", alignItems: "center",
            justifyContent: "space-between", padding: "0 47px 0 39px",
            borderBottom: index === 4 ? "none" : "2px solid #3b403d",
            color: danger ? "#d77987" : "#f4f4f4", fontSize: 39
          }
        }, h("span", {}, label), h("span", { style: { fontSize: 52, lineHeight: 1 } }, icon)))
      )
    ),
    { width: 864, height: 1536 }
  );
}

export async function GET(request: Request) {
  if (unauthorized(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const url = new URL(request.url);
  const text = (url.searchParams.get("text") || "tahu dan tempe is good, tahu diri is better").slice(0, 500);
  const requestedTime = url.searchParams.get("time") || "09:02";
  const time = /^([01]\d|2[0-3]):[0-5]\d$/.test(requestedTime) ? requestedTime : "09:02";
  return renderImage(text, time);
}

export async function POST(request: Request) {
  if (unauthorized(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  let body: { text?: string; time?: string };
  try { body = await request.json(); }
  catch { return Response.json({ error: "Body must be valid JSON" }, { status: 400 }); }
  const text = String(body.text || "tahu dan tempe is good, tahu diri is better").slice(0, 500);
  const requestedTime = String(body.time || "09:02");
  const time = /^([01]\d|2[0-3]):[0-5]\d$/.test(requestedTime) ? requestedTime : "09:02";
  return renderImage(text, time);
}
