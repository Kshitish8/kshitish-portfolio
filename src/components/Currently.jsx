import Reveal from "./Reveal";
import { CURRENTLY } from "../data";

export default function Currently() {
  return (
    <section className="currently" id="currently" aria-labelledby="currently-title">
      <div className="wrap currently__grid">
        <header className="currently__head">
          <p className="label">(right now)</p>
          <h2 id="currently-title">CURRENTLY</h2>
        </header>
        <Reveal as="dl" className="currently__list">
          {CURRENTLY.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
