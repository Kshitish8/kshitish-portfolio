import { ArrowUpRight } from "lucide-react";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { JOURNAL } from "../data";

const formatDate = (iso) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(
    new Date(iso)
  );

function Entry({ entry }) {
  const meta = [
    entry.category,
    entry.date && formatDate(entry.date),
    entry.readingTime,
  ].filter(Boolean);
  const body = (
    <>
      <p className="note-meta">{meta.join("  /  ")}</p>
      <h3>
        <span>{entry.title}</span>
        {entry.href && <ArrowUpRight size={22} aria-hidden="true" />}
      </h3>
      {entry.description && <p>{entry.description}</p>}
    </>
  );
  return (
    <Reveal as="li" className="entry">
      {entry.href ? (
        <a href={entry.href} target="_blank" rel="noreferrer">
          {body}
        </a>
      ) : (
        <div>{body}</div>
      )}
    </Reveal>
  );
}

export default function Journal() {
  return (
    <section className="section journal" id="journal" aria-labelledby="journal-title">
      <div className="wrap">
        <SectionHead label="notes" id="journal-title">
          JOURNAL<mark>.</mark>
        </SectionHead>
        {JOURNAL.length > 0 ? (
          <ul className="entries">
            {JOURNAL.map((entry) => (
              <Entry key={entry.title} entry={entry} />
            ))}
          </ul>
        ) : (
          <Reveal className="empty">
            <p>Notes and experiments will find their way here soon.</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
