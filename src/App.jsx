import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Certificate,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  List,
  MapPin,
  X,
} from "@phosphor-icons/react";
import capa1584 from "./assets/capa-1584.webp";
import capa3168 from "./assets/capa-3168.webp";
import fotoPerfil from "./assets/foto-perfil.webp";
import Contact from "./Contact";
import { certificates, experiences, focusAreas, profile, projects, skillGroups } from "./data";

const NAV = [
  { id: "sobre", label: "Sobre" },
  { id: "experiencia", label: "Experiência" },
  { id: "projetos", label: "Projetos" },
  { id: "competencias", label: "Competências" },
  { id: "certificacoes", label: "Certificações" },
];

function Chips({ items, small }) {
  return (
    <ul className={`chips${small ? " chips--sm" : ""}`}>
      {items.map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
    </ul>
  );
}

function SectionHead({ eyebrow, title, text }) {
  return (
    <header className="section-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </header>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`topbar${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap topbar__inner">
        <a href="#inicio" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark">AM</span>
          <span className="brand__name">Alexandre Mendes</span>
        </a>
        <nav className={`nav${open ? " is-open" : ""}`} aria-label="Seções">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="nav__link" onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href="#contato" className="btn btn--primary btn--sm nav__cta" onClick={() => setOpen(false)}>
            Contato
          </a>
        </nav>
        <button
          type="button"
          className="menu-btn"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <List size={20} />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="wrap hero-wrap">
      <div className="cover">
        <img
          className="cover__img"
          src={capa1584}
          srcSet={`${capa1584} 1584w, ${capa3168} 3168w`}
          sizes="(max-width: 1680px) 100vw, 1680px"
          width="1584"
          height="396"
          alt="Capa do perfil: Software Engineer · Full Stack, Python & React + IA Generativa. Do banco de dados à interface: produtos SaaS completos, da arquitetura ao deploy."
          fetchpriority="high"
        />
        <img
          className="cover__photo"
          src={fotoPerfil}
          width="400"
          height="400"
          alt="Foto de Alexandre Mendes sorrindo, de barba, com blazer escuro e cachecol"
        />
      </div>
      <div className="hero">
      <div className="hero__main">
        <span className="status">
          <span className="status__dot" aria-hidden="true" />
          Disponível para vagas {profile.roles.join(", ").replace(/, ([^,]*)$/, " e $1")}
        </span>
        <h1>{profile.name}</h1>
        <p className="hero__headline">
          Software Engineer <span>·</span> Desenvolvedor Full Stack Python &amp; React <span>·</span> IA Generativa
        </p>
        <p className="hero__summary">{profile.summary}</p>
        <div className="actions">
          <a href="#projetos" className="btn btn--primary">
            Ver projetos
          </a>
          <a href="#contato" className="btn btn--ghost">
            Fale comigo
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn btn--ghost">
            <LinkedinLogo size={18} weight="fill" /> LinkedIn
          </a>
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn btn--ghost">
            <GithubLogo size={18} weight="fill" /> GitHub
          </a>
        </div>
      </div>

      <aside className="profile-card">
        <dl className="facts">
          <div>
            <dt>Experiência</dt>
            <dd>5+ anos</dd>
          </div>
          <div>
            <dt>Atualmente</dt>
            <dd>Software Engineer na FCVC</dd>
          </div>
          <div>
            <dt>Stack principal</dt>
            <dd>Python · FastAPI · React · Next.js · TypeScript · PostgreSQL</dd>
          </div>
          <div>
            <dt>Local</dt>
            <dd>
              <MapPin size={14} weight="fill" /> {profile.location}
            </dd>
          </div>
          <div>
            <dt>Modelo</dt>
            <dd>{profile.availability}</dd>
          </div>
        </dl>
      </aside>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="section wrap">
      <SectionHead
        eyebrow="Sobre"
        title="Produto de ponta a ponta, do banco de dados à interface"
        text="Hoje construo SaaS com IA na FCVC: coleta e matching de vagas, painéis B2B, extensões de navegador e processamento de documentos, com deploy em AWS e Railway."
      />
      <div className="grid grid--3">
        {focusAreas.map((area, i) => (
          <article key={area.title} className="card focus">
            <span className="focus__index">0{i + 1}</span>
            <h3>{area.title}</h3>
            <p>{area.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experiencia" className="section wrap">
      <SectionHead eyebrow="Experiência" title="Trajetória profissional" />
      <ol className="timeline">
        {experiences.map((exp) => (
          <li key={exp.company} className={`card job${exp.current ? " job--current" : ""}`}>
            <div className="job__meta">
              <span className="job__period">{exp.period}</span>
              <h3 className="job__company">{exp.company}</h3>
              {exp.mode && <span className="job__mode">{exp.mode}</span>}
              {exp.current && <span className="badge">Atual</span>}
            </div>
            <div className="job__body">
              <p className="job__role">
                <Briefcase size={16} weight="duotone" /> {exp.role}
              </p>
              <p>{exp.summary}</p>
              {exp.products && (
                <div className="products">
                  {exp.products.map((p) => (
                    <div key={p.name} className="product">
                      <strong>{p.name}</strong>
                      <span>{p.text}</span>
                    </div>
                  ))}
                </div>
              )}
              <Chips items={exp.stack} small />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Projects() {
  return (
    <section id="projetos" className="section wrap">
      <SectionHead
        eyebrow="Projetos"
        title="O que eu construí"
        text="Produtos em produção e projetos para clientes, com a stack real de cada um."
      />
      <div className="projects">
        {projects.map((p) => (
          <article key={p.name} className={`card project${p.featured ? " project--featured" : ""}${p.image ? " project--media" : ""}`}>
            {p.image && (
              <div className="project__shot">
                <img src={p.image} alt={`Tela do ${p.name}`} loading="lazy" style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined} />
              </div>
            )}
            <div className="project__body">
              <div className="project__top">
                <span className="project__tags">
                  <span className="tag">{p.tag}</span>
                  {p.status && <span className="badge badge--warn">{p.status}</span>}
                </span>
                {(p.url || p.extraLinks) && (
                  <span className="project__links">
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noreferrer" className="link-pill">
                        {p.urlLabel} <ArrowUpRight size={14} weight="bold" />
                      </a>
                    )}
                    {p.extraLinks?.map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="link-pill">
                        {l.label} <ArrowUpRight size={14} weight="bold" />
                      </a>
                    ))}
                  </span>
                )}
              </div>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              {p.highlights && (
                <ul className="highlights">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
              <Chips items={p.stack} small />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="competencias" className="section wrap">
      <SectionHead eyebrow="Competências" title="Tecnologias por área" />
      <div className="grid grid--3">
        {skillGroups.map((g) => (
          <article key={g.area} className="card skill">
            <h3>{g.area}</h3>
            <Chips items={g.items} />
          </article>
        ))}
      </div>
    </section>
  );
}

function Certificates() {
  const orgs = useMemo(() => ["Todas", ...new Set(certificates.map((c) => c.org))], []);
  const [filter, setFilter] = useState("Todas");
  const [preview, setPreview] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const filtered = filter === "Todas" ? certificates : certificates.filter((c) => c.org === filter);
  const LIMIT = 12;
  const list = expanded ? filtered : filtered.slice(0, LIMIT);

  useEffect(() => {
    if (!preview) return undefined;
    const onKey = (e) => e.key === "Escape" && setPreview(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  return (
    <section id="certificacoes" className="section wrap">
      <SectionHead eyebrow="Certificações" title="Cursos e certificados" />
      <div className="filters" role="tablist" aria-label="Filtrar por instituição">
        {orgs.map((org) => (
          <button
            key={org}
            type="button"
            role="tab"
            aria-selected={filter === org}
            className={`filter${filter === org ? " is-active" : ""}`}
            onClick={() => setFilter(org)}
          >
            {org}
            <span>{org === "Todas" ? certificates.length : certificates.filter((c) => c.org === org).length}</span>
          </button>
        ))}
      </div>
      <div className="certs">
        {list.map((c) => (
          <article key={c.name} className="card cert">
            {c.img ? (
              <button type="button" className="cert__thumb" onClick={() => setPreview(c)} aria-label={`Ampliar certificado: ${c.name}`}>
                <img src={c.img} alt={`Certificado: ${c.name}`} loading="lazy" />
              </button>
            ) : (
              <div className="cert__thumb cert__thumb--empty">
                <Certificate size={36} weight="duotone" />
              </div>
            )}
            <div className="cert__body">
              <span className="cert__org">
                {c.org === "Outras" ? "Certificação" : c.org}
                {c.year ? ` · ${c.year}` : ""}
              </span>
              <h3>{c.name}</h3>
              {c.link && (
                <a href={c.link} target="_blank" rel="noreferrer" className="cert__link">
                  Verificar <ArrowUpRight size={13} weight="bold" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      {filtered.length > LIMIT && (
        <div className="more">
          <button type="button" className="btn btn--ghost" onClick={() => setExpanded((v) => !v)}>
            {expanded ? "Mostrar menos" : `Ver todos os ${filtered.length} certificados`}
          </button>
        </div>
      )}

      {preview && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={preview.name} onClick={() => setPreview(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={preview.img} alt={`Certificado: ${preview.name}`} />
            <figcaption>
              <span>{preview.name}</span>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setPreview(null)}>
                Fechar
              </button>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span>© {new Date().getFullYear()} Alexandre Mendes · Software Engineer</span>
        <div className="socials">
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedinLogo size={18} weight="fill" />
          </a>
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubLogo size={18} weight="fill" />
          </a>
          <a href={profile.links.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <InstagramLogo size={18} weight="fill" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
