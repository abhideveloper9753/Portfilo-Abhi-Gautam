import { app } from "./src/app";
import test from "node:test";
import assert from "node:assert/strict";
test("invalid and bot submissions", async () => {
  const s = app.listen(0);
  try {
    const addr = s.address();
    if (!addr || typeof addr === "string") throw Error();
    for (const body of [
      {},
      {
        name: "Test",
        email: "a@example.org",
        message: "test enquiry",
        website: "spam",
      },
    ]) {
      assert.equal(
        (
          await fetch("http://localhost:" + addr.port + "/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          })
        ).status,
        400,
      );
    }
  } finally {
    s.close();
  }
});
