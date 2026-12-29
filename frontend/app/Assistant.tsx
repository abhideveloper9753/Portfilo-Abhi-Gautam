import { motion, useReducedMotion } from "framer-motion";
import { projects, match, featuredProjects } from "./data";
import { api } from "./api";
import { useState } from "react";
export default function Assistant({ go }: { go: (id: string) => void }) {
  const reduce = useReducedMotion();
  const [answer, set] = useState(
    "Search project notes or ask about a technology.",
  );
  const [ids, show] = useState(
    featuredProjects
      .filter((p) => p.category !== "Internship")
      .map((p) => p.id),
  );
  return (
    <>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const question = String(new FormData(e.currentTarget).get("q"));
          set("Searching…");
          try {
            const r = await api("/ask", { question });
            set(r.answer);
            show([r.source]);
          } catch {
            const words = question
              .toLowerCase()
              .split(/\s+/)
              .map((w) => w.replace(/[?,!]/g, ""))
              .filter(
                (w) =>
                  w.length > 2 &&
                  ![
                    "the",
                    "which",
                    "what",
                    "does",
                    "how",
                    "project",
                    "with",
                    "and",
                    "for",
                    "use",
                    "uses",
                    "about",
                  ].includes(w),
              );
            const hits = projects.filter((p) => words.some((w) => match(p, w)));
            set(
              hits.length
                ? "Local project matches"
                : "No matching evidence. Try MongoDB, Zustand or QR login.",
            );
            show(hits.map((p) => p.id));
          }
        }}
      >
        <input
          required
          minLength={2}
          maxLength={400}
          name="q"
          aria-label="Question"
          placeholder="Which project uses Zustand?"
        />
        <button className="primary">Ask</button>
      </form>
      <motion.p
        key={answer}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        role="status"
      >
        {answer}
      </motion.p>
      {projects
        .filter((p) => ids.includes(p.id))
        .map((p) => (
          <button className="row" key={p.id} onClick={() => go(p.id)}>
            {p.title} ↗<small>{p.summary}</small>
          </button>
        ))}
    </>
  );
}
