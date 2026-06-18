import Nav from "./components/Nav";
import Chronograph from "./components/Chronograph";
import StopwatchMark from "./components/StopwatchMark";

const REPAIRS = [
  { n: "01", en: "Screen replacement", es: "Pantallas", img: "screen.jpg",
    d: "Cracked glass or a black display on iPhone, Samsung, Pixel and more. New screen, while you wait." },
  { n: "02", en: "Battery replacement", es: "Baterías", img: "battery.jpg",
    d: "Phone dying by noon? A fresh battery brings it back to a full day of charge." },
  { n: "03", en: "Charging & water damage", es: "Carga y agua", img: "charging.jpg",
    d: "Ports that won't charge and phones that took a swim. We open it, clean it, and bring it back." },
  { n: "04", en: "Board-level repair", es: "Microsoldadura", img: "board.jpg",
    d: "Under the microscope for the hard ones, the board-level work most shops just send away." },
  { n: "05", en: "Computers & laptops", es: "Computadoras", img: "computers.jpg",
    d: "Slow, cracked, or won't boot. Laptops and desktops diagnosed and repaired on the bench." },
  { n: "06", en: "Phones & prepaid plans", es: "Teléfonos y planes", img: "store.jpg",
    d: "Unlocked phones for sale, plus Verizon, Simple Mobile and Lyca prepaid plans and top-ups." },
];

const TIMELINE = [
  { t: "00:00", en: "Diagnose", es: "Diagnóstico",
    d: "We find the real problem right in front of you. No guessing, nothing left overnight." },
  { t: "04:00", en: "Open it up", es: "Apertura",
    d: "Tools out, device open on the bench. You are welcome to watch the whole thing." },
  { t: "11:00", en: "Replace the part", es: "Reemplazo",
    d: "Screen, battery, port or glass. The bad part comes out and the new one goes in." },
  { t: "21:00", en: "Test everything", es: "Pruebas",
    d: "Touch, cameras, charging and signal. We make sure it works before you pay." },
  { t: "27:00", en: "Out the door", es: "Listo",
    d: "Back in your hand and back to your day. Most jobs, about thirty minutes." },
];

const BRANDS = ["iPhone", "Samsung Galaxy", "Google Pixel", "iPad", "MacBook", "Motorola", "LG", "Laptops & desktops", "Tablets"];

const HOURS = [
  { d: "Monday", h: "10:00 – 7:00", day: 1 },
  { d: "Tuesday", h: "10:00 – 7:00", day: 2 },
  { d: "Wednesday", h: "10:00 – 7:00", day: 3 },
  { d: "Thursday", h: "10:00 – 7:00", day: 4 },
  { d: "Friday", h: "10:00 – 7:00", day: 5 },
  { d: "Saturday", h: "10:00 – 7:00", day: 6 },
  { d: "Sunday", h: "10:00 – 6:00", day: 0 },
];

export default function Home() {
  const today = new Date().getDay();
  return (
    <main id="top">
      <Nav />

      {/* HERO */}
      <header className="hero">
        <div className="hero-media">
          <img src="/images/hero.jpg" alt="A technician working on an opened phone with a precision screwdriver" />
        </div>
        <div className="hero-scrim" />
        <div className="hero-grain" />
        <div className="hero-inner wrap">
          <div className="hero-grid">
            <div>
              <span className="eyebrow">163 Main St · Orange, NJ</span>
              <h1 style={{ marginTop: 20 }}>
                In and out<br />in <em>thirty</em>
              </h1>
              <p className="hero-sub">
                Cracked screen, dead battery, a port that won't charge. Bring it in, we open it
                on the bench, and most repairs are back in your hand in about half an hour.{" "}
                <span style={{ color: "var(--text-3)", fontStyle: "italic" }}>
                  Reparación de teléfonos y computadoras en 30 minutos.
                </span>
              </p>
              <div className="hero-cta">
                <a href="tel:+19733300063" className="btn btn-primary">Call (973) 330-0063</a>
                <a href="#repairs" className="btn btn-ghost">See what we fix</a>
              </div>
              <div className="hero-meta">
                <span>Open <b>Mon–Sat 10–7</b></span>
                <span>Phones · <b>Computers</b> · iPad</span>
                <span>Walk-ins <b>welcome</b></span>
              </div>
            </div>
            <Chronograph />
          </div>
        </div>
      </header>

      {/* HOW / THE 30 */}
      <section id="how" className="section timeline">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">The 30 · <span className="es">La promesa de 30 minutos</span></span>
            <h2>The clock starts<br />when you walk in</h2>
            <p>
              The name is a promise, not a slogan. Here is exactly how thirty minutes gets spent,
              with you watching the whole way.
            </p>
          </div>
          <div className="tl-bar"><div className="tl-fill" style={{ width: "100%" }} /></div>
          <div className="tl-steps">
            {TIMELINE.map((s) => (
              <div className="tl-step" key={s.en}>
                <div className="tl-time mono">{s.t}</div>
                <div>
                  <h3>{s.en} <span className="es" style={{ fontSize: "0.7em" }}>· {s.es}</span></h3>
                  <p>{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REPAIRS */}
      <section id="repairs" className="section" style={{ background: "var(--bg-2)" }}>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">What we fix · <span className="es">Lo que arreglamos</span></span>
            <h2>If it has a screen,<br />we have seen it</h2>
            <p>Phones, computers, tablets and the electronics other shops turn away. Honest work, done in front of you.</p>
          </div>
          <div className="grid-r">
            {REPAIRS.map((r) => (
              <article className="rcard" key={r.n}>
                <div className="rcard-img"><img src={`/images/${r.img}`} alt={r.en} loading="lazy" /></div>
                <div className="rcard-scrim" />
                <div className="rcard-body">
                  <div className="rcard-num mono">{r.n} · {r.es}</div>
                  <h3>{r.en}</h3>
                  <p>{r.d}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="brands" style={{ marginTop: 26 }}>
            {BRANDS.map((b) => <span className="chip mono" key={b}>{b}</span>)}
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="section proof">
        <div className="wrap">
          <span className="eyebrow">From the neighborhood</span>
          <p className="proof-q" style={{ marginTop: 24 }}>
            &ldquo;They fixed my phone in <b>thirty minutes</b>.<br />The best store ever.&rdquo;
          </p>
          <div className="proof-by">Verified Google review · 163 Main Street</div>
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Visit · <span className="es">Visítanos</span></span>
            <h2>On Main Street,<br />next to the coffee</h2>
            <p>Walk in any day of the week. Most repairs are done while you grab a coffee next door.</p>
          </div>
          <div className="visit-grid">
            <div className="visit-card">
              <div className="visit-photo">
                <img src="/images/storefront.jpg" alt="The 30 Minutes Repair storefront on Main Street in Orange, New Jersey" loading="lazy" />
              </div>
              <div className="visit-body">
                <div className="visit-row"><span>Address</span><b>163 Main St, Orange, NJ 07050</b></div>
                <div className="visit-row"><span>Phone</span><b>(973) 330-0063</b></div>
                <div className="hours">
                  {HOURS.map((h) => (
                    <div className={`hours-row${h.day === today ? " today" : ""}`} key={h.d}>
                      <span>{h.d}{h.day === today ? " · Today" : ""}</span>
                      <span>{h.h}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: 22, flexWrap: "wrap" }}>
                  <a href="tel:+19733300063" className="btn btn-primary">Call now</a>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=163+Main+St,+City+of+Orange,+NJ+07050"
                    target="_blank" rel="noopener noreferrer" className="btn btn-ghost"
                  >
                    Directions
                  </a>
                </div>
              </div>
            </div>
            <div className="map-wrap">
              <iframe
                title="Map to 30 Minutes Repair, 163 Main Street, Orange NJ"
                src="https://maps.google.com/maps?q=163%20Main%20St%2C%20City%20of%20Orange%2C%20NJ%2007050&t=&z=16&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="wrap footer-top">
          <a href="#top" className="brand">
            <StopwatchMark className="brand-badge" />
            <span className="brand-name">30 <span>Minutes</span> Repair</span>
          </a>
          <p className="footer-tag">
            Phone, computer and iPad repair on Main Street in the City of Orange. Bring it in,
            we fix it, you are back to your day. Reparación en 30 minutos.
          </p>
          <div className="hero-meta" style={{ marginTop: 0 }}>
            <span><b>163 Main St</b>, Orange, NJ 07050</span>
            <span><b>(973) 330-0063</b></span>
            <span>Mon–Sat <b>10–7</b> · Sun 10–6</span>
            <span><a href="https://bysemaj.com" target="_blank" rel="noreferrer" style={{ color: "inherit" }}>Built · bysemaj.com</a></span>
          </div>
        </div>
      </footer>

      <a href="tel:+19733300063" className="callpill mono" aria-label="Call 30 Minutes Repair">
        Call · (973) 330-0063
      </a>
    </main>
  );
}
