"use client";

import Link from "next/link";
import { ArrowUpRight, WandSparkles, MessageCircle, Image, Type, Layers3, Sparkles, Shapes, Clock3, Palette } from "lucide-react";

const tools = [
  { title: "IQC Maker", description: "Buat mockup percakapan bergaya chat dengan kontrol detail dan ekspor PNG.", href: "/canvas/iqc", icon: MessageCircle, tag: "Available", active: true },
  { title: "Image Canvas", description: "Ruang kerja untuk membuat dan menyusun visual.", href: "#tools", icon: Image, tag: "Coming soon" },
  { title: "Typography", description: "Eksplorasi tipografi, layout teks, dan komposisi.", href: "#tools", icon: Type, tag: "Coming soon" },
  { title: "Layer Studio", description: "Kelola elemen desain dalam satu kanvas.", href: "#tools", icon: Layers3, tag: "Coming soon" },
  { title: "Shape Builder", description: "Bentuk, susun, dan kreasikan elemen grafis.", href: "#tools", icon: Shapes, tag: "Coming soon" },
  { title: "Color Lab", description: "Temukan kombinasi warna untuk karya berikutnya.", href: "#tools", icon: Palette, tag: "Coming soon" }
];

export default function Home() {
  return (
    <main className="canvas-home">
      <header className="canvas-nav">
        <Link href="/" className="canvas-brand"><span className="canvas-brand-icon"><WandSparkles size={19}/></span><span>canvas<span>all</span><small>CREATIVE WORKSPACE</small></span></Link>
        <nav><a href="#tools">Explore tools</a><a href="#about">About</a></nav>
        <a className="nav-cta" href="#tools">Open workspace <ArrowUpRight size={15}/></a>
      </header>

      <section className="canvas-hero">
        <div className="hero-orb orb-a"/><div className="hero-orb orb-b"/>
        <div className="hero-copy">
          <div className="hero-kicker"><span className="kicker-dot"/> ONE SPACE. MANY POSSIBILITIES.</div>
          <h1>Your ideas,<br/><em>in one canvas.</em></h1>
          <p>Ruang kreatif serbaguna untuk membuat, mengedit, dan menyusun berbagai karya visual. Semua tools dalam satu tempat yang rapi.</p>
          <div className="hero-actions"><a href="#tools" className="primary-cta">Explore canvas <ArrowUpRight size={17}/></a><span><Sparkles size={15}/> Simple tools, limitless ideas</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-window">
            <div className="art-window-top"><span/><span/><span/><b>CANVAS / WORKSPACE</b></div>
            <div className="art-grid"><div className="art-tile tile-main"><WandSparkles size={27}/><b>CREATE<br/>SOMETHING<br/><i>GREAT.</i></b><small>YOUR NEXT IDEA STARTS HERE</small></div><div className="art-tile tile-pink"><Sparkles size={24}/></div><div className="art-tile tile-line"><span/><span/><span/></div><div className="art-tile tile-green"><Layers3 size={25}/><b>Layers<br/>of ideas.</b></div></div>
            <div className="art-window-foot"><span>∞ CREATIVE SPACE</span><span>READY TO CREATE ↗</span></div>
          </div>
          <div className="floating-chip chip-one"><MessageCircle size={15}/> IQC Maker</div><div className="floating-chip chip-two"><Sparkles size={15}/> Made for ideas</div>
        </div>
        <div className="hero-index">01 <span/> 06</div>
      </section>

      <section className="tools-section" id="tools">
        <div className="section-top"><div><span className="section-eyebrow">THE TOOLBOX</span><h2>Find your <em>creative flow.</em></h2><p>Pilih tool yang kamu butuhkan. Workspace baru akan hadir bertahap.</p></div><div className="tool-count">01 <span>/</span> 06 TOOLS</div></div>
        <div className="tools-grid">{tools.map((tool,index)=>{const Icon=tool.icon;return <article className={`tool-card ${tool.active?"tool-active":"tool-soon"}`} key={tool.title}><div className="tool-card-head"><span className="tool-icon"><Icon size={20}/></span><span className={`tool-status ${tool.active?"status-live":""}`}>{tool.active&&<i/>}{tool.tag}</span></div><div className="tool-card-body"><span className="tool-number">0{index+1} / CANVAS TOOL</span><h3>{tool.title}</h3><p>{tool.description}</p></div>{tool.active?<Link href={tool.href} className="tool-link">Open tool <ArrowUpRight size={16}/></Link>:<div className="tool-link tool-disabled">Coming soon <Clock3 size={15}/></div>}</article>})}</div>
      </section>

      <section className="canvas-about" id="about"><div className="about-mark"><WandSparkles size={22}/></div><div><span className="section-eyebrow">A LITTLE ABOUT CANVAS ALL</span><h2>Less friction.<br/><em>More creation.</em></h2></div><p>Canvas All dirancang sebagai rumah untuk berbagai alat kreatif. Mulai dari tool sederhana seperti IQC Maker, lalu berkembang menjadi workspace dengan banyak kemungkinan.</p></section>
      <footer className="canvas-footer"><span>CANVAS ALL <b>✳</b></span><span>BUILT FOR CREATIVITY · 2026</span></footer>
    </main>
  );
}
