import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { LINKS, NAV } from "../data";
import ThemeToggle from "./ThemeToggle";

export default function Nav({ active }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="nav">
      <div className="nav__bar">
        <a className="nav__brand" href="#top" aria-label="Kshitish Bhatt, back to top" onClick={() => setOpen(false)}>
          KB<span>.</span>
        </a>

        <nav className="nav__links" aria-label="Sections">
          {NAV.map((item, index) => (
            <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "true" : undefined}>
              <small>{String(index + 1).padStart(2, "0")}</small>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav__tools">
          <ThemeToggle />
          <a className="nav__cv" href={LINKS.cv} download>
            <Download size={15} aria-hidden="true" />
            CV
          </a>
        </div>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div id="mobile-menu" className={`menu ${open ? "is-open" : ""}`} inert={!open}>
        <nav aria-label="Mobile sections">
          {NAV.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              <small>{String(index + 1).padStart(2, "0")}</small>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--green" href={LINKS.cv} download onClick={() => setOpen(false)}>
          <Download size={18} aria-hidden="true" />
          Download CV
        </a>
      </div>
    </header>
  );
}
