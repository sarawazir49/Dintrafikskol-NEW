import "./Tjanster.css";

export default function Tjanster() {
  const tjanster = [
    {
      icon: "👨‍👩‍👧",
      namn: "Handledarkurs",
      desc: "Vill du övningsköra privat? Både du och din handledare måste gå denna kurs. Vi fixar allt på 3 timmar.",
      pris: "450",
      tid: "3 timmar",
      tag: "OBLIGATORISK",
      lista: ["För elev + handledare", "Intyg direkt", "Fika ingår", "Boka idag - gå imorgon"]
    },
    {
      icon: "📝",
      namn: "Teoriprov",
      desc: "Öva inför teoriprovet med våra 1000+ frågor. Samma frågor som på riktiga provet. 95% klarar första gången.",
      pris: "500",
      tid: "Online 24/7",
      tag: null,
      lista: ["1000+ övningsfrågor", "Samma som Trafikverket", "Se dina svaga områden", "Gratis om du bokar kurs"]
    },
    {
      icon: "🚙",
      namn: "Uppkörning",
      desc: "Vi bokar din uppkörning, lånar ut bilen och kör med dig till provet. Du behöver bara fokusera på att köra.",
      pris: "1 500",
      tid: "1 dag",
      tag: "MEST BOKAD",
      lista: ["Lån av bil ingår", "Vi bokar tid åt dig", "Uppvärmningslektion innan", "Vi hämtar dig hemma"]
    },
    {
      icon: "📄",
      namn: "Körkortstillstånd",
      desc: "Vi hjälper dig ansöka om körkortstillstånd hos Transportstyrelsen - steg för steg, så du slipper krångel.",
      pris: "Gratis",
      tid: "10 min",
      tag: "GRATIS HJÄLP",
      lista: ["Vi fyller i ansökan", "Syntest på plats", "Vi skickar in åt dig", "Klart på 2 veckor"]
    },
    {
      icon: "❄️",
      namn: "Risk 2 - Halkbana",
      desc: "Upplev halka på riktigt i säker miljö. Lär dig bromsa, svänga och rädda situationen när det blir halt.",
      pris: "2 400",
      tid: "4 timmar",
      tag: null,
      lista: ["Halkbana i Hässleholm", "Erfarna instruktörer", "Intyg direkt", "Kul + lärorikt"]
    },
    {
      icon: "🌍",
      namn: "Kurser på Arabiska / Engelska",
      desc: "Vi pratar svenska, engelska och arabiska. Du kan ta hela din utbildning på det språk du känner dig trygg med.",
      pris: "Samma pris",
      tid: "Hela kursen",
      tag: "UNIKT I HÄSSLEHOLM",
      lista: ["Arabiska 🇸🇾", "Engelska 🇬🇧", "Svenska 🇸🇪", "Teoribok på ditt språk"]
    }
  ];

  return (
    <div className="tjanster-page">
      <div className="tjanster-head">
        <span className="tag">VÅRA TJÄNSTER</span>
        <h1>Allt du behöver för <span>körkortet</span> - på ett ställe</h1>
        <p>Inte bara körlektioner. Vi hjälper dig från första ansökan till att du håller körkortet i handen.</p>
      </div>

      {/* ===== STEGEN ===== */}
      <div className="steg-box">
        <h2>Så här tar du körkort - i 4 steg</h2>
        <div className="steg-grid">
          <div className="steg"><b>1</b><h4>Ansök</h4><p>Körkortstillstånd + syntest. Vi hjälper dig gratis.</p></div>
          <div className="steg"><b>2</b><h4>Teori</h4><p>Plugga teori + Risk 1. Online eller på plats.</p></div>
          <div className="steg"><b>3</b><h4>Öva</h4><p>Körlektioner + Risk 2 Halkbana. Du blir redo.</p></div>
          <div className="steg steg-red"><b>4</b><h4>Körkort! 🎉</h4><p>Teoriprov + Uppkörning. Vi fixar allt.</p></div>
        </div>
      </div>

      <div className="tjanster-grid">
        {tjanster.map((t, i) => (
          <div key={i} className="tjanst-card">
            {t.tag && <span className="tjanst-tag">{t.tag}</span>}
            <div className="tjanst-icon">{t.icon}</div>
            <h3>{t.namn}</h3>
            <p className="tjanst-desc">{t.desc}</p>
            <div className="tjanst-meta"><span>🕐 {t.tid}</span><span>💰 {t.pris} kr</span></div>
            <ul>{t.lista.map((l, j) => <li key={j}>{l}</li>)}</ul>
            <a href="/bokning" className="btn-dark-tjanst btn-full">Boka {t.namn} →</a>
          </div>
        ))}
      </div>

      <div className="tjanster-cta">
        <h2>Behöver du hjälp att välja?</h2>
        <p>Ring oss eller kom förbi - vi bjuder på kaffe och planerar din väg till körkortet tillsammans.</p>
        <div className="cta-btns">
          <a href="tel:0760389192" className="btn-red">📞 0760-389 192</a>
          <a href="/kontaktus" className="btn-light">Hitta Hit →</a>
        </div>
      </div>
    </div>
  );
}