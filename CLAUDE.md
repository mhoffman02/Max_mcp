# CLAUDE.md

MCP server (stdio) exposing 175+ tools over IBM Maximo MAS 9.x REST/OSLC APIs. Stack: TypeScript (CommonJS, ES2022), zod, axios, winston, jest + msw.

## Commands
- `npm run verify` = lint (`--max-warnings 0`) + type-check + tests. Run before committing.
- `npm test -- path/to/file.spec.ts`, `npm run test:coverage` (70% threshold), `npm run build` (tsc + esbuild bundle), `npm run dev`.
- Lint is legacy-grandfathered: `eslint-suppressions.json` only shrinks (`npx eslint --prune-suppressions`); never add or hand-edit entries.

## Architecture
- `src/modules/<name>/{operations,tools,types,index}.ts`: `operations.ts` = Maximo calls via `MaximoClient`; `tools.ts` = `create<Module>Tools(ops)` returning `{name, description, inputSchema, handler}`; names `maximo_<action>_<object>`.
- New module: add folder, register in `src/index.ts` (ops, tools, `registerTools`), tests in `tests/unit/modules/<name>/` and `tests/integration/modules/<name>/`, doc in `docs/api/modules/`. Adding a tool to an existing module needs no `index.ts` change.
- `src/core/`: `maximo-client` (retry/backoff, cache, rate limit), `error-handler`, `response-formatter`, `rate-limiter`, `cache-manager`, `tool-args` (validates tool-call args at the MCP boundary).
- Config: `.env` + optional `config.json` (`${VAR}` interpolation). Auth: API key header or basic auth. Required env: `MAXIMO_HOST`, `MAXIMO_API_KEY` (see `.env.example`).
- Gotcha: ~10 modules' `tools.ts` (admin, attachments, bulk-operations, classifications, dev-tools, integration, inventory, query-search, security, setup) do not zod-parse handler args; the rest do.
- Log tool args only through `sanitizeLogData()` (logger.ts). `LOG_LEVEL=debug`; logs in `logs/`.

## Repo notes
- Root `*_REPORT.md` files are historical. Docs: `docs/planning/`, `docs/api/`.
- Skill: `/maximo-query`. Hooks: secret-detection on Write, auto ESLint --fix, push-remote reminder.
- Publish: `npm run build && npm pack --dry-run`, then `npm publish --access public`.
