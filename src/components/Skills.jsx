import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { CERTS, SKILLS } from "../data";

export default function Skills() {
  return (
    <section className="section section--paper skills" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHead label="technical index" id="skills-title">
          SKILLS<mark>.</mark>
        </SectionHead>
        <div className="index">
          {SKILLS.map((block) => (
            <Reveal className="index__row" key={block.group}>
              <h3>{block.group}</h3>
              <ul>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
          <Reveal className="index__row index__row--certs">
            <h3>Certifications</h3>
            <ul>
              {CERTS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
