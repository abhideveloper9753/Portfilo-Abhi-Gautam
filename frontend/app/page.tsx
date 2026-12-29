"use client";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  ArrowUpRight,
  ArrowDown,
  Command,
  Moon,
  Sun,
  Sparkles,
  Layers,
  PanelsTopLeft,
  Orbit,
  Wallet,
  FileText,
} from "lucide-react";
import { Modal } from "./ui";
import { Contact, Case, Resume, link } from "./details";
import Graph from "./graph";
import { track } from "./api";
import {
  featuredProjects,
  achievements,
  stats,
  projects,
  history,
  skills,
  bio,
  match,
} from "./data";
const Assistant = dynamic(() => import("./Assistant"), {
  loading: () => <p>Loading notes…</p>,
});
const nav = ["Work", "Journey", "Skills", "Lab", "Contact"];
const featured = featuredProjects.filter((p) => p.category !== "Internship");
const lab = projects.filter((p) => !p.featured && p.category !== "Internship");
export default function Home() {
  const [panel, set] = useState(""),
    [dark, theme] = useState(false),
    [simple, toggle] = useState(false),
    [filter, choose] = useState("All"),
    [q, search] = useState("");
  function go(id: string) {
    search("");
    set(id);
    if (id === "Résumé") track("resume");
    else if (projects.some((p) => p.id === id)) track("case");
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        search("");
        set("Commands");
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const project = projects.find((p) => p.id === panel);
  const archive = lab.filter((p) => filter === "All" || p.category === filter);
  const actions = [
    ...nav,
    "Switch theme",
    "Recruiter mode",
    "Résumé",
    "Ask Abhi’s assistant",
  ].filter((a) => a.toLowerCase().includes(q.toLowerCase()));
  const hits = projects.filter((p) => match(p, q));
  return (
    <div className={simple ? "simple" : ""}>
      <style>
        {dark
          ? ":root:root{--paper:#10131c;--ink:#f4f5ff;--muted:#b3bbcc;--blue:#91aaff;--line:#353c50;--wash:#1b2234}"
          : ""}
      </style>
      <a className="sr-only focus:not-sr-only" href="#main">
        Skip to content
      </a>
      <header>
        <div className="wrap bar">
          <a href="#main" className="brand">
            AG<span>.</span>
          </a>
          <nav>
            {nav.map((n) => (
              <a key={n} href={"#" + n}>
                {n}
              </a>
            ))}
          </nav>
          <div className="tools">
            <button aria-pressed={simple} onClick={() => toggle(!simple)}>
              <i />
              Recruiter mode
            </button>
            <button aria-label="Switch theme" onClick={() => theme(!dark)}>
              {dark ? <Sun /> : <Moon />}
            </button>
            <button aria-label="Commands" onClick={() => go("Commands")}>
              <Command /> K
            </button>
          </div>
        </div>
      </header>
      <main id="main" className="wrap">
        <div className="hero">
          <div>
            <div className="label">
              <span className="dash" /> Developer portfolio
            </div>
            <h1>
              {bio.name}
              <span>.</span>
            </h1>
            <h2>{bio.role}</h2>
            <p>{bio.headline}</p>
            <small>{bio.location}</small>
            <p>{bio.availability}</p>
            {simple && <p>{bio.proof} (self-reported)</p>}
            <div className="actions">
              <a className="primary" href={simple ? "#Contact" : "#Work"}>
                {simple ? "Contact me" : "View work"} <ArrowDown />
              </a>
              <button className="outline" onClick={() => go("Résumé")}>
                <FileText />
                Résumé
              </button>
              {!simple && (
                <button onClick={() => go("Ask Abhi’s assistant")}>
                  <Sparkles />
                  Ask AI
                </button>
              )}
            </div>
          </div>
          {!simple && <Graph />}
        </div>
        <section id="Work">
          <div className="heading">
            <h2>Featured work</h2>
            <a href="#Lab">Project lab ↘</a>
          </div>
          <div className="cards">
            {featured.map((p, i) => {
              const Icon =
                [PanelsTopLeft, Layers, Orbit, Wallet][i] ?? PanelsTopLeft;
              return (
                <button key={p.id} onClick={() => go(p.id)}>
                  <div className="heading">
                    <Icon />
                    <small>
                      {String(i + 1).padStart(2, "0")} /{" "}
                      {String(featured.length).padStart(2, "0")}
                    </small>
                    <ArrowUpRight />
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <small>
                    {p.stack?.split(", ").slice(0, 3).join(" · ") ||
                      "Hackathon · Device handoff"}
                  </small>
                </button>
              );
            })}
          </div>
        </section>
        <section id="Journey">
          <h2>Journey</h2>
          <p>{bio.description}</p>
          <div className="flow">
            {stats.map((s) => (
              <span key={s.label}>
                {s.value} · {s.label}
                {s.label.includes("DSA") ? " (self-reported)" : ""}
              </span>
            ))}
          </div>
          {history.map(([name, title, text]) => (
            <details key={name}>
              <summary>
                {name} <small>{title}</small>
              </summary>
              <p>{text}</p>
              {name === "CodeWithHarry" &&
                projects
                  .filter((p) => p.category === "Internship")
                  .map((p) => (
                    <button
                      className="outline"
                      key={p.id}
                      onClick={() => go(p.id)}
                    >
                      {p.title} ↗
                    </button>
                  ))}
            </details>
          ))}
        </section>
        <section id="Skills">
          <h2>Skills map</h2>
          {Object.entries(skills).map(([group, list]) => (
            <div className="skill" key={group}>
              <h3>{group}</h3>
              <div className="flow">
                {list.split(", ").map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
          <h3 className="mt-8">Interests</h3>
          <div className="flow">
            {bio.interests.map((i) => (
              <span key={i}>{i}</span>
            ))}
          </div>
          <h3 className="mt-8">Achievements</h3>
          {achievements.map((a) => (
            <details key={a.id}>
              <summary>
                {a.title}
                {a.id === "dsa" ? " (self-reported)" : ""}
              </summary>
              <p>{a.description}</p>
            </details>
          ))}
        </section>
        <section id="Lab">
          <h2>Project lab</h2>
          <div className="actions">
            {["All", ...new Set(lab.map((p) => p.category))].map((f) => (
              <button
                className="outline"
                key={f}
                aria-pressed={f === filter}
                onClick={() => choose(f)}
              >
                {f}
              </button>
            ))}
          </div>
          {archive.map((p) => (
            <button key={p.id} className="row" onClick={() => go(p.id)}>
              {p.title}
              <small>{p.category} ↗</small>
            </button>
          ))}
          {!archive.length && "No projects yet."}
        </section>
        <section id="Contact" className="contact">
          <div>
            <h2>Get in touch</h2>
            <a href={"mailto:" + bio.email}>{bio.email}</a>
            <p>
              {link(bio.github, "GitHub")} · {link(bio.linkedin, "LinkedIn")}
            </p>
          </div>
          <Contact />
        </section>
      </main>
      {panel && (
        <Modal title={project?.title || panel} close={() => go("")}>
          {project ? (
            <Case p={project} />
          ) : panel === "Résumé" ? (
            <Resume />
          ) : panel === "Commands" ? (
            <div
              onKeyDown={(e) => {
                const buttons = Array.from(
                  e.currentTarget.querySelectorAll("button"),
                );
                const i = buttons.indexOf(
                  document.activeElement as HTMLButtonElement,
                );
                if (e.key === "Enter" && i < 0) buttons[0]?.click();
                if (["ArrowDown", "ArrowUp"].includes(e.key)) {
                  e.preventDefault();
                  buttons[
                    (i < 0
                      ? e.key === "ArrowUp"
                        ? buttons.length - 1
                        : 0
                      : i + (e.key === "ArrowUp" ? -1 : 1) + buttons.length) %
                      buttons.length
                  ]?.focus();
                }
              }}
            >
              <input
                placeholder="Search projects and actions"
                aria-label="Search"
                value={q}
                onChange={(e) => search(e.target.value)}
              />
              {actions.map((a) => (
                <button
                  className="row"
                  key={a}
                  onClick={() => {
                    go("");
                    if (nav.includes(a)) location.hash = a;
                    else if (a === "Switch theme") theme(!dark);
                    else if (a === "Recruiter mode") toggle(!simple);
                    else go(a);
                  }}
                >
                  {a}
                </button>
              ))}
              {hits.map((p) => (
                <button className="row" key={p.id} onClick={() => go(p.id)}>
                  {p.title}
                </button>
              ))}
              {!actions.length && !hits.length && "No results"}
            </div>
          ) : (
            <Assistant go={go} />
          )}
        </Modal>
      )}
    </div>
  );
}
