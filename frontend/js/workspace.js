// Local practice catalog. No credentials, remote execution or server writes.
const problems = [
    ["two-sum","Two Sum","Arrays","Easy","Return the zero-based indices of two different values that sum to the target. Each input has exactly one pair.","Store previous indices in a map and look for target minus the current value.",["[2,7,11,15], 9","[0,1]"],["[3,2,4], 6","[1,2]"]],
    ["palindrome","Mirror Check","Strings","Easy","Decide if a lowercase word reads the same backwards.","Compare characters at opposite ends.",["level","true"],["code","false"]],
    ["depth","Tree Depth","Trees","Easy","Count nodes along the longest root-to-leaf path. The tree is given in level order with null for missing children.","Add one to the deeper subtree.",["[1,2,3,null,4]","3"],["[]","0"]],
    ["product","Product Except Self","Arrays","Medium","Return an array where each element is the product of every other input value. Avoid division.","Combine prefix and suffix products.",["[1,2,3,4]","[24,12,8,6]"],["[0,3]","[3,0]"]],
    ["islands","Number of Islands","Graphs","Medium","Count connected groups of 1s in a binary grid. Cells connect vertically and horizontally.","Mark visited cells during flood fill.",["[[1,0],[0,1]]","2"],["[[1,1],[0,1]]","1"]],
    ["coins","Coin Change","Dynamic programming","Medium","Find the fewest coins needed to reach the amount. Coins can be reused. Return -1 if impossible.","Build answers from amount zero upward.",["[1,2,5], 11","3"],["[2], 3","-1"]],
    ["word-ladder","Word Ladder","Graphs","Hard","Change one letter at a time from start to end. Every word after start must be in the dictionary. Return the shortest chain length including start, or 0.","Explore all neighbors at one distance before moving to the next.",["hit → cog, [hot,dot,dog,cog]","5"],["hit → cog, [hot]","0"]],
    ["window","Minimum Window","Strings","Hard","Return the shortest substring of s containing every character of t, counting repeats. Return an empty string if none exists. Break ties by earliest start.","Shrink the window while all required counts are satisfied.",["ADOBECODEBANC, ABC","BANC"],["aaab, aab","aab"]]
].map(([id,title,topic,level,prompt,hint,...examples])=>({id,title,topic,level,prompt,hint,examples}));

const byId = id => document.getElementById(id);
function element(tag, text, className="") {
    const el = document.createElement(tag);
    el.textContent = text;
    el.className = className;
    return el;
}
const languages = ["JavaScript","Java","Python"];
const preferred = loadLocal("preferred");
const defaultLanguage = languages.includes(preferred) ? preferred : languages[0];
const categories = [...new Set(problems.map(p=>p.topic))];
function progress(p) {
    if (loadLocal("solved:"+p.id)==="yes") return "Solved";
    return languages.some(lang=>loadLocal("draft:"+p.id+":"+lang)) ? "Draft" : "New";
}
function problemLink(p) {
    const link = element("a","","problem-row");
    link.href = "problem.html?id="+p.id;
    link.append(element("strong",p.title),element("span",p.topic),element("small",p.level,p.level),element("span",progress(p)));
    return link;
}
function library() {
    for(const topic of categories) byId("topic").add(new Option(topic,topic));
    const list=byId("library");
    function render(){
        list.replaceChildren();
        const query=byId("search").value.trim().toLowerCase();
        for(const p of problems) {
            if(!p.title.toLowerCase().includes(query)) continue;
            if(byId("topic").value && byId("topic").value!==p.topic) continue;
            if(byId("difficulty").value && byId("difficulty").value!==p.level) continue;
            if(byId("status").value && byId("status").value!==progress(p)) continue;
            list.append(problemLink(p));
        }
        if(!list.children.length) list.textContent="No matches. Try changing a filter.";
    }
    for(const id of ["search","topic","difficulty","status"]) byId(id).addEventListener("input",render);
    window.addEventListener("pageshow",render);
    render();
}

function problemEditor() {
    const id = new URLSearchParams(location.search).get("id");
    const p = problems.find(item=>item.id===id);
    if (!p) {
        const link=element("a","Choose a practice problem →","back");
        link.href="practice.html";
        document.querySelector("main").replaceChildren(link);
        return;
    }
    document.title=p.title+" | CodeKar";
    document.querySelector("h1").textContent=p.title;
    byId("type").textContent=p.topic+" · "+p.level;
    byId("prompt").textContent=p.prompt;
    byId("hint").textContent=p.hint;
    for(const [input,expected] of p.examples){
        byId("examples").append(sampleCheck(p,input,expected));
    }
    trackPractice(p);
    const lang=byId("lang"), editor=byId("editor"), feedback=byId("feedback");
    const starter = { JavaScript:"function solve(input) {\n    \n}", Java:"class Solution {\n    // Write your solution here\n}", Python:"def solve(data):\n    pass" };
    const last = loadLocal("last:"+p.id);
    lang.value=languages.includes(last)?last:defaultLanguage;
    let current=lang.value;
    const key=()=> "draft:"+p.id+":"+current;
    let dirty=false;
    function restore(){
        editor.value=loadLocal(key()) ?? starter[current];
        feedback.textContent="";
    }
    function save(){
        const ok=saveLocal(key(),editor.value);
        if(ok) { saveLocal("last:"+p.id,current); logDay(); }
        dirty=!ok;
        feedback.textContent=ok?"Draft saved in this browser.":"Storage unavailable. Download your draft.";
        return ok;
    }
    restore();
    editor.oninput=()=>{dirty=true;feedback.textContent="Unsaved changes";};
    byId("save").onclick=save;
    lang.onchange=()=>{
        if(dirty && !save()){lang.value=current;return;}
        current=lang.value;
        restore();
    };
    window.addEventListener("beforeunload",event=>{
        if(dirty){event.preventDefault();event.returnValue=true;}
    });
    const solved=byId("solved");
    solved.checked=progress(p)==="Solved";
    solved.onchange=()=>{
        if(solved.checked)logDay();
        if(!saveLocal("solved:"+p.id,solved.checked?"yes":"no")){
            solved.checked=!solved.checked;
            feedback.textContent="Storage unavailable. Progress could not be saved.";
        }
    };
    byId("export").onclick=()=>{
        const link=document.createElement("a");
        link.href=URL.createObjectURL(new Blob([editor.value],{type:"text/plain"}));
        link.download=p.id+({JavaScript:".js",Java:".java",Python:".py"})[current];
        link.click();
        setTimeout(()=>URL.revokeObjectURL(link.href),10000);
    };
}

function dashboard() {
    activitySummary();
    const name=loadLocal("name");
    if(name) document.querySelector("h1").textContent="Welcome, "+name.slice(0,32);
    for(const state of ["Solved","Draft","New"]){
        const metric=element("article","","panel");
        metric.append(element("small",state),element("strong",problems.filter(p=>progress(p)===state).length));
        byId("metrics").append(metric);
    }
    for(const topic of categories){
        const subset=problems.filter(p=>p.topic===topic);
        const count=subset.filter(p=>progress(p)==="Solved").length;
        const bar=document.createElement("progress");
        bar.max=subset.length;
        bar.value=count;
        bar.setAttribute("aria-label",topic);
        byId("breakdown").append(element("p",topic+" · "+count+"/"+subset.length),bar);
    }
    const pending=problems.filter(p=>progress(p)!=="Solved").sort((a,b)=>Number(progress(b)==="Draft")-Number(progress(a)==="Draft"));
    for(const p of pending.slice(0,3)) byId("continue").append(problemLink(p));
    if(!pending.length) byId("continue").textContent="All eight completed. Revisit a challenge to try a different approach.";
}

function rankings(){
    const scores=[["Sammy",75,1420],["Shaurya",91,1340],["Aarav",68,1650],["Mira",105,1510],["Noor",78,1560],["Zoya",92,1280]];
    function render(){
        const period=byId("period").selectedIndex+1;
        const list=byId("ranks");
        list.replaceChildren();
        scores.sort((a,b)=>b[period]-a[period]).forEach((row,i)=>{
            if(!row[0].toLowerCase().includes(byId("players").value.trim().toLowerCase()))return;
            const item=element("div","","rank-row");
            item.append(element("small","#"+(i+1)),element("strong",row[0]),element("span",row[period]+" pts"));
            list.append(item);
        });
        if(!list.children.length)list.textContent="No matching players.";
    }
    byId("players").oninput=byId("period").onchange=render;
    render();
}
// Track time only on a visible practice page after recent interaction.
// Use local calendar dates so streaks match the user's day.
function dayKey(offset=0) {
    const date=new Date();
    date.setDate(date.getDate()-offset);
    return [date.getFullYear(),date.getMonth()+1,date.getDate()].join("-");
}
function countLocal(key) {
    const n=Number(loadLocal(key));
    return Number.isSafeInteger(n) && n>=0 ? n : 0;
}
function logDay() {
    return saveLocal("day:"+dayKey(),"yes");
}
function trackPractice(p) {
    const clock=byId("practice-clock");
    let lastInput=0;
    let lastTick=performance.now();
    let residual=0;
    const key="seconds:"+p.id;
    function render(seconds){
        clock.textContent=Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0")+" active";
    }
    function tick(){
        const now=performance.now();
        if(lastInput && now-lastInput<60000 && now-lastTick<10000){
            residual+=now-lastTick;
            const seconds=Math.floor(residual/1000);
            if(seconds){
                residual-=seconds*1000;
                const total=countLocal(key)+seconds;
                if(saveLocal(key,total)) {
                    render(total);
                    logDay();
                } else clock.textContent="Time unavailable";
            }
        }
        lastTick=now;
    }
    function active(){
        if(!lastInput)lastTick=performance.now();
        lastInput=performance.now();
    }
    document.querySelector("main").addEventListener("input",active);
    document.querySelector("main").addEventListener("click",active);
    function pause(){tick();lastInput=0;}
    document.addEventListener("visibilitychange",pause);
    window.addEventListener("pagehide",pause);
    setInterval(tick,1000);
    render(countLocal(key));
}

function activitySummary(){
    let days=0;
    const start=loadLocal("day:"+dayKey())?0:1;
    while(loadLocal("day:"+dayKey(start+days))) days++;
    const total=problems.reduce((sum,p)=>sum+countLocal("seconds:"+p.id),0);
    const line=byId("activity");
    line.append(element("strong",days+" day"+(days===1?"":"s")+" in a row"),
        element("span",Math.floor(total/60)+"m "+total%60+"s active"));
    const week=element("div","","week");
    for(let i=6;i>=0;i--){
        const date=new Date();
        date.setDate(date.getDate()-i);
        const practiced=!!loadLocal("day:"+dayKey(i));
        const day=element("span",date.toLocaleDateString("en",{weekday:"short"}),practiced?"played":"");
        day.setAttribute("aria-label",day.textContent+(practiced?", practiced":", no activity"));
        week.append(day);
    }
    line.append(week);
}

// Compare predicted outputs only. Never evaluate user-entered source.
function sampleCheck(p,input,expected){
    const form=element("form","","prediction");
    const label=element("label",input);
    const field=element("input","");
    field.required=true;
    field.maxLength=120;
    field.placeholder="Your predicted output";
    field.autocomplete="off";
    label.append(field);
    const result=element("span","");
    result.setAttribute("role","status");
    const check=element("button","Check");
    const reveal=element("button","Reveal","soft");
    reveal.type="button";
    reveal.onclick=()=>result.textContent="Expected: "+expected;
    field.oninput=()=>result.textContent="";
    form.onsubmit=e=>{
        e.preventDefault();
        let answer=field.value.trim();
        if(expected.startsWith("[")) answer=answer.replace(/\s+/g,"");
        if(p.id==="two-sum" && answer===JSON.stringify(JSON.parse(expected).reverse())) answer=expected;
        result.textContent=answer===expected?"Correct prediction!":"Try again or reveal the answer.";
        logDay();
    };
    form.append(label,check,reveal,result);
    return form;
}

if(byId("profile")){
    byId("preferred").value=defaultLanguage;
    byId("nickname").value=loadLocal("name")||"";
    byId("profile").onsubmit=event=>{
        event.preventDefault();
        const name=byId("nickname").value.trim();
        if(!name){byId("saved").textContent="Enter a display name.";return;}
        const ok=saveLocal("name",name) && saveLocal("preferred",byId("preferred").value);
        byId("saved").textContent=ok?"Preferences saved.":"Browser storage is unavailable.";
    };
}
if(byId("library")) library();
if(byId("editor")) problemEditor();
if(byId("ranks")) rankings();
if(byId("metrics")) {
    dashboard();
    window.addEventListener("pageshow",e=>{if(e.persisted)location.reload();});
}
