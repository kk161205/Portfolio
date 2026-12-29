import { createRoot } from "react-dom/client";
import "@fontsource-variable/schibsted-grotesk";
import "./site.css";
import { certifications, education, me, projects, skills, type Entry } from "./data";

const cvFile = "./Kushagra_Kulshrestha_CV.pdf";

const Entries = ({ title, items }: { title: string; items: Entry[] }) =>
  items.length ? (
    <section className="wrap facts">
      <h2>{title}</h2>
      <dl>
        {items.map((e) => (
          <div key={e.title + e.when}>
            <dt>{e.title}</dt>
            <dd>
              {e.place}, {e.when}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  ) : null;

const Site = () => (
  <>
    <div className="top" id="top">
      <header className="wrap">
        <a href="#top" className="name">
          {me.name}
        </a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <div className="wrap hero">
        <div>
          <h1>{me.headline}</h1>
          <p>{me.intro}</p>
          <div className="actions">
            <a className="button" href="#projects">
              See the projects
            </a>
            <a className="button quiet" href={cvFile}>
              Download CV (PDF)
            </a>
          </div>
        </div>
        <ol className="handoff" aria-label="Who does what in each project">
          {projects.map((p) => (
            <li key={p.name}>
              <a href={`#${p.name.toLowerCase()}`}>{p.name}</a>
              <ol>
                {p.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </div>
    </div>

    <main>
      <section id="projects" className="wrap" aria-label="Projects">
        {projects.map((p) => (
          <article key={p.name} id={p.name.toLowerCase()}>
            <img src={`./shots/${p.shot}`} alt={p.shotAlt} width={1280} height={800} loading="lazy" />
            <div>
              <h2>{p.name}</h2>
              <p className="what">{p.what}.</p>
              <p>{p.story}</p>
              <p className="meta">
                {p.context}, {p.when}
                <br />
                {p.stack.join(", ")}
              </p>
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

      <section id="skills" className="wrap facts">
        <h2>Skills</h2>
        <dl>
          {skills.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Entries title="Education" items={education} />
      <Entries title="Certifications" items={certifications} />
    </main>

    <footer id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <a className="mail" href={`mailto:${me.email}`}>
          {me.email}
        </a>
        <p className="links">
          <a href={me.linkedin}>LinkedIn</a>
          <a href={me.github}>GitHub</a>
          <a href={cvFile}>CV (PDF)</a>
        </p>
      </div>
    </footer>
  </>
);

createRoot(document.getElementById("root")!).render(<Site />);
