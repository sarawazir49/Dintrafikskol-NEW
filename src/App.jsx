import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Bokning from "./components/Bokning";
import Kurser from "./components/Kurser";
import Tjanster from "./components/Tjanster";
import Kontakt from "./components/Kontakt";
import "./App.css";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const path = window.location.pathname; // 👈 HAYDA EL SATER LI KEN NA2IS!

  return (
    <div className="App">
      <Navbar />

      {path === "/" && <Home />}
      {path === "/bokning" && <Bokning />}
      {path === "/kontaktus" && <Kontakt />}
      {path === "/kurser" && <Kurser />}
      {path === "/tjanster" && <Tjanster />}

      <button
        className="theme-float"
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        {theme === 'light' ? '🌙' : '☀️'}
      </button>
    </div>
  )
}

export default App