# Development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm test
npm run lint
npm run typecheck
npm run build
```

The current migration-only checkout has no Next.js application routes, so
`npm run dev` and `npm run build` require those routes to be added first.

Run `scripts/migrate-check.sh` to apply the committed Prisma migrations to an
isolated SQLite database and compare the result with `prisma/schema.prisma`.
It does not use the application's `DATABASE_URL`.
