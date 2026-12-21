import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import ProfilePhoto from "./ProfilePhoto";
import { EDUCATION } from "../data";

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="split">
        <div className="split__a">
          <div className="about__sticky">
            <SectionHead label="about" id="about-title">
              ABOUT
              <br />
              <mark>ME</mark>
            </SectionHead>
            <ProfilePhoto />
          </div>
        </div>
        <div className="split__b grid-fine">
          <Reveal className="prose">
            <p className="prose__lead">
              I like taking an idea from a dataset or a rough sketch to something people can open on
              their phone.
            </p>
            <p>
              I am in my final year of B.Tech Computer Engineering at A.D. Patel Institute of
              Technology, CVM University, with a CGPA of 8.08, after a diploma in Computer
              Engineering. Alongside coursework I have done three internships, trained five
              prediction models, and built Wellnest, a wellness app with more than 140 unit tests.
            </p>
            <p>
              My work sits between two worlds: Python and scikit-learn for the models, React and
              Flask for the interfaces around them. I am looking for an internship where I can ship
              features end to end and keep learning from people who have done it before.
            </p>
            <p>
              Away from the screen I play guitar, compose music and perform. I won First Prize in
              Folk Orchestra at CVMU Youth Fest Yugantar 2024.
            </p>
          </Reveal>

          <Reveal className="meta" delay={80}>
            <dl>
              {EDUCATION.map((item) => (
                <div key={item.label}>
                  <dt>Education</dt>
                  <dd>
                    <strong>{item.label}</strong>
                    {item.place}
                    <em>{item.note}</em>
                  </dd>
                </div>
              ))}
              <div>
                <dt>Based in</dt>
                <dd>
                  <strong>Anand, Gujarat, India</strong>
                </dd>
              </div>
              <div>
                <dt>Off the clock</dt>
                <dd>
                  <strong>Guitar and music</strong>
                </dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>
                  <strong>AI/ML and full-stack development</strong>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
