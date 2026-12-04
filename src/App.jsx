import heroMascotImg from "../public/images/hero-mascot.png";
import aboutIllustration from "../public/images/about-illustration.png";
import categoriesBanner from "../public/images/cover-3.jpg";
import React, { useEffect, useState } from "react";
import { Routes, Route, Link, useParams, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Sidebar, Topbar, RightRail, PostCard, PageHeading } from "./components";
import { posts, tags, categories } from "./data";
import { useI18n } from "./i18n";
import MarkdownArticle from "./MarkdownArticle";
import { SpaceEffects, ReadingTools } from "./Effects";
import { Mascot } from "./Mascot";
import LoadingScreen from "./LoadingScreen";

function Shell({children,rail=true}) {
  const [theme,setTheme]=useState(()=>localStorage.getItem("jcc-theme")||"cyber");
  useEffect(()=>{document.body.dataset.theme=theme;localStorage.setItem("jcc-theme",theme)},[theme]);
  return <div className="app-shell"><SpaceEffects/><ReadingTools/><Sidebar theme={theme} setTheme={setTheme}/><main className="main"><Topbar/>{children}<Footer/></main>{rail&&<RightRail tags={tags} theme={theme} setTheme={setTheme}/>}</div>;
}
function Footer() {
  const {t}=useI18n();
  return <footer className="global-footer"><div className="footer-player"><span className="play-circle">▶</span><span className="wave">▂▃▅▇▅▃▂</span><span className="footer-chat">Chat Now</span></div><span className="footer-thanks">{t("thanks")}</span><div className="footer-right"><span>{t("copyright")}</span><button className="to-top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="top">↑</button></div></footer>;
}
function Hero() {
  const {t}=useI18n();
  return <section className="hero"><div className="hero-copy"><span className="eyebrow">{t("welcome")} ✦</span><h1>{t("heroLine1")}<br/><em>{t("heroLine2")}</em></h1><p>{t("heroDesc")}</p><div className="hero-actions"><Link to="/articles" className="primary-btn magnetic">{t("explore")} <span>→</span></Link><button className="ghost-btn magnetic" onClick={()=>document.querySelector(".mascot-mini-chat")?.click()}><span className="play-dot">▶</span>{t("watchIntro")}</button></div></div><div className="hero-visual"><img className="hero-mascot" src={heroMascotImg} alt=""/><div className="hero-caption">CODE · LIFE · MORE</div></div></section>;
}
function Home() {
  const {t}=useI18n();
  return <Page><Shell><Hero/><div className="section-title"><h2><Sparkles size={20}/> {t("featured")}</h2><Link to="/articles">{t("viewAll")} →</Link></div><div className="post-grid">{posts.slice(0,3).map(post=><PostCard key={post.id} post={post}/>)}</div></Shell></Page>;
}
function Articles() {
  const {t}=useI18n();
  return <Page><Shell><PageHeading eyebrow={t("journal")} title={t("articleList")} description={t("articleDesc")}/><div className="filter-row"><button className="filter active">{t("allArticles")}</button><button className="filter">{t("tech")}</button><button className="filter">{t("life")}</button><button className="filter">{t("travel")}</button></div><div className="post-list">{posts.map(post=><PostCard key={post.id} post={post}/>)}</div></Shell></Page>;
}
const markdown = {
 zh:`React 19 带来了全新的渲染机制、Action API 和更好的开发体验。本篇整理值得关注的变化与实践思路。

## 1. 新特性概览

- **更快的渲染体验**：减少重复工作，让交互更顺畅。
- **更智能的 Actions**：简化表单提交与异步状态管理。
- **更好的开发体验**：让常见应用场景拥有更少样板代码。

## 2. 一个简单示例

\`\`\`jsx
import { useActionState } from "react";

function MyForm() {
  const [state, formAction, isPending] =
    useActionState(submitAction, null);

  return (
    <form action={formAction}>
      <button disabled={isPending}>
        {isPending ? "提交中..." : "提交"}
      </button>
    </form>
  );
}
\`\`\`

## 3. 对开发者意味着什么

| 能力 | 带来的变化 |
| --- | --- |
| Actions | 更自然地处理表单与异步流程 |
| Hooks | 更清晰地组织交互状态 |
| 性能优化 | 减少样板代码与重复工作 |

> 好的工具不会替代思考，但会让我们把更多精力放在真正重要的问题上。

行内代码示例：\`const blog = "JCC"\`。

## 4. 总结与展望

持续学习、动手实践，并把每一次踩坑记录下来。`,
 en:`React 19 brings a refreshed rendering model, the Actions API, and a smoother developer experience. This article highlights the changes worth exploring and practical ways to think about them.

## 1. What's New

- **A smoother rendering experience**: reduce repetitive work and keep interactions responsive.
- **Smarter Actions**: simplify form submissions and asynchronous state management.
- **A better developer experience**: less boilerplate for common application patterns.

## 2. A Small Example

\`\`\`jsx
import { useActionState } from "react";

function MyForm() {
  const [state, formAction, isPending] =
    useActionState(submitAction, null);

  return (
    <form action={formAction}>
      <button disabled={isPending}>
        {isPending ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}
\`\`\`

## 3. What It Means for Developers

| Capability | What changes |
| --- | --- |
| Actions | A more natural way to handle forms and async flows |
| Hooks | Clearer interaction state organization |
| Performance | Less boilerplate and repeated work |

> Great tools don't replace thinking; they give us more room to focus on what matters.

Inline code example: \`const blog = "JCC"\`.

## 4. Takeaways

Keep learning, build things, and turn every lesson into something worth sharing.`
};
function Article() {
  const {id}=useParams(); const {lang,t}=useI18n();
  const index=posts.findIndex(p=>p.id===Number(id));
  const post=posts[index], previous=posts[index+1], next=posts[index-1];
  const [tab,setTab]=useState("read");
  if(!post)return <Page><Shell><PageHeading eyebrow="404" title={t("notFound")} description={<Link to="/">{t("backHome")}</Link>}/></Shell></Page>;
  const toc=lang==="zh"?["1. 新特性概览","2. 一个简单示例","3. 对开发者意味着什么","4. 总结与展望"]:["1. What's New","2. A Small Example","3. What It Means for Developers","4. Takeaways"];
  const ids=lang==="zh"?["1-新特性概览","2-一个简单示例","3-对开发者意味着什么","4-总结与展望"]:["1-whats-new","2-a-small-example","3-what-it-means-for-developers","4-takeaways"];
  return <Page><Shell rail={false}><div className="article-layout"><article className="glass article-body">
    <div className="breadcrumbs"><Link to="/">{t("navHome")}</Link> / <Link to="/articles">{t("navArticles")}</Link> / {post.category[lang]}</div>
    <span className="eyebrow">{post.category[lang]}</span><h1>{post.title[lang]}</h1>
    <div className="meta"><span>▣ {post.date}</span><span>◉ {post.views}</span><span>◷ {post.minutes} {t("minutes")}</span></div>
    <img className="article-cover" src={post.image} alt={post.title[lang]}/>
    <div className="article-tabs"><button className={tab==="read"?"active":""} onClick={()=>setTab("read")}>{t("reading")}</button><button className={tab==="source"?"active":""} onClick={()=>setTab("source")}>{t("source")}</button></div>
    {tab==="read"?<MarkdownArticle source={markdown[lang]}/>:<pre className="markdown-source">{markdown[lang]}</pre>}
    <div className="article-pagination">
      {previous?<Link to={`/article/${previous.id}`}><small>← {t("prev")}</small><b>{previous.title[lang]}</b></Link>:<span/>}
      {next?<Link to={`/article/${next.id}`} className="next"><small>{t("next")} →</small><b>{next.title[lang]}</b></Link>:<span/>}
    </div>
    <Link className="back-articles" to="/articles">← {t("backArticles")}</Link>
  </article><aside className="glass toc"><b>{t("toc")}</b>{toc.map((item,i)=><a key={item} href={`#${ids[i]}`}>{item}</a>)}<div className="toc-tip">{t("readingProgress")}</div></aside></div></Shell></Page>;
}
function Archive() {
  const {t,lang}=useI18n();
  const byYear={};
  posts.forEach(p=>{const y=p.date.slice(0,4);(byYear[y]=byYear[y]||[]).push(p);});
  const years=Object.keys(byYear).sort((a,b)=>b-a);
  return <Page><Shell><PageHeading eyebrow={t("timeline")} title={t("archive")} description={t("archiveDesc")}/><div className="timeline">{years.map(year=><div className="year" key={year}><h2>{year}</h2>{byYear[year].map(post=><Link to={`/article/${post.id}`} className="timeline-item" key={post.id}><span>{post.date}</span><b>{post.title[lang]}</b><span>↗</span></Link>)}</div>)}</div></Shell></Page>;
}
function Categories() {
  const {t,lang}=useI18n();
  return <Page><Shell><PageHeading eyebrow={t("exploreEyebrow")} title={t("categories")} description={t("categoriesDesc")}/><div className="category-banner"><img src={categoriesBanner} alt=""/></div><div className="category-grid">{categories.map(item=><Link to="/articles" className="glass category tilt-card" key={item.name.en}><span>{item.icon}</span><h2>{item.name[lang]}</h2><small>{item.count} {lang==="zh"?"篇文章":"articles"}</small></Link>)}</div></Shell></Page>;
}
function Tags() {
  const {t,lang}=useI18n();
  return <Page><Shell><PageHeading eyebrow={t("topics")} title={t("tagsTitle")} description={t("tagsDesc")}/><div className="tag-cloud large-cloud">{tags.map(tag=><Link to="/articles" className="tag" key={tag.en}>{tag[lang]}</Link>)}</div></Shell></Page>;
}
function About() {
  const {t,lang}=useI18n();
  const skillItems=[["React","#7c5cff"],["Next.js","#3b3b4f"],["TypeScript","#4b8bff"],["Webpack","#8b6bff"],["Tailwind CSS","#4bd0ff"],["Vue.js","#6bffb8"]];
  return <Page><Shell>
    <PageHeading eyebrow={t("aboutEyebrow")} title={t("aboutMe")} description={t("aboutDesc")}/>
    <section className="about-hero glass">
      <div className="about-text">
        <h2>{t("aboutMe")}</h2>
        <p>{t("aboutBio")}</p>
        <p className="about-eng">A passionate developer who loves technology and exploring the unknown.</p>
        <button className="primary-btn magnetic">{t("learnMore")} →</button>
      </div>
      <div className="about-illustration"><img src={aboutIllustration} alt="About"/></div>
    </section>
    <section className="glass my-skills">
      <div className="section-mini-title"><span>⚡ {t("mySkills")} / {lang==="zh"?"技能栈":"Skills"}</span></div>
      <div className="skill-blocks">{skillItems.map(([name,color])=><div className="skill-block" key={name}><i style={{background:color}}/><span>{name}</span></div>)}</div>
    </section>
  </Shell></Page>;
}
const pageVariants = {
  initial: { opacity: 0, y: 18 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.24, ease: "easeIn" } },
};
function Page({children}) {
  return <motion.div className="page-transition" variants={pageVariants} initial="initial" animate="enter" exit="exit">{children}</motion.div>;
}
export default function App() {
  const location = useLocation();
  return <><LoadingScreen/><Mascot/><AnimatePresence mode="wait" initial={false}><Routes location={location} key={location.pathname}><Route path="/" element={<Home/>}/><Route path="/articles" element={<Articles/>}/><Route path="/article/:id" element={<Article/>}/><Route path="/archive" element={<Archive/>}/><Route path="/categories" element={<Categories/>}/><Route path="/tags" element={<Tags/>}/><Route path="/about" element={<About/>}/></Routes></AnimatePresence></>;
}
