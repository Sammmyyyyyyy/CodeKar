import { useEffect, useState } from "react";
import type { RoomData, RoomRequest } from "./types";
import { PageHeader } from "./PageHeader";

function Player({
  name,
  self,
  winner,
  sample,
}: {
  name: string;
  self: boolean;
  winner: boolean;
  sample: boolean;
}) {
  return (
    <details>
      <summary>
        {name}
        {self ? " (you)" : ""}
      </summary>
      <div className="flex items-center gap-2 flex-wrap py-2">
        <img width={36} src="assets/byte.svg" alt="" />
        <strong>{name}</strong>
        <span>
          {sample ? "Sample badges" : "Match badges"} ·{" "}
          {winner ? "Round winner" : "Contender"}
        </span>
      </div>
    </details>
  );
}

function TrainIcon({ accent }: { accent?: boolean }) {
  return (
    <svg viewBox="0 0 24 12" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="18" height="7" rx="1" fill="currentColor" />
      <rect x="4" y="4" width="3" height="2" fill="var(--bg)" />
      <rect x="9" y="4" width="3" height="2" fill="var(--bg)" />
      <rect
        x="14"
        y="4"
        width="4"
        height="2"
        fill={accent ? "var(--signal)" : "var(--peach)"}
      />
      <rect
        x="19"
        y="5"
        width="3"
        height="3"
        fill={accent ? "var(--signal)" : "var(--primary-color)"}
      />
    </svg>
  );
}

export function Room({
  room,
  request,
  update,
  compact,
}: {
  room: RoomData;
  request: RoomRequest;
  update: (r: RoomData | null) => void;
  compact?: boolean;
}) {
  const [text, setText] = useState(""),
    [error, setError] = useState("");
  const [sending, send] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const round = room.rounds.length - 1;
  const recent = room.rounds.findLastIndex((matches) =>
    matches.some((m) => m.seat >= 0),
  );
  const [selected, select] = useState<number | null>(null);
  useEffect(() => select(null), [round, room.code]);
  const index = selected ?? recent;
  const match = room.rounds[index]?.find((m) => m.seat >= 0);
  const left = Math.max(0, Math.ceil(((match?.end || 0) - room.now) / 1000));
  const active = match && !match.finished && round === index;

  async function chat(help: boolean) {
    if (sending) return;
    send(true);
    try {
      update(
        await request({
          action: "chat",
          room: room.code,
          round: index,
          help,
          text: help ? "Could I get a hint?" : text,
        }),
      );
      if (!help) setText((previous) => (previous === text ? "" : previous));
      setError("");
    } catch (e) {
      setError(String(e));
    } finally {
      send(false);
    }
  }

  const maxScore = match ? Math.max(4, ...match.scores) : 4;
  const progressPct = (i: number) => {
    if (!match) return 8;
    if (match.winner === match.players[i]) return 92;
    return Math.min(
      88,
      Math.max(8, Math.round((match.scores[i] / maxScore) * 84) + 8),
    );
  };

  const chatPanel = match && (
    <div className="chat-drawer-body">
      <div className="chat-drawer-head">
        <h3>{active ? "Hint chat" : "Post-match discussion"}</h3>
        <button
          type="button"
          className="icon-btn"
          aria-label="Close chat drawer"
          onClick={() => setDrawerOpen(false)}
        >
          ✕
        </button>
      </div>
      <p className="chat-subtitle">
        {room.sample ? "Simulated chat · " : ""}
        {active
          ? "Ask for a nudge without leaving your code."
          : "Compare approaches, complexity and edge cases here."}
      </p>
      <div className="messages max-h-52 overflow-auto" role="log">
        {match.messages.length === 0 && (
          <p className="empty-chat">
            No messages yet. Ask for a hint to start.
          </p>
        )}
        {match.messages.map((m, i) => (
          <p key={i}>
            <strong>{m.from}</strong> {m.help ? " · Hint request · " : " · "}
            {m.text}
          </p>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (text.trim()) chat(false);
        }}
      >
        <input
          aria-label="Message opponent"
          placeholder={active ? "Share an approach…" : "Discuss your solution…"}
          maxLength={320}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="tools">
          <button className="action" disabled={sending || !text.trim()}>
            Send
          </button>
          {active && (
            <button
              type="button"
              className="action"
              disabled={sending}
              onClick={(e) => {
                if (e.detail < 2) chat(true);
              }}
            >
              Ask for help
            </button>
          )}
        </div>
      </form>
      {error && <p role="alert">{error}</p>}
    </div>
  );

  if (compact && match) {
    return (
      <div className="match-compact-strip">
        <div className="match-trains" aria-label="Match progress">
          {match.players.map((p, i) => (
            <div key={p} className="train-lane">
              <span className="train-label">
                {p}
                {match.seat === i ? " (you)" : ""} · {match.scores[i]}
              </span>
              <div className="train-track">
                <span
                  className="train-runner"
                  style={{ left: progressPct(i) + "%" }}
                >
                  <TrainIcon accent={match.seat === i} />
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="match-strip-actions">
          {active && (
            <b className="match-clock">
              {match.overtime ? "OT · " : ""}
              {String(Math.floor(left / 60)).padStart(2, "0")}:
              {String(left % 60).padStart(2, "0")}
            </b>
          )}
          <button
            type="button"
            className="action secondary"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((v) => !v)}
          >
            Hint chat ({match.messages.length})
          </button>
          <a href={room.size > 2 ? "#tournaments" : "#battles"}>
            {room.size > 2 ? "Bracket →" : "Room →"}
          </a>
        </div>
        {drawerOpen && (
          <aside className="chat-drawer" aria-label="Hint chat">
            {chatPanel}
          </aside>
        )}
      </div>
    );
  }

  return (
    <div className="match">
      {!compact && (
        <PageHeader
          label={
            (room.size > 2 ? "Tournament" : "1v1 battle") +
            " · " +
            (room.sample ? "Guest preview · Simulated opponent" : "Local room")
          }
          title={room.title || "Battle room"}
        />
      )}
      <div className="matchHead my-3 flex flex-wrap items-center justify-between gap-2">
        <strong>
          {room.sample ? "Sample · " : "Room "}
          <code>{room.code}</code>
        </strong>
        {active && (
          <b>
            {match.overtime ? "Overtime · " : ""}
            {String(Math.floor(left / 60)).padStart(2, "0")}:
            {String(left % 60).padStart(2, "0")}
          </b>
        )}
        <div className="tools">
          {match && (
            <button
              type="button"
              className="action secondary"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              {active ? "Hint chat" : "Discussion"} ({match.messages.length})
            </button>
          )}
          {!compact && (
            <button className="action" onClick={() => update(null)}>
              Leave view
            </button>
          )}
        </div>
      </div>
      {!match ? (
        <>
          <h2>
            Waiting for players · {room.players.length}/{room.size}
          </h2>
          <p>
            Share the code with another local player. The timer starts when
            everyone joins.
          </p>
          <p>{room.players.join("  /  ")}</p>
        </>
      ) : (
        <>
          {room.finished && (
            <div className="match-end-banner">
              <h2>{room.champion ? room.champion + " wins!" : "Draw"}</h2>
              <p>Final scores and post-match discussion below.</p>
            </div>
          )}

          <div className="match-trains" aria-label="Race progress">
            {match.players.map((p, i) => (
              <div key={p} className="train-lane">
                <span className="train-label">
                  {p}
                  {match.seat === i ? " (you)" : ""} · {match.scores[i]}{" "}
                  {room.sample ? "pts" : "passed"}
                </span>
                <div className="train-track">
                  <span
                    className="train-runner"
                    style={{ left: progressPct(i) + "%" }}
                  >
                    <TrainIcon accent={match.seat === i} />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {room.size > 2 &&
            !compact &&
            room.rounds.map((matches, i) => (
              <article key={i} className="panel bracket">
                <h3>
                  Round {i + 1} / {Math.log2(room.size)} ·{" "}
                  {matches.length === 1
                    ? "Final"
                    : matches.length === 2
                      ? "Semifinals"
                      : "Quarterfinals"}
                </h3>
                {matches.map((m, j) => (
                  <p key={j}>
                    {m.players.join(" vs ")} ·{" "}
                    {m.winner
                      ? m.winner +
                        (matches.length === 1 ? " wins" : " advances")
                      : "Playing"}{" "}
                    {m.seat >= 0 && (
                      <button
                        className="action"
                        onClick={() => select(i)}
                        aria-pressed={index === i}
                      >
                        View round
                      </button>
                    )}
                  </p>
                ))}
              </article>
            ))}
          <div className="scores my-6 grid grid-cols-2 gap-2">
            {match.players.map((p, i) => (
              <div key={i}>
                <Player
                  name={p}
                  sample={!!room.sample}
                  self={match.seat === i}
                  winner={match.winner === p}
                />
                <br />
                {match.scores[i]}{" "}
                {room.sample ? "sample points" : "tests passed"} ·{" "}
                {match.tries[i]} {match.tries[i] === 1 ? "try" : "tries"}
              </div>
            ))}
          </div>
          {active && !compact && (
            <a className="action primary" href={"#problem/" + match.slug}>
              Solve problem →
            </a>
          )}

          {drawerOpen ? (
            <aside className="chat-drawer" aria-label="Hint chat">
              {chatPanel}
            </aside>
          ) : (
            <section className="panel match-chat-inline">{chatPanel}</section>
          )}
        </>
      )}
    </div>
  );
}
