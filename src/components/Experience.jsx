import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { EXPERIENCE } from "../data";

export default function Experience() {
  return (
    <section className="section section--paper experience" id="experience" aria-labelledby="exp-title">
      <div className="wrap">
        <SectionHead label="experience" id="exp-title">
          EXPERI<wbr />ENCE<mark>.</mark>
        </SectionHead>
        <ol className="xp">
          {EXPERIENCE.map((job, index) => (
            <Reveal as="li" className="xp__item" key={job.org} delay={index * 60}>
              <p className="xp__when">{job.when}</p>
              <div className="xp__body">
                <h3>{job.role}</h3>
                <p className="xp__org">{job.org}</p>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
