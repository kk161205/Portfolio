import { createRoot } from "react-dom/client";
import "@fontsource-variable/schibsted-grotesk";
import "./cv.css";
import { certifications, education, me, projects, skills, type Entry } from "./data";

const short = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

const Entries = ({ title, items }: { title: string; items: Entry[] }) => (
  <section>
    <h2>{title}</h2>
    {items.map((e) => (
      <p key={e.title}>
        <b>{e.title}</b>
        <br />
        {e.place}, {e.when}
      </p>
    ))}
  </section>
);

const CV = () => (
  <main>
    <header>
      <h1>{me.name}</h1>
      <p className="role">{me.role}</p>
      <p className="contact">
        <a href={`mailto:${me.email}`}>{me.email}</a>
        <a href={me.github}>{short(me.github)}</a>
        <a href={me.linkedin}>{short(me.linkedin)}</a>
      </p>
    </header>
    <div className="work">
      <p className="summary">{me.summary}</p>
      <h2>Projects</h2>
      {projects.map((p) => (
        <article key={p.name}>
          <h3>
            {p.name}
            <span>
              {p.context}, {p.when}
            </span>
          </h3>
          <ol>
            {p.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <ul>
            {p.points.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="stack">
            {p.stack.join(", ")}
            <span>
              {p.links.map((l) => (
                <a key={l.label} href={l.href}>
                  {l.label}
                </a>
              ))}
            </span>
          </p>
        </article>
      ))}
    </div>
    <aside>
      <section>
        <h2>Skills</h2>
        {skills.map(([k, v]) => (
          <p key={k}>
            <b>{k}</b>
            <br />
            {v}
          </p>
        ))}
      </section>
      <Entries title="Education" items={education} />
      <Entries title="Certifications" items={certifications} />
    </aside>
  </main>
);

createRoot(document.getElementById("root")!).render(<CV />);
