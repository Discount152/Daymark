# Client Style Direction Intake

**Client-facing** questions to learn what a website should **feel like** — in plain language, without AtlasFront technical terms.

**Developer-facing** translation maps answers into recipes, sections, modules, assets, and no-clone requirements before fork work.

Related: [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md), [`client-intake-packet.md`](client-intake-packet.md), [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md), [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md), [`client-homepage-recipes.md`](client-homepage-recipes.md), [`client-style-direction-intake-polish-report.md`](client-style-direction-intake-polish-report.md).

Sprint 069 — **intake only**; no visual builder, no fake client, no implementation.

---

## 1. Client-Friendly Purpose

**Share with the client:**

> These questions help us understand what your website should **feel like**, what visitors should **notice first**, and what kind of **impression** your business should make. There are no wrong answers — honest preferences help us build something that fits your business, not a generic template.

**Do not say to the client:** “Choose recipe variants, section composition, or module presentation rules.”

**Who completes this:** Client (with developer facilitation). Developer records answers and completes the [internal translation](#13-internal-translation-summary-developer-only) below.

**When:** After preflight + kickoff/intake ([`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md)), **before** proposal/scope if visual decisions matter; **before** Client Fork Start Gate and fork creation.

---

## 2. Main Impression / Feeling

**Ask:** *When someone lands on your site, what feeling should they get?* (Pick any that fit + explain in your own words.)

| Option | Client may say |
| ------ | -------------- |
| Clean and professional | |
| Premium / luxury | |
| Bold and high-energy | |
| Dark and moody | |
| Bright and playful | |
| Friendly and local | |
| Rugged / industrial | |
| Calm and trustworthy | |
| Modern and minimal | |
| Creative / artistic | |
| Technical / precise | |
| Handmade / personal | |
| **Other:** | |

**Developer notes — influences:**

| Answer tendency | Visual direction | Color tone | Typography | Images | Hero | CTA tone | Density |
| --------------- | ---------------- | ---------- | ---------- | ------ | ---- | -------- | ------- |
| Premium / luxury | Refined, spacious | Muted, deep accents | Elegant serif or refined sans | Large, curated | Statement hero | Confident, minimal | Lower |
| Bold / high-energy | Strong contrast | Saturated accents | Bold sans | Dynamic crops | Big headline | Direct, urgent | Medium–high |
| Friendly / local | Warm, approachable | Warm neutrals | Readable sans | Real people/places | Local proof | Inviting | Medium |
| Modern / minimal | Simple, airy | Neutral palette | Clean sans | Few, strong | Short copy | Clear single action | Low |
| Creative / artistic | Expressive layout | Varied | Distinctive pairing | Portfolio-led | Visual-first | Explore work | Variable |

Record free-text: _______________________________________________

---

## 3. Visitor Goal

**Ask:** *What should visitors do first on your website?* (Primary action — pick one main + optional secondary.)

| Client-facing option | |
| -------------------- | - |
| Call us | |
| Request a quote | |
| Book an appointment | |
| View our work / portfolio | |
| Read about services | |
| Visit the shop or location | |
| Buy or browse products (info, not checkout unless scoped) | |
| Follow us on social media | |
| Learn about the owner / team | |
| Submit a contact form | |
| **Other:** | |

**Developer translation:**

| Client goal | Primary CTA | Recipe hint | Contact | Homepage emphasis |
| ----------- | ----------- | ----------- | ------- | ----------------- |
| Call / quote | Phone or quote CTA | `serviceBusiness`, `localBusiness` | Often Outcome 2 | Services + trust |
| View work | Portfolio CTA | `studioPortfolio`, `personalBrand` | 1 or 2 | Gallery / work first |
| Browse products | Product story CTA | `productBrand` | 1–3 | Product sections |
| One campaign | Single action | `landingPage` | 2 common | One-page focus |
| Learn about person | About / contact | `personalBrand` | 2 | Bio + credibility |

Align with kickoff **primary site goal** — if they conflict, stop and clarify ([§14](#14-stop-conditions)).

---

## 4. Example Websites / References

**Ask:** *Share 2–5 websites you like (any industry). They can be competitors or completely different businesses.*

For **each** reference URL:

| Question | Answer |
| -------- | ------ |
| What do you **like** about this site? | |
| What do you **not** like? | |
| Colors — like or avoid? | |
| Layout — like or avoid? | |
| Photos / imagery — like or avoid? | |
| Typography / text style — like or avoid? | |
| Overall mood — like or avoid? | |
| Any **specific section** you want something similar to? (describe in plain words) | |

**Share with the client:**

> We use examples to understand **direction**, not to copy another site’s design, branding, text, or photos. Your site will be built for **your** business.

**Developer notes:** Inspiration only — map liked sections to [§6](#6-section--element-preferences-plain-language) and [§8](#8-mixed-recipe--borrowed-patterns). Flag direct “copy this site” requests as stop conditions.

---

## 5. Style Likes / Dislikes

| Question | Client answer |
| -------- | ------------- |
| Light or dark overall look? | |
| Simple/minimal or detailed/rich pages? | |
| Sharp/technical or soft/friendly feel? | |
| Large photos or more text-focused? | |
| Bold colors or subtle colors? | |
| Colors or styles to **avoid**? | |
| Industry sites you **dislike** — why? | |

**Developer translation:** Feeds visual direction, token/preset direction ([`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md)), and no-clone avoidance list ([§9](#9-visual-differentiation--no-clone-questions)).

---

## 6. Section / Element Preferences (Plain Language)

**Ask:** *What should visitors see on your site?* (Check all that matter — we translate these into page sections.)

| Client says they want… | |
| ---------------------- | - |
| Big intro section at the top | |
| List of services | |
| Photos of past work | |
| Before/after photos | |
| Customer reviews | |
| Frequently asked questions | |
| Staff / team profiles | |
| How-it-works / process section | |
| Pricing or starting prices | |
| Service area / map | |
| Product showcase | |
| Social media links | |
| Contact buttons | |
| Contact form | |
| Booking link (external) | |
| Newsletter signup | |
| Trust badges / certifications | |
| **Other:** | |

**Developer translation (do not show recipe names to client):**

| Client block | AtlasFront mapping |
| ------------ | ------------------ |
| Big intro | Recipe hero section |
| List of services | `services` module + `/services` |
| Photos of work | `gallery` module + `/gallery` |
| Customer reviews | `testimonials` module |
| FAQ | `faq` module + `/faq` |
| Staff / team | `team` module + `/team` |
| Contact form / buttons | `contact` module + `/contact` + contact outcome |
| Product showcase | `productBrand` recipe patterns (not cart) |
| Booking link | Outcome 2 alternate path — not booking system in v1 |
| Newsletter | Usually **out of scope** v1 — note as future |

---

## 7. Primary Recipe Translation (Developer Only)

Client does **not** need to pick recipe file names. Translate goals from §2–§6.

| Client goal (plain language) | Likely primary recipe |
| -------------------------- | --------------------- |
| Quote requests + service info | `serviceBusiness` |
| Show creative work / portfolio | `studioPortfolio` |
| Local business hours, location, trust | `localBusiness` |
| Showcase products / brand story | `productBrand` |
| One focused campaign or offer page | `landingPage` |
| Site around one person / expert / creator | `personalBrand` |

**Confirm in fork:** Preview at `/recipes` in AtlasFront main if needed; adopt manually per [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md).

**Future-only:** config-selected recipe switching, runtime switcher.

---

## 8. Mixed Recipe / Borrowed Patterns

**Tell the client:**

> You do not have to choose only one style example. Tell us which **parts** you like from each reference site.

**Developer captures:**

| Field | Value |
| ----- | ----- |
| Primary recipe | |
| Borrowed section/pattern (plain name) | |
| From which reference? | |
| Why borrow? | |
| Content client must supply | |
| Client-specific only, or possible future framework pattern? | |

**Rules:** Intentional mixing is OK; “random component soup” is not. Borrowed patterns live in the **client fork** unless repeatability proves Core reuse.

---

## 9. Visual Differentiation / No-Clone Questions

**Ask the client:**

| Prompt | Answer |
| ------ | ------ |
| What should make your site feel **different from competitors**? | |
| What should feel **specific to your business**? | |
| Common industry website styles you want to **avoid**? | |
| What details, photos, language, colors, or personality make you **unique**? | |

**Rule (internal and client-safe):**

```txt
Same framework quality system.
Different client visual identity.
```

**Developer captures for handoff:**

- Must differ from starter/reference site (not logo-swap only)
- Must differ from prior AtlasFront client sites where relevant
- Section order changes, hero treatment, image treatment, typography/color direction, copy tone
- Pre-launch fixes if site still looks like starter clone

See [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) §6.

---

## 10. Brand Assets And Visual Readiness

**Ask:** *What brand materials do you already have?*

| Asset | Available now | Pending | Not needed | Needs help | Launch-blocking | Accepted limitation |
| ----- | ------------- | ------- | ---------- | ---------- | --------------- | --------------------- |
| Logo | | | | | | |
| Brand colors | | | | | | |
| Preferred fonts | | | | | | |
| Business photos | | | | | | |
| Gallery / portfolio images | | | | | | |
| Social / marketing preview image | | | | | | |
| Favicon / app icon | | | | | | |
| Brand guide PDF | | | | | | |
| Existing website / social branding | | | | | | |

**Overall visual readiness** (developer): **Local Client Preview** | **Public Launch Candidate** — per [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md).

**Gallery:** If they want a photo gallery, also complete [`gallery-asset-workflow.md`](gallery-asset-workflow.md) readiness.

---

## 11. Copy / Voice Direction

**Ask:** *How should the writing on your site sound?*

| Option | |
| ------ | - |
| Professional and direct | |
| Friendly and casual | |
| Premium and refined | |
| Bold and confident | |
| Warm and personal | |
| Technical and precise | |
| Playful but trustworthy | |
| Simple and no-nonsense | |
| **Other:** | |

**Developer notes:** Affects hero, CTA labels, services copy, FAQ tone, contact page, testimonial framing, metadata — not a separate “voice module.”

---

## 12. Backoffice / Admin / CMS / Ecommerce (Route Separately)

If the client says “dashboard,” “admin,” “online store,” “I want to edit everything myself,” or “booking system” — **this is not visual style.**

Classify per [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) §10:

```txt
Not requested | Requested for v1 | Requested for future phase | Out of scope | Needs separate discovery
```

**v1 public site visual intake does not include** cart, Stripe, CMS, or client portal unless explicitly re-scoped.

---

## 13. Internal Translation Summary (Developer Only)

Copy into kickoff summary + [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) fillable record.

```markdown
## Style direction — client-facing summary
- **Desired feel:**
- **Primary visitor action:**
- **References liked:** (URLs + what they liked)
- **Styles/sites to avoid:**
- **Unique business traits:**
- **Sections client wants:** (plain language list)
- **Copy/voice:**
- **Assets:** (summary + readiness state)

## AtlasFront translation
- **Recommended primary recipe:**
- **Borrowed sections/patterns:**
- **Recommended modules:** services | gallery | faq | testimonials | team | contact
- **Routes in v1:**
- **Visual direction:** (tone, light/dark, density, image treatment)
- **No-clone requirements:**
- **Contact outcome hint:** (1 | 2 | 3 — confirm at kickoff gate)
- **Launch risks / blockers:**
- **Future-scope requests:** (admin/CMS/ecommerce/etc.)
```

---

## 14. Stop Conditions

**Pause fork work** and clarify with the client if:

| Condition | Action |
| --------- | ------ |
| No clear primary site goal or visitor action | Return to [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) |
| Conflicting style answers (e.g. minimal + very rich) | Facilitate priority conversation; document resolution |
| References given but client cannot explain likes/dislikes | Ask follow-up questions; do not guess recipe |
| Client insists on copying another site’s design/assets/copy | Reiterate no-copy policy; adjust scope or references |
| Admin/CMS/store/booking requested as “just design” | Route to §12 classification; do not fold into color/font intake |
| Launch depends on assets that are missing with no owner/date | List as launch blocker |
| Only starter/default visuals available and client expects unique brand | Set no-clone plan + asset sprint before launch |
| Visual direction requires Core/framework changes | Separate AtlasFront sprint — not client fork hack |

---

## Fillable Client Worksheet (Optional)

Send sections **2–6, 9–11** to the client as a questionnaire; keep **7–8, 13** internal.

```markdown
# Website Style Questionnaire — [Business Name]

1. What feeling should your website give visitors?
2. What should visitors do first on your site?
3. List 2–5 example websites you like (and what you like about each):
4. Light or dark? Simple or detailed? Photos or text? Colors to avoid?
5. What sections do you want visitors to see? (intro, services, photos, reviews, FAQ, team, contact, etc.)
6. What makes your business different from competitors?
7. What industry website styles do you want to avoid?
8. What brand files do you already have? (logo, colors, photos, etc.)
9. How should the writing on your site sound?
```

---

## Workflow Placement

```txt
real-client-kickoff-packet (business + goals)
  → client-style-direction-intake (this doc)
  → client-proposal-scope-summary-template
  → client-approval-signoff-workflow (record in client fork)
  → internal translation → kickoff summary + start gate
  → client-fork-procedure → dry-run → implementation handoff → build in fork
```

**Master map:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

*Client style direction intake version: Sprint 069.*
