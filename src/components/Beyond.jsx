import { Cpu, Gamepad2, Guitar, Hammer } from "lucide-react";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import { BEYOND } from "../data";

const ICONS = { guitar: Guitar, cpu: Cpu, hammer: Hammer, gamepad: Gamepad2 };

export default function Beyond() {
  return (
    <section className="section section--paper beyond" id="beyond" aria-labelledby="beyond-title">
      <div className="wrap">
        <SectionHead label="outside the editor" id="beyond-title">
          BEYOND THE
          <br />
          <mark>TERMINAL</mark>
        </SectionHead>
        <ul className="beyond__grid">
          {BEYOND.map((card, index) => {
            const Icon = ICONS[card.icon] ?? Cpu;
            return (
              <Reveal as="li" className="bcard" key={card.title} delay={index * 60}>
                <Icon className="bcard__icon" size={28} strokeWidth={1.75} aria-hidden="true" />
                <h3>{card.title}</h3>
                <ul>
                  {card.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {card.tag && <p className="bcard__tag">{card.tag}</p>}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
