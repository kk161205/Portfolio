import { createRoot } from "react-dom/client";
import "@fontsource-variable/instrument-sans";
import "./site.css";
import { certifications, education, experience, me, projects, skills, type Entry } from "./data";

const cvFile = "./Kushagra_Kulshrestha_CV.pdf";

const rows = (items: Entry[]): [string, string][] =>
  items.map((e) => [e.title, [e.place, e.when].filter(Boolean).join(", ")]);

const Facts = ({ id, title, rows }: { id: string; title: string; rows: [string, string][] }) => (
  <section id={id}>
    <h2>{title}</h2>
    <dl>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  </section>
);

const Site = () => (
  <>
    <header>
      <div>
        <p className="name">{me.name}</p>
        <p className="role">{me.role}</p>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
        </nav>
      </div>
      <address>
        <a className="button" href={cvFile}>
          Download CV (PDF)
        </a>
        <a href={`mailto:${me.email}`}>{me.email}</a>
        <a href={me.github}>GitHub</a>
        <a href={me.linkedin}>LinkedIn</a>
      </address>
    </header>

    <main>
      <section className="intro">
        <h1>{me.headline}</h1>
        <p>{me.intro}</p>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        {projects.map((p) => (
          <article key={p.name}>
            <img src={`./shots/${p.shot}`} alt={p.shotAlt} width={1280} height={800} loading="lazy" />
            <div>
              <h3>{p.name}</h3>
              <p className="meta">
                {p.context}, {p.when}
              </p>
            </div>
            <div>
              <p className="what">{p.what}.</p>
              <p>{p.story}</p>
              <p className="meta">{p.stack.join(", ")}</p>
              <p className="links">
                {p.links.map((l) => (
                  <a key={l.label} href={l.href} aria-label={`${p.name}: ${l.label}`}>
                    {l.label}
                  </a>
                ))}
              </p>
            </div>
          </article>
        ))}
      </section>

      <section id="experience">
        <h2>Experience</h2>
        {experience.map((e) => (
          <article key={e.place}>
            <div>
              <h3>{e.title}</h3>
              <p className="meta">{e.when}</p>
            </div>
            <div>
              <p className="what">{e.place}</p>
              <ul>
                {e.points?.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="meta">{e.stack?.join(", ")}</p>
            </div>
          </article>
        ))}
      </section>
      <Facts id="skills" title="Skills" rows={skills} />
      <Facts
        id="education"
        title="Education and certifications"
        rows={rows([...education, ...certifications])}
      />
    </main>
  </>
);

createRoot(document.getElementById("root")!).render(<Site />);
