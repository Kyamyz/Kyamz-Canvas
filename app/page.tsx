"use client";

import { useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import {
  ArrowDown, Check, ChevronDown, Copy, Download, Forward,
  Ellipsis, ImagePlus, MessageCircle, MoreHorizontal, Plus, Reply, RotateCcw,
  Send, Settings2, Star, Trash2, X
} from "lucide-react";

type ChatMessage = { id: number; text: string; time: string; side: "left" | "right" };

const reactions = ["👍", "❤️", "😂", "😮", "😢", "🙏"];
const emojiAssets: Record<string, string> = {
  "👍": "/assets/2aa2676bfca71547262dc2454bba1f5f.jpg",
  "😂": "/assets/47068227c09686101b2eb59859191da5.jpg",
  "😮": "/assets/a7bb454e8734ba10c9688ba4bbd55467.jpg",
  "❤️": "/assets/c3857a5ab48f354eb977e3881cb177ff.jpg",
  "🙏": "/assets/f06285580eee12fb04c485ccaaa75146.jpg",
  "😢": "/assets/f233fb3e3868709f06800ad50cc71d21.jpg"
};
function EmojiArtwork({ emoji, className = "" }: { emoji: string; className?: string }) {
  return <img className={`emoji-artwork ${className}`} src={emojiAssets[emoji] || ""} alt={emoji} draggable={false} />;
}
function IconButton({ children, onClick, label }: { children: React.ReactNode; onClick?: () => void; label: string }) {
  return <button className="icon-button" onClick={onClick} aria-label={label} title={label}>{children}</button>;
}

export default function Home() {
  const [contact, setContact] = useState("Alex");
  const [status, setStatus] = useState("online");
  const [text, setText] = useState("tahu dan tempe is good, tahu diri is better");
  const [time, setTime] = useState("09:02");
  const [showReactions, setShowReactions] = useState(true);
  const [showMenu, setShowMenu] = useState(true);
  const [selectedReaction, setSelectedReaction] = useState("");
  const [wallpaper, setWallpaper] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [activeTab, setActiveTab] = useState<"message" | "style">("message");
  const [exporting, setExporting] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const allMessages = useMemo(() => [
    { id: 1, text, time, side: "left" as const },
    ...messages
  ], [text, time, messages]);

  const addMessage = () => {
    setMessages((items) => [...items, { id: Date.now(), text: "Tulis pesan baru di sini...", time: "09:03", side: "left" }]);
  };

  const updateExtra = (id: number, patch: Partial<ChatMessage>) => {
    setMessages((items) => items.map((item) => item.id === id ? { ...item, ...patch } : item));
  };

  const exportImage = async () => {
    if (!previewRef.current || exporting) return;
    setExporting(true);
    try {
      const dataUrl = await toPng(previewRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#111312"
      });
      const link = document.createElement("a");
      link.download = "iqc-maker-chat.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Export failed", error);
      alert("Export PNG gagal. Coba refresh halaman, lalu export kembali.");
    } finally {
      setExporting(false);
    }
  };

  const chooseWallpaper = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => setWallpaper(String(reader.result));
    reader.readAsDataURL(file);
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="IQC Maker home">
          <span className="brand-mark"><MessageCircle size={19} strokeWidth={2.5} /></span>
          <span>iqc<span className="brand-light">maker</span><small>CHAT MOCKUP STUDIO</small></span>
        </a>
        <div className="topbar-right">
          <span className="saved-state"><span className="live-dot" /> All changes saved</span>
          <button className="export-button" onClick={exportImage} disabled={exporting}>
            <Download size={16} /> {exporting ? "Exporting..." : "Export PNG"}
          </button>
        </div>
      </header>

      <section className="workspace">
        <aside className="editor-panel">
          <div className="panel-heading">
            <div><span className="eyebrow">WORKSPACE</span><h1>Make it yours.</h1><p>Build a chat mockup, down to every detail.</p></div>
            <span className="version-pill">BETA</span>
          </div>

          <div className="tab-switch">
            <button className={activeTab === "message" ? "active" : ""} onClick={() => setActiveTab("message")}><MessageCircle size={15} /> Content</button>
            <button className={activeTab === "style" ? "active" : ""} onClick={() => setActiveTab("style")}><Settings2 size={15} /> Appearance</button>
          </div>

          {activeTab === "message" ? (
            <div className="form-content">
              <div className="section-label"><span>CONTACT DETAILS</span><i /></div>
              <label className="field-label">Contact name</label>
              <input className="text-input" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Contact name" />
              <label className="field-label">Contact status</label>
              <input className="text-input" value={status} onChange={(e) => setStatus(e.target.value)} placeholder="online" />

              <div className="section-label section-spaced"><span>CHAT MESSAGE</span><i /></div>
              <label className="field-label">Message text</label>
              <textarea className="text-input message-input" value={text} onChange={(e) => setText(e.target.value)} rows={3} />
              <div className="two-fields">
                <div><label className="field-label">Timestamp</label><input className="text-input time-input" type="time" step="60" value={time} onChange={(e) => setTime(e.target.value)} /></div>
                <div><label className="field-label">Bubble type</label><div className="select-wrap"><select className="text-input" value="received" disabled><option value="received">Received</option></select><ChevronDown size={15} /></div></div>
              </div>
              <button className="add-message" onClick={addMessage}><Plus size={16} /> Add another message</button>

              {messages.map((item, index) => (
                <div className="extra-message" key={item.id}>
                  <div className="extra-title"><span>MESSAGE {index + 2}</span><button onClick={() => setMessages((items) => items.filter((m) => m.id !== item.id))}><Trash2 size={14} /></button></div>
                  <textarea className="text-input message-input" rows={2} value={item.text} onChange={(e) => updateExtra(item.id, { text: e.target.value })} />
                  <div className="two-fields">
                    <input className="text-input" value={item.time} onChange={(e) => updateExtra(item.id, { time: e.target.value })} />
                    <select className="text-input" value={item.side} onChange={(e) => updateExtra(item.id, { side: e.target.value as "left" | "right" })}><option value="left">Received</option><option value="right">Sent</option></select>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="form-content">
              <div className="section-label"><span>CHAT DETAILS</span><i /></div>
              <label className="field-label">Wallpaper image</label>
              <button className="upload-box" onClick={() => fileRef.current?.click()}><ImagePlus size={20} /><span>{wallpaper ? "Change wallpaper" : "Upload your wallpaper"}</span><small>PNG, JPG or WEBP</small></button>
              <input ref={fileRef} type="file" accept="image/*" hidden onChange={chooseWallpaper} />
              {wallpaper && <button className="clear-wallpaper" onClick={() => setWallpaper("")}>Remove wallpaper</button>}
              <div className="section-label section-spaced"><span>VISIBLE ELEMENTS</span><i /></div>
              <label className="toggle-row"><span><b>Reaction bar</b><small>Show emoji reactions above the message</small></span><input type="checkbox" checked={showReactions} onChange={(e) => setShowReactions(e.target.checked)} /></label>
              <label className="toggle-row"><span><b>Message context menu</b><small>Reply, forward, copy and more</small></span><input type="checkbox" checked={showMenu} onChange={(e) => setShowMenu(e.target.checked)} /></label>
              <div className="section-label section-spaced"><span>REACTION PICKER</span><i /></div>
              <div className="reaction-picker">{reactions.map((emoji) => <button key={emoji} className={selectedReaction === emoji ? "chosen" : ""} onClick={() => setSelectedReaction(selectedReaction === emoji ? "" : emoji)} aria-label={emoji}><EmojiArtwork emoji={emoji} /></button>)}</div>
              <p className="helper-note">Select an emoji to display it as the active reaction.</p>
            </div>
          )}

          <div className="panel-footer"><span><span className="footer-spark">✦</span> Made for your creativity</span><button onClick={() => { setText("tahu dan tempe is good, tahu diri is better"); setTime("09:02"); setMessages([]); setSelectedReaction(""); }}><RotateCcw size={13} /> Reset</button></div>
        </aside>

        <section className="preview-area">
          <div className="preview-heading"><div><span className="eyebrow">LIVE CANVAS</span><h2>Preview</h2></div><span className="preview-size">864 × 1536 <span>•</span> PNG</span></div>
          <div className="preview-stage">
            <div className="phone-frame" ref={previewRef}>
              <div className="chat-wallpaper" style={wallpaper ? { backgroundImage: `linear-gradient(rgba(0,0,0,.42),rgba(0,0,0,.42)),url("${wallpaper}")` } : undefined}>
                <svg className="emoji-filter-defs" aria-hidden="true" focusable="false">
                  <defs><filter id="emoji-white-key" colorInterpolationFilters="sRGB">
                    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -0.00392 -0.00392 -0.00392 0 2.99" />
                  </filter></defs>
                </svg>
                <div className="wallpaper-glow glow-one" /><div className="wallpaper-glow glow-two" /><div className="wallpaper-glow glow-three" />
                {showReactions && (
                  <div className="reaction-tray">
                    {reactions.map((emoji) => <button key={emoji} onClick={() => setSelectedReaction(emoji)} aria-label={emoji}><EmojiArtwork emoji={emoji} /></button>)}
                    <button className="reaction-plus" onClick={() => setSelectedReaction(selectedReaction ? "" : "✨")}><Plus size={27} /></button>
                  </div>
                )}
                <div className="chat-content">
                  {allMessages.map((item) => (
                    <div className={`message-row ${item.side === "right" ? "sent-row" : ""}`} key={item.id}>
                      <div className={`message-bubble ${item.side === "right" ? "sent-bubble" : ""}`}>
                        <span>{item.text}</span><small>{item.time}{item.side === "right" && <Check size={12} />}</small>
                      </div>
                    </div>
                  ))}
                </div>
                {selectedReaction && <div className="active-reaction">{selectedReaction}</div>}
                {showMenu && (
                  <div className="context-menu">
                    <div className="menu-item"><span>Membalas</span><Reply size={25} /></div>
                    <div className="menu-item"><span>Teruskan</span><Forward size={25} /></div>
                    <div className="menu-item"><span>Salin</span><Copy size={24} /></div>
                    <div className="menu-item"><span>Beri Bintang</span><Star size={25} /></div>
                    <div className="menu-item delete-item"><span>Hapus</span><Trash2 size={24} /></div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="preview-bottom"><span><span className="live-dot" /> Live preview</span><span>Changes appear instantly</span></div>
        </section>
      </section>
      <footer className="site-footer"><span>IQC MAKER <span className="footer-separator">/</span> CHAT MOCKUP STUDIO</span><span>Crafted with precision <span className="footer-spark">✦</span></span></footer>
    </main>
  );
}
