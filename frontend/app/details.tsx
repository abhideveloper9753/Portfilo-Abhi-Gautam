import { useState } from "react";
import { api } from "./api";
import { Button } from "./button";
import Image from "next/image";
import { history, bio, skills, featuredProjects, type Project } from "./data";
export function link(url: string, label: string) {
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {label} ↗
    </a>
  ) : (
    <small>TODO · {label}</small>
  );
}
export function Case({ p }: { p: Project }) {
  return (
    <>
      <h3>{p.subtitle}</h3>
      <p>{[p.type, p.status].filter(Boolean).join(" · ")}</p>
      <p>{p.summary}</p>
      {p.live && link(p.live, "Live demo")}
      {Object.entries({
        Problem: p.problem,
        ...(p.solution ? { Solution: p.solution } : {}),
        Role: p.role,
        Stack: p.stack,
      }).map(([k, v]) => (
        <p key={k}>
          <b>{k}</b>
          {v || "TODO · Add " + k.toLowerCase()}
        </p>
      ))}
      {p.features?.length ? (
        <details>
          <summary>Features</summary>
          <ul>
            {p.features.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
        </details>
      ) : null}
      {p.deployment && (
        <p>
          <b>Deployment</b>
          {Object.values(p.deployment).join(" · ")}
        </p>
      )}
      <b>Architecture</b>
      <div className="flow">
        {p.flow?.map((s, i) => (
          <span key={s}>
            {i ? "→ " : ""}
            {s}
          </span>
        )) || "TODO · Add architecture"}
      </div>
      {[p.decisions, p.challenges].map((v, i) => (
        <details key={i}>
          <summary>{i ? "Challenges" : "Key decisions"}</summary>
          {v || "TODO · Add details"}
        </details>
      ))}
      {p.screenshot ? (
        <Image
          src={p.screenshot}
          width={960}
          height={540}
          alt={p.title + " screenshot"}
        />
      ) : (
        <p>TODO · Screenshot</p>
      )}
      {link(p.repo || "", "Repository")}
    </>
  );
}
export function Resume() {
  const rows = [
    [bio.location, bio.email],
    ...history.map(([n, t, d]) => [n + " · " + t, d]),
    ...featuredProjects
      .filter((p) => p.category !== "Internship")
      .map((p) => [p.title, p.summary]),
    ...Object.entries(skills),
  ];
  return (
    <>
      <h3>{bio.name}</h3>
      {bio.role}
      {rows.map(([name, desc]) => (
        <p key={name}>
          <b>{name}</b>
          {desc}
        </p>
      ))}
      <a className="primary" href={bio.resume} download="Abhi_Gautam_SD_Resume.pdf">
        Download résumé · PDF
      </a>
    </>
  );
}
export function Contact() {
  const [status, set] = useState("");
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        set("Sending…");
        try {
          await api("/contact", Object.fromEntries(new FormData(form)));
          form.reset();
          set("Message accepted for delivery.");
        } catch (err) {
          set(
            String(err).includes("503")
              ? "Email is not configured. Please use the email link above."
              : String(err).includes("429")
              ? "Too many attempts. Try again in a minute."
              : "Delivery unavailable. Your draft is still here. Please try later.",
          );
        }
      }}
    >
      <label>
        Name
        <input
          name="name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={80}
        />
      </label>
      <label>
        Email
        <input
          type="email"
          autoComplete="email"
          name="email"
          required
          maxLength={254}
        />
      </label>
      <input hidden name="website" tabIndex={-1} autoComplete="off" />
      <label>
        Message
        <textarea
          name="message"
          rows={4}
          required
          minLength={10}
          maxLength={3000}
        />
      </label>
      <Button className="primary" disabled={status === "Sending…"}>
        Send message ↗
      </Button>
      <span role="status">{status}</span>
    </form>
  );
}

