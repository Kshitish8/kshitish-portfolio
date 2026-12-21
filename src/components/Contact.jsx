import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import Reveal from "./Reveal";
import { EMAIL, LINKS } from "../data";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="split split--contact">
        <div className="split__a contact__title grid-hero">
          <p className="label">(contact)</p>
          <h2 id="contact-title">
            <span>LET&rsquo;S</span>
            <span>
              CONNECT<mark>.</mark>
            </span>
          </h2>
        </div>
        <Reveal className="split__b contact__body">
          <p className="contact__lead">
            Open to internships and entry-level roles in AI/ML, full-stack and software engineering.
            Email is the fastest way to reach me.
          </p>
          <a className="contact__mail" href={`mailto:${EMAIL}`}>
            <Mail size={22} aria-hidden="true" />
            <span>{EMAIL}</span>
          </a>
          <div className="contact__actions">
            <button type="button" className="btn btn--ink" onClick={copyEmail}>
              {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
              {copied ? "Email copied" : "Copy email"}
            </button>
            <a className="btn btn--line" href={LINKS.cv} download>
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </div>
          <ul className="contact__links">
            <li>
              <a href={LINKS.github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={LINKS.youtube} target="_blank" rel="noreferrer">
                YouTube <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
