import { createRoot } from "react-dom/client";
import "@fontsource-variable/instrument-sans";
import "./cv.css";
import { certifications, education, experience, me, projects, skills, type Entry } from "./data";

const short = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

const Entries = ({ title, items }: { title: string; items: Entry[] }) => (
  <section>
    <h2>{title}</h2>
    {items.map((e) => (
      <p key={e.title}>
        <b>{e.title}</b>
        {[e.place, e.when].filter(Boolean).join(", ")}
      </p>
    ))}
  </section>
);

const CV = () => (
  <main>
    <aside>
      <h1>{me.name}</h1>
      <p className="role">{me.role}</p>
      <p className="contact">
        <a href={`mailto:${me.email}`}>{me.email}</a>
        <a href={me.site}>{short(me.site)}</a>
        <a href={me.github}>{short(me.github)}</a>
        <a href={me.linkedin}>{short(me.linkedin)}</a>
      </p>
      <section>
        <h2>Skills</h2>
        {skills.map(([k, v]) => (
          <p key={k}>
            <b>{k}</b>
            {v}
          </p>
        ))}
      </section>
      <Entries title="Education" items={education} />
      <Entries title="Certifications" items={certifications} />
    </aside>
    <div>
      <h2>Profile</h2>
      <p className="summary">{me.summary}</p>
      <h2>Experience</h2>
      {experience.map((e) => (
        <article key={e.place}>
          <h3>
            {e.title}
            <span>{e.when}</span>
          </h3>
          <p className="what">{e.place}</p>
          <ul>
            {e.points?.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="stack">{e.stack?.join(", ")}</p>
        </article>
      ))}
      <h2>Projects</h2>
      {projects.map((p) => (
        <article key={p.name}>
          <h3>
            {p.name}
            {p.links.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
            <span>
              {p.context}, {p.when}
            </span>
          </h3>
          <p className="what">{p.what}</p>
          <ul>
            {p.points.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="stack">{p.stack.join(", ")}</p>
        </article>
      ))}
    </div>
  </main>
);

createRoot(document.getElementById("root")!).render(<CV />);
