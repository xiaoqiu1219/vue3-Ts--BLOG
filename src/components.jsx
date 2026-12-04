import journeyImg from "../public/images/journey.jpg";
import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link } from "react-router-dom";
import { Home, FileText, Grid2X2, CalendarDays, UserRound, Github, Rss, Mail, Eye, Clock, ArrowUpRight, Globe2, Palette, Search, Sun, Moon, MessageCircle, ChevronDown, Check } from "lucide-react";
import { useI18n } from "./i18n";

export function Sidebar({theme,setTheme}) {
  const {lang,t,setLang}=useI18n();
  const nav=[["/",t("navHome"),Home],["/articles",t("navArticles"),FileText],["/archive",t("navArchive"),CalendarDays],["/categories",t("navCategories"),Grid2X2],["/about",t("navAbout"),UserRound]];
  const themes=[["cyber",t("cyber"),"🌌"],["gold",t("gold"),"🌙"],["arctic",t("arctic"),"❄"]];
  return <aside className="sidebar">
    <Link to="/" className="brand"><span className="brand-mark">✦</span><span><b>JCC's Blog</b><small>Code · Life · More</small></span></Link>
    <nav>{nav.map(([to,label,Icon])=><NavLink key={to} to={to} end={to==="/"} className={({isActive})=>"nav-link "+(isActive?"active":"")}><Icon size={17}/>{label}</NavLink>)}</nav>
    <div className="sidebar-bottom">
      <div className="control-label"><Palette size={13}/>{t("theme")}</div>
      <div className="theme-picker">{themes.map(([id,label,emoji])=><button key={id} title={label} aria-label={label} className={theme===id?"chosen":""} onClick={()=>setTheme(id)}>{emoji}</button>)}</div>
      <div className="control-label"><Globe2 size={13}/>{t("language")}</div>
      <div className="language-picker"><button className={lang==="zh"?"chosen":""} onClick={()=>setLang("zh")}>中文</button><button className={lang==="en"?"chosen":""} onClick={()=>setLang("en")}>EN</button></div>
      <div className="mini-card"><div className="planet">✧</div><b>{t("brandLine1")}</b><span>{t("brandLine2")} 🚀</span></div>
      <div className="socials"><a href="https://github.com" aria-label="GitHub"><Github/></a><a href="#" aria-label="RSS"><Rss/></a><a href="mailto:hello@example.com" aria-label="Email"><Mail/></a></div>
    </div>
  </aside>;
}

export function Topbar() {
  const {t,lang,setLang}=useI18n();
  const [dark,setDark]=useState(true);
  const [langOpen,setLangOpen]=useState(false);
  const langRef=useRef(null);
  useEffect(()=>{document.body.dataset.light=dark?"":"1"},[dark]);
  useEffect(()=>{
    if(!langOpen) return;
    const onDown=e=>{if(langRef.current&&!langRef.current.contains(e.target))setLangOpen(false);};
    const onKey=e=>{if(e.key==="Escape")setLangOpen(false);};
    document.addEventListener("pointerdown",onDown);
    document.addEventListener("keydown",onKey);
    return()=>{document.removeEventListener("pointerdown",onDown);document.removeEventListener("keydown",onKey);};
  },[langOpen]);
  const langs=[["zh","中文","ZH"],["en","English","EN"]];
  return <header className="topbar">
    <div className="search"><Search size={15}/><input placeholder={t("search")}/></div>
    <div className="topbar-right">
      <button className="icon-btn" onClick={()=>setDark(v=>!v)} title={t("theme")}>{dark?<Moon size={16}/>:<Sun size={16}/>}</button>
      <div className={"lang-drop"+(langOpen?" open":"")} ref={langRef}>
        <button type="button" className="lang-trigger" onClick={()=>setLangOpen(v=>!v)} aria-haspopup="listbox" aria-expanded={langOpen} title={t("language")}>
          <Globe2 size={14}/>
          <span className="lang-now">{lang==="zh"?"中文":"EN"}</span>
          <ChevronDown size={13} className="lang-caret"/>
        </button>
        <div className="lang-menu" role="listbox" aria-label={t("language")}>
          {langs.map(([v,name,code])=><button type="button" key={v} role="option" aria-selected={lang===v} className={"lang-option"+(lang===v?" active":"")} onClick={()=>{setLang(v);setLangOpen(false);}}>
            <span className="lang-code">{code}</span>
            <span className="lang-name">{name}</span>
            {lang===v&&<Check size={13} className="lang-check"/>}
          </button>)}
        </div>
      </div>
      <div className="equalizer">{Array.from({length:18},(_,i)=><i key={i} style={{height:`${8+(i*17)%27}px`}}/>)}</div>
      <span className="hello">{t("greeting")}</span>
      <div className="avatar">J</div>
    </div>
  </header>;
}
export function ProfileCard() {
  const {t}=useI18n();
  return <section className="glass profile-card tilt-card"><div className="profile-head"><div className="avatar large">J</div><div><h3>JCC Q <span className="verified">✦</span></h3><small>{t("fullStack")}</small></div></div><p>{t("profileBio")}</p><div className="profile-socials"><a href="https://github.com" aria-label="GitHub"><Github size={15}/></a><a href="#" aria-label="X"><span className="x-mark">𝕏</span></a><a href="mailto:hello@example.com" aria-label="Email"><Mail size={15}/></a><a href="#" aria-label="RSS"><Rss size={15}/></a></div><div className="tech-stack"><span className="tech-label">{t("techStack")}</span><div className="tech-tags">{[["React","#a78bff"],["Vue.js","#6bffb8"],["Node.js","#5bd0ff"],["TypeScript","#6b9bff"],["Webpack","#ff9f6b"],["Tailwind","#ff6b9d"]].map(([n,c])=><span className="tech-tag" key={n}><i style={{background:c}}/>{n}</span>)}<Link to="/about" className="more-link">{t("more")} →</Link></div></div></section>;
}
export function TagsCard({items}) {
  const {t,lang}=useI18n();
  const colors=["#a78bff","#5bd0ff","#ff9f6b","#6bffb8","#ff6b9d","#ffd66b","#7b9bff","#b86bff"];
  return <section className="glass tags-card"><div className="section-mini-title">🔥 {t("hotTags")} <Link to="/tags">{t("viewAll")} ↗</Link></div><div className="tag-cloud">{items.slice(0,8).map((tag,i)=><Link key={tag.en} to="/tags" className="tag"><span className="tag-dot" style={{background:colors[i%colors.length]}}/>{tag[lang]}</Link>)}</div></section>;
}
export function PostCard({post,horizontal}) {
  const {lang}=useI18n();
  if(horizontal) {
    return <article className="glass post-card tilt-card"><Link to={`/article/${post.id}`} className="post-image"><img src={post.image} alt={post.title[lang]}/><span>{post.category[lang]}</span></Link><div className="post-content"><Link to={`/article/${post.id}`}><h2>{post.title[lang]}</h2></Link><p>{post.excerpt[lang]}</p><div className="meta"><span><CalendarDays size={14}/>{post.date}</span><span><Clock size={14}/>{post.minutes} min</span><span><Eye size={14}/>{post.views} views</span></div></div><Link className="round-arrow magnetic" to={`/article/${post.id}`} aria-label="Read article"><ArrowUpRight/></Link></article>;
  }
  return <article className="glass post-card-grid tilt-card"><Link to={`/article/${post.id}`} className="post-grid-image"><img src={post.image} alt={post.title[lang]}/><span>{post.category[lang]}</span></Link><div className="post-grid-body"><Link to={`/article/${post.id}`}><h2>{post.title[lang]}</h2></Link><p>{post.excerpt[lang]}</p><div className="meta"><span><CalendarDays size={14}/>{post.date}</span><span><Clock size={14}/>{post.minutes} min</span><span><Eye size={14}/>{post.views} views</span></div></div><Link className="round-arrow magnetic" to={`/article/${post.id}`} aria-label="Read article"><ArrowUpRight/></Link></article>;
}
export function RightRail({tags,theme,setTheme}) {
  const {t}=useI18n();
  const themes=[["cyber",t("cyber"),"🌌"],["gold",t("gold"),"🌙"],["arctic",t("arctic"),"❄"]];
  const effects=[t("effect1"),t("effect2"),t("effect3"),t("effect4"),t("effect5"),t("effect6")];
  return <aside className="right-rail">
    <section className="glass journey"><div className="section-mini-title"><span>🚀 {t("journey")}</span></div><div className="journey-visual"><img src={journeyImg} alt={t("journey")}/></div><p>{t("journeyDesc")}</p><div className="journey-progress"><i/></div></section>
    <section className="glass about-me-card"><div className="section-mini-title"><span>👤 {t("aboutMe")}</span></div><div className="profile-head"><div className="avatar large">J</div><div><h3>JCC Q <span className="verified">✦</span></h3><small>{t("fullStack")}</small></div></div><p>{t("profileBio")}</p><div className="profile-socials"><a href="https://github.com" aria-label="GitHub"><Github size={15}/></a><a href="#" aria-label="X"><span className="x-mark">𝕏</span></a><a href="mailto:hello@example.com" aria-label="Email"><Mail size={15}/></a><a href="#" aria-label="RSS"><Rss size={15}/></a></div><div className="tech-stack"><span className="tech-label">{t("techStack")}</span><div className="tech-tags">{[["React","#a78bff"],["Vue.js","#6bffb8"],["Node.js","#5bd0ff"],["TypeScript","#6b9bff"],["Webpack","#ff9f6b"],["Tailwind","#ff6b9d"]].map(([n,c])=><span className="tech-tag" key={n}><i style={{background:c}}/>{n}</span>)}<Link to="/about" className="more-link">{t("more")} →</Link></div></div></section>
    <section className="glass effects-card"><div className="section-mini-title"><span>✨ {t("effects")}</span></div><ul className="effects-list">{effects.map((e,i)=><li key={i}><span className="check">✓</span>{e}</li>)}</ul></section>
    <section className="glass theme-switch-card"><div className="section-mini-title"><span>🎨 {t("themeSwitch")}</span></div><p className="switch-desc">{t("themeSwitchDesc")}</p><div className="theme-previews">{themes.map(([id,label,emoji])=><button key={id} className={theme===id?"chosen":""} onClick={()=>setTheme(id)}><span className="tp">{emoji}</span><small>{label}</small></button>)}</div></section>
    <TagsCard items={tags}/>
  </aside>;
}
export function PageHeading({eyebrow,title,description}) {
  return <div className="page-heading"><span>{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>;
}
