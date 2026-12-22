import { useEffect, useRef } from "react";
const features = [
  [
    "Practice",
    "Pick your topic, dial in the difficulty and keep your drafts between sessions.",
    "problems",
  ],
  [
    "Compete",
    "Same problem. Same clock. Race a friend in a local room.",
    "battles",
  ],
  [
    "Collaborate",
    "Trade a hint mid-match, then walk through each other’s approach.",
    "battles",
  ],
];
export function Guide({ paused }: { paused: boolean }) {
  const guide = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            e.target.classList.add("seen");
            observer.unobserve(e.target);
          }
      },
      { threshold: 0.1 },
    );
    guide.current
      ?.querySelectorAll("section")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <section className="guide" ref={guide} data-paused={paused}>
      <div className="page">
        <ul className="languages" aria-label="Supported languages">
          {["JavaScript", "Python", "Java", "C++", "C"].map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <section>
          <div className="kicker">What is CodeKar?</div>
          <h2>
            Practice DSA, race a friend, <span>trade hints.</span>
          </h2>
        </section>
        {features.map(([title, desc, path], i) => (
          <section
            key={title}
            className="grid items-center gap-8 md:grid-cols-2"
          >
            <div className={i === 1 ? "md:order-last" : ""}>
              <div className="kicker">0{i + 1} / Guest preview</div>
              <h2>{title}</h2>
              <p>{desc}</p>
              <a href={"#" + path}>{title} →</a>
            </div>
            {["dark", "light"].map((t) => (
              <img
                className={"shot " + t}
                loading="lazy"
                width={1100}
                height={740}
                key={t}
                src={"assets/" + title.toLowerCase() + "-" + t + ".jpg"}
                alt={title + " page with sample data"}
              />
            ))}
          </section>
        ))}
        <section className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2>Why CodeKar?</h2>
            <p>
              Getting stuck doesn't have to end the match. Ask your opponent for
              a hint and compare approaches after.
            </p>
          </div>
          <div className="panel">
            <div className="kicker">Sample chat</div>
            <p className="bubble">You · Stuck on Two Sum. Hint?</p>
            <p className="bubble">
              Akira · What if you kept the numbers you’ve seen in a map?
            </p>
          </div>
        </section>
        <section>
          <h2>How to use CodeKar</h2>
          <ol>
            {[
              "Pick a problem",
              "Code in C, C++, Java, Python or JavaScript",
              "Challenge a friend",
              "Review together",
            ].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </section>
        <section>
          <h2>Tournaments</h2>
          <p>
            Four players, two rounds. Eight players, three rounds. One champion.
          </p>
          <a href="#tournaments">Explore brackets →</a>
        </section>
        <section>
          <h2>FAQ</h2>
          {[
            [
              "Is an account needed?",
              "Guest Mode opens every page with sample data. Local multiplayer requires an account.",
            ],
            [
              "Which languages can I use?",
              "C, C++, Java, Python and JavaScript.",
            ],
            [
              "Is code really judged?",
              "Local accounts can run supported problems against test cases. Guest Mode and the hosted preview simulate matches and save ungraded attempts.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
        <section>
          <h2>One problem closer.</h2>
          <a className="action primary" href="#problems">
            Start practicing →
          </a>
        </section>
        <footer>
          <a className="brand" href="#home">
            <img width="32" height="32" alt="" src="assets/byte.svg" /> CodeKar
          </a>
          <a href="#problems">Practice</a>
          <a href="#history">Submissions</a>
          <a
            href="#home"
            onClick={() => {
              document.querySelector<HTMLElement>(".shell .brand")?.focus();
              window.scrollTo(0, 0);
            }}
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
