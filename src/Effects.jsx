import React, { useEffect, useState } from "react";
import { ArrowUp, Moon, Sparkles } from "lucide-react";
import { useI18n } from "./i18n";

export function SpaceEffects() {
  useEffect(() => {
    const canvas=document.getElementById("starfield"); if(!canvas) return;
    const ctx=canvas.getContext("2d"); let width=0,height=0,frame=0,stars=[],trails=[];
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize=()=>{
      const ratio=Math.min(window.devicePixelRatio||1,2); width=window.innerWidth;height=window.innerHeight;
      canvas.width=width*ratio;canvas.height=height*ratio;canvas.style.width=width+"px";canvas.style.height=height+"px";
      ctx.setTransform(ratio,0,0,ratio,0,0);
      stars=Array.from({length:Math.min(145,Math.floor(width/8))},()=>({x:Math.random()*width,y:Math.random()*height,r:Math.random()*1.45+.2,a:Math.random()*.55+.12,speed:Math.random()*.2+.025,phase:Math.random()*6}));
    };
    const pointer=e=>{if(reduced)return;trails.push({x:e.clientX,y:e.clientY,life:1,r:Math.random()*2+1});if(trails.length>38)trails.shift();};
    const draw=()=>{
      ctx.clearRect(0,0,width,height);
      stars.forEach(s=>{s.y-=s.speed;if(s.y<-3){s.y=height+3;s.x=Math.random()*width;}const twinkle=.7+.3*Math.sin(Date.now()*.001+s.phase);ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(177,164,255,${s.a*twinkle})`;ctx.fill();});
      trails=trails.filter(p=>p.life>.04);
      trails.forEach(p=>{ctx.beginPath();ctx.arc(p.x,p.y,p.r*p.life,0,Math.PI*2);ctx.fillStyle=`rgba(112,202,255,${p.life*.65})`;ctx.shadowBlur=12;ctx.shadowColor="#8f6bff";ctx.fill();ctx.shadowBlur=0;p.life-=.035;});
      frame=requestAnimationFrame(draw);
    };
    resize();draw();window.addEventListener("resize",resize);window.addEventListener("pointermove",pointer,{passive:true});
    return()=>{cancelAnimationFrame(frame);window.removeEventListener("resize",resize);window.removeEventListener("pointermove",pointer);};
  },[]);
  useEffect(()=>{
    const cleanups=[];
    const cards=[...document.querySelectorAll(".tilt-card")];
    cards.forEach(el=>{
      const move=e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty("--rx",`${-y*5}deg`);el.style.setProperty("--ry",`${x*7}deg`);el.style.setProperty("--mx",`${(x+.5)*100}%`);el.style.setProperty("--my",`${(y+.5)*100}%`);};
      const leave=()=>{el.style.setProperty("--rx","0deg");el.style.setProperty("--ry","0deg");};
      el.addEventListener("pointermove",move);el.addEventListener("pointerleave",leave);
      cleanups.push(()=>{el.removeEventListener("pointermove",move);el.removeEventListener("pointerleave",leave);});
    });
    const magnets=[...document.querySelectorAll(".magnetic")];
    magnets.forEach(el=>{
      const move=e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.12}px,${(e.clientY-r.top-r.height/2)*.18}px)`;};
      const leave=()=>{el.style.transform="translate(0,0)";};
      el.addEventListener("pointermove",move);el.addEventListener("pointerleave",leave);
      cleanups.push(()=>{el.removeEventListener("pointermove",move);el.removeEventListener("pointerleave",leave);});
    });
    return()=>cleanups.forEach(fn=>fn());
  });
  return <canvas id="starfield" className="starfield" aria-hidden="true"/>;
}

export function ReadingTools() {
  const {t}=useI18n();
  const [progress,setProgress]=useState(0),[reading,setReading]=useState(false),[showTop,setShowTop]=useState(false);
  useEffect(()=>{
    const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?Math.min(100,Math.round(window.scrollY/max*100)):0);setShowTop(window.scrollY>420);};
    window.addEventListener("scroll",update,{passive:true});update();return()=>window.removeEventListener("scroll",update);
  },[]);
  useEffect(()=>{document.body.classList.toggle("reading-mode",reading);return()=>document.body.classList.remove("reading-mode");},[reading]);
  const toggleGlow=()=>document.body.classList.toggle("extra-glow");
  return <>
    <div className="reading-progress"><span style={{width:`${progress}%`}}/></div>
    <div className="floating-tools">
      {showTop&&<button title={t("top")} onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}><ArrowUp size={18}/></button>}
      <button title={t("immersive")} className={reading?"selected":""} onClick={()=>setReading(v=>!v)}><Moon size={17}/></button>
      <button title={t("glow")} onClick={toggleGlow}><Sparkles size={17}/></button>
    </div>
  </>;
}
