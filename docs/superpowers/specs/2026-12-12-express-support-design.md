# Express support — short design (2026-12-12, rev 2)

## Intent
Let a LogXpert logger be handed straight to Express:

```js
const log = require('logxpert');
app.use(log);            // one `info` line per request, then next()
app.set('logger', log);  // readable via req.app.get('logger')
```

Why: the user wants LogXpert usable through Express's own `app.use` / `app.set`,
without learning a new integration API.

## Already true / no work needed
- `app.set('logger', log)` works today — Express stores any value. Only docs are needed.
- `log` has a `settings` method but no `.set` / `.handle`, so Express treats it as a
  normal middleware, not a mounted sub-app.
- Both CJS (`main.js`) and ESM (`main.mjs`) re-export the same callable, so one code
  change covers both.

## Goals
- `app.use(log)` works: logs one request line and **always** calls `next()`.
- The request line is visible under the common `level: 'info'` setting.
- Normal `log(...)` calls are unchanged.
- Express remains optional — no new runtime dependency (only `dayjs` today).

## Non-goals
- 2-arg route handlers (`app.get('/x', log)`) — Express passes no `next()` there, so it
  cannot be told apart from `log(message, meta)`. `app.use(log)` only; documented.
- 4-arg error middleware (`app.use((err, req, res, next) => ...)`).
- Request-scoped loggers / `req.log` / `AsyncLocalStorage` wiring.
- A generic `attach(app)` helper or configurable middleware factory.
- Adding `express` as a dependency.

## Constraints
- `index.d.ts` uses `export =` + namespace; `index.d.mts` types the ESM entry. No
  signature change is needed; compatibility is proven by a type fixture, not by adding
  `@types/express`.
- Tests use `node --test`; no Express devDependency.
- Regex/ambiguity guardrails from AGENTS.md apply (simple property checks, linear scans).

## Chosen approach
Detect the middleware call on the exported callable. Liveness and logging are decided
separately so a shape mismatch can never hang a request:

1. **Liveness gate** — treat the call as middleware when `meta.length === 2`, `meta[1]`
   is a function (`next`), and `message` is a non-null object (the request). In that
   case call `next()` **unconditionally**, even if logging is skipped.
2. **Logging gate** — only attach the response listener when `req.method` and `req.url`
   are strings, and `res` has `end` and `once` functions. All property access is inside
   a `try` block; a throw is swallowed so it cannot break the request.
3. Register one-shot `finish` and `close` listeners on `res`; a single `logged` flag
   guarantees exactly one line.
4. When the response completes, write one line at the **`info`** level (chosen over
   `http`, which is disabled at `level: 'info'` — the common production setting):
   - message: `` `${method} ${path} ${status}` ``
   - metadata: `{ method, url, status, duration }` where `url` is
     `req.originalUrl || req.url` **truncated at `?`** (no query strings, so tokens and
     API keys never reach console or rotating files), and `duration` is integer ms.
5. Everything else keeps the existing `write('info', message, ...meta)` path.

Edge documented and accepted: a normal 3-arg call whose first argument is a non-null
object and whose third is a function is treated as middleware. No documented LogXpert
API takes that shape.

## Tests (`test/express.test.js`, added to `npm test`)
- `app.use(log)` logs exactly one `info` line from a fake `req` + EventEmitter `res`,
  strips the query string, and calls `next()` once.
- `finish` then `close` still yields one line.
- Shape miss (missing `url`, or `res` without `end`/`once`) still calls `next()`.
- `level: 'info'` still emits the request line.
- Normal `log(...)` / `log.info(...)` calls are unaffected.
- `log.close()` before the response finishes does not throw.
- Type fixture asserts the callable is assignable to a `RequestHandler`-shaped type.

## Docs
README "Express" section (`app.use(log)`, `app.set('logger', log)`,
`req.app.get('logger')`, `info`-level + `app.use`-only caveats); CHANGELOG entry;
`express`/`middleware` keywords.

## Builder latitude
- Duration is integer milliseconds; timing uses `Date.now()`.
- No version bump (repo auto-releases on `version` change).
