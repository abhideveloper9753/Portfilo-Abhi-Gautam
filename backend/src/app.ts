import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
const env = process.env;
export const app = express();
app.use(
  helmet(),
  cors({
    origin: [
      "https://portfilo-abhi-gautam.vercel.app",
      ...(env.FRONTEND_ORIGIN || "http://localhost:3000")
        .split(",")
        .map((origin) => origin.trim().replace(/\/+$/, ""))
        .filter(Boolean),
    ],
  }),
  rateLimit({ windowMs: 60000, limit: 12 }),
  express.json({ limit: "16kb" }),
);
app.get("/health", (_, res) => res.json({ ok: true }));
async function post(url: string, key: string, data: unknown) {
  const result = await fetch(url, {
    method: "POST",
    signal: AbortSignal.timeout(12000),
    headers: {
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!result.ok) throw Error();
  return result.json();
}
app.post("/contact", async (req, res) => {
  const input = z
    .object({
      name: z.string().trim().min(2).max(80),
      email: z.string().trim().email().max(254),
      message: z.string().trim().min(10).max(3000),
      website: z.literal("").optional(),
    })
    .safeParse(req.body);
  if (!input.success) return res.sendStatus(400);
  const { name, email, message } = input.data;
  if (!env.RESEND_API_KEY || !env.CONTACT_FROM || !env.CONTACT_TO)
    return res.sendStatus(503);
  await post("https://api.resend.com/emails", env.RESEND_API_KEY, {
    from: env.CONTACT_FROM,
    to: [env.CONTACT_TO],
    reply_to: email,
    subject: "Portfolio enquiry",
    text: [name, email, message].join("\n"),
  });
  res.json({ ok: true });
});
// Only allow reviewed text to reach the visitor.
const facts = [
  [
    "expense",
    "Expense Tracker uses React, Express and MongoDB to track income, expenses and spending by category.",
  ],
  [
    "crm",
    "Lead Flow CRM uses React, Zustand, Express and MongoDB to manage lead assignment, deal stages and follow-ups.",
  ],
  [
    "forge",
    "Task Forge uses Next.js, Express, MongoDB and Firebase for team projects, tasks and role-based workflows.",
  ],
  [
    "sync",
    "State Sync is a hackathon project for resuming unsaved work, navigation and selections across devices with QR login and phone handoff.",
  ],
];
app.post("/ask", async (req, res) => {
  const q = z.string().trim().min(2).max(400).safeParse(req.body?.question);
  if (!q.success) return res.sendStatus(400);
  if (!env.OPENAI_API_KEY) return res.sendStatus(503);
  const result = await post(
    "https://api.openai.com/v1/chat/completions",
    env.OPENAI_API_KEY,
    {
      model: env.OPENAI_MODEL || "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content:
            "Return only the index 0,1,2,3 of the passage answering the question or X if unsupported. " +
            JSON.stringify(facts),
        },
        { role: "user", content: q.data },
      ],
      max_completion_tokens: 8,
    },
  );
  const id = result.choices[0].message.content.trim();
  if (!/^[0123]$/.test(id)) return res.sendStatus(404);
  const [source, answer] = facts[Number(id)];
  res.json({ source, answer });
});
const fail: express.ErrorRequestHandler = (err, _req, res, _next) => {
  void _next;
  res.sendStatus(err.status === 400 ? 400 : err.status === 413 ? 413 : 502);
};
app.use(fail);
