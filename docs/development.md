# Development

Use Node.js 24 and npm. Run `npm ci` from the repository root to install the locked dependencies, then run `npm run dev` to start Next.js. Open [localhost:3000](http://localhost:3000) to view the home page.

Run the project checks from the repository root.

```sh
npm test
npm run lint
npm run typecheck
npm run build
```

## Check SQLite migrations

```sh
scripts/migrate-check.sh
```

The script creates a temporary SQLite database, applies the migrations in `prisma/migrations/`, and compares the resulting database with `prisma/schema.prisma`. It removes the temporary directory on exit and leaves the application's database untouched. A missing migration, a migration failure or a schema difference yields a nonzero exit status.

The initial migration establishes Prisma's migration history. Domain tables can be added by later migrations.
