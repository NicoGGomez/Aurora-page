
import { Sun, Moon } from "lucide-react";

export default function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">
      <a href="#inicio" className="logo">AURORA</a>

      <div className="nav-links">
        <a href="#inicio">Inicio</a>
        <a href="#capacidades">Capacidades</a>
        <a href="#tecnologia">Tecnología</a>
      </div>

      <button
        className="theme-button"
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Cambiar tema"
      >
        {darkMode ? <Sun size={19} /> : <Moon size={19} />}
      </button>
    </nav>
  );
}
