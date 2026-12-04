import mascotImg from "../public/mascot-transparent.png";
import React, { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Settings2, Send, Sparkles, Heart, Hand, Moon, Loader2 } from "lucide-react";
import { useI18n } from "./i18n";

const localReplies = {
  zh: ["主人，欢迎回来！今天也要保持好奇心呀 ✨", "星星已经为你点亮啦，要不要去看看新文章？", "没有连接模型也没关系，我可以陪你做几个小动作～", "摸摸头！继续加油，你已经做得很棒了！"],
  en: ["Welcome back! Stay curious today ✨", "The stars are lit for you. Want to explore a new article?", "No model connection yet? That's okay, I can still do a few cute actions!", "Head pats! Keep going, you're doing great!"]
};

export function Mascot() {
  const { lang } = useI18n();
  const [open,setOpen]=useState(false), [settings,setSettings]=useState(false), [model,setModel]=useState(()=>localStorage.getItem("jcc-mascot-model")||"gpt-4o-mini"), [base,setBase]=useState(()=>localStorage.getItem("jcc-mascot-endpoint")||"https://api.openai.com/v1"), [apiKey,setApiKey]=useState(""), [input,setInput]=useState(""), [busy,setBusy]=useState(false), [pose,setPose]=useState("idle");
  const [messages,setMessages]=useState([{role:"assistant",content:lang==="zh"?"嗨！我是星璃，你的博客小助手。点点我，或者和我聊聊天吧！":"Hi! I'm Xingli, your little blog companion. Tap me or say hello!"}]);
  const listRef=useRef(null);
  useEffect(()=>{setMessages(m=>m.length===1?[{...m[0],content:lang==="zh"?"嗨！我是星璃，你的博客小助手。点点我，或者和我聊聊天吧！":"Hi! I'm Xingli, your little blog companion. Tap me or say hello!"}]:m)},[lang]);
  useEffect(()=>{if(listRef.current)listRef.current.scrollTop=listRef.current.scrollHeight},[messages,open]);
  useEffect(()=>{localStorage.setItem("jcc-mascot-model",model)},[model]);
  useEffect(()=>{localStorage.setItem("jcc-mascot-endpoint",base)},[base]);
  const sayLocal=(kind)=>{
    const poses={wave:"wave",heart:"heart",sleep:"sleep",idle:"idle"};setPose(poses[kind]||"idle");
    const text=kind==="wave"?(lang==="zh"?"收到！星璃向你挥挥手～":"A little wave from Xingli!"):kind==="heart"?(lang==="zh"?"啾～送你一颗星星爱心！":"A little star-shaped heart for you!"):kind==="sleep"?(lang==="zh"?"嗯……休息一下也很重要，晚安啦。":"A little rest matters too. Sweet dreams!"):localReplies[lang][Math.floor(Math.random()*localReplies[lang].length)];
    setMessages(m=>[...m,{role:"assistant",content:text}]);setOpen(true);window.setTimeout(()=>setPose("idle"),1500);
  };
  const send=async()=>{
    const content=input.trim();if(!content||busy)return;setInput("");setMessages(m=>[...m,{role:"user",content}]);
    if(!apiKey.trim()){setMessages(m=>[...m,{role:"assistant",content:lang==="zh"?"我现在还没有连接 AI 模型哦。你可以先使用下面的互动动作，或在设置里填写模型名称和 API Key。":"I'm not connected to an AI model yet. Try my quick actions, or add a model name and API key in settings."}]);return;}
    setBusy(true);
    try{
      const response=await fetch(`${base.replace(/\/$/,"")}/chat/completions`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${apiKey}`},body:JSON.stringify({model,temperature:0.8,messages:[{role:"system",content:lang==="zh"?"你是星璃，一个活泼、友善的赛博风格博客看板娘。回答简洁、温柔、有一点可爱。":"You are Xingli, a friendly cyber-style blog mascot. Be concise, warm, and playful."},...messages.slice(-8).map(m=>({role:m.role,content:m.content})),{role:"user",content}]})});
      const data=await response.json();if(!response.ok)throw new Error(data.error?.message||`HTTP ${response.status}`);
      setMessages(m=>[...m,{role:"assistant",content:data.choices?.[0]?.message?.content||"…"}]);setPose("heart");window.setTimeout(()=>setPose("idle"),1200);
    }catch(error){setMessages(m=>[...m,{role:"assistant",content:(lang==="zh"?"连接失败：":"Connection failed: ")+error.message}]);}
    finally{setBusy(false);}
  };
  return <div className="mascot-root">
    {open&&<section className="mascot-chat glass" aria-label="Mascot chat">
      <header><div><span className="mascot-status"/> <b>{lang==="zh"?"星璃 · 看板娘":"Xingli · Mascot"}</b><small>{apiKey?model:(lang==="zh"?"本地互动模式":"Local mode")}</small></div><button onClick={()=>setSettings(v=>!v)} title={lang==="zh"?"设置":"Settings"}><Settings2 size={16}/></button><button onClick={()=>setOpen(false)} title={lang==="zh"?"关闭":"Close"}><X size={17}/></button></header>
      {settings?<div className="mascot-settings"><p>{lang==="zh"?"连接 OpenAI 兼容接口：":"Connect an OpenAI-compatible API:"}</p><label>{lang==="zh"?"模型名称":"Model name"}<input value={model} onChange={e=>setModel(e.target.value)} placeholder="gpt-4o-mini"/></label><label>API Base URL<input value={base} onChange={e=>setBase(e.target.value)} placeholder="https://api.openai.com/v1"/></label><label>API Key<input type="password" value={apiKey} onChange={e=>setApiKey(e.target.value)} placeholder="sk-..." autoComplete="off"/></label><small>{lang==="zh"?"Key 仅保存在当前页面内存中，刷新后清空；请求会从浏览器直接发送到你填写的接口。请只使用可信服务商。":"The key stays in page memory and clears on refresh. Requests go directly from your browser to the endpoint. Use a provider you trust."}</small><button className="mascot-primary" onClick={()=>setSettings(false)}>{lang==="zh"?"保存并返回":"Save & back"}</button></div>:<><div className="mascot-messages" ref={listRef}>{messages.map((m,i)=><div className={`mascot-message ${m.role}`} key={i}>{m.content}</div>)}{busy&&<div className="mascot-message assistant"><Loader2 className="spin" size={14}/></div>}</div><div className="mascot-quick"><button onClick={()=>sayLocal("wave")}><Hand size={13}/>{lang==="zh"?"挥手":"Wave"}</button><button onClick={()=>sayLocal("heart")}><Heart size={13}/>{lang==="zh"?"爱心":"Heart"}</button><button onClick={()=>sayLocal("sleep")}><Moon size={13}/>{lang==="zh"?"休息":"Sleep"}</button></div><form className="mascot-compose" onSubmit={e=>{e.preventDefault();send()}}><input value={input} onChange={e=>setInput(e.target.value)} placeholder={lang==="zh"?"和星璃说点什么…":"Say something to Xingli…"}/><button disabled={busy||!input.trim()}><Send size={16}/></button></form></>}
    </section>}
    <div className={`mascot-character ${pose}`}><button className="mascot-speech" onClick={()=>setOpen(v=>!v)}>{lang==="zh"?"点我聊天 ✦":"Chat with me ✦"}</button><button className="mascot-avatar" onClick={()=>{setOpen(v=>!v);setPose("wave");window.setTimeout(()=>setPose("idle"),1200)}} aria-label="Open mascot chat"><img src={mascotImg} alt="Xingli mascot"/><span className="mascot-spark">✦</span></button></div>
    {!open&&<button className="mascot-mini-chat" onClick={()=>setOpen(true)} aria-label="Open chat"><MessageCircle size={17}/></button>}
  </div>;
}
