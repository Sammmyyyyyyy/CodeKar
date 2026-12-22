import {Dashboard} from "./Dashboard";
import {History} from "./History";
import {Room} from "./Room";
import {Lobby} from "./Lobby";
import {Studio} from "./Studio";
import {Practice} from "./Practice";
import {PageHeader} from "./PageHeader";
import React,{useState,useEffect} from "react";

import {contracts} from "../js/contracts.js";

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
