export async function api(path: string, body: object) {
  const res = await fetch(
    (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000") + path,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    },
  );
  if (!res.ok) throw Error(String(res.status));
  return res.json();
}
export function track(event: "case" | "resume") {
  if (navigator.doNotTrack !== "1")
    window.dispatchEvent(new CustomEvent("portfolio-event", { detail: event }));
}
