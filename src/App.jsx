import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Currently from "./components/Currently";
import Achievements from "./components/Achievements";
import Beyond from "./components/Beyond";
import Journal from "./components/Journal";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";
import MatrixRain from "./components/MatrixRain";
import { NAV } from "./data";
import { useActiveSection } from "./hooks";

const SECRET = "matrix";
const IDS = NAV.map((item) => item.id);

export default function App() {
  const active = useActiveSection(IDS);
  const [rain, setRain] = useState(false);

  useEffect(() => {
    let typed = "";
    const onKey = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
      typed = (typed + event.key.toLowerCase()).slice(-SECRET.length);
      if (typed === SECRET) {
        typed = "";
        setRain(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <CursorGlow />
      <Nav active={active} />
      <main id="top">
        <Hero />
        <About />
        <Currently />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Beyond />
        <Journal />
        <Contact />
      </main>
      <Footer />
      {rain && <MatrixRain onClose={() => setRain(false)} />}
    </>
  );
}
