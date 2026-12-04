import React, { useEffect, useState } from "react";
import { useI18n } from "./i18n";
export default function LoadingScreen(){
 const {lang}=useI18n();const [visible,setVisible]=useState(()=>window.location.search.includes("noload")?false:!sessionStorage.getItem("jcc-loaded"));const [progress,setProgress]=useState(0);
 useEffect(()=>{if(!visible)return;const start=Date.now();const tick=()=>{const p=Math.min(100,Math.round((Date.now()-start)/1450*100));setProgress(p);if(p>=100){sessionStorage.setItem("jcc-loaded","1");setTimeout(()=>setVisible(false),250)}else requestAnimationFrame(tick)};const id=requestAnimationFrame(tick);return()=>cancelAnimationFrame(id)},[visible]);
 if(!visible)return null;return <div className="loading-screen"><div className="loading-stars"/><div className="loading-logo">✦</div><div className="loading-title">JCC's BLOG</div><p>{lang==="zh"?"正在穿越星际，加载你的宇宙…":"TRAVERSING THE STARS…"}</p><div className="loading-track"><span style={{width:`${progress}%`}}/></div><small>{progress}%</small></div>
}
