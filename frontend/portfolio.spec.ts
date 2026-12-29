import { test, expect } from "@playwright/test";
test("portfolio journey", async ({ page: p }) => {
  await p.goto("/");
  await expect(p.locator(".hero h2")).toHaveText(
    "Full-Stack Developer | MERN & Next.js",
  );
  await expect(p.locator("#Work button")).toHaveCount(4);
  await expect(p.locator("#Work")).not.toContainText("Student Dashboard");
  await expect(p.locator("#Skills")).toContainText("Prompt Engineering");
  for (const [name, repo] of [
    ["LeadFlow CRM", "leadflow-crm"],
    ["TaskForge", "TaskForge-Project-Management-System"],
    ["StateSync", "StateSync"],
    ["CoinTrace", "Expense-Tracker"],
  ]) {
    await p.locator("#Work button").filter({ hasText: name }).click();
    await expect(
      p.getByRole("dialog").getByRole("link", { name: /Repository/ }),
    ).toHaveAttribute("href", "https://github.com/abhideveloper9753/" + repo);
    await p.keyboard.press("Escape");
  }
  await p.getByText("Recruiter mode").click();
  await expect(p.getByText(/Open to Full-Time/)).toBeVisible();
  await p.getByRole("link", { name: "Lab", exact: true }).click();
  await expect(p).toHaveURL(/#Lab/);
  await p.getByRole("button", { name: "Mobile", exact: true }).click();
  await expect(p.getByText("Blogify")).toHaveCount(0);
  await expect(
    p.getByText("Android Weather App", { exact: false }),
  ).toBeVisible();
  await p.keyboard.press("Control+k");
  await p.getByLabel("Search", { exact: true }).fill("Zustand");
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("Enter");
  await expect(p.getByRole("dialog")).toContainText("LeadFlow CRM");
  await p.keyboard.press("Escape");
  await p.getByText("Send message").click();
  await expect(p.locator("input[name=name]:invalid")).toHaveCount(1);
});
