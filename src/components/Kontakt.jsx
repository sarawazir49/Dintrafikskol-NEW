import { useState } from "react";
import "./Kontakt.css";

export default function Kontakt() {
  const [form, setForm] = useState({ namn: "", telefon: "", email: "", amne: "Fråga om kurs", meddelande: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); setSent(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  if (sent) {
    return (
      <div className="kontakt-page">
        <div className="kontakt-success">
          <div className="success-icon">📩</div>
          <h1>Tack {form.namn}! 🎉</h1>
          <p>Ditt meddelande om <b>{form.amne}</b> är skickat!</p>
          <p className="success-note">Vi svarar inom 2 timmar på vardagar. Kolla din mail: <b>{form.email}</b><br />Behöver du svar NU? Ring oss: <b>0760-389 192</b></p>
          <button className="btn-red" onClick={() => setSent(false)}>Skicka Ett Till →</button>
          <a href="/" className="btn-light">Tillbaka till Startsidan</a>
        </div>
      </div>
    );
  }

  return (
    <div className="kontakt-page">
      <div className="kontakt-head">
        <span className="tag">KONTAKTA OSS</span>
        <h1>Prata med oss - <span>vi svarar snabbt!</span></h1>
        <p>Fråga om kurser, priser, eller kom förbi på en kaffe. Vi pratar svenska, engelska och arabiska.</p>
      </div>

      <div className="kontakt-grid">
        {/* ===== INFO - YAMIN ===== */}
        <div className="kontakt-info">
          <div className="info-big">
            <h3>📍 Din Trafikskola i Hässleholm</h3>
            <p><b>Storgatan 12, 281 31 Hässleholm</b><br />2 min från stationen - mitt i centrum</p>
            <a href="https://maps.google.com/?q=Storgatan+12+Hässleholm" target="_blank" rel="noreferrer" className="btn-red">📍 Öppna i Google Maps →</a>
          </div>

          <div className="info-cards">
            <a href="tel:0760389192" className="info-mini">
              <span className="mini-icon">📞</span>
              <div><b>0760-389 192</b><span>Ring eller SMS - svarar direkt</span></div>
            </a>
            <a href="mailto:info@dintrafikskola.se" className="info-mini">
              <span className="mini-icon">✉️</span>
              <div><b>info@dintrafikskola.se</b><span>Vi svarar inom 2 timmar</span></div>
            </a>
            <div className="info-mini">
              <span className="mini-icon">🕐</span>
              <div><b>Mån-Fre: 08:00 - 18:00</b><span>Lör: 10:00 - 14:00 • Sön: Stängt</span></div>
            </div>
            <div className="info-mini">
              <span className="mini-icon">🌍</span>
              <div><b>Svenska • English • العربية</b><span>Vi pratar ditt språk</span></div>
            </div>
          </div>

          <div className="info-social">
            <h4>Följ oss</h4>
            <div className="social-btns">
              <a href="#" className="soc">📸 Instagram</a>
              <a href="#" className="soc">👍 Facebook</a>
              <a href="#" className="soc">💬 WhatsApp</a>
            </div>
          </div>
        </div>

        {/* ===== FORM - YASAR ===== */}
        <form className="kontakt-form" onSubmit={handleSubmit}>
          <h3>📝 Skicka Meddelande</h3>
          <p className="form-sub">Fyll i - vi ringer dig tillbaka!</p>

          <label>Ditt Namn *</label>
          <input name="namn" value={form.namn} onChange={handleChange} placeholder="Ex: Sara Hadidi" required />

          <div className="form-row">
            <div>
              <label>Telefon *</label>
              <input name="telefon" value={form.telefon} onChange={handleChange} placeholder="0760-389 192" required />
            </div>
            <div>
              <label>Email *</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="din@email.se" required />
            </div>
          </div>

          <label>Vad gäller det?</label>
          <select name="amne" value={form.amne} onChange={handleChange}>
            <option>Fråga om kurs</option>
            <option>Boka körlektion</option>
            <option>Pris & Betalning</option>
            <option>Risk 1 / Risk 2</option>
            <option>Handledarkurs</option>
            <option>Annat</option>
          </select>

          <label>Ditt Meddelande *</label>
          <textarea name="meddelande" value={form.meddelande} onChange={handleChange} placeholder="Ex: Hej! Jag vill ta körkort, jag har aldrig kört förut..." rows="4" required />

          <button type="submit" className="btn-red btn-full">Skicka Meddelande →</button>
          <p className="form-note">🔒 Dina uppgifter stannar hos oss. Vi ringer aldrig sälj-samtal.</p>
        </form>
      </div>

      {/* ===== MAP - TA7T ===== */}
      <div className="map-box">
        <iframe
          title="Karta - Hässleholm"
          src="https://www.google.com/maps?q=Storgatan%2012%20H%C3%A4ssleholm&output=embed"
          width="100%" height="300" style={{ border: 0, borderRadius: '20px' }} loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}