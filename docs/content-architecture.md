# Content architecture

## Framework vs starter/demo content

AtlasFront separates **reusable framework code** from **starter/demo site content**:

| Area | Role |
| ---- | ---- |
| `src/components/`, `src/lib/`, `src/config/` (structure) | Framework — reusable across client projects |
| `src/content/` | **Starter/demo content** — replace or adapt per client |
| `src/features/*/data` | Thin readers over `src/content/` — swap for CMS adapters later |
| `src/app/` | Route composition — should not hardcode client-specific copy |

Future client projects fork or clone AtlasFront and **replace `src/content/`** (and relevant `src/config/` placeholders such as `site.config.ts`) while keeping framework primitives intact. See [`client-site-setup.md`](client-site-setup.md) and [`framework-vs-starter.md`](framework-vs-starter.md).

## TypeScript-first

Authoring starts in **TypeScript modules** under `src/content/**` for structured, reviewable copy.

## Single source of truth

`src/content/` is the **only** home for authored placeholder content. Feature `data/` helpers import from `src/content` and return typed models.

## Page copy vs feature records

- **`src/content/pages/*.content.ts`** — **route-level** framing: titles, intros, CTAs, page-specific blurbs. **Do not** put repeatable entity lists here when a feature content file already exists.
- **`src/content/<feature>/*.content.ts`** — **entity records** (services, testimonials, team members, gallery items, FAQs, etc.).

**Sprint 003 audit — services:** `services.content.ts` under `pages/` contains only marketing copy for `/services`. The authoritative **`Service[]`** array lives in **`src/content/services/services.content.ts`**. No duplication.

**Testimonials / team:** Page intros live in `src/content/pages/testimonials.content.ts` and `team.content.ts`; quote and member arrays stay in `src/content/testimonials/` and `src/content/team/`.

## Legal placeholders

`src/content/legal/privacy.content.ts` and `terms.content.ts` hold **demo placeholder policy/terms**—not counsel-approved language. Ship real legal content only after professional review.

## MDX / CMS

MDX and CMS remain **deferred**. Legal routes render from TS objects (sections + `lastUpdated` strings).

## Contact form

`ContactForm` is a **feature component** under `src/features/contact/components/`. It **POSTs JSON** to **`/api/contact`**, which is a **delivery stub** (returns **501** + `CONTACT_DELIVERY_NOT_CONFIGURED`). There is **no email provider**, **no persistence**, and **no secrets**—the UI must not claim messages were sent.

## Config vs content vs data flow

1. **`src/config`** — site, navigation, footer links, SEO defaults, public business placeholders.
2. **`src/content`** — narrative copy, structured lists, entity records, legal placeholder sections.
3. **`src/features/.../data`** — read-only accessors and future adapter seams.
4. **`src/app` / components** — compose UI; prefer getters over duplicating entity arrays in pages.
