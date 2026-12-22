import {History} from "./History";
import {Room} from "./Room";
import {Lobby} from "./Lobby";
import {Studio} from "./Studio";
import {Practice} from "./Practice";
import {PageHeader} from "./PageHeader";
import React,{useState,useEffect} from "react";

import {contracts} from "../js/contracts.js";

const duration=s=>Math.floor(s/60)+"m "+Math.floor(s%60)+"s";
const day=t=>new Date(t).toLocaleDateString("sv-SE");
const percent=(n,d)=>d?Math.round(100*n/d)+"%":"—";
const accepted=a=>a.verdict==="ACCEPTED";
function Profile({stats,catalog}){
  const custom=stats.custom||{};
  const [name,setName]=useState(stats.sample&&custom.name||stats.name);
  const [icon,setIcon]=useState(stats.sample&&custom.icon||"byte");
  const solved=new Set(stats.attempts.filter(accepted).map(a=>a.slug));
  const awards=[
    ["terminal","First commit","Submit a solution",stats.attempts.length],
    ["mountain","Summit","Solve three problems",solved.size>=3],
    ["byte","Duelist","Win a match",stats.wins],
    ["disk","Cup holder","Win a tournament",stats.cups],
    ["mountain","Full clear","Solve every problem",catalog.length&&solved.size===catalog.length]
  ];
  return <>
    <div className="kicker">{stats.sample?"Guest · sample activity":"Account"}</div>
    <div className="profileBanner panel"><img src={"assets/"+icon+".svg"} alt="" width="74"/>
      <div><h1>{name||"Guest"}</h1><span>{solved.size} solved · {stats.wins} wins · {stats.cups} {stats.cups===1?"cup":"cups"}</span></div>
    </div>
    {stats.sample&&<div className="tools my-4">
      <label>Display name <input maxLength={22} value={name} onChange={e=>{setName(e.target.value);custom.name=e.target.value}}/></label>
      {["byte","mountain","terminal","disk"].map(i=><button className="action" key={i} aria-label={"Choose "+i} aria-pressed={i===icon} onClick={()=>{setIcon(i);custom.icon=i}}><img alt="" width="26" src={"assets/"+i+".svg"}/></button>)}
    </div>}
    <h2>Badge collection · {awards.filter(a=>a[3]).length}/{awards.length}</h2>
    <div className="awards">{awards.map(([image,title,desc,on])=><article key={title} className="panel">
      <img src={"assets/"+image+".svg"} width="42" alt=""/><h3>{title}</h3><p>{desc}</p><strong>{on?"Unlocked":"Locked"}</strong>
    </article>)}</div>
    <a href="#dashboard">View progress →</a>
  </>
}

function Dashboard({stats,catalog}){
  const rows=stats.attempts.filter(a=>a.verdict!=="SAVED");
  const solved=new Set(rows.filter(accepted).map(a=>a.slug));
  const tried=new Set(rows.map(a=>a.slug));
  const seconds=list=>list.reduce((n,a)=>n+a.seconds,0);
  const date=new Date(),days=new Map();
  for(const a of rows)days.set(day(a.at),(days.get(day(a.at))||0)+1);
  let streak=0;
  if(!days.has(day(date)))date.setDate(date.getDate()-1);
  while(days.has(day(date))){streak++;date.setDate(date.getDate()-1)}
  const groups=Object.groupBy(catalog,p=>contracts[p.slug]?.topic||"Other");
  const topics=Object.entries(groups).map(([name,items])=>{
    const attempts=rows.filter(a=>items.some(i=>i.slug===a.slug));
    return {name,items,attempts,rate:attempts.filter(accepted).length/(attempts.length||1)};
  });
  const weak=topics.filter(t=>t.attempts.length&&t.rate<1).sort((a,b)=>a.rate-b.rate)[0];
  const today=new Date();
  const dates=Array.from({length:14},(_,i)=>day(new Date(today.getFullYear(),today.getMonth(),today.getDate()-13+i)));
  const accuracy=list=>percent(list.filter(accepted).length,list.length);
  const weekly=start=>accuracy(rows.filter(a=>dates.slice(start,start+7).includes(day(a.at))));
  const metrics=[["Solved",solved.size+" / "+catalog.length],["Success rate",accuracy(rows)],["Avg. per problem",tried.size?duration(seconds(rows)/tried.size):"—"],["Active streak",streak+(streak===1?" day":" days")]];
  return <>
    <PageHeader label="Personal analytics" title="Your progress"/>
    <p>{rows.length?rows.length+(rows.length===1?" graded submission · ":" graded submissions · ")+duration(seconds(rows))+" in the editor":"Submit a solution to start tracking progress."} · {stats.sample?"Sample activity · Guest mode":"Local activity"}</p>
    <div className="metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4">{metrics.map(([label,value])=><div key={label}>{label}<strong>{value}</strong></div>)}</div>
    <div className="my-6 grid gap-4 md:grid-cols-2">
      <article className="panel"><h2>Activity</h2><p>Graded submissions · 14 days</p>
        <div className="bars">{dates.map(d=><div key={d} title={d+" · "+(days.get(d)||0)}><small>{days.get(d)||""}</small>
          <i style={{height:Math.max(3,84*(days.get(d)||0)/Math.max(1,...days.values()))}}/><small>{d.slice(-2)}</small></div>)}</div>
        <p>Success rate · previous 7 days {weekly(0)} → latest 7 days {weekly(7)}</p>
      </article>
      <article className="panel"><h2>Topic accuracy</h2>
        {topics.map(t=><div key={t.name} className="topicLine"><span>{t.name}</span><progress max="1" value={t.rate}/>{accuracy(t.attempts)}</div>)}
        {weak && <a href={"#problem/"+(weak.items.find(i=>!solved.has(i.slug))||weak.items[0]).slug}>Review {weak.name} →</a>}
      </article>
    </div>
    <h2>Achievements</h2><a href="#profile">Badge collection →</a>
    <p>{[solved.size&&"First solve",streak>=3&&"Three-day streak",stats.wins&&"Match winner",stats.cups&&"Cup champion"].filter(Boolean).join(" · ")||"Pass every test on one problem to unlock First solve."}</p>
    <h2>Time by problem</h2>
    {catalog.map(p=><a className="timeRow" key={p.slug} href={"#problem/"+p.slug}>{p.title}<span>{solved.has(p.slug)?"Solved":tried.has(p.slug)?"Attempted":"Unsolved"}</span>{duration(seconds(rows.filter(a=>a.slug===p.slug)))}</a>)}
    <p>Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded.</p>
  </>;
}
// Keep match and dashboard updates independent of the Monaco editor.
const outlets = new Map();
export function Outlet({name}){
  const [view,render]=useState(null);
  React.useLayoutEffect(()=>{
    outlets.set(name,render);
    return ()=>outlets.delete(name);
  },[name]);
  return view;
}
export function show(id,page,props){
  const element=page==="history"?<History {...props}/>:page==="studio"?<Studio key={props.item.slug} {...props}>{props.match&&<Room {...props.match} compact/>}</Studio>:page==="practice"?<Practice {...props}/>:page==="profile"?<Profile {...props}/>:page==="loading"?<p role="status">Loading…</p>:page==="error"?<p role="alert">{props.message} <button className="action" onClick={props.retry}>Retry</button></p>:page==="dashboard"?<Dashboard {...props}/>:page==="room"?<Room {...props}/>:page?<Lobby key={page} {...props} tournament={page==="tournaments"}/>:null;
  outlets.get(id)(element);
}
