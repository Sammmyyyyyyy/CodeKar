function loadLocal(key) {
    try { return localStorage.getItem("codekar:"+key); }
    catch { return null; }
}
function saveLocal(key,value) {
    try { localStorage.setItem("codekar:"+key,value); return true; }
    catch { return false; }
}

const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;
function applyTheme(theme) {
    const light=theme==="light";
    root.dataset.theme=light?"light":"dark";
    themeToggle.querySelector("span").textContent=light?"☾":"☀";
    themeToggle.setAttribute("aria-label",light?"Switch to dark mode":"Switch to light mode");
}
let theme=loadLocal("theme");
if(!theme) {
    try { theme=localStorage.getItem("theme"); } catch { theme="dark"; }
}
applyTheme(theme);
themeToggle.addEventListener("click",()=>{
    const next=root.dataset.theme==="dark"?"light":"dark";
    applyTheme(next);
    saveLocal("theme",next);
});
window.addEventListener("pageshow",e=>{
    if(e.persisted) applyTheme(loadLocal("theme")||root.dataset.theme);
});
