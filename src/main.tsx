import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/instrument-sans";
import "./site.css";
import { certifications, earlier, education, experience, facts, me, projects, skills, type Entry, type Project } from "./data";

const cvFile = "./Kushagra_Kulshrestha_CV.pdf";

// With a mouse, a card grows over the page while the pointer rests on it. On a touch screen a tap opens it in the page.
const mouse = matchMedia("(hover: hover) and (pointer: fine)");

// What the visitor last chose. The next video starts the same way.
let quiet = false;
let volume = 1;

function Film({ p }: { p: Project }) {
  const video = useRef<HTMLVideoElement>(null);
  const blocked = useRef(false);

  // Browsers may refuse sound until the visitor has clicked or pressed a key.
  // Then the video starts muted, and the first click or key press turns the sound on.
  useEffect(() => {
    const v = video.current!;
    v.volume = volume;
    v.muted = quiet;
    v.play().catch((e: DOMException) => {
      if (e.name !== "NotAllowedError") return;
      blocked.current = !v.muted;
      v.muted = true;
      v.play().catch(() => {});
    });
    const unmute = (e: MouseEvent | KeyboardEvent) => {
      if (!blocked.current || ("key" in e && e.key === "Escape")) return;
      blocked.current = v.muted = false;
      // A click on the picture also pauses it, which nobody wants from the first click. The buttons are at the bottom.
      if ("offsetY" in e && e.target === v && e.offsetY < v.clientHeight - 80) setTimeout(() => v.play());
    };
    document.addEventListener("click", unmute);
    document.addEventListener("keydown", unmute);
    return () => {
      document.removeEventListener("click", unmute);
      document.removeEventListener("keydown", unmute);
      v.pause();
    };
  }, []);

  const remember = () => {
    const v = video.current!;
    if (blocked.current && v.muted) return; // muted by the browser, not by the visitor
    blocked.current = false;
    quiet = v.muted;
    volume = v.volume;
  };
  return <video ref={video} src={`./video/${p.video}`} poster={`./shots/${p.shot}`} controls loop playsInline aria-label={`${p.name} video`} onVolumeChange={remember} />;
}

function Card({ p, open, setOpen }: { p: Project; open: boolean; setOpen: (open: boolean) => void }) {
  const place = useRef<HTMLLIElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const [height, setHeight] = useState(0); // of the resting card, kept free while the grown one floats
  const over = open && height > 0;
  const id = `${p.name.toLowerCase()}-details`;

  const show = () => {
    clearTimeout(timer.current);
    setHeight(mouse.matches ? card.current!.offsetHeight : 0);
    setOpen(true);
  };
  const enter = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && mouse.matches && !open) timer.current = window.setTimeout(show, 300);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  // Close as soon as the pointer is anywhere else, even outside the window.
  useEffect(() => {
    if (!over) return;
    let closing = 0;
    const close = () => (closing ||= window.setTimeout(() => setOpen(false), 120));
    const check = (e: Event) => {
      if (!place.current!.contains(e.target as Node)) return close();
      clearTimeout(closing);
      closing = 0;
    };
    const page = document.documentElement;
    document.addEventListener("pointerover", check);
    document.addEventListener("pointerdown", check);
    page.addEventListener("pointerleave", close);
    window.addEventListener("blur", close);
    return () => {
      clearTimeout(closing);
      document.removeEventListener("pointerover", check);
      document.removeEventListener("pointerdown", check);
      page.removeEventListener("pointerleave", close);
      window.removeEventListener("blur", close);
    };
  }, [over]);

  // Centre the grown card on its place, then keep it inside the window. A card opened in the page scrolls to its top.
  useLayoutEffect(() => {
    if (!open) return;
    if (!height) {
      place.current!.scrollIntoView({ block: "start" });
      return;
    }
    const box = place.current!.getBoundingClientRect();
    const { offsetWidth: w, offsetHeight: h, style } = card.current!;
    const within = (at: number, size: number, room: number) => Math.max(12, Math.min(at, room - size - 12));
    style.left = `${within(box.left + (box.width - w) / 2, w, document.documentElement.clientWidth) - box.left}px`;
    style.top = `${within(box.top + (height - h) / 2, h, innerHeight) - box.top}px`;
    return () => void (style.left = style.top = "");
  }, [open, height]);

  return (
    <li
      ref={place}
      className={open && !over ? "wide" : undefined}
      style={{ minHeight: over ? height : undefined }}
      onPointerEnter={enter}
      onPointerLeave={() => clearTimeout(timer.current)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className={`card${open ? " open" : ""}${over ? " over" : ""}`} ref={card}>
        <div className="shot">
          {open ? (
            <Film p={p} />
          ) : (
            <img src={`./shots/${p.shot}`} alt={p.shotAlt} width={1280} height={800} loading="lazy" />
          )}
        </div>
        <h3>
          <button aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => (open ? setOpen(false) : show())}>{p.name}</button>
        </h3>
        {open && (
          <div className="details" id={id}>
            <p className="links">
              {/* The card already plays the video. Its link is for the CV. */}
              {p.links.filter((l) => l.label !== "Video").map((l) => (
                <a key={l.label} href={l.href} aria-label={`${p.name}: ${l.label}`}>{l.label}</a>
              ))}
              {!over && <button onClick={() => setOpen(false)}>Close</button>}
            </p>
            <div>
              <p className="soft">{p.context}, {p.when}</p>
              <p>{p.story}</p>
              <p className="soft">Built with {p.stack.join(", ")}</p>
            </div>
            <ul className="points">
              {p.points.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        )}
      </div>
    </li>
  );
}

function Projects() {
  const [open, setOpen] = useState("");
  return (
    <ul className="cards">
      {projects.map((p) => (
        <Card key={p.name} p={p} open={open === p.name} setOpen={(o) => setOpen((now) => (o ? p.name : now === p.name ? "" : now))} />
      ))}
    </ul>
  );
}

const Dated = ({ title, items }: { title: string; items: Entry[] }) => (
  <div>
    <h2>{title}</h2>
    <ul className="rows dated">
      {items.map((e) => (
        <li key={e.title}>
          <b>{e.title}</b>
          <span className="soft">{e.when}</span>
          <span className="soft">{e.place}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Contact = () => (
  <>
    <a href={`mailto:${me.email}`}>{me.email}</a>
    <a href={me.linkedin}>LinkedIn</a>
    <a href={me.github}>GitHub</a>
  </>
);

const Site = () => (
  <>
    <nav aria-label="Main">
      <div>
        <a className="logo" href="#top" aria-label={`${me.name}, back to top`}><img src="./favicon.svg" alt="" width={40} height={40} /></a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#education">Education</a>
        <a className="button" href={cvFile} download>Download CV</a>
      </div>
    </nav>
    <header id="top">
      <svg viewBox="0 0 700 460" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        {Array.from({ length: 22 }, (_, i) => (
          <path key={i} d={`M${60 + i * 13} 470C${200 + i * 16} ${380 - i * 9} ${230 + i * 9} ${210 - i * 3} ${430 + i * 8} ${170 - i * 2}S${620 + i * 6} ${70 + i * 5} 720 ${-60 + i * 17}`} />
        ))}
      </svg>
      <div>
        <h1>{me.name}</h1>
        <p className="role">{me.role}</p>
        <p className="intro">{me.intro}</p>
        <p className="contact">
          <a className="button" href={cvFile} download>Download CV</a>
          <Contact />
        </p>
      </div>
    </header>

    <main>
      <ul className="facts">
        {facts.map(([fact, detail]) => (
          <li key={fact}>
            <b>{fact}</b>
            <span className="soft">{detail}</span>
          </li>
        ))}
      </ul>

      <section id="experience">
        <h2>Experience</h2>
        {experience.map((e) => (
          <div className="job" key={e.place}>
            <div>
              <h3>{e.title}</h3>
              <p>{e.place}</p>
              <p className="soft">{e.when}</p>
            </div>
            <ul className="points">
              {e.points?.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        ))}
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <Projects />
        <p className="earlier">
          Earlier work:{" "}
          {earlier.map((e, i) => (
            <span key={e.name}>
              <a href={e.href}>{e.name}</a>, {e.what}{i < earlier.length - 1 ? "; " : "."}
            </span>
          ))}
        </p>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <ul className="rows skills">
          {skills.map(([k, v]) => (
            <li key={k}>
              <b>{k}</b>
              <span>{v}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="education" className="two">
        <Dated title="Education" items={education} />
        <Dated title="Certificates" items={certifications} />
      </section>
    </main>

    <footer id="contact">
      <p className="contact">
        <b>Get in touch</b>
        <Contact />
      </p>
    </footer>
  </>
);

createRoot(document.getElementById("root")!).render(<Site />);
