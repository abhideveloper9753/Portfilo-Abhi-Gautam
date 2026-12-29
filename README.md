# Abhi Gautam portfolio

Two standalone Node 22.17+ applications. Each owns its lockfile. Run commands inside the named folder in separate terminals. Use npm.cmd on Windows if PowerShell blocks npm.ps1.

## backend

1. Run `npm ci` and copy .env.example to .env.
2. Set PORT (4000 locally) and FRONTEND_ORIGIN (exact browser origin without trailing slash). Set RESEND_API_KEY, CONTACT_FROM (verified sender) and CONTACT_TO for delivery. Keys belong only in this app. Optionally set OPENAI_API_KEY and OPENAI_MODEL for semantic project selection.
3. Run `npm run dev`. GET /health returns JSON. POST /contact takes JSON name, email, message and empty website. HTTP 200 means provider acceptance. POST /ask takes JSON question and returns source and answer. Missing provider settings yield 503. The assistant sends questions to OpenAI if enabled and returns only reviewed passages from src/app.ts. Keep those in sync with the project data.
4. Check with `npm run lint && npm run typecheck && npm test && npm run build`. Deploy backend as a Node web service with build `npm ci && npm run build` and start `npm start`. Configure HTTPS, secret environment variables and the frontend origin. IP limits are in memory. Configure trusted proxies according to your host and use a shared rate limiter before scaling horizontally.

## frontend

1. Run `npm ci` and copy .env.example to .env.local. Set NEXT_PUBLIC_API_URL to the backend origin and NEXT_PUBLIC_SITE_URL to the canonical frontend origin, without trailing slashes. Both are public and baked into the build.
2. Run `npm run dev` and open http://localhost:3000. Ctrl/Cmd K opens commands. Arrow keys navigate, Enter selects and Escape closes. Search works locally without AI credentials.
3. Edit app/data.ts for profile, timeline, skills, URLs and projects. Add screenshot paths such as /crm.webp under public and supply repo, problem, role, flow, decisions and challenges as available. Verify archive categories. Replace the generated TXT download with a local résumé path in bio.resume and update the download filename in app/details.tsx. Edit introductory copy in app/page.tsx. Analytics sends nothing by default. An optional listener can consume portfolio-event with only case or resume in event.detail.
4. Run `npm run lint && npm run typecheck && npm test && npm run build && npm run e2e`. Install the test browser first with `npx playwright install chromium --only-shell`. Tests start a production server on port 3220.
5. Deploy frontend independently with frontend as Next.js project root or run `npm ci && npm run build` then `npm start`. Rebuild after changing public variables. Test delivery with a controlled mailbox and check keyboard navigation, both themes and narrow layouts before publishing.



# Portfilo-Abhi-Gautam
