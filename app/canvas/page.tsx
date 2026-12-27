"use client";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageCircle, Image, Type, Palette, Shapes, Layers3, WandSparkles, Grid2X2, BookOpen } from "lucide-react";
const items=[
 {name:"IQC Maker",icon:MessageCircle,href:"/canvas/iqc",status:"Available",ready:true},
 {name:"Image Canvas",icon:Image,status:"Soon"},
 {name:"Typography",icon:Type,status:"Soon"},
 {name:"Color Studio",icon:Palette,status:"Soon"},
 {name:"Shape Builder",icon:Shapes,status:"Soon"},
 {name:"Layer Studio",icon:Layers3,status:"Soon"}
];
export default function CanvasMenu(){return <main className="kc-site kc-inner"><header className="kc-header"><Link href="/" className="kc-logo"><span className="kc-logo-icon"><WandSparkles size={18}/></span><span>Kyamz <b>Canvas</b><small>CREATIVE TOOLKIT</small></span></Link><Link href="/" className="kc-header-link"><ArrowLeft size={15}/> Home</Link></header><section className="kc-inner-heading kc-menu-heading"><span className="kc-eyebrow">THE TOOLBOX</span><h1>Choose your <em>canvas.</em></h1><p>Pilih tool untuk mulai membuat sesuatu yang baru.</p><div className="kc-menu-meta"><span><i/> {items.filter(x=>x.ready).length} TOOL AVAILABLE</span><span>{items.length.toString().padStart(2,"0")} CANVASES</span></div></section><section className="kc-menu-grid">{items.map((t,i)=>{const I=t.icon;const content=<><span className="kc-mini-icon"><I size={19}/></span><span className="kc-mini-name">{t.name}</span><span className={t.ready?"kc-mini-status live":"kc-mini-status"}>{t.ready?"Open":"Soon"}</span></>;return t.ready?<Link href={t.href!} className="kc-mini-card" key={t.name}>{content}<ArrowUpRight className="kc-mini-arrow" size={14}/></Link>:<div className="kc-mini-card disabled" key={t.name}>{content}</div>})}</section><footer className="kc-footer"><span>KYAMZ CANVAS <b>✳</b></span><span>TOOLS DIRECTORY</span></footer><nav className="kc-bottom-nav"><Link href="/"><WandSparkles/><span>Home</span></Link><Link className="selected" href="/canvas"><Grid2X2/><span>Menu</span></Link><Link href="/about"><BookOpen/><span>About</span></Link></nav></main>}
