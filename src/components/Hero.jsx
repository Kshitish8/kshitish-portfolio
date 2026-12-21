import { useRef } from "react";
import { ArrowDownRight, Download } from "lucide-react";
import { LINKS, PROFILE } from "../data";
import { useIstClock } from "../hooks";

const CELL = 40;
// A fixed pattern of pre-lit cells, so the panel looks the same on every load.
const LIT = new Set([3, 9, 14, 22, 27, 31, 38, 44, 49, 53, 60, 66, 71, 77, 82, 90]);
const CELLS = Array.from({ length: 96 }, (_, i) => i);

function SystemPanel() {
  const panelRef = useRef(null);
  const readoutRef = useRef(null);
  const time = useIstClock();

  const onMove = (event) => {
    const panel = panelRef.current;
    if (!panel) return;
    const rect = panel.getBoundingClientRect();
    const x = Math.max(0, Math.round(event.clientX - rect.left));
    const y = Math.max(0, Math.round(event.clientY - rect.top));
    panel.style.setProperty("--mx", `${x}px`);
    panel.style.setProperty("--my", `${y}px`);
    if (readoutRef.current) {
      const col = String(Math.floor(x / CELL) + 1).padStart(2, "0");
      const row = String(Math.floor(y / CELL) + 1).padStart(2, "0");
      readoutRef.current.textContent = `COL ${col} / ROW ${row}`;
    }
  };

  return (
    <div className="panel" ref={panelRef} onPointerMove={onMove}>
      <span className="panel__cross panel__cross--x" aria-hidden="true" />
      <span className="panel__cross panel__cross--y" aria-hidden="true" />
      <span className="panel__corner panel__corner--tl" aria-hidden="true" />
      <span className="panel__corner panel__corner--tr" aria-hidden="true" />
      <span className="panel__corner panel__corner--bl" aria-hidden="true" />
      <span className="panel__corner panel__corner--br" aria-hidden="true" />

      <dl className="status">
        <div>
          <dt>System status</dt>
          <dd>
            <i className="pulse" aria-hidden="true" />
            Online
          </dd>
        </div>
        <div>
          <dt>Mode</dt>
          <dd>Building</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>Gujarat, India</dd>
        </div>
        <div>
          <dt>Local time</dt>
          <dd>{time} IST</dd>
        </div>
        <div>
          <dt>Availability</dt>
          <dd className="status__open">Open to internships</dd>
        </div>
        <div>
          <dt>Off the clock</dt>
          <dd>Guitar and music</dd>
        </div>
      </dl>

      <div className="cells" aria-hidden="true">
        {CELLS.map((i) => (
          <i key={i} className={LIT.has(i) ? "is-lit" : undefined} />
        ))}
      </div>

      <div className="panel__foot">
        <p className="panel__edu">
          <span>B.Tech Computer Engineering</span>
          A.D. Patel Institute of Technology
        </p>
        <p className="panel__read" ref={readoutRef} aria-hidden="true">
          COL 00 / ROW 00
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__main grid-hero">
        <p className="label hero__label">
          (portfolio)
          <span className="note" aria-hidden="true">
            {PROFILE.note}
          </span>
        </p>
        <h1 className="hero__name" id="hero-title">
          <span className="mask">
            <span>KSHITISH</span>
          </span>
          <span className="mask">
            <span>
              BHATT<b>.</b>
            </span>
          </span>
        </h1>
        <p className="hero__role">
          <mark>AI/ML</mark> and full-stack developer
        </p>
        <p className="hero__intro">
          Computer engineering student in Anand, Gujarat. I build machine learning models and the
          web apps that put them in front of people.
        </p>
        <div className="hero__cta">
          <a className="btn btn--ink" href="#projects">
            Explore projects
            <ArrowDownRight size={18} aria-hidden="true" />
          </a>
          <a className="btn btn--line" href={LINKS.cv} download>
            <Download size={18} aria-hidden="true" />
            Download CV
          </a>
        </div>
      </div>
      <aside className="hero__side grid-fine" aria-label="Status">
        <SystemPanel />
      </aside>
    </section>
  );
}
