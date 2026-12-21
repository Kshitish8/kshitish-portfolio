import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import { EMAIL, LINKS } from "../data";

export default function Social({ withEmail = false }) {
  const items = [
    { href: LINKS.github, label: "GitHub", icon: <FaGithub size={18} /> },
    { href: LINKS.linkedin, label: "LinkedIn", icon: <FaLinkedinIn size={18} /> },
    { href: LINKS.youtube, label: "YouTube", icon: <FaYoutube size={18} /> },
  ];
  return (
    <ul className="social" aria-label="Profiles">
      {items.map((item) => (
        <li key={item.label}>
          <a href={item.href} target="_blank" rel="noreferrer" aria-label={item.label} title={item.label}>
            {item.icon}
          </a>
        </li>
      ))}
      {withEmail && (
        <li>
          <a href={`mailto:${EMAIL}`} aria-label="Email" title="Email">
            <Mail size={18} />
          </a>
        </li>
      )}
    </ul>
  );
}
