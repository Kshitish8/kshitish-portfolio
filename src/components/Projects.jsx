import { useId, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { LINKS, PROJECTS } from "../data";

function Preview({ project }) {
  return (
    <div className="preview" aria-hidden="true">
      <div className="preview__top">
        <span>{project.id}</span>
        <span>{project.kind}</span>
      </div>
      <p className="preview__name" key={project.id}>
        {project.name}
      </p>
      <p className="preview__sum" key={`${project.id}-s`}>
        <span className="preview__prompt">&gt;</span> {project.summary}
        <i className="preview__caret" />
      </p>
      <ul className="preview__stack">
        {project.stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
    </div>
  );
}

function Row({ project, open, onToggle, onHover }) {
  const panelId = useId();
  const links = [
    project.github && { href: project.github, label: "View code" },
    project.live && { href: project.live, label: "Live demo" },
  ].filter(Boolean);

  return (
    <li
      className={`proj ${open ? "is-open" : ""}`}
      onMouseEnter={() => onHover(project)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(project)}
      onBlur={() => onHover(null)}
    >
      <button
        type="button"
        className="proj__head"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="proj__id">{project.id}</span>
        <span className="proj__title">
          <span className="proj__name">{project.name}</span>
          <span className="proj__kind">{project.kind}</span>
        </span>
        <Plus className="proj__icon" size={26} aria-hidden="true" />
      </button>
      <div className="proj__panel" id={panelId} role="region" aria-label={`${project.name} details`}>
        <div className="proj__clip">
          <div className="proj__content">
            <p className="proj__summary">{project.summary}</p>
            {project.body.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {project.points.length > 0 && (
              <ul className="proj__points">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
            <ul className="tags" aria-label="Technology stack">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <div className="proj__links">
              {links.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
              {links.length === 0 && (
                <a href={LINKS.github} target="_blank" rel="noreferrer">
                  More on GitHub
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(0);
  const [hovered, setHovered] = useState(null);
  const shown = hovered ?? PROJECTS[open] ?? PROJECTS[0];

  return (
    <section className="section projects" id="projects" aria-labelledby="proj-title">
      <div className="wrap">
        <div className="projects__head">
          <SectionHead label="selected projects" id="proj-title">
            SELECTED
            <br />
            <mark>PROJECTS</mark>
          </SectionHead>
          <a className="textlink" href={LINKS.github} target="_blank" rel="noreferrer">
            All work on GitHub
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="split split--projects">
        <Reveal as="ul" className="split__a projlist">
          {PROJECTS.map((project, index) => (
            <Row
              key={project.id}
              project={project}
              open={open === index}
              onToggle={() => setOpen(open === index ? -1 : index)}
              onHover={setHovered}
            />
          ))}
        </Reveal>
        <div className="split__b projside grid-fine">
          <Preview project={shown} />
        </div>
      </div>
    </section>
  );
}
