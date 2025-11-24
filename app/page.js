import Link from 'next/link';

function Badge({ children }) {
  return <span className="badge">{children}</span>;
}

function Section({ title, subtitle, children, id }) {
  return (
    <section id={id} className="section">
      <div className="section-header">
        <h2>{title}</h2>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>
      <div className="section-content">{children}</div>
    </section>
  );
}

function Card({ title, description, chips = [] }) {
  return (
    <div className="card">
      <div className="card-title">{title}</div>
      <div className="card-desc">{description}</div>
      {chips?.length > 0 && (
        <div className="chip-row">
          {chips.map((c) => (
            <Badge key={c}>{c}</Badge>
          ))}
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <main>
      <nav className="nav">
        <div className="brand">XFI</div>
        <div className="links">
          <a href="#vision">Visi?n</a>
          <a href="#arquitectura">Arquitectura</a>
          <a href="#mundos">Mundos</a>
          <a href="#tokenomia">Tokenom?a</a>
          <a href="#progresion">Progresi?n</a>
        </div>
        <div className="cta">
          <Link href="#comenzar" className="button">
            Explorar
          </Link>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <h1>?? Ecosistema XFI</h1>
          <p className="lead">
            Blueprint consolidado de existencia consciente expandida que trasciende
            metaversos tradicionales. Inmersi?n neural + econom?a tokenizada en
            dimensiones interconectadas.
          </p>
          <div className="hero-actions">
            <a href="#arquitectura" className="button primary">
              Ver Arquitectura
            </a>
            <a href="#tokenomia" className="button ghost">
              Tokenom?a
            </a>
          </div>
        </div>
      </header>

      <Section
        id="vision"
        title="?? Visi?n Ejecutiva"
        subtitle="Convergencia de conciencia, juego y econom?a en 30+ planos de realidad."
      >
        <div className="grid two">
          <Card
            title="Inmersi?n Total"
            description="Capas de realidad desde lo f?sico hasta lo primordial, con continuidad de identidad y memoria."
            chips={['Base', 'Superior', 'Metac?smica', 'Primordial']}
          />
          <Card
            title="Econom?a Consciente"
            description="Atenci?n, reputaci?n y energ?a de realidad se integran en flujos circulares y sostenibles."
            chips={['XFI', 'REAL', 'TIME', 'SOUL']}
          />
        </div>
      </Section>

      <Section
        id="arquitectura"
        title="??? Realidades Anidadas"
        subtitle="Estructura de planos y leyes sist?micas"
      >
        <div className="grid four">
          <Card
            title="Base (1?12)"
            description="F?sica est?ndar; interacci?n social, crafting y econom?as locales."
            chips={['F?sica', 'Social', 'Crafting']}
          />
          <Card
            title="Superiores (13?20)"
            description="Expansi?n de conciencia; manipulaci?n simb?lica y arquet?pica."
            chips={['Arquetipos', 'Rituales', 'S?mbolos']}
          />
          <Card
            title="Metac?smicas (21?30)"
            description="Existencia pura; dise?o de leyes y construcci?n de mundos."
            chips={['Ontolog?a', 'Metareglas', 'Creaci?n']}
          />
          <Card
            title="Primordiales (31+)"
            description="Fuente pre-c?smica; patrones primarios de informaci?n/energ?a."
            chips={['Origen', 'Patrones', 'Semillas']}
          />
        </div>
      </Section>

      <Section id="mundos" title="?? Mundos Fundacionales">
        <div className="grid three">
          <Card
            title="Aethelgard"
            description="RPG evolutivo: progresi?n basada en maestr?a y narrativa sist?mica."
            chips={['RPG', 'Maestr?a', 'Narrativa']}
          />
          <Card
            title="Veridia Prime"
            description="Ecosistema simbi?tico: biotecnolog?a l?dica y balance ecol?gico."
            chips={['Simbiog?nesis', 'Biotech', 'Balance']}
          />
          <Card
            title="Kiber Nexus"
            description="Realidad hackeable: l?gica program?tica de realidad y desaf?os criptogr?ficos."
            chips={['Hack', 'Crypto', 'L?gica']}
          />
        </div>
      </Section>

      <Section
        id="tokenomia"
        title="?? Tokenom?a Esencial"
        subtitle="Tokens y mecanismos de flujo"
      >
        <div className="grid two">
          <div className="card">
            <div className="card-title">Tokens Principales</div>
            <ul className="list">
              <li>
                <strong>XFI</strong>: Gobierno y valor base
              </li>
              <li>
                <strong>REAL</strong>: Energ?a de realidad
              </li>
              <li>
                <strong>TIME</strong>: Atenci?n consciente
              </li>
              <li>
                <strong>SOUL</strong>: Reputaci?n (no transferible)
              </li>
            </ul>
          </div>
          <div className="card">
            <div className="card-title">Econom?a Circular</div>
            <ul className="list">
              <li>Emisi?n: 5% APY decreciente</li>
              <li>Quemado: 1% transacciones + 50% fees</li>
              <li>Staking: 40% recompensas emisi?n</li>
              <li>Creadores: 25% recompensas emisi?n</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section
        id="progresion"
        title="?? Progresi?n Consciente"
        subtitle="De avatar b?sico a arquitecto de realidades"
      >
        <div className="timeline">
          <div className="tl-item">
            <Badge>B?sico</Badge>
            <div>NPC aut?nomo gratuito con identidad inicial</div>
          </div>
          <div className="tl-item">
            <Badge>Adeptus</Badge>
            <div>Dominio de s?mbolos, rituales y econom?a de atenci?n</div>
          </div>
          <div className="tl-item">
            <Badge>Arquitecto</Badge>
            <div>Dise?o de metarreglas y co-creaci?n de mundos</div>
          </div>
          <div className="tl-item">
            <Badge>Primordial</Badge>
            <div>Acceso a patrones fuente y resonancia sist?mica</div>
          </div>
        </div>
      </Section>

      <footer className="footer" id="comenzar">
        <div className="footer-grid">
          <div>
            <div className="brand big">XFI</div>
            <p className="muted">
              Existencia consciente expandida. Construye, habita, transforma.
            </p>
          </div>
          <div>
            <div className="footer-title">Navegaci?n</div>
            <ul className="list">
              <li>
                <a href="#vision">Visi?n</a>
              </li>
              <li>
                <a href="#arquitectura">Arquitectura</a>
              </li>
              <li>
                <a href="#mundos">Mundos</a>
              </li>
              <li>
                <a href="#tokenomia">Tokenom?a</a>
              </li>
            </ul>
          </div>
          <div>
            <div className="footer-title">Comenzar</div>
            <p className="muted">
              ?nete como explorador, creador o arquitecto. La realidad es editable.
            </p>
            <a className="button primary" href="#vision">
              Empezar
            </a>
          </div>
        </div>
        <div className="legal">? {new Date().getFullYear()} XFI. Todos los derechos reservados.</div>
      </footer>
    </main>
  );
}

