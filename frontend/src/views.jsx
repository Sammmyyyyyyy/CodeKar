import {Profile} from "./Profile";
import {Dashboard} from "./Dashboard";
import {History} from "./History";
import {Room} from "./Room";
import {Lobby} from "./Lobby";
import {Studio} from "./Studio";
import {Practice} from "./Practice";
import {PageHeader} from "./PageHeader";
import React,{useState,useEffect} from "react";

import {contracts} from "../js/contracts.js";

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
