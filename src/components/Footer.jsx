import Social from "./Social";
import VisitorCounter from "./VisitorCounter";
import { EMAIL, LINKS } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <p className="footer__brand">
          KSHITISH
          <br />
          BHATT<b>.</b>
        </p>
        <div className="footer__col">
          <p className="footer__h">Elsewhere</p>
          <Social />
          <a className="footer__yt" href={LINKS.youtube} target="_blank" rel="noreferrer">
            youtube.com/@kshitishbhatt
          </a>
        </div>
        <div className="footer__col">
          <p className="footer__h">Contact</p>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p className="footer__small">Anand, Gujarat, India</p>
        </div>
      </div>
      <div className="wrap footer__base">
        <p>&copy; {new Date().getFullYear()} Kshitish Bhatt</p>
        <p>Designed and built by Kshitish with React and Vite</p>
        <VisitorCounter />
        <p className="footer__hint">Hint: type &ldquo;matrix&rdquo;</p>
      </div>
    </footer>
  );
}
