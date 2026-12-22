import {Guide} from "./Guide";
import {Scene,Motivation} from "./Scene";
import {PageHeader} from "./PageHeader";
import {Navbar} from "./Navbar";
import React from "react";
import {Outlet} from "./views.jsx";

const preview=document.documentElement.dataset.preview==="true";
function Hero({page,motion}){
  return (<section className={motion.paused?"hero still":"hero"} hidden={page!=="home"}>

        {page==="home"&&<Scene home {...motion}/>}
        <div className="hero-content">
            <div className="hero-badge"><span aria-hidden="true"></span><Motivation paused={motion.paused||page!=="home"}/></div>
            <h1 className="hero-title"><strong>Less scroll.</strong> <span>More code.</span></h1>
            <p className="hero-description">{preview?"Practice in five languages. Try a simulated battle or chase a new badge.":"Practice DSA. Race a friend. Trade hints when you get stuck."}</p>
            <div className="hero-actions">
                <a href="#problems" className="btn-primary">Start practicing →</a>
                {preview?<a href="#history" className="btn-secondary">View submissions</a>:<a href="#battles" className="btn-secondary">1v1 battles</a>}
            </div>

        </div>
    </section>);
}

function Account({page,motion}){
  return (<section id="auth" hidden={page!=="auth"}>
        {page==="auth"&&<Scene home={false} {...motion}/>}<div className="auth-card">
        <div className="ticket-line">
            <img width="36" height="36" src="assets/byte.svg" alt=""/>
            <span>Practice club</span>
        </div>
        <h1 id="auth-title"></h1>
        <p id="intro"></p>
        <button type="button" className="action google" disabled><b aria-hidden="true">G</b> Sign in with Google <small>Preview</small></button>
        <form method="post" id="credentials">
        <fieldset disabled={preview}>
            <label>Username<input name="username" pattern="[A-Za-z0-9_]+" title="Use letters, numbers or underscores" required maxLength="32" autoComplete="username" placeholder="Your username"/></label>
            <label id="email-row">Email<input name="email" type="email" required autoComplete="email" maxLength="200" placeholder="you@example.com"/></label>
            <label htmlFor="password">Password</label><span className="password"><input id="password" type="password" required name="password" minLength="8" maxLength="24" placeholder="8–24 characters" autoComplete="current-password"/>
            <button type="button" id="show" aria-controls="password" aria-label="Show password">Show</button></span>
            <button className="action primary" id="authenticate"></button>
            </fieldset><p role="status" id="auth-status"></p>
        </form>
        <span id="prompt"></span> <a id="switch"></a>
        <div className="ticket-bottom"><a className="action primary" href="#guest">Continue as guest ↗</a></div>
        </div>
    </section>);
}

function Practice({page}){
return <section id="library" className="page" hidden={page!=="problems"}><PageHeader label="Problem library" title="Practice"/><Outlet name="practice"/></section>}
function Studio({page}){
return <section id="studio" className="page" hidden={page!=="studio"}><a href="#problems">← All problems</a><Outlet name="studio"/></section>}
function History({page}){
  return (<section className="page" id="history" hidden={page!=="history"}>
        <img className="glyph" width="40" height="40" alt="" src="assets/disk.svg"/>
        <PageHeader label="Code archive" title="My submissions"/>
        <p>Open a submission to see your code. Pending solutions are saved but haven’t been graded.</p>
        <div id="records" className="panel" aria-label="Submission history" role="region"></div>
    </section>);
}

export function App({page,session}){
  const [paused,pause]=React.useState(false);const motion={paused,toggle:()=>pause(v=>!v)};
  return <>
<a className="skip" href="#main" id="skip" onClick={e=>{e.preventDefault();document.getElementById("main").focus()}}>Skip to content</a>
<Navbar page={page} session={session}/>
<main id="main" tabIndex="-1">
    <p id="expiry" role="status" hidden>Session ending soon. Download drafts before sign-out clears them.</p>

    <Hero motion={motion} page={page}/>
    {page==="home"&&<Guide paused={paused}/>}
    <Account motion={motion} page={page}/>
    <div id="connection" role="status"></div><section id="extra" className="page" hidden={!["dashboard","battles","tournaments","profile"].includes(page)}><Outlet name="extra"/></section>
    <Practice page={page}/>
    <Studio page={page}/>
    <History page={page}/>
</main>
</>;
}
