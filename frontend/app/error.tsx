"use client";
export default function ErrorView({ reset }: { reset: () => void }) {
  return (
    <main>
      Could not load portfolio. <button onClick={reset}>Retry</button>
    </main>
  );
}
