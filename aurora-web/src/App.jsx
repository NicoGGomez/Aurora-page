
import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Mic,
  Monitor,
  Brain,
  AudioLines,
  ExternalLink
} from "lucide-react";

import Navbar from "./components/NavBar";
import AuroraOrb from "./components/AuroraOrbs";

import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const capabilities = [
    {
      icon: Mic,
      title: "Reconocimiento de voz",
      description: "Escucha e interpreta instrucciones mediante la voz."
    },
    {
      icon: Monitor,
      title: "Control del sistema",
      description: "Interactúa con aplicaciones y recursos del entorno digital."
    },
    {
      icon: Brain,
      title: "Interpretación",
      description: "Explora conceptos, significados y simbolismos."
    },
    {
      icon: AudioLines,
      title: "Comunicación",
      description: "Una interacción natural mediante respuestas por voz."
    }
  ];

  return (
    <main className={darkMode ? "app dark" : "app light"}>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <section className="hero" id="inicio">
        <span className="hero-tag">
          PERSONAL AI ASSISTANT
        </span>

        <h1>
          Una nueva forma de
          <br />
          interactuar con tu mundo.
        </h1>

        <p className="hero-description">
          Aurora es un asistente inteligente diseñado
          para interpretar, comprender y actuar mediante la voz.
        </p>

        <AuroraOrb />

        <span className="orb-status">
          <span className="status-dot"></span>
          Inteligencia en desarrollo
        </span>

        {/* <a href="#capacidades" className="explore-button">
          Explorar Aurora
          <ArrowDown size={17} />
        </a> */}

        <div className="hero-actions">
          <a href="#capacidades" className="explore-button">
            Explorar Aurora
            <ArrowDown size={17} />
          </a>

          <a
            href="https://github.com/NicoGGomez/Aurora"
            target="_blank"
            rel="noopener noreferrer"
            className="github-button"
          >
            <ExternalLink size={18} />
            Ver en GitHub
          </a>
        </div>
      </section>

      <section className="capabilities" id="capacidades">
        <div className="section-heading">
          <span className="section-tag">CAPACIDADES</span>
          <h2>Más que un asistente.</h2>
          <p>
            Una inteligencia que conecta el lenguaje
            con las acciones.
          </p>
        </div>

        <div className="capabilities-grid">
          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <article className="capability-card" key={index}>
                <Icon size={25} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ArrowRight className="card-arrow" size={18} />
              </article>
            );
          })}
        </div>
      </section>

      <footer id="tecnologia">
        <span>AURORA</span>
        <p>Una inteligencia en constante evolución.</p>
      </footer>
    </main>
  );
}

export default App;
