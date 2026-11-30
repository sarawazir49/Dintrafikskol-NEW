import "./Kurser.css";

export default function Kurser() {
  const kurser = [
    {
      icon: "🚗",
      tag: "MEST POPULÄR",
      namn: "Intensivkurs",
      desc: "Körkort på bara 2 veckor! Teori + praktik, allt inkluderat. För dig som vill ha körkort SNABBT.",
      pris: "12 900",
      gammaltPris: "15 900",
      tid: "2 veckor",
      lektioner: "20 körlektioner",
      lista: ["Teori - komplett", "Risk 1 & Risk 2 ingår", "20 körlektioner", "Gratis teoribok", "Lån av bil till uppkörning", "Garanterad plats på prov"],
      dark: true
    },
    {
      icon: "📚",
      tag: "BÄST VÄRDE",
      namn: "Teori + Praktik",
      desc: "Komplett paket för dig som vill ta det i lugn takt. Allt du behöver från start till körkort.",
      pris: "15 900",
      gammaltPris: null,
      tid: "4-8 veckor",
      lektioner: "20 körlektioner",
      lista: ["Teori - komplett", "Risk 1 & Risk 2 ingår", "20 körlektioner", "Gratis teoribok", "Online teori - dygnet runt"],
      dark: false
    },
    {
      icon: "⚡",
      tag: "SNABB",
      namn: "Riskutbildning",
      desc: "Risk 1 & Risk 2 - obligatoriska kurser. Boka separat eller tillsammans och spara 300 kr.",
      pris: "2 400",
      gammaltPris: "2 700",
      tid: "1 dag",
      lektioner: "Risk 1 + Risk 2",
      lista: ["Risk 1 - Teori om risker", "Risk 2 - Halkbana", "Intyg direkt efter", "Fika ingår ☕"],
      dark: false
    },
    {
      icon: "🎯",
      tag: null,
      namn: "Enskild Körlektion",
      desc: "Perfekt för dig som bara behöver öva lite extra innan uppkörningen. Boka en lektion i taget.",
      pris: "750",
      gammaltPris: null,
      tid: "55 min",
      lektioner: "1 lektion",
      lista: ["55 min körning", "Egen lärare", "Boka samma dag", "Fokus på det DU behöver"],
      dark: false
    },
    {
      icon: "📖",
      tag: null,
      namn: "Teorikurs",
      desc: "Plugga teori med oss - vi förklarar så att du FATTAR. 95% klarar teoriprovet första gången.",
      pris: "2 900",
      gammaltPris: null,
      tid: "2 veckor",
      lektioner: "10 tillfällen",
      lista: ["Alla teoridelar", "1000+ övningsfrågor", "Online + på plats", "Gratis prov"],
      dark: false
    },
    {
      icon: "🔄",
      tag: "FÖR DIG SOM KÖRT FÖRUT",
      namn: "Uppkörnings-paket",
      desc: "Har du kört förut men inte klarat provet? Vi hjälper dig klara det den här gången.",
      pris: "4 900",
      gammaltPris: null,
      tid: "1 vecka",
      lektioner: "5 körlektioner",
      lista: ["5 körlektioner", "Test-provcirkeln", "Lån av bil till prov", "Personlig plan"],
      dark: false
    }
  ];

  return (
    <div className="kurser-page">
      <div className="kurser-head">
        <span className="tag">VÅRA KURSER</span>
        <h1>Välj din väg till <span>körkortet</span></h1>
        <p>Från intensiv till lugn takt - vi har ett paket för dig. Alla priser inkluderar moms.</p>
        <div className="kurser-trust">
          <span>✅ 95% klarar första försöket</span>
          <span>⭐ 4.9 / 5 - 300+ recensioner</span>
          <span>💳 Swish & Klarna</span>
        </div>
      </div>

      <div className="kurser-grid">
        {kurser.map((k, i) => (
          <div key={i} className={k.dark ? "kurs-card kurs-dark" : "kurs-card"}>
            {k.tag && <span className="kurs-tag">{k.tag}</span>}
            <div className="kurs-icon">{k.icon}</div>
            <h3>{k.namn}</h3>
            <p className="kurs-desc">{k.desc}</p>

            <div className="kurs-meta">
              <span>🕐 {k.tid}</span>
              <span>🚗 {k.lektioner}</span>
            </div>

            <ul className="kurs-lista">
              {k.lista.map((l, j) => <li key={j}>{l}</li>)}
            </ul>

            <div className="kurs-pris">
              {k.gammaltPris && <span className="gammalt">{k.gammaltPris} kr</span>}
              <b>{k.pris} kr</b>
              <span className="inkl">inkl. moms</span>
            </div>

            <a href="/bokning" className={k.dark ? "btn-red btn-full" : "btn-dark-kurs btn-full"}>Boka {k.namn} →</a>
          </div>
        ))}
      </div>

      {/* ===== JÄMFÖR ===== */}
      <div className="kurser-cta">
        <h2>Osäker på vilken kurs som passar dig?</h2>
        <p>Ring oss - vi hjälper dig välja rätt. Det kostar inget att fråga!</p>
        <div className="cta-btns">
          <a href="tel:0760389192" className="btn-red">📞 Ring 0760-389 192</a>
          <a href="/bokning" className="btn-light">Boka Gratis Rådgivning →</a>
        </div>
      </div>
    </div>
  );
}