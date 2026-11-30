import { useState } from "react";
import "./Bokning.css";

export default function Bokning() {
  const [form, setForm] = useState({
    namn: "", telefon: "", email: "", kurs: "Intensivkurs", datum: "", tid: "10:00", meddelande: ""
  });
  const [sent, setSent] = useState(false);

  const priser = {
    "Intensivkurs": 12900,
    "Teori + Praktik": 15900,
    "Risk 1": 800,
    "Risk 2": 2400,
    "Enskild Körlektion": 750,
    "Teoriprov": 500
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (sent) {
    return (
      <div className="bokning-page">
        <div className="bokning-success">
          <div className="success-icon">✅</div>
          <h1>Tack {form.namn}! 🎉</h1>
          <p>Din bokning för <b>{form.kurs}</b> är mottagen!</p>
          <div className="success-box">
            <p>📅 <b>Datum:</b> {form.datum || "Vi ringer dig för att bestämma"}</p>
            <p>🕐 <b>Tid:</b> {form.tid}</p>
            <p>📞 <b>Telefon:</b> {form.telefon}</p>
            <p>💰 <b>Pris:</b> {priser[form.kurs].toLocaleString('sv-SE')} kr</p>
          </div>
          <p className="success-note">Vi ringer dig inom 2 timmar för att bekräfta. Kolla din mail: <b>{form.email}</b></p>
          <button className="btn-red" onClick={() => setSent(false)}>Boka En Till →</button>
          <a href="/" className="btn-light">Tillbaka till Startsidan</a>
        </div>
      </div>
    );
  }

  return (
    <div className="bokning-page">
      <div className="bokning-head">
        <span className="tag">BOKNING</span>
        <h1>Boka din <span>körlektion</span></h1>
        <p>Fyll i formuläret - vi ringer dig inom 2 timmar för att bekräfta.</p>
      </div>

      <div className="bokning-grid">
        {/* ===== FORM ===== */}
        <form className="bokning-form" onSubmit={handleSubmit}>
          <h3>📝 Dina Uppgifter</h3>

          <label>Fullständigt Namn *</label>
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

          <label>Välj Kurs *</label>
          <select name="kurs" value={form.kurs} onChange={handleChange}>
            <option>Intensivkurs</option>
            <option>Teori + Praktik</option>
            <option>Risk 1</option>
            <option>Risk 2</option>
            <option>Enskild Körlektion</option>
            <option>Teoriprov</option>
          </select>

          <div className="form-row">
            <div>
              <label>Önskat Datum</label>
              <input name="datum" type="date" value={form.datum} onChange={handleChange} />
            </div>
            <div>
              <label>Önskad Tid</label>
              <select name="tid" value={form.tid} onChange={handleChange}>
                <option>08:00</option><option>10:00</option><option>12:00</option><option>14:00</option><option>16:00</option><option>18:00</option>
              </select>
            </div>
          </div>

          <label>Meddelande (Valfritt)</label>
          <textarea name="meddelande" value={form.meddelande} onChange={handleChange} placeholder="Ex: Jag har aldrig kört förut, jag är nervös..." rows="3" />

          <button type="submit" className="btn-red btn-full">Boka Nu - {priser[form.kurs].toLocaleString('sv-SE')} kr →</button>
          <p className="form-note">🔒 Dina uppgifter är säkra. Ingen betalning krävs nu - du betalar på plats eller med Swish.</p>
        </form>

        {/* ===== SIDAN - INFO ===== */}
        <div className="bokning-side">
          <div className="price-card">
            <span>PRIS</span>
            <h2>{priser[form.kurs].toLocaleString('sv-SE')} kr</h2>
            <p>{form.kurs}</p>
            <ul>
              <li>✅ Gratis avbokning 24h innan</li>
              <li>✅ Swish, Klarna & Kort</li>
              <li>✅ Gratis teoribok ingår</li>
              <li>✅ 95% klarar första försöket</li>
            </ul>
          </div>

          <div className="info-card">
            <h3>📍 Hitta Hit</h3>
            <p>Storgatan 12, Hässleholm<br />2 min från stationen</p>
            <p>📞 0760-389 192<br />✉️ info@dintrafikskola.se</p>
            <p>🕐 Mån-Fre: 08:00 - 18:00<br />Lör: 10:00 - 14:00</p>
          </div>
        </div>
      </div>
    </div>
  );
}