import { Award, Trophy } from "lucide-react";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { ACHIEVEMENTS, CERTS } from "../data";

export default function Achievements() {
  return (
    <section className="section achievements" id="achievements" aria-labelledby="ach-title">
      <div className="wrap">
        <SectionHead label="achievements" id="ach-title">
          ACHIEVE<wbr />MENTS<mark>.</mark>
        </SectionHead>
        <Reveal className="ach">
          <ul className="ach__col">
            {ACHIEVEMENTS.map((item) => (
              <li key={item.title} className="ach__item ach__item--prize">
                <Trophy size={22} aria-hidden="true" />
                <p>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </p>
              </li>
            ))}
          </ul>
          <ul className="ach__col" aria-label="Certifications">
            {CERTS.map((cert) => (
              <li key={cert} className="ach__item">
                <Award size={22} aria-hidden="true" />
                <p>
                  <strong>{cert}</strong>
                  <span>Certification</span>
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
