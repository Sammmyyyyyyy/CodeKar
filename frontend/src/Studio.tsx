import {
  useEffect,
  useState,
  useRef,
  type ReactNode,
  type CSSProperties,
} from "react";
import { History, type Archive } from "./History";
import {
  draftKey,
  readDraft,
  saveDraft,
  languages,
  type Language,
} from "./drafts";
import { starter } from "../js/starter.js";
import { contracts } from "../js/contracts.js";
import type { Problem } from "./Practice";
type Props = {
  item: Problem & {
    statement: string;
    timeLimitMs: number;
    memoryLimitMb: number;
  };
  user: string;
  guest: boolean;
  api: Archive;
  children: ReactNode;
  submit: (code: string, lang: string, seconds: number) => Promise<string>;
};
let styles: Promise<void> | undefined;
function loadStyles() {
  return (styles ??= new Promise<void>((resolve, reject) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "assets/monaco.css";
    link.onload = () => resolve();
    link.onerror = () => {
      styles = undefined;
      link.remove();
      reject(Error("Styles unavailable"));
    };
    document.head.append(link);
  }));
}
export function Studio({ item, user, guest, api, children, submit }: Props) {
  const { slug } = item;
  const [history, tab] = useState(false);
  const [width, resize] = useState(40);
  const [full, expand] = useState(false);
  const [lang, language] = useState<Language>("JS");
  const title = useRef<HTMLHeadingElement>(null);
  const spent = useRef(0);
  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    let last = Date.now();
    const activity = () => {
      last = Date.now();
    };
    const events = ["keydown", "pointerdown", "wheel", "input"];
    events.forEach((name) => document.addEventListener(name, activity));
    const timer = setInterval(() => {
      if (!document.hidden && Date.now() - last < 60000) spent.current++;
    }, 1000);
    return () => {
      clearInterval(timer);
      events.forEach((name) => document.removeEventListener(name, activity));
    };
  }, []);
  useEffect(() => {
    if (!full) return;
    const elements = document.querySelectorAll<HTMLElement>(
      ".shell,#skip,#split article,#divider,#studio > a",
    );
    elements.forEach((el) => (el.inert = true));
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) expand(false);
    };
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("keydown", escape);
      elements.forEach((el) => (el.inert = false));
    };
  }, [full]);
  const limit = (n: number) =>
    resize(Math.max(28, Math.min(60, Math.round(n))));
  const example = (contracts as Record<string, { example: string }>)[slug]
    ?.example;
  const [busy, pending] = useState(false);
  return (
    <div id="split" style={{ "--left": width + "%" } as CSSProperties}>
      <article className="panel">
        <div className="tools">
          {["Description", "Submissions"].map((t, i) => (
            <button
              key={t}
              className="action"
              aria-pressed={history === !!i}
              onClick={() => tab(!!i)}
            >
              {t}
            </button>
          ))}
        </div>
        <h1 ref={title} tabIndex={-1} id="title">
          {item.title}
        </h1>
        {history ? (
          <History api={api} slug={slug} />
        ) : (
          <>
            <span className={item.difficulty}>{item.difficulty}</span>
            <p id="limits">
              {item.timeLimitMs} ms · {item.memoryLimitMb} MB
            </p>
            <div id="statement">{item.statement}</div>
            {example && <p id="example">Example · {example}</p>}
          </>
        )}
        <div id="match">{children}</div>
      </article>
      <div
        role="separator"
        tabIndex={0}
        aria-orientation="vertical"
        aria-valuemin={28}
        aria-valuemax={60}
        aria-valuenow={width}
        id="divider"
        aria-label="Resize problem panel"
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
          const box = e.currentTarget.parentElement!.getBoundingClientRect();
          limit((100 * (e.clientX - box.left)) / box.width);
        }}
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
            limit(width + (e.key === "ArrowLeft" ? -2 : 2));
          }
        }}
      />
      <section id="editor" className={"panel" + (full ? " full" : "")}>
        <div className="kicker">Code editor</div>
        <Code
          key={lang}
          {...{ lang, language, slug, user, guest, full, expand, busy }}
          submit={async (code) => {
            pending(true);
            try {
              const result = await submit(code, lang, spent.current);
              spent.current = 0;
              tab(false);
              return result;
            } finally {
              pending(false);
            }
          }}
        />
      </section>
    </div>
  );
}
function Code({
  lang,
  language,
  slug,
  user,
  guest,
  full,
  expand,
  busy,
  submit,
}: {
  lang: Language;
  language: (v: Language) => void;
  slug: string;
  user: string;
  guest: boolean;
  full: boolean;
  expand: (v: boolean) => void;
  busy: boolean;
  submit: (s: string) => Promise<string>;
}) {
  const key = draftKey(guest ? "guest" : "account:" + user, slug, lang);
  const initial = () =>
    Object.hasOwn(contracts, slug) ? starter(slug, lang) : "";
  const [code, set] = useState<string>(() => readDraft(key, initial()));
  const [message, notify] = useState(
    guest
      ? "Guest · Ungraded. Drafts stay in this browser."
      : "Drafts stay in this browser.",
  );
  const [ready, mounted] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const download = useRef<HTMLButtonElement>(null);
  const current = useRef(code);
  const sync = useRef<(s: string) => void>(null);
  function edit(s: string) {
    current.current = s;
    set(s);
    notify(
      saveDraft(key, s)
        ? "Draft saved locally."
        : "Storage unavailable. Download to keep your draft.",
    );
  }
  useEffect(() => {
    let active = true;
    let dispose: (() => void) | undefined;
    const path = new URL("assets/monaco.js", document.baseURI).href;
    Promise.all([
      import(/* @vite-ignore */ path),
      loadStyles(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => []),
    ])
      .then(([module]) => {
        if (!active) return;
        const editor = module.mount(
          host.current,
          current.current,
          lang,
          edit,
          () => download.current?.click(),
        );
        sync.current = editor.set;
        dispose = editor.dispose;
        mounted(true);
      })
      .catch(() => {
        if (active)
          notify("Basic editor active. Download and submit still work.");
      });
    return () => {
      active = false;
      dispose?.();
    };
  }, []);
  const ext = languages[lang][1];
  return (
    <>
      <div className="tools">
        <select
          id="lang"
          disabled={busy}
          aria-label="Programming language"
          value={lang}
          onChange={(e) => language(e.target.value as Language)}
        >
          {Object.entries(languages).map(([k, v]) => (
            <option key={k} value={k}>
              {v[0]}
            </option>
          ))}
        </select>
        <button
          className="action"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              notify("Code copied.");
            } catch {
              notify("Clipboard unavailable. Copy manually.");
            }
          }}
        >
          Copy
        </button>
        <button
          className="action"
          onClick={() => {
            if (confirm("Replace this draft with starter code?")) {
              edit(initial());
              sync.current?.(initial());
            }
          }}
        >
          Reset
        </button>
        <button
          className="action"
          ref={download}
          onClick={() => {
            const a = document.createElement("a");
            a.download = slug + "." + ext;
            a.href = URL.createObjectURL(
              new Blob([code], { type: "text/plain" }),
            );
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 10000);
          }}
        >
          Download
        </button>
        <button
          className="action"
          aria-pressed={full}
          onClick={() => expand(!full)}
        >
          {full ? "Exit fullscreen" : "Fullscreen"}
        </button>
      </div>
      <div className="file-bar">
        <span id="filename">solution.{ext}</span>
        <span>{code.length.toLocaleString()} / 50,000</span>
      </div>
      <div ref={host} id="monaco" hidden={!ready} />
      <textarea
        id="source"
        hidden={ready}
        aria-label="Solution"
        spellCheck={false}
        value={code}
        maxLength={50000}
        onChange={(e) => edit(e.target.value)}
      />
      <div className="tools">
        <button
          className="primary action"
          id="submit"
          disabled={busy}
          onClick={async () => {
            if (!code.trim() || code.length > 50000)
              return notify("Enter 1–50,000 characters.");
            notify("Submitting…");
            try {
              const result = await submit(code);
              notify(
                result +
                  (current.current !== code
                    ? " Submitted the previous draft."
                    : ""),
              );
            } catch (e) {
              notify(String(e));
            }
          }}
        >
          {guest ? "Save attempt" : "Submit solution"}
        </button>
        <a href="#history">My submissions →</a>
      </div>
      <p id="result" role="status">
        {message}
      </p>
    </>
  );
}
