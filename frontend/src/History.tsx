import { useState, useEffect } from "react";
import { languages, type Language } from "./drafts";
type RecordRow = {
  id: number;
  language: string;
  verdict: string;
  createdAt?: string;
  problemSlug?: string;
  code?: string;
};
export type Archive = {
  history: () => Promise<RecordRow[]>;
  submission: (id: number) => Promise<{ problemSlug: string; code: string }>;
};
export function History({ api, slug }: { api: Archive; slug?: string }) {
  const [rows, set] = useState<RecordRow[]>();
  const [error, fail] = useState("");
  const [revision, retry] = useState(0);
  useEffect(() => {
    let active = true;
    async function load() {
      const list = await api.history();
      for (const row of list) {
        if (!active) return;
        if (!row.problemSlug || row.code === undefined) {
          const record = await api.submission(row.id);
          row.problemSlug = record.problemSlug;
          row.code = record.code;
        }
      }
      if (active)
        set(
          list
            .filter((r) => !slug || r.problemSlug === slug)
            .sort((a, b) => b.id - a.id),
        );
    }
    load().catch((e) => {
      if (active) fail(e.message);
    });
    return () => {
      active = false;
    };
  }, [api, slug, revision]);
  if (error)
    return (
      <p role="alert">
        {error}{" "}
        <button
          className="action"
          onClick={() => {
            fail("");
            retry(revision + 1);
          }}
        >
          Retry
        </button>
      </p>
    );
  if (!rows) return <p role="status">Loading submissions…</p>;
  return (
    <div id="records">
      {rows.length === 0 && (
        <p>
          No submissions yet. <a href="#problems">Browse problems →</a>
        </p>
      )}
      {rows.map((r) => (
        <details key={r.id}>
          <summary>
            #{r.id} · {r.problemSlug} ·{" "}
            {languages[r.language as Language]?.[0] || r.language} · {r.verdict}{" "}
            · {r.createdAt && new Date(r.createdAt).toLocaleString()}
          </summary>
          <a href={"#problem/" + r.problemSlug}>Open problem</a>
          <pre>{r.code}</pre>
        </details>
      ))}
    </div>
  );
}
