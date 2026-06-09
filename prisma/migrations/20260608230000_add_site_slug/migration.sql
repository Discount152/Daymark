-- Sprint 190: Site.slug for future public `/sites/[siteSlug]` routes.
-- Backfill existing rows from Site.name with duplicate suffixes before NOT NULL + UNIQUE.

ALTER TABLE "Site" ADD COLUMN "slug" TEXT;

-- Base slug from name (kebab-case); empty names fall back to "site".
WITH base AS (
  SELECT
    s."id",
    s."createdAt",
    COALESCE(
      NULLIF(
        TRIM(
          BOTH '-'
          FROM REGEXP_REPLACE(
            REGEXP_REPLACE(LOWER(TRIM(s."name")), '[^a-z0-9]+', '-', 'g'),
            '-{2,}',
            '-',
            'g'
          )
        ),
        ''
      ),
      'untitled'
    ) AS raw_base
  FROM "Site" s
),
normalized AS (
  SELECT
    "id",
    "createdAt",
    CASE
      WHEN LENGTH(raw_base) < 3 THEN 'untitled'
      WHEN raw_base IN (
        'admin', 'api', 'app', 'assets', 'auth', 'billing', 'dashboard', 'edit',
        'help', 'login', 'logout', 'new', 'platform', 'preview', 'published-preview',
        'settings', 'sign-in', 'site', 'sites', 'static', 'support'
      ) THEN LEFT(raw_base, 60) || '-site'
      ELSE LEFT(raw_base, 64)
    END AS base_slug
  FROM base
),
numbered AS (
  SELECT
    "id",
    "createdAt",
    base_slug,
    ROW_NUMBER() OVER (PARTITION BY base_slug ORDER BY "createdAt", "id") AS rn
  FROM normalized
)
UPDATE "Site" s
SET "slug" = CASE
  WHEN n.rn = 1 THEN n.base_slug
  ELSE LEFT(
    n.base_slug,
    GREATEST(3, 64 - LENGTH('-' || n.rn::text))
  ) || '-' || n.rn::text
END
FROM numbered n
WHERE s."id" = n."id";

-- Ensure minimum length (append id fragment if still too short).
UPDATE "Site"
SET "slug" = LEFT("slug", 56) || '-' || SUBSTRING("id", 1, 8)
WHERE LENGTH("slug") < 3;

-- Final uniqueness guard: append id fragment to any remaining duplicates.
WITH dupes AS (
  SELECT "slug"
  FROM "Site"
  GROUP BY "slug"
  HAVING COUNT(*) > 1
),
to_fix AS (
  SELECT s."id", s."slug"
  FROM "Site" s
  INNER JOIN dupes d ON d."slug" = s."slug"
)
UPDATE "Site" s
SET "slug" = LEFT(s."slug", 56) || '-' || SUBSTRING(s."id", 1, 8)
FROM to_fix f
WHERE s."id" = f."id";

ALTER TABLE "Site" ALTER COLUMN "slug" SET NOT NULL;

CREATE UNIQUE INDEX "Site_slug_key" ON "Site"("slug");
