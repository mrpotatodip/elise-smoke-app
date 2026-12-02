# elise-smoke-app

A tiny notes app with a React client and a Node server. **It is intentionally vulnerable and fake.** It exists so EliseLAB can run a cheap, repeatable Scan against code with known problems. Do not deploy it or reuse its code.

- `server/`: Express API, in-memory data, no real database
- `client/`: React page that lists and shows notes
- `EXPECTED-FINDINGS.md`: the planted problems a good Scan reports
