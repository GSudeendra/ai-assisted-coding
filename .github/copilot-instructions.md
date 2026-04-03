# Project Guidelines

## Code Style
- Use CommonJS modules (`require`, `module.exports`) to match the current codebase.
- Keep async flow with `async/await` and explicit `try/catch` around route handlers.
- Return JSON consistently with a clear `message` field for non-trivial responses.
- Use parameterized SQL (`?` placeholders) for all database queries.
- Keep database column names in snake_case and JavaScript variables in camelCase.

## Architecture
- Server entry point: `src/server.js`.
- Database bootstrap and schema: `src/db.js`.
- Auth middleware boundary: `src/middleware/auth.js`.
- Auth routes: `src/routes/auth.js`.
- Protected todo routes: `src/routes/todos.js`.
- The API is stateless; JWT Bearer tokens are required for protected routes.

## Build and Test
- Install dependencies: `npm install`.
- Local setup: copy `.env.example` to `.env` and set `JWT_SECRET`.
- Run in development: `npm run dev`.
- Run in production mode: `npm start`.
- There is currently no automated test command configured.

## Conventions
- Always lowercase email values before user lookup or insert.
- Store todo completion as SQLite integer (`0`/`1`) and convert to boolean in API responses.
- Scope all todo CRUD queries by authenticated `user_id`.
- Keep schema changes centralized in `src/db.js` initialization logic.

## Pitfalls
- The server will fail to start if `JWT_SECRET` is missing.
- Node.js and npm must be installed before running commands.
- Port conflicts on `PORT` (default `3000`) will prevent startup.

## References
- Setup, endpoint payloads, and usage examples: `README.md`.
- Environment variable template: `.env.example`.
