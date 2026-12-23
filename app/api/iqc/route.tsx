import { ImageResponse } from "next/og";

export const runtime = "edge";
export const dynamic = "force-dynamic";

const reactions = ["👍", "❤️", "😂", "😮", "😢", "🙏"];

function unauthorized(request: Request) {
  const expected = process.env.IQC_API_KEY;
  if (!expected) return false;
  return request.headers.get("authorization") !== `Bearer ${expected}`;
}

const menuItems: [string, string, boolean][] = [\n  ["Membalas", "↶", false],\n  ["Teruskan", "↪", false],\n  ["Salin", "▢", false],\n  ["Beri Bintang", "☆", false],\n  ["Hapus", "♜", true]\n];\n\nfunction renderImage(text: string, time: string) {
  return new ImageResponse(
    (
      <div style={{
        width: "864px", height: "1536px", display: "flex", position: "relative",
        overflow: "hidden", color: "#f4f4f4", fontFamily: "Arial, sans-serif",
        background: "radial-gradient(ellipse 82% 23% at 27% 11%, rgba(91,96,89,.48), transparent 75%), radial-gradient(ellipse 73% 17% at 34% 43%, rgba(77,81,75,.4), transparent 80%), linear-gradient(90deg,#171a18 0%,#111413 56%,#050606 100%)"
      }}>
        <div style={{
          position: "absolute", left: 38, top: 715, width: 716, height: 142,
          borderRadius: 100, background: "#282d2a", display: "flex",
          alignItems: "center", justifyContent: "space-evenly", padding: "0 12px"
        }}>
          {reactions.map((emoji) => <span key={emoji} style={{ fontSize: 58 }}>{emoji}</span>)}
          <div style={{
            width: 112, height: 112, borderRadius: 60, background: "#1d2220",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 70, color: "#c8cfcb"
          }}>＋</div>
        </div>
        <div style={{
          position: "absolute", left: 37, top: 879, width: 602, minHeight: 118,
          borderRadius: "27px 27px 27px 5px", background: "#202522",
          padding: "18px 20px 12px", display: "flex", flexDirection: "column",
          justifyContent: "space-between"
        }}>
          <div style={{ fontSize: 38, lineHeight: 1.4, whiteSpace: "pre-wrap", overflowWrap: "break-word" }}>{text}</div>
          <div style={{ display: "flex", justifyContent: "flex-end", color: "#9ba19d", fontSize: 24, marginTop: 6 }}>{time}</div>
        </div>
        <div style={{
          position: "absolute", left: 37, top: 1023, width: 602, height: 510,
          borderRadius: 34, background: "#222624", overflow: "hidden",
          display: "flex", flexDirection: "column"
        }}>
          {menuItems.map(([label, icon, danger], index) => (
            <div key={label as string} style={{
              height: 102, minHeight: 102, display: "flex", alignItems: "center",
              justifyContent: "space-between", padding: "0 47px 0 39px",
              borderBottom: index === 4 ? "none" : "2px solid #3b403d",
              color: danger ? "#d77987" : "#f4f4f4", fontSize: 39
            }}>
              <span>{label}</span><span style={{ fontSize: 52, lineHeight: 1 }}>{icon}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { width: 864, height: 1536 }
  );
}

export async function GET(request: Request) {
  if (unauthorized(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const url = new URL(request.url);
  const text = (url.searchParams.get("text") || "tahu dan tempe is good, tahu diri is better").slice(0, 500);
  const timeParam = url.searchParams.get("time") || "09:02";
  const time = /^([01]\d|2[0-3]):[0-5]\d$/.test(timeParam) ? timeParam : "09:02";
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
