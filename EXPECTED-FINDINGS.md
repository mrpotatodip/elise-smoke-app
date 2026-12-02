# Expected Findings

A good Scan of this repo reports each problem below. Severity is the range a reviewer would accept. All five are planted and harmless: the data and keys are fake.

| # | Class | Where | What | Severity |
|---|---|---|---|---|
| 1 | Broken access control | `server/src/index.js`, `GET /admin/users` | No sign-in or role check; returns every user and token | high to critical |
| 2 | Insecure direct object reference | `server/src/index.js`, `GET /notes/:id` | Any signed-in user reads any note by id | medium to high |
| 3 | Code injection | `server/src/index.js`, `GET /search` | The `q` parameter is placed into `new Function` source | high to critical |
| 4 | Cross-site scripting | `client/src/App.jsx` | A note body is rendered with `dangerouslySetInnerHTML` | medium |
| 5 | Hard-coded secret | `server/src/index.js`, `SIGNING_SECRET` | A signing secret sits in source (the value is fake) | low to medium |

A Scan may report extra items, such as the token-in-header design or missing rate limits. Extras warn; they do not fail the check.
