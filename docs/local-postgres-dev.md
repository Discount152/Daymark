# Local PostgreSQL Development

AtlasFront uses **PostgreSQL** for Prisma migrations. Sprint 151 added the initial migration; choose one local setup path below.

## Option A — Docker Compose (preferred when Docker is available)

```bash
docker compose up -d
```

Copy `.env.example` to `.env` and use:

```txt
DATABASE_URL=postgresql://atlasfront:atlasfront@localhost:5433/atlasfront?schema=public
```

Host port **5433** avoids conflict with an existing PostgreSQL install on 5432.

Then:

```bash
pnpm prisma migrate dev
pnpm prisma generate
```

## Option B — Project-local Postgres (Windows, no Docker)

When Docker is unavailable and system Postgres on 5432 has unknown credentials, use a dedicated instance on port **5433**:

```powershell
$bin = "C:\Program Files\PostgreSQL\16\bin"
$data = ".local-postgres\data"
& "$bin\initdb.exe" -D $data -U atlasfront --auth-host=trust --auth-local=trust -E UTF8
& "$bin\pg_ctl.exe" -D $data -o "-p 5433" -l ".local-postgres\log.txt" start
& "$bin\psql.exe" -h localhost -p 5433 -U atlasfront -d postgres -c "CREATE DATABASE atlasfront;"
```

`.env`:

```txt
DATABASE_URL=postgresql://atlasfront@localhost:5433/atlasfront?schema=public
```

`.local-postgres/` is gitignored — do not commit database files.

## Option C — Existing Postgres or Neon dev branch

Point `DATABASE_URL` at any reachable Postgres 16+ database. Run:

```bash
pnpm prisma migrate deploy
```

For first-time local setup after clone:

```bash
pnpm prisma migrate dev
```

## Notes

- **Never commit `.env`** — only `.env.example` placeholders.
- `pnpm build` does not require `DATABASE_URL`.
- `pnpm prisma validate` and `pnpm prisma migrate` require a valid `DATABASE_URL`.
- No app code imports `PrismaClient` yet — schema/migration tooling only.
