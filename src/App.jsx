import { useState } from "react";

const LINKS = {
  email: "mailto:aadarshjoshi@g.ucla.edu",
  github: "https://github.com/JAadarsh",
  linkedin: "https://linkedin.com/in/joshiaadarsh",
};

const PROJECTS = [
  {
    name: "BMS Cell Simulator",
    org: "Bruin Formula Racing",
    dates: "October 2026 – Present",
    summary: "A KiCad board that stands in for battery cells so the car's battery management system can be tested safely on a bench.",
    points: [
      "Designing the board to emulate battery cell voltages.",
      "Developing resistor-and-transistor switching circuits that control current paths and simulate cell voltage and fault conditions.",
      "Applying circuit analysis (Ohm's law, voltage dividers, transistor switching) to select components and verify current and power ratings.",
    ],
    tags: ["KiCad", "Circuit analysis", "Battery management"],
  },
  {
    name: "Wireless Radio Analog Project (WRAP)",
    org: "IEEE at UCLA",
    dates: "October 2026 – Present",
    summary: "An analog radio transmission chain targeting 27 MHz, built with a student engineering team.",
    points: [
      "Studying Fourier analysis and frequency-domain behavior to guide circuit design.",
      "Analyzing amplifier gain and noise tradeoffs to maximize signal strength while limiting added noise.",
    ],
    tags: ["Analog design", "Signals & systems", "LTSpice"],
  },
  {
    name: "AI Greeter Bot",
    org: "Full-stack software project",
    dates: "June 2026 – January 2027",
    summary: "A Python Discord bot that writes lightweight AI reminders using OpenRouter's free models.",
    facts: [
      ["1,500+", "community users"],
      ["2.4 s", "end-to-end response"],
      [">99%", "uptime"],
      ["12%", "fewer API tokens"],
    ],
    points: [
      "Designed a PostgreSQL (Supabase) backend for server configurations and user data, deployed on Wispbyte for continuous hosting.",
      "Added per-user rate limiting, response caching, and fallback models to stay within free API limits.",
      "Built an analytics dashboard that tracks engagement, latency, and error rates.",
    ],
    tags: ["Python", "Supabase PostgreSQL", "OpenRouter"],
    links: [
      ["Sir-Schedules-Bot", "https://github.com/JAadarsh/Sir-Schedules-Bot"],
    ],
  },
];

const SKILLS = [
  ["Programming", "Python, C/C++, Arduino, MATLAB"],
  ["Embedded and hardware", "KiCad, STM32CubeIDE / CubeMX, LTSpice"],
  ["Databases", "MongoDB, Supabase PostgreSQL (AWS)"],
  ["AI APIs", "OpenRouter"],
  ["Developer tools", "Git, Visual Studio, Jupyter Notebook"],
];

// Hero panel: what a recruiter wants to know in five seconds.
function Snapshot() {
  return (
    <aside className="snapshot" aria-label="At a glance">
      <h2>At a glance</h2>
      <dl>
        <div>
          <dt>Building now</dt>
          <dd>Battery cell simulator for the BMS<span>Bruin Formula Racing</span></dd>
          <dd>27 MHz analog radio transmitter<span>IEEE at UCLA</span></dd>
        </div>
        <div>
          <dt>Shipped</dt>
          <dd>Discord bot serving 1,500+ users<span>&gt;99% uptime, 2.4 s average response</span></dd>
        </div>
        <div>
          <dt>Education</dt>
          <dd>B.S. Computer Engineering, UCLA<span>Expected Spring 2028</span></dd>
        </div>
      </dl>
    </aside>
  );
}

export default function App() {
  return (
    <>
      <header className="top">
        <a href="#top" className="mark">AJ</a>
        <nav aria-label="Sections">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div>
            <h1>Aadarsh Joshi</h1>
            <p className="lede">
              Computer Engineering student at UCLA. I design the circuits that test a race car's battery, tune analog
              radio chains, and ship the software that runs for 1,500 people.
            </p>
            <p className="actions">
              <a className="btn primary" href={LINKS.github}>GitHub</a>
              <a className="btn" href={LINKS.linkedin}>LinkedIn</a>
              <a className="btn" href={LINKS.email}>Email me</a>
              <a className="btn" href="./Aadarsh_Joshi_Resume.pdf">Download resume</a>
            </p>
          </div>
          <Snapshot />
        </section>

        <section id="projects">
          <h2>Projects</h2>
          {PROJECTS.map((p) => (
            <article className="project" key={p.name}>
              <div className="meta">
                <h3>{p.name}</h3>
                <p>{p.org}</p>
                <p>{p.dates}</p>
              </div>
              <div className="body">
                <p className="summary">{p.summary}</p>
                {p.facts && (
                  <dl className="facts">
                    {p.facts.map(([n, l]) => (
                      <div key={l}><dt>{n}</dt><dd>{l}</dd></div>
                    ))}
                  </dl>
                )}
                <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
                <p className="tags">{p.tags.join(", ")}</p>
                {p.links && (
                  <p className="repos">
                    {p.links.map(([n, u]) => <a key={n} href={u}>{n} on GitHub</a>)}
                  </p>
                )}
              </div>
            </article>
          ))}
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <dl className="skills">
            {SKILLS.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>

        <section id="education">
          <h2>Education</h2>
          <div className="project">
            <div className="meta">
              <h3>University of California, Los Angeles</h3>
              <p>B.S. Computer Engineering</p>
              <p>Expected Spring 2028</p>
            </div>
            <div className="body">
              <p className="summary">Coursework: Data Structures, Systems &amp; Signals, Digital Systems Design.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <h2>Contact</h2>
          <p className="summary">Working on hardware, embedded, or software projects? Send me a note.</p>
          <p><a className="big" href={LINKS.email}>aadarshjoshi@g.ucla.edu</a></p>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} Aadarsh Joshi</footer>
    </>
  );
}
