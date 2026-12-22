// VS Code Live Server cannot serve the Spring endpoints.
if (location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname)) {
    location.replace("http://127.0.0.1:8094/" + location.hash);
}
import * as server from "./api.js";
import * as guest from "./guest.js";
import {show,display,parseHash,remember} from "./arena.js";

import {contracts} from "./contracts.js";
const preview=document.documentElement.dataset.preview==="true";
let api = server;
const $ = id => document.getElementById(id);
const form=$("credentials");
const languages={JS:["JavaScript","js"],PYTHON:["Python","py"],JAVA:["Java","java"],CPP:["C++","cpp"],C:["C","c"]};
function node(tag,text,css=""){
    const el=document.createElement(tag);
    el.textContent=text;
    el.className=css;
    return el;
}
function loading(el, message) {
    const status=node("span", message, "loading");
    status.setAttribute("role","status");
    el.replaceChildren(status);
}
function failure(el, error, retry) {
    const button = node("button", "Try again", "action");
    button.onclick = retry;
    const message=node("p", error.message);
    message.setAttribute("role","alert");
    el.replaceChildren(message, button);
}
let registered=false, expired=false;
let revision=0, target="problems", catalog=[], current;
const saved=new Set();

let recent=[],room=null, stats={attempts:[]}, poll, generation=0;
let arenaReady=true;
const extraPages=["dashboard","battles","tournaments","profile"];
const protectedPages=["problems","studio","history",...extraPages];

async function request(payload){
    const before=generation;
    const response=await api.arena(payload,"");
    if(before!==generation)throw Error("Session ended.");
    return response;
}
function clearArena(){
    generation++;recent=[];

    arenaReady=true;
    stats={attempts:[]};
    updateRoom(null);
    show("extra",null);
}
function renderExtra(){
    const page=location.hash.slice(1);
    if(extraPages.includes(page)&&!stats.ranking){
        show("extra","loading");
        return;
    }
    const inRoom=room && page===(room.size>2?"tournaments":"battles");
    const props={recent,room,request,catalog,stats,update:updateRoom,join:next=>{
        updateRoom(next);
        location.hash=next.size>2?"tournaments":"battles";
    }};
    show("extra",extraPages.includes(page)?(inRoom?"room":page):null,props);
    const m=myMatch();
    if(current&&page==="problem/"+current.slug)show("studio","studio",{item:current,api,user:api.username,guest:api===guest,match:m&&page==="problem/"+m.slug?props:null,submit:submitCode});
}
function myMatch(){
    return room?.rounds.at(-1)?.find(m=>m.seat>=0);
}
function updateRoom(next){
    clearTimeout(poll);
    room=next;if(next)recent=remember(recent,next);
    $("connection").textContent="";
    renderExtra();
    if(!next)return;
    poll=setTimeout(async()=>{
        try{
            const data=await request({action:"state",room:next.code});
            if(room===next)updateRoom(data);
        }catch(e){
            if(room!==next)return;
            $("connection").textContent=e.message;
            poll=setTimeout(()=>{if(room===next)updateRoom(next)},3000);
        }
    },next.finished?2500:1000);
}
function stateOf(slug){
    if(!arenaReady)return "Unrated";
    const rows=stats.attempts.filter(a=>a.slug===slug);
    return rows.some(a=>a.verdict==="ACCEPTED")?"Solved":(rows.length||saved.has(slug))?"Attempted":"Unsolved";
}
function resetPrivateData(){
    clearArena();
    revision++;
    $("expiry").hidden=true;
    target=expired && /^#(history|problems|problem\/[a-z0-9-]+)$/i.test(location.hash)
        ? location.hash.slice(1) : "problems";
    saved.clear();
    current=null;
    $("records").replaceChildren();
    form.reset();
    location.replace("#login");
}
window.addEventListener("session-warning",()=>{$("expiry").hidden=false;});
window.addEventListener("signed-out",()=>{
    expired=true;
    resetPrivateData();
});
window.addEventListener("pageshow",api.checkExpiry);
document.addEventListener("visibilitychange",api.checkExpiry);
async function logout(){
    if(api===guest&&!confirm("Exit and clear sample history? Drafts stay in this browser."))return;
    const wasGuest=api===guest;
    const pending=api.logout();
    api.clearSession();
    api=server;
    resetPrivateData();
    if(wasGuest)location.replace("#home");
    await pending.catch(()=>{});
}
$("show").onclick=()=>{
    const password=form.elements.password;
    password.type=password.type==="password"?"text":"password";
    $("show").textContent=password.type==="password"?"Show":"Hide";
    $("show").setAttribute("aria-label",$("show").textContent+" password");
};
form.onsubmit=async event=>{
    if(preview){event.preventDefault();return;}
    event.preventDefault();
    if($("authenticate").disabled)return;
    const data=Object.fromEntries(new FormData(form));
    const signup=location.hash==="#signup";
    if(!data.password.trim() || data.password.length<8 || new TextEncoder().encode(data.password).length>72){
        $("auth-status").textContent="Use 8–24 characters, including at least one non-space character, within 72 bytes.";
        form.elements.password.focus();
        return;
    }
    const version=revision;
    $("authenticate").disabled=true;
    $("authenticate").textContent=signup?"Creating account…":"Logging in…";
    $("auth-status").textContent="";
    try{
        if(signup){
            await server.register(data);
            if(version!==revision)return;
            registered=true;
            location.hash="login";
            form.elements.password.value="";
        }else{
            await server.login(data.username,data.password);
            if(version!==revision){server.clearSession();return;}
            if(api===guest){
                guest.clearSession();api=server;clearArena();saved.clear();
                current=null;$("records").replaceChildren();
            }
            form.reset();
            location.hash=target;
            target="problems";
        }
    }catch(error){if(version===revision)$("auth-status").textContent=error.message;}
    finally{
        $("authenticate").disabled=false;
        $("authenticate").textContent=location.hash==="#signup"?"Create account":"Log in";
    }
};

async function loadHistory(version){
    const list=$("records");
    loading(list,"Loading submissions…");
    const rows=await api.history();
    if(version!==revision)return;
    list.replaceChildren();
    for(const item of rows.sort((a,b)=>b.id-a.id)){
        const details=node("details","");
        const stamp=item.createdAt?new Date(item.createdAt).toLocaleString():"";
        const label=node("summary","");
        label.append(node("strong","#"+item.id),node("span",languages[item.language]?.[0]||item.language),
            node("time",stamp),node("span",item.verdict,"verdict"));
        const content=node("div","");
        let loaded=false;
        details.append(label,content);
        list.append(details);
        details.ontoggle=async()=>{
            if(!details.open || loaded)return;
            loaded=true;
            loading(content,"Loading code…");
            try{
                const record=await api.submission(item.id);
                if(version!==revision)return;
                const link=node("a","Open problem · "+record.problemSlug);
                if(api.validSlug(record.problemSlug))link.href="#problem/"+record.problemSlug;
                content.replaceChildren(link,node("pre",record.code));
            }catch(error){
                loaded=false;
                if(version===revision)failure(content,error,()=>details.ontoggle());
            }
        };
    }
    if(!rows.length){
        const link=node("a","Browse problems →","action primary");
        link.href="#problems";
        const empty=node("div","","empty");
        empty.append(node("strong","No submissions yet"),node("p","Your saved solutions will appear here."),link);
        list.append(empty);
    }
}

async function submitCode(code,language,seconds){
 const {slug}=current,m=myMatch(),playing=m&&!m.finished&&m.slug===slug,session=generation;
 if(contracts[slug]&&(arenaReady||playing)){
 const result=await request({action:"attempt",slug,language,code,seconds,...(playing?{room:room.code,round:room.rounds.length-1}:{})});
 if(api===guest){
 await guest.submit(slug,language,code,"UNGRADED");
 if(playing&&room&&session===generation)updateRoom(guest.arena({action:"state",room:room.code}));
 return playing?"Sample round complete · View the room for results.":"Saved in guest history · Code was not graded.";
 }
 return result.verdict.replaceAll("_"," ")+" · "+result.passed+"/"+result.total+" tests passed.";
 }
 await api.submit(slug,language,code);
 if(session===generation)saved.add(slug);
 return "Saved without grading.";
}
async function openProblem(slug,version){
 show("studio","loading");
 const item=await api.problem(slug);
 if(version!==revision)return;
 current=item;
 renderExtra();
}
async function route(){
    const version=++revision;
    const path=parseHash(location.hash);

    if(!api.username&&(path.startsWith("problem/")||protectedPages.includes(path))){
        guest.startGuest();
        api=guest;
    }
    if(path==="guest"){
        if(!server.username && !guest.username){

            guest.startGuest();
            api=guest;
        }
        location.replace("#problems");
        return;
    }
    current=null;show("studio",null);
    document.querySelector("#history > p").textContent=api===guest
        ?"Guest mode · Sample history and your ungraded attempts reset on refresh or exit."
        :"Open a submission to see your code. Pending solutions are saved but haven’t been graded.";
    const page=path.startsWith("problem/")?"studio":path;
    if(protectedPages.includes(page)&&!api.username){
        target=path;
        location.replace("#login");
        return;
    }
    const signup=page==="signup",auth=signup||page==="login";
    if(auth && server.username){location.replace("#problems");return;}
    const section=auth?"auth":(protectedPages.includes(page)?page:"home");
    display(section,{username:api.username,guest:api===guest,onLogout:logout});
    document.title=({profile:"Profile",home:"Practice & compete",dashboard:"Progress",battles:"Battles",tournaments:"Tournaments",auth:signup?"Create account":"Log in",studio:"Editor",problems:"Practice",history:"My submissions"})[section]+" | CodeKar";

    window.scrollTo(0,0);
    form.elements.password.value="";
    if(auth){
        $("auth-title").textContent=signup?"Create account":"Welcome back.";
        $("authenticate").textContent=signup?"Create account":"Log in";
        $("intro").textContent=signup?"Choose a username with letters, numbers or underscores.":"Log in to pick up where you left off.";
        $("email-row").hidden=!signup;
        form.elements.email.disabled=preview||!signup;
        if(preview)$("intro").textContent="Account preview · Sign-in is unavailable here. Continue as a guest to explore every page.";
        form.elements.password.autocomplete=signup?"new-password":"current-password";
        form.elements.password.type="password";
        $("show").textContent="Show";
        $("show").setAttribute("aria-label","Show password");
        $("prompt").textContent=signup?"Already have an account?":"New to CodeKar?";
        $("switch").href=signup?"#login":"#signup";
        $("switch").textContent=signup?"Log in":"Create account";
        $("auth-status").textContent=registered?"Account created. Log in with your new password.":"";
        if(expired)$("auth-status").textContent="Your session expired. Log in again to continue.";
        registered=expired=false;
    }
    renderExtra();
    if(version>1 && section!=="studio"){
        const heading=document.querySelector("main > section:not([hidden]) h1");
        if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
    }
    try{

        if(section==="problems"||extraPages.includes(section)){
            show("practice","loading");
            const [rows,activity]=await Promise.all([api.listProblems(),request({action:"stats"}).catch(error=>{
                if(section!=="problems")throw error;
                return null;
            })]);
            if(version!==revision)return;
            arenaReady=!!activity;
            catalog=rows;stats=activity||{attempts:[]};
            if(section==="problems") show("practice","practice",{ready:arenaReady,guest:api===guest,rows:rows.map(p=>({...p,status:stateOf(p.slug),topic:contracts[p.slug]?.topic||"Other"}))});
            renderExtra();
        }else if(section==="studio") await openProblem(path.slice(8),version);
        else if(section==="history")await loadHistory(version);
    }catch(error){
        if(version!==revision)return;
        if(extraPages.includes(section)||section==="problems")show(section==="problems"?"practice":"extra","error",{message:error.message,retry:route});
        else if(section==="studio")show("studio","error",{message:error.message,retry:route});else failure($("records"),error,route);
    }
}
window.addEventListener("hashchange",route);
route();
