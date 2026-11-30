import "./Home.css";

export default function Home() {
  return (
    <div className="home-new">

      {/* ===== HERO ===== */}
      <section className="hero-new">
        <div className="hero-left">
          <span className="hero-pill">🚗 Hässleholms Bästa Trafikskola</span>
          <h1>Körkortet<br />börjar <span>här.</span></h1>
          <p>Vi hjälper dig från första lektionen till godkänt körprov - snabbt, tryggt och med 95% klarar första försöket.</p>

          <div className="hero-btns">
            <a href="/bokning" className="btn-red">Boka Körlektion →</a>
            <a href="/kurser" className="btn-light">Se Kurser</a>
          </div>

          <div className="hero-mini">
            <div><b>95%</b><span>klarar första försöket</span></div>
            <div><b>2 000+</b><span>elever varje år</span></div>
            <div><b>15+</b><span>års erfarenhet</span></div>
          </div>
        </div>

        <div className="hero-right">
          <video src="/dtsv.mp4" autoPlay loop muted playsInline />
          <div className="hero-float">🎉 <b>95% klarar</b><span>första försöket</span></div>
        </div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <div className="trust-bar">
        <span>✅ Transportstyrelsen Godkänd</span>
        <span>⭐ 4.9 / 5 - 300+ recensioner</span>
        <span>📍 Mitt i Hässleholm</span>
        <span>💳 Swish & Klarna</span>
      </div>

      {/* ===== COURSES ===== */}
      <section className="courses">
        <div className="section-head">
          <span className="tag">VÅRA KURSER</span>
          <h2>Välj din väg till körkortet</h2>
          <p>Från intensiv till lugn takt - vi har ett paket för dig.</p>
        </div>

        <div className="courses-grid">
          <div className="course-card">
            <span className="course-tag">POPULÄR</span>
            <div className="course-icon">🚗</div>
            <h3>Intensivkurs</h3>
            <p>Körkort på 2 veckor. Teori + praktik, allt inkluderat. Snabbaste vägen.</p>
            <div className="course-bottom"><b>Från 12 900 kr</b><a href="/bokning">Boka →</a></div>
          </div>

          <div className="course-card">
            <span className="course-tag">BÄST VÄRDE</span>
            <div className="course-icon">📚</div>
            <h3>Teori + Praktik</h3>
            <p>Komplett paket. Risk 1, Risk 2, teori och 20 körlektioner.</p>
            <div className="course-bottom"><b>Från 15 900 kr</b><a href="/bokning">Boka →</a></div>
          </div>

          <div className="course-card">
            <div className="course-icon">⚡</div>
            <h3>Riskutbildning</h3>
            <p>Risk 1 & Risk 2 - obligatoriska kurser. Boka separat eller i paket.</p>
            <div className="course-bottom"><b>Från 2 400 kr</b><a href="/bokning">Boka →</a></div>
          </div>
        </div>
      </section>

      {/* ===== KAMPANJ ===== */}
      <section className="kampanj-section">
        <div className="kampanj-text">
          <span className="tag">KAMPANJ - BEGRÄNSAD TID</span>
          <h2>Få <span>20% rabatt</span><br />på Intensivkurs</h2>
          <p>Boka innan 15 december och spara 3 000 kr. Inkluderar teori, Risk 1 & 2, och 20 körlektioner.</p>
          <ul>
            <li>✅ Gratis teoribok</li>
            <li>✅ Gratis Risk 1</li>
            <li>✅ Garanti - klarar du inte, får du 2 lektioner gratis</li>
          </ul>
          <a href="/bokning" className="btn-red">Hämta Rabatten →</a>
        </div>
        <div className="kampanj-img">
          <img src="/kampanj.jpg" alt="Kampanj" />
        </div>
      </section>

      {/* ===== SIGNS ===== */}
      <section className="signs-new">
        <span className="tag">LÄR DIG SKYLTARNA</span>
        <h2>Känner du igen skyltarna?</h2>
        <p>Testa dig själv - de här kommer på teoriprovet.</p>
        <div className="signs-grid">
          <div className="sign-card"><div className="sign-shape stop">STOP</div><p>Stopp</p></div>
          <div className="sign-card"><div className="sign-shape speed">50</div><p>Hastighet</p></div>
          <div className="sign-card"><div className="sign-shape noentry"></div><p>Förbud</p></div>
          <div className="sign-card"><div className="sign-shape pedestrian">🚶</div><p>Gångbana</p></div>
          <div className="sign-card"><div className="sign-shape roadwork">⚠️</div><p>Vägarbete</p></div>
          <div className="sign-card"><div className="yield-outer"><div className="yield-inner"></div></div><p>Väjningsplikt</p></div>
        </div>
      </section>

      {/* ===== MAP ===== */}
      <section className="map-new">
        <div className="map-info">
          <span className="tag">HITTA HIT</span>
          <h2>Vi finns mitt i Hässleholm</h2>
          <p>Storgatan 12, 281 31 Hässleholm<br />2 min från stationen. Gratis parkering för elever.</p>
          <p>📞 0760-389 192<br />✉️ info@dintrafikskola.se</p>
          <a href="/bokning" className="btn-dark">Boka Tid Nu →</a>
        </div>
        <iframe
          title="Karta Hässleholm"
          src="https://www.google.com/maps?q=Hässleholm&output=embed"
        ></iframe>
      </section>

    </div>
  );
}