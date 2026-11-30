import "./Navbar.css"

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="/" className="nav-logo">
          <span className="logo-badge">Din</span>
          <span>Trafikskola <small>Hässleholm</small></span>
        </a>

        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="/bokning">Bokning</a>
          <a href="/kurser">Kurser</a>
          <a href="/tjanster">Tjänster</a>
          <a href="/kontaktus">Kontakt</a>
        </nav>

        <div className="nav-right">
          <a href="tel:0760389192" className="nav-phone">📞 0760-389 192</a>
          <a href="/bokning" className="nav-cta">Boka Tid →</a>
        </div>
      </div>
    </header>
  )
}