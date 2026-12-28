Feature: Complete the isolated NetMO demo as an interactive browser-only simulation.
Branch: feature/netmo-interactive-demo
Delivery strategy: ask-on-risk
Test runner: `node --test backend/test/server.test.js`; integrated browser checks at desktop and mobile widths.
Forecast: about 1,000 authored changed lines across the standalone demo, regression test, and documentation.

## Specs

### S1 — Complete interactive demo
- User request: "puedes hacer la pagina demo mas completa para que abarque todas las funciones que tiene la pagina?"
- User selected: "interactiva"
- Related prior constraint: "necesito una version demo de la pagina que no interactue con la pagina del main para que otros usuarios puedan ver el proyecto sin interactuar con la BDD"
- Scope: keep the demo isolated in `frontend/demo/`; mirror the main app's alumno, profesor, and admin areas: dashboard and availability; own reservations, loans, fault reports, ticket follow-up, and profile; profesor group reservations; admin user/registration management, inventory (locations, carts, and notebooks), circulation and returns, reservations/loan checkout, ticket status/replies, late returns/account blocks, and backup.
- Acceptance: role-specific navigation; fictional seed data; representative actions update only in-memory demo state; refresh restores the seed state; no requests to API/database and no main-app scripts/config; Spanish UI, shared NetMO visual tokens, responsive layout and accessible controls.
- Checks: server test confirms nested demo files are served and its script is independent of main API/config and network clients; browser exercise navigation and representative student, professor, and admin actions, and verify no page-level horizontal overflow at 320, 390, 768, 1024, and 1440 px.

### S2 — Open the demo from the GitHub Pages root
- User report: "el problema es el como la deploy ya que si lo pongo como \"https://kronnok.github.io/netmoV2/frontend/demo/index.html \" me lo toma bien pero la que sale como deploy es https://kronnok.github.io/netmoV2/"
- Scope: add a root-level `index.html` that redirects the Pages root to `frontend/demo/index.html`, with a usable fallback link; do not alter the main app or Pages settings.
- Acceptance: the Pages root opens the demo while the nested demo URL continues to work; shared CSS and demo assets load from the project-site path.
- Checks: local static preview confirms the root redirect and final demo route; browser confirms shared CSS and demo JS load without page errors.

## Tasks
- T1 — Implement role-aware interactive browser-only simulation and focused checks; linked S1; route inline; status partial (backup download not independently verified); commit `fa38c0b`.
- T2 — Add a GitHub Pages root redirect to the demo; linked S2; route inline; status in_progress; Risk: none (new static entry point; no main-app files or Pages configuration changed); commit pending.

## Log
- L1: "puedes hacer la pagina demo mas completa para que abarque todas las funciones que tiene la pagina?"
- L2: User selected "interactiva" when asked whether demo actions should simulate locally or only show navigable screens.
- L3: The existing main navigation has separate alumno/profesor views for availability, loans, reservations, fault reports, tickets, and profile, plus admin views for registrations/users, inventory, returns, circulation, reservations/loans, tickets, lateness, and backup. Implement as a standalone client-side simulation; do not load or reuse the main app runtime.
- L4: `node --check frontend/demo/demo.js` passed; `node --test backend/test/server.test.js` passed (2 tests); `npm test --prefix backend` passed (104 tests, 1 integration test skipped because `TEST_DATABASE_URL` is unset). Browser-tested all 21 role views, representative reservation/checkout/return, ticket, user, inventory, cart, and import flows; no horizontal overflow at 320, 390, 768, 1024, or 1440 px. Resource requests were limited to `styles.css`, `demo.css`, and `demo.js` on localhost. Main app files remain unchanged. `node backend/scripts/static-checks.js` reports only existing findings in unchanged `frontend/app.js` and `frontend/config.js`. Backup export displays its success notice, but the browser harness timed out waiting for a download event, so the actual downloaded file remains unverified.
- L5: After removing `backend/node_modules/` as cleanup, the final test rerun could not start the API-backed server test; no dependency reinstall was attempted. The earlier focused and full-suite passes were observed before cleanup.
- L6: User clarified that the nested Pages URL works but the advertised deployment root shows the README. Browser verification confirmed the Pages root renders the README, while `/frontend/demo/index.html` renders the demo and its shared CSS, demo CSS, and JavaScript all return HTTP 200 without page errors.
- L7: User approved adding a root `index.html` redirect to `/frontend/demo/index.html`, without changing the main app or GitHub Pages settings.
- L8: Added the root redirect and verified locally at `http://127.0.0.1:4174/`: it navigates to `/frontend/demo/index.html`; shared CSS, demo CSS, and demo JS each return HTTP 200 with no failed requests or page errors. Public Pages remains unchanged until this branch update is pushed.
