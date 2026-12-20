// VS Code Live Server cannot serve the Spring endpoints.
if (location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname)) {
    location.replace("http://127.0.0.1:8094/" + location.hash);
}
import * as api from "./api.js";
const $ = id => document.getElementById(id);
const field=$("source"), lang=$("lang"), form=$("credentials");
const languages={
    JS:["JavaScript","js","function solve(input) {\n    \n}"],
    PYTHON:["Python","py","def solve(data):\n    pass"],
    JAVA:["Java","java","class Solution {\n    // Write your solution here\n}"],
    CPP:["C++","cpp","#include <iostream>\n\nint main() {\n    return 0;\n}"],
    C:["C","c","#include <stdio.h>\n\nint main(void) {\n    return 0;\n}"]
};
for(const [key,[name]] of Object.entries(languages))lang.add(new Option(name,key));
function node(tag,text,css=""){
    const el=document.createElement(tag);
    el.textContent=text;
    el.className=css;
    return el;
}
function theme(value){
    const light=value==="light";
    document.documentElement.dataset.theme=light?"light":"dark";
    $("theme").textContent=light?"☾":"☀";
    $("theme").setAttribute("aria-label",light?"Switch to dark mode":"Switch to light mode");
}
try{theme(localStorage.getItem("codekar:theme"));}catch{theme("dark");}
$("theme").onclick=()=>{
    theme(document.documentElement.dataset.theme==="light"?"dark":"light");
    try{localStorage.setItem("codekar:theme",document.documentElement.dataset.theme);}catch{}
};

let registered=false;
let revision=0, target="problems", catalog=[], current="", editorSync;
const drafts=new Map();
function resetPrivateData(){
    revision++;
    target="problems";
    drafts.clear();
    current="";
    catalog=[];
    field.value="";
    editorSync?.();
    for(const id of ["statement","title","limits","difficulty","records","problems","result"])$(id).replaceChildren();
    $("search").value="";
    $("level").value="";
    form.reset();
    location.replace("#login");
}
window.addEventListener("signed-out",resetPrivateData);
$("logout").onclick=async()=>{
    if(drafts.size && !confirm("Log out and clear your unsaved drafts? Download any code you want to keep first."))return;
    const pending=api.logout();
    api.clearSession();
    resetPrivateData();
    await pending.catch(()=>{});
};
$("show").onclick=()=>{
    const password=form.elements.password;
    password.type=password.type==="password"?"text":"password";
    $("show").textContent=password.type==="password"?"Show":"Hide";
};
form.onsubmit=async event=>{
    event.preventDefault();
    if($("authenticate").disabled)return;
    const data=Object.fromEntries(new FormData(form));
    const signup=location.hash==="#signup";
    const version=revision;
    $("authenticate").disabled=true;
    $("auth-status").textContent="";
    try{
        if(signup){
            await api.register(data);
            if(version!==revision)return;
            registered=true;
            location.hash="login";
            form.elements.password.value="";
        }else{
            await api.login(data.username,data.password);
            if(version!==revision){api.clearSession();return;}
            form.reset();
            location.hash=target;
        }
    }catch(error){if(version===revision)$("auth-status").textContent=error.message;}
    finally{$("authenticate").disabled=false;}
};

function renderCatalog(){
    const list=$("problems");
    const q=$("search").value.trim().toLowerCase();
    list.replaceChildren();
    for(const p of catalog){
        if(!p.title.toLowerCase().includes(q) || ($("level").value && p.difficulty!==$("level").value)) continue;
        const link=node("a","","row");
        link.href="#problem/"+p.slug;
        link.append(node("strong",p.title),node("span",p.difficulty,p.difficulty),node("span","→"));
        list.append(link);
    }
    if(!list.children.length)list.textContent=catalog.length?"No matching problems.":"No problems published yet.";
}
$("search").oninput=$("level").onchange=renderCatalog;
async function loadHistory(version){
    const list=$("records");
    list.textContent="Loading submissions…";
    const rows=await api.history();
    if(version!==revision)return;
    list.replaceChildren();
    for(const item of rows.sort((a,b)=>b.id-a.id)){
        const details=node("details","");
        const stamp=item.createdAt?new Date(item.createdAt).toLocaleString():"";
        const label=node("summary","#"+item.id+" · "+(languages[item.language]?.[0]||item.language)+" · "+item.verdict+"   "+stamp);
        const content=node("div","");
        details.append(label,content);
        list.append(details);
        details.ontoggle=async()=>{
            if(!details.open)return;
            content.textContent="Loading…";
            try{
                const record=await api.submission(item.id);
                if(version!==revision)return;
                const link=node("a",record.problemSlug);
                if(api.validSlug(record.problemSlug))link.href="#problem/"+record.problemSlug;
                content.replaceChildren(link,node("pre",record.code));
            }catch(error){content.textContent=error.message;}
        };
    }
    if(!rows.length)list.textContent="No submissions yet. Choose a problem to get started.";
}

function restore(){
    field.value=drafts.get(current+":"+lang.value) ?? languages[lang.value][2];
    editorSync?.();
    $("result").textContent="Drafts stay in this tab until refresh or logout. Download to keep a copy.";
}
field.oninput=()=>{
    if(current)drafts.set(current+":"+lang.value,field.value);
    $("result").textContent="Edited · Download to keep a copy.";
};
lang.onchange=restore;
$("download").onclick=()=>{
    const anchor=document.createElement("a");
    anchor.download=current+"."+languages[lang.value][1];
    anchor.href=URL.createObjectURL(new Blob([field.value],{type:"text/plain"}));
    anchor.click();
    setTimeout(()=>URL.revokeObjectURL(anchor.href),10000);
};
$("submit").onclick=async()=>{
    const version=revision,source=field.value,language=lang.value;
    if(!source.trim()||source.length>50000){$("result").textContent="Enter 1–50,000 characters.";return;}
    $("submit").disabled=true;
    $("result").textContent="Submitting…";
    try{
        await api.submit(current,language,source);
        if(revision===version)$("result").textContent=source===field.value && language===lang.value?
            "Solution stored. No judge result yet.":"Earlier version stored. Current edits have not been submitted.";
    }catch(error){if(revision===version)$("result").textContent=error.message;}
    finally{$("submit").disabled=false;}
};
function expand(on){
    $("editor").classList.toggle("full",on);
    $("expand").textContent=on?"Exit fullscreen":"Fullscreen";
}
$("expand").onclick=()=>expand(!$("editor").classList.contains("full"));
document.addEventListener("keydown",e=>{if(e.key==="Escape")expand(false);});
const divider=$("divider");
function resize(n){
    const size=Math.max(28,Math.min(60,Math.round(n)));
    $("split").style.setProperty("--left",size+"%");
    divider.setAttribute("aria-valuenow",size);
}
divider.onpointerdown=e=>divider.setPointerCapture(e.pointerId);
divider.onpointermove=e=>{
    if(!divider.hasPointerCapture(e.pointerId))return;
    const box=$("split").getBoundingClientRect();
    resize(100*(e.clientX-box.left)/box.width);
};
divider.onkeydown=e=>{
    if(!["ArrowLeft","ArrowRight"].includes(e.key))return;
    e.preventDefault();
    resize(Number(divider.getAttribute("aria-valuenow"))+(e.key==="ArrowLeft"?-2:2));
};
async function openProblem(slug,version){
    $("split").hidden=true;
    $("problem-status").textContent="Loading problem…";
    const item=await api.problem(slug);
    if(version!==revision)return;
    current=slug;
    $("title").textContent=item.title;
    $("difficulty").textContent=item.difficulty;
    $("difficulty").className=item.difficulty;
    $("limits").textContent=item.timeLimitMs+" ms  ·  "+item.memoryLimitMb+" MB";
    $("statement").textContent=item.statement;
    $("problem-status").textContent="";
    $("split").hidden=false;
    restore();
    if(!editorSync){
        try{
            const module=await import("../assets/monaco.js");
            if(version!==revision)return;
            $("monaco").hidden=false;
            editorSync=module.mount($("monaco"),field,lang,()=>$("download").click());
        }catch{$("monaco").hidden=true;field.hidden=false;}
    }
}
async function route(){
    const version=++revision;
    const path=location.hash.slice(1)||"home";
    const page=path.startsWith("problem/")?"studio":path;
    if(["problems","studio","history"].includes(page)&&!api.username){
        target=path;
        location.replace("#login");
        return;
    }
    const signup=page==="signup",auth=signup||page==="login";
    if(auth && api.username){location.replace("#problems");return;}
    const section=auth?"auth":(["problems","studio","history"].includes(page)?page:"home");
    document.querySelectorAll("main > section").forEach(el=>el.hidden=(el.id||"home")!==(section==="problems"?"library":section));
    document.querySelectorAll(".guest").forEach(el=>el.hidden=!!api.username);
    $("logout").hidden=!api.username;
    $("user").textContent=api.username;
    document.title=({home:"Practice",auth:signup?"Create account":"Log in",studio:"Editor",problems:"Practice",history:"My submissions"})[section]+" | CodeKar";
    expand(false);
    window.scrollTo(0,0);
    form.elements.password.value="";
    if(auth){
        $("auth-title").textContent=$("authenticate").textContent=signup?"Create account":"Log in";
        $("intro").textContent=signup?"Choose a username with letters, numbers or underscores.":"Welcome back. Use your username to log in.";
        $("email-row").hidden=form.elements.email.disabled=!signup;
        form.elements.password.autocomplete=signup?"new-password":"current-password";
        form.elements.password.type="password";
        $("show").textContent="Show";
        $("switch").href=signup?"#login":"#signup";
        $("switch").textContent=signup?"Log in":"Create account";
        $("auth-status").textContent=registered?"Account created. Log in with your new password.":"";
        registered=false;
    }
    try{
        if(section==="problems"){
            $("problems").textContent="Loading problems…";
            const rows=await api.listProblems();
            if(version!==revision)return;
            catalog=rows.filter(p=>api.validSlug(p.slug)&&typeof p.title==="string");
            renderCatalog();
        }else if(section==="studio") await openProblem(path.slice(8),version);
        else if(section==="history")await loadHistory(version);
    }catch(error){
        if(version===revision)$(section==="history"?"records":section==="studio"?"problem-status":"problems").textContent=error.message;
    }
}
window.addEventListener("hashchange",route);
route();
