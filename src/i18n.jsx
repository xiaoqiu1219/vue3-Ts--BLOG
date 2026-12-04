import React, { createContext, useContext, useMemo, useState } from "react";

const messages = {
  zh: {
    navHome:"首页", navArticles:"文章", navCategories:"分类", navTags:"标签", navArchive:"归档", navAbout:"关于我",
    search:"搜索文章、标签或关键词...", greeting:"你好，朋友 👋", welcome:"欢迎来到我的博客",
    heroLine1:"Dream Bigger,", heroLine2:"Code Better.", heroDesc:"分享技术 · 记录生活 · 探索未来",
    explore:"探索文章", watchIntro:"观看介绍", latest:"最新文章", featured:"精选文章", viewAll:"查看全部",
    themeSwitch:"主题切换", themeSwitchDesc:"切换主题，体验不同的视觉氛围", effects:"个性化特效",
    effect1:"星空粒子背景", effect2:"极光流光边框", effect3:"卡片悬浮光晕", effect4:"页面切换动画", effect5:"3D 视差效果", effect6:"阅读进度条",
    journey:"A Developer's Journey", journeyDesc:"Keep going, the world is full of possibilities",
    aboutMe:"关于我", fullStack:"全栈开发工程师", techStack:"技术栈", more:"更多",
    learnMore:"了解更多", mySkills:"技能栈",
    profileRole:"前端开发工程师 · 生活记录者", profileBio:"热爱技术，也热爱生活。在代码与星空之间，做一个自由的人。",
    statsPosts:"文章", statsViews:"阅读", statsFans:"关注",
    thanks:"感谢来访！✨ 持续编码 🚀", copyright:"© 2026 JCC's Blog All rights reserved.",
    hotTags:"热门标签", motivation:"今天也要保持好奇心！", weekend:"保持节奏，周末就在前方",
    playing:"氛围音乐", allArticles:"全部文章", tech:"技术", life:"生活", travel:"旅行",
    articleList:"文章列表", articleDesc:"技术探索、开发实践，以及生活里的灵感碎片。",
    archive:"文章归档", archiveDesc:"把每一次思考与灵感，整理成时间的坐标。",
    categories:"文章分类", categoriesDesc:"按兴趣与主题，找到你想阅读的内容。",
    tagsTitle:"标签云", tagsDesc:"从一个关键词开始，探索更多可能。",
    about:"你好，我是 JCC Q", aboutDesc:"一名喜欢创造、探索与记录的前端开发者。",
    aboutHeadline:"在代码与星空之间，保持好奇。", aboutBio:"专注前端工程化与交互体验，喜欢研究新技术，也喜欢用镜头记录生活。希望这里不仅是技术笔记，也是持续成长的个人空间。",
    reading:"文章阅读", source:"Markdown 源码", toc:"目录导航", readingProgress:"阅读进度",
    prev:"上一篇", next:"下一篇", backArticles:"返回文章列表", minutes:"分钟阅读",
    copy:"复制代码", copied:"已复制", top:"回到顶部", immersive:"沉浸阅读", glow:"星光增强",
    theme:"主题", language:"语言", cyber:"赛博星空", gold:"黑金深空", arctic:"冰蓝极光",
    footer:"感谢来访 · 保持好奇，持续创造", brandLine1:"保持好奇", brandLine2:"持续编码", journal:"技术日志", timeline:"时间轴", exploreEyebrow:"探索发现", topics:"话题标签", aboutEyebrow:"关于我", personalAbilities:"个人能力", notFound:"找不到这篇文章", backHome:"返回首页"
  },
  en: {
    navHome:"Home", navArticles:"Articles", navCategories:"Categories", navTags:"Tags", navArchive:"Archive", navAbout:"About",
    search:"Search articles, tags, or keywords...", greeting:"Hello, friend 👋", welcome:"WELCOME TO MY BLOG",
    heroLine1:"Dream Bigger,", heroLine2:"Code Better.", heroDesc:"Build with curiosity · Live with passion · Explore the unknown",
    explore:"Explore Articles", watchIntro:"Watch Intro", latest:"Latest Articles", featured:"Featured Articles", viewAll:"View all",
    themeSwitch:"Theme Switch", themeSwitchDesc:"Switch themes to experience different vibes", effects:"Personal Effects",
    effect1:"Starry particle background", effect2:"Aurora flowing borders", effect3:"Card hover glow", effect4:"Page transition animation", effect5:"3D parallax effect", effect6:"Reading progress bar",
    journey:"A Developer's Journey", journeyDesc:"Keep going, the world is full of possibilities",
    aboutMe:"About Me", fullStack:"Full Stack Developer", techStack:"Tech Stack", more:"More",
    learnMore:"Learn More", mySkills:"My Skills",
    profileRole:"Frontend Engineer · Life Explorer", profileBio:"Passionate about technology and life. Finding freedom between code and the stars.",
    statsPosts:"Posts", statsViews:"Views", statsFans:"Following",
    thanks:"Thanks for visiting! ✨ Keep Coding 🚀", copyright:"© 2026 JCC's Blog All rights reserved.",
    hotTags:"Popular Tags", motivation:"Stay curious, every day.", weekend:"Keep your rhythm. Adventure awaits.",
    playing:"Now Playing", allArticles:"All Articles", tech:"Tech", life:"Life", travel:"Travel",
    articleList:"Articles", articleDesc:"Technical explorations, engineering practice, and little fragments of life.",
    archive:"Archive", archiveDesc:"A timeline of thoughts, ideas, and moments worth keeping.",
    categories:"Categories", categoriesDesc:"Explore stories by topic and interest.",
    tagsTitle:"Tag Cloud", tagsDesc:"Start with a keyword and discover something new.",
    about:"Hello, I'm JCC Q", aboutDesc:"A frontend developer who loves to create, explore, and document.",
    aboutHeadline:"Stay curious between code and the stars.", aboutBio:"Focused on frontend engineering and interaction design. I enjoy exploring new technology and capturing everyday moments. This space is both a technical notebook and a record of continuous growth.",
    reading:"Read Article", source:"Markdown Source", toc:"On This Page", readingProgress:"Reading progress",
    prev:"Previous", next:"Next", backArticles:"Back to articles", minutes:"min read",
    copy:"Copy code", copied:"Copied", top:"Back to top", immersive:"Focus reading", glow:"Glow mode",
    theme:"Theme", language:"Language", cyber:"Cyber Space", gold:"Golden Dusk", arctic:"Arctic Blue",
    footer:"Thanks for visiting · Stay curious, keep creating", brandLine1:"Stay Curious", brandLine2:"Keep Coding", journal:"THE JOURNAL", timeline:"TIMELINE", exploreEyebrow:"EXPLORE", topics:"TOPICS", aboutEyebrow:"ABOUT ME", personalAbilities:"PERSONAL ABILITIES", notFound:"Article not found", backHome:"Back to home"
  }
};

const LanguageContext = createContext(null);
export function LanguageProvider({children}) {
  const [lang,setLang] = useState(() => localStorage.getItem("jcc-lang") || "zh");
  const changeLang = value => { setLang(value); localStorage.setItem("jcc-lang",value); };
  const t = key => messages[lang][key] || key;
  React.useEffect(()=>{document.documentElement.lang=lang==="zh"?"zh-CN":"en"},[lang]);
  const value = useMemo(()=>({lang,setLang:changeLang,t}),[lang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
export function useI18n() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useI18n must be used inside LanguageProvider");
  return context;
}
