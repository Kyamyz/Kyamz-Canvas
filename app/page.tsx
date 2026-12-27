"use client";
import Link from "next/link";
import { ArrowUpRight, Sparkles, WandSparkles, Grid2X2, BookOpen, MessageCircle, Image, Type, Palette, Shapes, Layers3 } from "lucide-react";

function BottomNav({active}:{active:string}) {
  return <nav className="kc-bottom-nav" aria-label="Main navigation">
    <Link className={active==="home"?"selected":""} href="/"><WandSparkles/><span>Home</span></Link>
    <Link className={active==="menu"?"selected":""} href="/canvas"><Grid2X2/><span>Menu</span></Link>
    <Link className={active==="about"?"selected":""} href="/about"><BookOpen/><span>About</span></Link>
  </nav>;
}
const previews=[{name:"IQC Maker",desc:"Create chat mockups and export them as PNG.",icon:MessageCircle,href:"/canvas/iqc",ready:true},{name:"Image Canvas",desc:"A simple space for visual editing.",icon:Image},{name:"Typography",desc:"Build clean text compositions.",icon:Type},{name:"Color Studio",desc:"Explore palettes and color combinations.",icon:Palette},{name:"Shape Builder",desc:"Create and arrange simple shapes.",icon:Shapes},{name:"Layer Studio",desc:"Organize creative elements in layers.",icon:Layers3}];
export default function Home(){
 return <main className="kc-site">
  <header className="kc-header"><Link href="/" className="kc-logo"><span className="kc-logo-icon"><WandSparkles size={18}/></span><span>Kyamz <b>Canvas</b><small>CREATIVE TOOLKIT</small></span></Link><Link href="/canvas" className="kc-header-link">Explore tools <ArrowUpRight size={15}/></Link></header>
  <section className="kc-hero">
   <div className="kc-hero-copy"><span className="kc-eyebrow"><i/> YOUR CREATIVE SPACE</span><h1>Create freely.<br/><em>Make it yours.</em></h1><p>A simple collection of creative tools, made to help you turn little ideas into something worth sharing.</p><Link href="/canvas" className="kc-primary">Explore canvas <ArrowUpRight size={17}/></Link></div>
   <div className="kc-hero-visual" aria-label="Kyamz Canvas workspace preview"><div className="kc-preview-top"><span/><span/><span/><small>KYAMZ / CANVAS</small></div><div className="kc-preview-body"><div className="kc-preview-main"><Sparkles size={22}/><strong>IDEAS<br/>TAKE<br/><i>SHAPE.</i></strong><small>MAKE SOMETHING TODAY</small></div><div className="kc-preview-side"><div><MessageCircle/><b>Chat mockup</b><small>IQC Maker</small></div><div><Palette/><b>Color & style</b><small>Creative tools</small></div></div></div><div className="kc-preview-bottom">A LITTLE SPACE FOR BIG IDEAS <span>✳</span></div></div>
   <div className="kc-hero-note"><span>01</span><i/> A workspace that grows with you</div>
  </section>
  <section className="kc-featured"><div><span className="kc-eyebrow">START CREATING</span><h2>One place. <em>Many tools.</em></h2><p>Everything you need, without the clutter.</p></div><Link href="/canvas" className="kc-text-link">View all tools <ArrowUpRight size={15}/></Link>
   <div className="kc-feature-grid">{previews.slice(0,3).map((t,i)=>{const I=t.icon;return <Link href={t.ready?t.href:"/canvas"} className="kc-feature-card" key={t.name}><span className="kc-feature-icon"><I size={19}/></span><small>0{i+1} / TOOL</small><h3>{t.name}</h3><p>{t.desc}</p><span className="kc-card-arrow"><ArrowUpRight size={16}/></span></Link>})}</div>
  </section>
  <footer className="kc-footer"><span>KYAMZ CANVAS <b>✳</b></span><span>MADE FOR CREATIVITY</span></footer>
  <BottomNav active="home"/>
 </main>
}
