import cover1 from "../public/images/cover-1.jpg";
import cover2 from "../public/images/cover-2.jpg";
import cover3 from "../public/images/cover-3.jpg";
import cover4 from "../public/images/cover-4.jpg";
import cover5 from "../public/images/cover-5.jpg";

export const posts = [
  { id: 1, category: {zh:"React",en:"React"}, title: {zh:"React 19 新特性深度解析：更快、更智能的未来",en:"React 19 Deep Dive: A Faster, Smarter Future"}, excerpt: {zh:"React 19 带来了革命性的更新，包括 Actions API 和服务端渲染支持，本文将深入探讨这些新特性及其应用场景。",en:"React 19 brings revolutionary updates including the Actions API and server-side rendering support. Explore these features and where they fit."}, date:"2025-11-18", views:"128", comments:128, minutes:8, image:cover1 },
  { id: 2, category:{zh:"Webpack",en:"Webpack"}, title:{zh:"Webpack 6 迁移指南：从配置到实战",en:"Webpack 6 Migration Guide: From Config to Practice"}, excerpt:{zh:"本文详细介绍 Webpack 6 的新特性和变化、迁移步骤以及最佳实践，帮助你顺利完成升级。",en:"A detailed guide to Webpack 6's new features, migration steps, and best practices for a smooth upgrade."}, date:"2025-11-15", views:"96", comments:76, minutes:6, image:cover2 },
  { id: 3, category:{zh:"Tools",en:"Tools"}, title:{zh:"一款提升开发效率的效率工具集",en:"A Developer's Productivity Toolkit"}, excerpt:{zh:"分享我常用的开发工具和效率提升技巧，助你编码如虎添翼。",en:"My favorite dev tools and productivity tips to supercharge your workflow."}, date:"2025-11-10", views:"76", comments:42, minutes:5, image:cover3 },
  { id: 4, category:{zh:"TypeScript",en:"TypeScript"}, title:{zh:"TypeScript 5.6 新特性一览",en:"TypeScript 5.6: What's New"}, excerpt:{zh:"用更清晰的类型约束构建稳定、易维护的前端应用。",en:"Build stable, maintainable frontend applications with clearer and more expressive type constraints."}, date:"2024-07-01", views:"980", comments:31, minutes:7, image:cover4 },
  { id: 5, category:{zh:"React",en:"React"}, title:{zh:"React Router 7 新特性",en:"React Router 7: New Features"}, excerpt:{zh:"框架化路由、数据加载与渐进增强，一次说清。",en:"Framework-mode routing, data loading, and progressive enhancement explained."}, date:"2024-05-15", views:"860", comments:19, minutes:4, image:cover5 }
];
export const tags = [
  {zh:"React",en:"React"},{zh:"Next.js",en:"Next.js"},{zh:"TypeScript",en:"TypeScript"},
  {zh:"Webpack",en:"Webpack"},{zh:"AI",en:"AI"},{zh:"生活",en:"Life"},
  {zh:"旅行",en:"Travel"},{zh:"摄影",en:"Photography"},{zh:"阅读",en:"Reading"}
];
export const categories = [
  {icon:"🔧",name:{zh:"技术",en:"Technology"},count:24},
  {icon:"💻",name:{zh:"生活",en:"Life"},count:12},
  {icon:"🚢",name:{zh:"旅行",en:"Travel"},count:8},
  {icon:"🛠",name:{zh:"工具",en:"Tools"},count:16},
  {icon:"🎬",name:{zh:"灵感",en:"Insights"},count:10},
  {icon:"💬",name:{zh:"其他",en:"Other"},count:6}
];
