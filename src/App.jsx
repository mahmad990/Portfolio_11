import { useState, useEffect, useRef } from 'react'
import { ArrowUpRight, ChevronRight, ExternalLink, X, Menu } from 'lucide-react'
import './index.css'

/* ══════════════════════════════════════════
   SVG ICON LIBRARY — all modern & sharp
══════════════════════════════════════════ */
const I = {
  html:<svg viewBox="0 0 32 32" className="w-5 h-5"><path d="M5 3l2 22 9 3 9-3 2-22z" fill="#e44d26"/><path d="M16 26.5l7.3-2L25 6H16z" fill="#f16529"/><path d="M16 14h3.8l.3-3H16V8h7.5l-.8 9H16zm.1 5l-.1 1 3.5 1 .2-2.5H16z" fill="#fff"/><path d="M16 14v3h-3.3l-.2-3H16zm0 5h-3l.3 3.5 2.7.7z" fill="#ebebeb"/></svg>,
  css:<svg viewBox="0 0 32 32" className="w-5 h-5"><path d="M5 3l2 22 9 3 9-3 2-22z" fill="#264de4"/><path d="M16 26.5l7.3-2L25 6H16z" fill="#2965f1"/><path d="M16 14h4l.3-3H16V8h7.5l-.7 8H16zm0 5.5v-3h-3.3l-.2-2.5H16v-3h-7l.8 8.5 6.2 1.7z" fill="#ebebeb"/><path d="M16 14v3h3.5l-.4 4-3.1.8V25l5.7-1.6.8-9.4z" fill="#fff"/></svg>,
  js:<svg viewBox="0 0 32 32" className="w-5 h-5"><rect width="32" height="32" rx="4" fill="#f7df1e"/><path d="M9 24l2-1.2c.4.7.8 1.2 1.7 1.2.8 0 1.3-.4 1.3-1.8V13h2.5v9.3c0 2.9-1.7 4.2-4.2 4.2-2.2 0-3.6-1.1-4.3-2.5zm9.5-.3l2-1.2c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.9-1.6l-.6-.3c-1.9-.8-3.2-1.8-3.2-3.9 0-1.9 1.5-3.4 3.8-3.4 1.6 0 2.8.6 3.6 2.1l-1.9 1.3c-.4-.8-1-1.1-1.7-1.1-.8 0-1.3.4-1.3 1 0 .7.4 1 1.6 1.5l.6.3c2.2 1 3.5 2 3.5 4.1 0 2.3-1.8 3.7-4.3 3.7-2.4 0-4-1.2-4.8-2.8z" fill="#323330"/></svg>,
  react:<svg viewBox="0 0 32 32" className="w-5 h-5"><circle cx="16" cy="16" r="3" fill="#61dafb"/><ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61dafb" strokeWidth="1.5" fill="none"/><ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61dafb" strokeWidth="1.5" fill="none" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61dafb" strokeWidth="1.5" fill="none" transform="rotate(120 16 16)"/></svg>,
  tailwind:<svg viewBox="0 0 32 32" className="w-5 h-5"><path d="M16 7c-3.6 0-5.9 1.8-6.6 5.5 1.3-1.8 2.8-2.5 4.5-2 1 .24 1.7 1 2.4 1.7C17.5 13.5 18.9 15 21.3 15c3.6 0 5.9-1.8 6.6-5.5-1.3 1.8-2.8 2.5-4.5 2-1-.24-1.7-1-2.4-1.7C19.8 8.5 18.4 7 16 7zm-6.6 8C5.8 15 3.5 16.8 2.8 20.5c1.3-1.8 2.8-2.5 4.5-2 1 .24 1.7 1 2.4 1.7 1.2 1.3 2.6 2.8 5 2.8 3.6 0 5.9-1.8 6.6-5.5-1.3 1.8-2.8 2.5-4.5 2-1-.24-1.7-1-2.4-1.7C13.2 16.5 11.8 15 9.4 15z" fill="#38bdf8"/></svg>,
  bootstrap:<svg viewBox="0 0 32 32" className="w-5 h-5"><rect x="2" y="2" width="28" height="28" rx="7" fill="#7952b3"/><path d="M9 8h8a5 5 0 013.8 8.2A5 5 0 0118 25H9V8zm4 4v4h3.5a2 2 0 000-4H13zm0 7v4H18a2 2 0 000-4h-5z" fill="white"/></svg>,
  nextjs:<svg viewBox="0 0 32 32" className="w-5 h-5"><circle cx="16" cy="16" r="14" fill="#000"/><path d="M10 22V10l14 16h-3L10 12v10z" fill="white"/><path d="M20 10h3v8" stroke="white" strokeWidth="2" fill="none"/></svg>,
  ts:<svg viewBox="0 0 32 32" className="w-5 h-5"><rect width="32" height="32" rx="4" fill="#3178c6"/><path d="M18 18v8h-3v-8h-4v-3h11v3h-4zm6 6c.5.9 1.3 1.4 2.4 1.4.9 0 1.4-.4 1.4-.9 0-.7-.5-1-1.6-1.4l-.5-.2c-1.7-.7-2.8-1.7-2.8-3.6 0-1.8 1.4-3.2 3.6-3.2 1.5 0 2.6.5 3.4 2l-2 1.2c-.4-.8-.9-1.1-1.5-1.1-.6 0-.9.3-.9.8 0 .5.3.8 1.2 1.2l.5.2c2 .8 3 1.9 3 3.8 0 2.2-1.7 3.4-4 3.4-2.3 0-3.8-1.1-4.5-2.7l2.3-.9z" fill="white"/></svg>,
  whatsapp:<svg viewBox="0 0 32 32" className="w-5 h-5"><path d="M16 2C8.3 2 2 8.3 2 16c0 2.5.7 4.8 1.8 6.8L2 30l7.4-1.8C11.3 29.4 13.6 30 16 30c7.7 0 14-6.3 14-14S23.7 2 16 2z" fill="#25d366"/><path d="M23 19.5c-.4-.2-2.4-1.2-2.8-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.2 1.6-.2.3-.4.3-.8.1-.4-.2-1.8-.7-3.4-2.1-1.3-1.1-2.1-2.5-2.4-2.9-.2-.4 0-.6.2-.8l.6-.8c.2-.2.2-.4.4-.7.1-.2 0-.5-.1-.7-.1-.2-.8-2-1.1-2.7-.3-.7-.6-.6-.9-.6h-.7c-.3 0-.7.1-1.1.5-.4.4-1.4 1.4-1.4 3.4s1.4 3.9 1.6 4.2c.2.2 2.8 4.3 6.8 5.9 1.3.5 2.3.8 3 1 1.3.4 2.4.3 3.3.2 1-.1 2.4-.9 2.7-1.9.3-.9.3-1.7.2-1.9-.2-.1-.5-.2-.9-.4z" fill="white"/></svg>,
  email:<svg viewBox="0 0 32 32" className="w-5 h-5" fill="none"><rect x="3" y="7" width="26" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.8"/><path d="M3 11l13 9 13-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  phone:<svg viewBox="0 0 32 32" className="w-5 h-5" fill="none"><path d="M6 5h5.5l2 5.5-3 2a17 17 0 007 7l2-3 5.5 2V22a3 3 0 01-3 3C10 24 8 16 8 16 5 12 5 8 6 5z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  insta:<svg viewBox="0 0 32 32" className="w-5 h-5" fill="none"><defs><linearGradient id="ig3" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse"><stop stopColor="#f09433"/><stop offset=".25" stopColor="#e6683c"/><stop offset=".5" stopColor="#dc2743"/><stop offset=".75" stopColor="#cc2366"/><stop offset="1" stopColor="#bc1888"/></linearGradient></defs><rect x="3" y="3" width="26" height="26" rx="7.5" stroke="url(#ig3)" strokeWidth="2"/><circle cx="16" cy="16" r="5.5" stroke="url(#ig3)" strokeWidth="2"/><circle cx="23" cy="9" r="1.5" fill="url(#ig3)"/></svg>,
  fb:<svg viewBox="0 0 32 32" className="w-5 h-5"><rect width="32" height="32" rx="8" fill="#1877f2"/><path d="M22 8h-3.5C17 8 16 9 16 10.5V13h6l-.8 5H16v12h-5V18h-3v-5h3v-2.5C11 7.5 13.2 5 16.5 5H22v3z" fill="white"/></svg>,
  github:<svg viewBox="0 0 32 32" className="w-5 h-5" fill="none"><path fillRule="evenodd" clipRule="evenodd" d="M16 3C9 3 3 9 3 16.2c0 5.8 3.8 10.8 9 12.5.7.1.9-.3.9-.6V26c-3.8.8-4.6-1.8-4.6-1.8-.6-1.6-1.5-2-1.5-2-1.2-.8.1-.8.1-.8 1.4.1 2.1 1.4 2.1 1.4 1.2 2.1 3.2 1.5 4 1.1.1-.9.5-1.5.9-1.8-3-.3-6.2-1.5-6.2-6.8 0-1.5.5-2.7 1.4-3.7-.1-.4-.6-1.7.1-3.6 0 0 1.1-.3 3.8 1.4a13 13 0 017 0c2.7-1.7 3.8-1.4 3.8-1.4.7 1.9.3 3.2.1 3.6.9.9 1.4 2.2 1.4 3.7 0 5.3-3.2 6.4-6.3 6.8.5.4.9 1.2.9 2.4v3.6c0 .3.2.7.9.6C25.2 27 29 22 29 16.2 29 9 23 3 16 3z" fill="currentColor"/></svg>,
  map:<svg viewBox="0 0 32 32" className="w-5 h-5" fill="none"><path d="M16 3C11.6 3 8 6.6 8 11c0 7.4 8 18 8 18s8-10.6 8-18c0-4.4-3.6-8-8-8z" stroke="currentColor" strokeWidth="1.8"/><circle cx="16" cy="11" r="3" stroke="currentColor" strokeWidth="1.8"/></svg>,
  send:<svg viewBox="0 0 32 32" className="w-5 h-5" fill="none"><path d="M4 16L28 4 16 28l-2-9-8-3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  linkedin:<svg viewBox="0 0 32 32" className="w-5 h-5"><rect width="32" height="32" rx="6" fill="#0a66c2"/><path d="M9 13h4v14H9zm2-6.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5zm6 6.5h4v2h.1c.5-1.1 1.9-2.2 4-2.2 4.3 0 5 2.8 5 6.5V27h-4v-7c0-1.7-.5-3.2-2-3.2s-2.5 1.2-2.5 3V27h-4V13z" fill="white"/></svg>,
  heart:<svg viewBox="0 0 32 32" className="w-4 h-4" fill="none"><path d="M16 27S4 19.5 4 11.5C4 8.4 6.4 6 9.5 6c1.8 0 3.5.9 4.5 2.3L16 10l2-1.7C19 6.9 20.7 6 22.5 6 25.6 6 28 8.4 28 11.5 28 19.5 16 27 16 27z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  code:<svg viewBox="0 0 32 32" className="w-4 h-4" fill="none"><path d="M10 10L4 16l6 6M22 10l6 6-6 6M18 6l-4 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  star:<svg viewBox="0 0 32 32" className="w-4 h-4" fill="none"><path d="M16 3l3.5 7 7.5 1.1-5.5 5.3 1.3 7.6L16 20.5l-6.8 3.5 1.3-7.6L5 11.1l7.5-1.1z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
}

/* ══════ DATA ══════ */
const SKILLS = [
  {name:'HTML',       icon:I.html,      pct:95, color:'#E44D26'},
  {name:'CSS',        icon:I.css,       pct:90, color:'#264DE4'},
  {name:'JavaScript', icon:I.js,        pct:80, color:'#EAB308'},
  {name:'React',      icon:I.react,     pct:75, color:'#61DAFB'},
  {name:'Tailwind',   icon:I.tailwind,  pct:85, color:'#38BDF8'},
  {name:'Bootstrap',  icon:I.bootstrap, pct:85, color:'#A78BFA'},
  {name:'Next.js',    icon:I.nextjs,    pct:70, color:'#C4B5FD'},
  {name:'TypeScript', icon:I.ts,        pct:65, color:'#3178C6'},
]

const PROJECTS = [
  {title:'FreshCart',    desc:'Full e-commerce app with cart management, auth & real-time product browsing.',   tags:['React','Tailwind','API'], url:'https://fresh-cart-blue-omega.vercel.app', emoji:'🛒', accent:'#10b981'},
  {title:'Perfume Store',desc:'Luxury perfume landing page with elegant UI design and smooth animations.',       tags:['React','CSS'],           url:'https://perfume00.vercel.app/',            emoji:'🌸', accent:'#f472b6'},
  {title:'Fragrances',   desc:'Immersive fragrance showcase with modern layout and scroll interactions.',        tags:['React','Tailwind'],      url:'https://fragrances-five.vercel.app/',      emoji:'🕯️', accent:'#f59e0b'},
  {title:'Ada-Sa',       desc:'Responsive web app with pixel-perfect clean UI and micro-interactions.',         tags:['React','Tailwind'],      url:'https://ada-sa.vercel.app/',               emoji:'⚡', accent:'#8b5cf6'},
  {title:'Social App',   desc:'Social media platform with posts, likes, comments and a dynamic live feed.',     tags:['React','Bootstrap','API'],url:'https://social-app-1-six.vercel.app',     emoji:'💬', accent:'#06b6d4'},
]

const CONTACTS = [
  {icon:I.whatsapp, label:'WhatsApp',  val:'01044160760',            href:'https://wa.me/201044160760',                                                                       color:'#25D366'},
  {icon:I.email,    label:'Email',     val:'mhmdkohla990@gmail.com', href:'mailto:mhmdkohla990@gmail.com',                                                                    color:'#8B5CF6'},
  {icon:I.insta,    label:'Instagram', val:'@mahmad_mustfa61',       href:'https://www.instagram.com/mahmad_mustfa61?utm_source=qr&igsh=bG9yZzJycjVhNGFw',                   color:'#E1306C'},
  {icon:I.fb,       label:'Facebook',  val:'Mohamed Mustafa',        href:'https://www.facebook.com/share/17fbqvQJLs/',                                                       color:'#1877F2'},
  {icon:I.phone,    label:'Phone',     val:'01044160760',            href:'tel:+201044160760',                                                                                color:'#22D3EE'},
  {icon:I.map,      label:'Location',  val:'Beheira — Delengat City',href:'https://maps.google.com/?q=Delengat,Beheira,Egypt',                                               color:'#F472B6'},
]

const SOCIAL_FOOTER = [
  {icon:I.github,   href:'https://github.com/mahmad990',                                                                             label:'GitHub'},
  {icon:I.insta,    href:'https://www.instagram.com/mahmad_mustfa61?utm_source=qr&igsh=bG9yZzJycjVhNGFw',                           label:'Instagram'},
  {icon:I.fb,       href:'https://www.facebook.com/share/17fbqvQJLs/',                                                              label:'Facebook'},
  {icon:I.whatsapp, href:'https://wa.me/201044160760',                                                                              label:'WhatsApp'},
  {icon:I.linkedin, href:'https://linkedin.com',                                                                                    label:'LinkedIn'},
]

/* ══════ HOOKS ══════ */
function useInView(ref, thr=0.12) {
  const [v,setV]=useState(false)
  useEffect(()=>{
    if(!ref?.current) return
    const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting){setV(true);obs.disconnect()}},{threshold:thr})
    obs.observe(ref.current)
    return()=>obs.disconnect()
  },[])
  return v
}

/* ══════ TYPEWRITER ══════ */
function Typewriter({words}){
  const [text,setText]=useState('')
  const [wi,setWi]=useState(0)
  const [ci,setCi]=useState(0)
  const [del,setDel]=useState(false)
  useEffect(()=>{
    const word=words[wi]
    const t=setTimeout(()=>{
      if(!del){
        if(ci<word.length){setText(word.slice(0,ci+1));setCi(c=>c+1)}
        else setTimeout(()=>setDel(true),1800)
      }else{
        if(ci>0){setText(word.slice(0,ci-1));setCi(c=>c-1)}
        else{setDel(false);setWi(w=>(w+1)%words.length)}
      }
    },del?42:90)
    return()=>clearTimeout(t)
  },[ci,del,wi])
  return(
    <span className="shimmer" style={{fontFamily:'Instrument Serif,serif',fontStyle:'italic',fontSize:'clamp(1.2rem,3vw,1.9rem)'}}>
      {text}<span className="tw-cursor"/>
    </span>
  )
}

/* ══════ SKILL BAR ══════ */
function SkillBar({skill,idx}){
  const ref=useRef();const inV=useInView(ref)
  const fRef=useRef()
  useEffect(()=>{if(inV&&fRef.current)setTimeout(()=>fRef.current?.classList.add('in'),idx*90)},[inV])
  return(
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2.5">
          <span className="group-hover:scale-110 transition-transform inline-flex">{skill.icon}</span>
          <span className="text-sm font-semibold text-slate-300">{skill.name}</span>
        </div>
        <span className="text-xs font-bold tabular-nums" style={{color:skill.color}}>{skill.pct}%</span>
      </div>
      <div className="h-1 rounded-full" style={{background:'rgba(255,255,255,0.06)'}}>
        <div ref={fRef} className="skill-fill" style={{width:`${skill.pct}%`,background:`linear-gradient(90deg,#6d28d9,${skill.color})`}}/>
      </div>
    </div>
  )
}

/* ══════ COUNTER ══════ */
function Counter({end,suffix=''}){
  const [n,setN]=useState(0);const ref=useRef();const inV=useInView(ref)
  useEffect(()=>{
    if(!inV)return
    let v=0;const step=Math.ceil(end/40)
    const t=setInterval(()=>{v+=step;if(v>=end){setN(end);clearInterval(t)}else setN(v)},40)
    return()=>clearInterval(t)
  },[inV])
  return <span ref={ref}>{n}{suffix}</span>
}

/* ══════ SIDEBAR ══════ */
function Sidebar({active,open,onClose}){
  const NAV=[
    {id:'hero',    label:'Home',     icon:<svg viewBox="0 0 20 20" className="w-4 h-4" fill="none"><path d="M3 9.5L10 3l7 6.5V17a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" stroke="currentColor" strokeWidth="1.5"/><path d="M7 18v-6h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>},
    {id:'about',   label:'About',    icon:<svg viewBox="0 0 20 20" className="w-4 h-4" fill="none"><circle cx="10" cy="7" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="M3 18c0-3.3 3.1-6 7-6s7 2.7 7 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>},
    {id:'skills',  label:'Skills',   icon:<svg viewBox="0 0 20 20" className="w-4 h-4" fill="none"><path d="M7 8l-4 4 4 4M13 8l4 4-4 4M11 4l-2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>},
    {id:'projects',label:'Projects', icon:<svg viewBox="0 0 20 20" className="w-4 h-4" fill="none"><rect x="2" y="4" width="16" height="13" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M6 4V3a1 1 0 011-1h6a1 1 0 011 1v1M8 11h4M10 9v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>},
    {id:'contact', label:'Contact',  icon:<svg viewBox="0 0 20 20" className="w-4 h-4" fill="none"><rect x="2" y="5" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M2 8l8 6 8-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>},
  ]
  return(
    <aside className={`sidebar ${open?'open':''}`}>
      <button onClick={onClose} className="md:hidden self-end mb-3 text-slate-600 hover:text-white p-1 transition-colors">
        <X size={17}/>
      </button>

      {/* ── PROFILE — static photo, no spin ── */}
      <div className="flex flex-col items-center gap-3 mb-8">
        <div className="relative">
          {/* static glowing border */}
          <div className="rounded-full p-[2.5px]" style={{background:'linear-gradient(135deg,#6d28d9,#22d3ee,#ec4899)'}}>
            <div className="rounded-full p-[2.5px]" style={{background:'#030309'}}>
              <img src="/photo.jpg" alt="Mohamed Mustafa"
                className="w-24 h-24 rounded-full object-cover block"
                style={{objectPosition:'center top'}}/>
            </div>
          </div>
          {/* glow */}
          <div className="absolute inset-0 rounded-full pointer-events-none" style={{boxShadow:'0 0 40px rgba(109,40,217,0.4)'}}/>
          {/* online dot */}
          <div className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full border-2 bg-emerald-400 animate-pulse" style={{borderColor:'#030309'}}/>
        </div>
        <div className="text-center">
          <div className="font-black text-sm text-white leading-tight" style={{fontFamily:'Onest,sans-serif'}}>Mohamed Mustafa</div>
          <div className="text-xs font-semibold mt-0.5 grad-cyan">Frontend Developer</div>
        </div>
        <div className="badge-live flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold"
          style={{background:'rgba(5,150,105,0.1)',border:'1px solid rgba(52,211,153,0.25)',color:'#34d399'}}>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"/>
          Available for work
        </div>
      </div>

      {/* ── NAV ── */}
      <nav className="w-full flex flex-col gap-0.5 mb-auto">
        {NAV.map(n=>(
          <a key={n.id} href={`#${n.id}`} onClick={onClose}
            className={`nav-link ${active===n.id?'active':''}`}>
            {n.icon}
            {n.label}
          </a>
        ))}
      </nav>

      {/* ── SOCIAL ── */}
      <div className="w-full mt-8">
        <div className="text-[9px] text-slate-700 uppercase tracking-[2px] font-bold mb-3 text-center">Connect</div>
        <div className="flex flex-wrap gap-2 justify-center">
          {SOCIAL_FOOTER.map((s,i)=>(
            <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
              className="ibox text-slate-500 hover:text-slate-200 hover:-translate-y-0.5 transition-all duration-200"
              style={{width:34,height:34,background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.07)'}}>
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      {/* ── LOCATION ── */}
      <div className="mt-5 flex items-center gap-1.5 text-[10px] text-slate-700">
        <span className="text-violet-700">{I.map}</span>
        <span>Beheira — Delengat, Egypt</span>
      </div>
    </aside>
  )
}

/* ══════ APP ══════ */
export default function App(){
  const [active,setActive]=useState('hero')
  const [menuOpen,setMenuOpen]=useState(false)
  const [form,setForm]=useState({name:'',email:'',message:''})
  const [sent,setSent]=useState(false)

  useEffect(()=>{
    const fn=()=>{
      for(const id of ['hero','about','skills','projects','contact']){
        const el=document.getElementById(id)
        if(el&&el.getBoundingClientRect().top<=140) setActive(id)
      }
    }
    window.addEventListener('scroll',fn)
    return()=>window.removeEventListener('scroll',fn)
  },[])

  const aRef=useRef();const aIn=useInView(aRef)
  const sRef=useRef();const sIn=useInView(sRef)
  const pRef=useRef();const pIn=useInView(pRef)
  const cRef=useRef();const cIn=useInView(cRef)
  const eRef=useRef();const eIn=useInView(eRef)

  const submitForm=(e)=>{
    e.preventDefault()
    window.location.href=`mailto:mhmdkohla990@gmail.com?subject=Portfolio Message from ${form.name}&body=${encodeURIComponent(form.message)}%0A%0AReply to: ${form.email}`
    setSent(true)
    setTimeout(()=>setSent(false),4000)
  }

  return(
    <>
      {/* AMBIENT ORBS */}
      <div className="orb" style={{width:700,height:700,top:-250,left:220,background:'radial-gradient(circle,rgba(109,40,217,0.11) 0%,transparent 70%)'}}/>
      <div className="orb" style={{width:600,height:600,bottom:'-5%',right:-100,background:'radial-gradient(circle,rgba(8,145,178,0.09) 0%,transparent 70%)'}}/>
      <div className="orb" style={{width:350,height:350,top:'38%',right:'18%',background:'radial-gradient(circle,rgba(236,72,153,0.06) 0%,transparent 70%)'}}/>

      <Sidebar active={active} open={menuOpen} onClose={()=>setMenuOpen(false)}/>

      {/* MOBILE TOP BAR */}
      <div className="top-bar">
        <button onClick={()=>setMenuOpen(o=>!o)} className="text-slate-400 hover:text-white p-2 transition-colors">
          <Menu size={19}/>
        </button>
        <span className="font-black text-base grad-purple" style={{fontFamily:'Onest,sans-serif'}}>
          MK<span style={{color:'#8b5cf6'}}>.</span>
        </span>
        <a href="mailto:mhmdkohla990@gmail.com"
          className="text-[11px] font-bold px-3 py-1.5 rounded-full transition-all hover:opacity-80"
          style={{background:'rgba(109,40,217,0.18)',border:'1px solid rgba(139,92,246,0.3)',color:'#c4b5fd'}}>
          Hire Me
        </a>
      </div>

      <div className="main-content">

        {/* ────── HERO ────── */}
        <section id="hero" className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto px-6 py-32 flex flex-col items-center text-center gap-6">

            <div className="badge-live flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold"
              style={{background:'rgba(5,150,105,0.1)',border:'1px solid rgba(52,211,153,0.25)',color:'#34d399'}}>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"/>
              Available for work
            </div>

            <h1 className="grad-purple leading-none"
              style={{fontFamily:'Onest,sans-serif',fontSize:'clamp(3rem,9vw,7rem)',fontWeight:900,letterSpacing:'-4px'}}>
              Mohamed<br/>Mustafa
            </h1>

            <Typewriter words={['Frontend Web Developer','React Developer','Next.js Developer','UI/UX Enthusiast']}/>

            <p className="text-slate-500 max-w-sm leading-relaxed text-sm">
              Building fast, beautiful & accessible digital experiences.<br/>
              CS & MIS Graduate — Beheira, Egypt.
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              <a href="#projects" className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white transition-all hover:-translate-y-1"
                style={{background:'linear-gradient(135deg,#6d28d9,#5b21b6)',boxShadow:'0 4px 28px rgba(109,40,217,0.45)'}}>
                {I.code} View Projects
              </a>
              <a href="https://wa.me/201044160760" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white transition-all hover:-translate-y-1"
                style={{background:'linear-gradient(135deg,#059669,#0d9488)',boxShadow:'0 4px 28px rgba(5,150,105,0.4)'}}>
                {I.whatsapp} Hire Me
              </a>
              <a href="mailto:mhmdkohla990@gmail.com"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all hover:-translate-y-1"
                style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.09)',color:'#64748b'}}>
                {I.email} Email Me
              </a>
            </div>

            <div className="flex gap-12 mt-2 flex-wrap justify-center">
              {[{n:5,s:'+',l:'Projects'},{n:8,s:'',l:'Skills'},{n:22,s:'',l:'Years Old'}].map(x=>(
                <div key={x.l} className="text-center">
                  <div className="stat-num grad-cyan"><Counter end={x.n} suffix={x.s}/></div>
                  <div className="stat-label">{x.l}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-2 text-slate-700 text-xs mt-1">
              <span>Scroll</span>
              <div className="w-px h-8 bg-gradient-to-b from-violet-700/60 to-transparent"/>
            </div>
          </div>
        </section>

        <div className="divider"/>

        {/* ────── ABOUT ────── */}
        <section id="about" className="relative z-10 py-24">
          <div ref={aRef} className={`max-w-4xl mx-auto px-6 fade-up ${aIn?'visible':''}`}>
            <div className="grid md:grid-cols-2 gap-10 items-center">

              {/* card */}
              <div className="glass card-h rounded-3xl p-8 text-center">
                <div className="relative inline-block mb-4">
                  <div className="rounded-full p-[2.5px]" style={{background:'linear-gradient(135deg,#6d28d9,#22d3ee,#ec4899)'}}>
                    <div className="rounded-full p-[2px]" style={{background:'#0d0d20'}}>
                      <img src="/photo.jpg" alt="Mohamed Mustafa"
                        className="w-28 h-28 rounded-full object-cover block" style={{objectPosition:'center top'}}/>
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-full pointer-events-none" style={{boxShadow:'0 0 35px rgba(109,40,217,0.3)'}}/>
                </div>
                <h3 className="text-xl font-black text-white mb-0.5" style={{fontFamily:'Onest,sans-serif'}}>Mohamed Mustafa</h3>
                <p className="text-sm grad-cyan font-semibold mb-1">Frontend Web Developer</p>
                <div className="flex items-center justify-center gap-1.5 text-xs text-slate-600 mb-4">
                  <span className="text-violet-600">{I.map}</span> Beheira — Delengat City
                </div>
                <div className="flex flex-wrap gap-2 justify-center mb-5">
                  {['22 Years Old','CS Graduate','Egypt 🇪🇬','Single'].map(t=>(
                    <span key={t} className="tag-pill" style={{background:'rgba(109,40,217,0.1)',border:'1px solid rgba(139,92,246,0.2)',color:'#c4b5fd'}}>{t}</span>
                  ))}
                </div>
                <div className="flex gap-2 justify-center">
                  {[
                    {icon:I.github,   href:'https://github.com/mahmad990'},
                    {icon:I.insta,    href:'https://www.instagram.com/mahmad_mustfa61?utm_source=qr&igsh=bG9yZzJycjVhNGFw'},
                    {icon:I.fb,       href:'https://www.facebook.com/share/17fbqvQJLs/'},
                    {icon:I.whatsapp, href:'https://wa.me/201044160760'},
                    {icon:I.email,    href:'mailto:mhmdkohla990@gmail.com'},
                  ].map((s,i)=>(
                    <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                      className="ibox text-slate-500 hover:text-slate-100 hover:-translate-y-1 transition-all duration-200"
                      style={{width:36,height:36,background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)'}}>
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* info */}
              <div>
                <p className="sec-label">WHO I AM</p>
                <h2 className="text-4xl font-black mb-4 grad-purple" style={{fontFamily:'Onest,sans-serif',letterSpacing:'-2px'}}>About Me</h2>
                <p className="text-slate-500 leading-relaxed mb-6 text-sm">
                  I'm a passionate Frontend Developer who loves building clean, fast, and beautiful web interfaces.
                  I specialize in React & Next.js and enjoy turning ideas into pixel-perfect interactive experiences.
                </p>
                <div className="space-y-3">
                  {[
                    {icon:I.star,   color:'#a78bfa', label:'Degree',  val:'Computer Science & MIS'},
                    {icon:I.phone,  color:'#22d3ee', label:'Phone',   val:'01044160760'},
                    {icon:I.email,  color:'#8b5cf6', label:'Email',   val:'mhmdkohla990@gmail.com'},
                    {icon:I.map,    color:'#f472b6', label:'Address', val:'Beheira — Delengat City'},
                  ].map(r=>(
                    <div key={r.label} className="glass card-h flex items-center gap-4 px-5 py-3.5 rounded-2xl group cursor-default">
                      <div className="ibox" style={{background:`${r.color}15`,border:`1px solid ${r.color}28`,color:r.color}}>{r.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[9px] text-slate-700 uppercase tracking-[2px] font-bold">{r.label}</div>
                        <div className="text-sm text-slate-200 font-semibold mt-0.5 truncate">{r.val}</div>
                      </div>
                      <ChevronRight size={13} className="text-slate-700 group-hover:text-violet-400 transition-colors shrink-0"/>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="divider"/>

        {/* ────── SKILLS ────── */}
        <section id="skills" className="relative z-10 py-24" style={{background:'rgba(5,5,14,0.55)'}}>
          <div ref={sRef} className={`max-w-4xl mx-auto px-6 fade-up ${sIn?'visible':''}`}>
            <div className="text-center mb-12">
              <p className="sec-label">WHAT I KNOW</p>
              <h2 className="text-4xl font-black grad-purple" style={{fontFamily:'Onest,sans-serif',letterSpacing:'-2px'}}>Skills</h2>
            </div>
            <div className={`flex flex-wrap gap-3 justify-center mb-12 stagger ${sIn?'visible':''}`}>
              {SKILLS.map(s=>(
                <div key={s.name} className="glass card-h flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-sm font-semibold cursor-default">
                  {s.icon}<span className="text-slate-300">{s.name}</span>
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
              {SKILLS.map((s,i)=><SkillBar key={s.name} skill={s} idx={i}/>)}
            </div>
          </div>
        </section>

        <div className="divider"/>

        {/* ────── PROJECTS ────── */}
        <section id="projects" className="relative z-10 py-24">
          <div ref={pRef} className={`max-w-5xl mx-auto px-6 fade-up ${pIn?'visible':''}`}>
            <div className="text-center mb-12">
              <p className="sec-label">MY WORK</p>
              <h2 className="text-4xl font-black grad-purple" style={{fontFamily:'Onest,sans-serif',letterSpacing:'-2px'}}>Projects</h2>
            </div>
            <div className={`grid md:grid-cols-2 xl:grid-cols-3 gap-5 stagger ${pIn?'visible':''}`}>
              {PROJECTS.map(p=>(
                <div key={p.title} className="proj-card glass card-h rounded-3xl p-6 flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                      style={{background:`${p.accent}14`,border:`1px solid ${p.accent}25`}}>
                      {p.emoji}
                    </div>
                    <a href={p.url} target="_blank" rel="noopener noreferrer"
                      className="w-9 h-9 rounded-xl flex items-center justify-center hover:-translate-y-0.5 hover:bg-violet-500/15 transition-all"
                      style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.07)'}}>
                      <ArrowUpRight size={15} className="text-slate-400 p-arr"/>
                    </a>
                  </div>
                  <div>
                    <h3 className="font-black text-white text-lg mb-1.5" style={{fontFamily:'Onest,sans-serif'}}>{p.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {p.tags.map(t=>(
                      <span key={t} className="tag-pill" style={{background:`${p.accent}11`,border:`1px solid ${p.accent}20`,color:p.accent}}>{t}</span>
                    ))}
                  </div>
                  <a href={p.url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-bold transition-all hover:gap-2.5"
                    style={{color:p.accent}}>
                    View Project <ExternalLink size={13} className="p-arr"/>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="divider"/>

        {/* ────── CONTACT ────── */}
        <section id="contact" className="relative z-10 py-24" style={{background:'rgba(5,5,14,0.55)'}}>
          <div className="max-w-4xl mx-auto px-6 space-y-14">

            {/* Contact grid */}
            <div ref={cRef} className={`fade-up ${cIn?'visible':''}`}>
              <div className="text-center mb-10">
                <p className="sec-label">GET IN TOUCH</p>
                <h2 className="text-4xl font-black grad-purple" style={{fontFamily:'Onest,sans-serif',letterSpacing:'-2px'}}>Contact</h2>
              </div>
              <div className={`grid md:grid-cols-2 gap-3 stagger ${cIn?'visible':''}`}>
                {CONTACTS.map(c=>(
                  <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
                    className="c-row glass flex items-center justify-between px-5 py-4 rounded-2xl group"
                    style={{textDecoration:'none'}}>
                    <div className="flex items-center gap-4">
                      <div className="ibox" style={{background:`${c.color}13`,border:`1px solid ${c.color}25`,color:c.color}}>
                        {c.icon}
                      </div>
                      <div>
                        <div className="text-[9px] text-slate-700 uppercase tracking-[2px] font-bold">{c.label}</div>
                        <div className="text-sm text-slate-200 font-semibold mt-0.5">{c.val}</div>
                      </div>
                    </div>
                    <ChevronRight size={14} className="c-arr text-slate-700"/>
                  </a>
                ))}
              </div>
            </div>

            {/* Email form */}
            <div ref={eRef} className={`fade-up ${eIn?'visible':''}`}>
              <div className="email-card">
                <div className="relative z-10 max-w-lg mx-auto">
                  <div className="flex justify-center mb-3">
                    <div className="ibox" style={{width:48,height:48,background:'rgba(109,40,217,0.15)',border:'1px solid rgba(139,92,246,0.3)',color:'#c4b5fd'}}>
                      {I.send}
                    </div>
                  </div>
                  <p className="sec-label text-center">SEND A MESSAGE</p>
                  <h3 className="text-2xl font-black grad-purple mb-2 text-center" style={{fontFamily:'Onest,sans-serif'}}>
                    Drop Me an Email
                  </h3>
                  <p className="text-slate-500 text-sm mb-7 text-center">
                    Got a project in mind? Let's talk — I usually reply within 24 hours.
                  </p>
                  <form onSubmit={submitForm} className="flex flex-col gap-3.5">
                    <div className="grid md:grid-cols-2 gap-3.5">
                      <input className="inp" placeholder="Your Name" value={form.name}
                        onChange={e=>setForm(f=>({...f,name:e.target.value}))} required/>
                      <input className="inp" type="email" placeholder="Your Email" value={form.email}
                        onChange={e=>setForm(f=>({...f,email:e.target.value}))} required/>
                    </div>
                    <textarea className="inp" placeholder="Your message..." value={form.message}
                      onChange={e=>setForm(f=>({...f,message:e.target.value}))} required rows={5}/>
                    <button type="submit"
                      className="flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm text-white w-full transition-all hover:-translate-y-1 hover:shadow-2xl"
                      style={{background:'linear-gradient(135deg,#6d28d9,#5b21b6)',boxShadow:'0 4px 28px rgba(109,40,217,0.4)'}}>
                      {sent?<>✅ Message Sent!</>:<>{I.send} Send Message</>}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ────── FOOTER ────── */}
        <footer className="relative z-10" style={{background:'rgba(3,3,9,0.95)',borderTop:'1px solid rgba(255,255,255,0.05)'}}>

          {/* top gradient line */}
          <div style={{height:1,background:'linear-gradient(90deg,transparent,rgba(109,40,217,0.6),rgba(34,211,238,0.5),rgba(236,72,153,0.4),transparent)'}}/>

          <div className="max-w-4xl mx-auto px-6 py-12">

            {/* Main footer grid */}
            <div className="grid md:grid-cols-3 gap-10 mb-10">

              {/* Brand col */}
              <div className="flex flex-col gap-4">
                <div>
                  <div className="text-3xl font-black grad-purple leading-none" style={{fontFamily:'Onest,sans-serif'}}>
                    MK<span style={{WebkitTextFillColor:'#8b5cf6',background:'none'}}>.</span>
                  </div>
                  <div className="text-xs grad-cyan font-semibold mt-1">Frontend Web Developer</div>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Crafting pixel-perfect, fast and accessible digital experiences with React & Next.js.
                </p>
                {/* mini contact */}
                <div className="flex flex-col gap-1.5">
                  <a href="mailto:mhmdkohla990@gmail.com" className="flex items-center gap-2 text-xs text-slate-600 hover:text-violet-400 transition-colors group">
                    <span className="text-violet-700 group-hover:text-violet-400 transition-colors">{I.email}</span>
                    mhmdkohla990@gmail.com
                  </a>
                  <a href="https://wa.me/201044160760" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-slate-600 hover:text-emerald-400 transition-colors group">
                    <span className="group-hover:text-emerald-400 transition-colors">{I.whatsapp}</span>
                    01044160760
                  </a>
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <span className="text-pink-800">{I.map}</span>
                    Beheira — Delengat, Egypt
                  </div>
                </div>
              </div>

              {/* Navigation col */}
              <div>
                <div className="text-[9px] text-slate-700 uppercase tracking-[2px] font-bold mb-4">Navigation</div>
                <div className="flex flex-col gap-2">
                  {['hero','about','skills','projects','contact'].map(id=>(
                    <a key={id} href={`#${id}`}
                      className="text-slate-600 hover:text-violet-400 text-xs font-medium transition-colors capitalize flex items-center gap-2 group">
                      <span className="w-3 h-px bg-slate-700 group-hover:bg-violet-400 transition-all group-hover:w-5"/>
                      {id}
                    </a>
                  ))}
                </div>
              </div>

              {/* Social col */}
              <div>
                <div className="text-[9px] text-slate-700 uppercase tracking-[2px] font-bold mb-4">Social</div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    {icon:I.github,   href:'https://github.com/mahmad990',   label:'GitHub',    color:'#a78bfa'},
                    {icon:I.insta,    href:'https://www.instagram.com/mahmad_mustfa61?utm_source=qr&igsh=bG9yZzJycjVhNGFw', label:'Instagram', color:'#ec4899'},
                    {icon:I.fb,       href:'https://www.facebook.com/share/17fbqvQJLs/', label:'Facebook',  color:'#3b82f6'},
                    {icon:I.whatsapp, href:'https://wa.me/201044160760',      label:'WhatsApp',  color:'#10b981'},
                    {icon:I.linkedin, href:'https://linkedin.com',            label:'LinkedIn',  color:'#0a66c2'},
                  ].map((s,i)=>(
                    <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs text-slate-600 hover:text-slate-200 transition-all group py-1">
                      <span className="transition-colors" style={{color:'inherit'}}>{s.icon}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">{s.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div style={{height:1,background:'linear-gradient(90deg,transparent,rgba(255,255,255,0.06),transparent)',marginBottom:'1.5rem'}}/>
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              <p className="text-slate-700 text-xs">
                © 2026 <span className="text-slate-500 font-semibold">Mohamed Mustafa</span>. All rights reserved.
              </p>
              <div className="flex items-center gap-1.5 text-slate-700 text-xs">
                Made with {I.heart} in Egypt
              </div>
            </div>
          </div>
        </footer>

      </div>{/* /main-content */}

      <ScrollTop/>
    </>
  )
}

function ScrollTop(){
  const [show,setShow]=useState(false)
  useEffect(()=>{
    const h=()=>setShow(window.scrollY>400)
    window.addEventListener('scroll',h)
    return()=>window.removeEventListener('scroll',h)
  },[])
  if(!show) return null
  return(
    <button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}
      className="scroll-btn fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-base border-0 cursor-pointer">
      ↑
    </button>
  )
}
