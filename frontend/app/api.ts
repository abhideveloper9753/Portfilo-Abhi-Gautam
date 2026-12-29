export async function api(path: string, body: object) {
  const base = process.env.NEXT_PUBLIC_API_URL ||
    (process.env.NODE_ENV === "production"
      ? "https://portfilo-abhi-gautam-backend.onrender.com"
      : "http://localhost:4000");
  const res = await fetch(
    base.replace(/\/+$/, "") + path,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(path === "/contact" ? 90000 : 15000),
    },
  );
  if (!res.ok) throw Error(String(res.status));
  return res.json();
}
export function track(event: "case" | "resume") {
  if (navigator.doNotTrack !== "1")
    window.dispatchEvent(new CustomEvent("portfolio-event", { detail: event }));
}
