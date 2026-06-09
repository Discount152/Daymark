# User Stories

This document defines the first five high-value Daymark self-service user stories for ingestion UI/UX design. The goal is to move a non-technical business owner from first visit to a useful editable draft with as little ambiguity as possible.

## Product Context

Daymark's first self-service phase should focus on owners who need a credible marketing or lead-generation website, not a complex web platform. The best-fit users are small-business owners, solo operators, local storefronts, service providers, visual studios, and independent professionals who want guidance, plain language, and a fast path to a site preview.

Daymark should be honest about the current product model:

- Users can sign in, create a site, edit drafts, publish a snapshot, and preview the site inside Daymark.
- A site preview is not the user's final hosted website.
- Export packages, custom domains, contact-provider delivery, ecommerce, booking, and agency workspaces are later capabilities.

## Ingestion Principles

- Ask only for information that changes the generated site.
- Use one focused decision per screen for early onboarding.
- Show progress, but keep the sequence short.
- Recommend a path instead of making users browse a large template gallery.
- Let users skip nonessential content and return later.
- Never generate fake testimonials, credentials, reviews, locations, services, or guarantees.
- End ingestion with a review screen before generating the draft.
- After generation, give users a short task list inside the editor.

## Universal Ingestion Flow

1. Start: what are you making?
2. Goal: what should visitors do first?
3. Match: recommend a site structure.
4. Content: ask branch-specific questions.
5. Assets: collect optional logo, images, or work samples.
6. Review: let the user check and change answers.
7. Generate: create the editable draft.
8. First editor task list: replace hero copy, confirm CTA, preview, publish snapshot.

## Story 1: Quick Start / First Site

As a new owner, I want to sign in and create my first site with minimal friction so I can see value before I lose confidence.

### A-to-Z Flow

1. User lands on Daymark and clicks "Start building."
2. User signs in with Google.
3. Daymark opens an empty app state that explains what happens next.
4. User clicks "Start a first site."
5. Daymark asks for the site or business name.
6. Daymark asks what the user is making.
7. Daymark asks the user's primary visitor goal.
8. Daymark recommends a starter path.
9. User confirms the recommendation.
10. Daymark creates a draft site.
11. User lands in the editor with the first editable section highlighted.
12. Daymark shows a short task list: update headline, confirm CTA, save draft, publish snapshot, preview site.

### Ingestion Screens

| Step | Screen | Input |
| ---- | ------ | ----- |
| 1 | Welcome | Continue with Google |
| 2 | Empty state | Start a first site |
| 3 | Site name | Business/site name |
| 4 | Site purpose | Business, offer, portfolio, product, personal brand |
| 5 | Visitor goal | Call, contact, visit, inquire, view work, learn more |
| 6 | Recommendation | Confirm starter |
| 7 | Review | Check answers |
| 8 | Generate | Create draft |

### UX Notes

- Do not start with a large dashboard.
- Do not ask for logo, colors, images, services, and testimonials before the user sees value.
- Use an encouraging empty state with one primary action.
- Keep advanced options out of the first pass.

### Success State

"Your starter site is ready. We filled in a safe draft. Replace the highlighted placeholders first."

## Story 2: Business Type / Template Match

As a first-time user, I want Daymark to recommend the right site structure so I do not have to understand templates, modules, or layouts.

### A-to-Z Flow

1. User enters the site creation flow.
2. Daymark asks what kind of site they are making.
3. Daymark asks what visitors should do first.
4. Daymark asks what content the user already has.
5. Daymark recommends one primary structure and shows two alternatives.
6. User previews the recommendation at a high level.
7. User confirms or switches.
8. Daymark stores the selected structure.
9. Daymark asks only the questions relevant to that structure.
10. Daymark creates a draft based on the selected recipe.

### Recommendation Map

| User Signal | Recommended Structure |
| ----------- | --------------------- |
| Services, trust, quotes, estimates | Service business |
| Address, hours, visits, local proof | Local storefront |
| Visual work, gallery, specialties | Studio portfolio |
| Product categories without checkout | Product brand |
| One offer, campaign, lead generation | Landing page |
| Individual expert, consultant, creator | Personal brand |

### Ingestion Screens

| Step | Screen | Input |
| ---- | ------ | ----- |
| 1 | Site type | Choose broad category |
| 2 | Visitor action | Choose primary CTA |
| 3 | Content readiness | Logo, photos, services, reviews, location |
| 4 | Recommendation | Primary recipe + alternatives |
| 5 | Review | Confirm structure and pages |

### UX Notes

- Use plain option labels, not internal recipe names.
- Let users change the recommendation without penalty.
- Explain why a structure was recommended.
- Avoid implying unsupported features such as checkout, booking, or hosted custom domains.

### Success State

"We recommend a service-led site because your visitors need to understand what you offer and how to contact you."

## Story 3: Local Service Business

As a service provider, I want a service-led website that explains what I do, why people should trust me, and how to contact me.

### A-to-Z Flow

1. User chooses a service-business path.
2. Daymark asks what services they offer.
3. Daymark asks where they serve customers.
4. Daymark asks what makes the business trustworthy.
5. Daymark asks how customers should get started.
6. Daymark asks whether testimonials are available.
7. Daymark asks for optional logo or service images.
8. Daymark shows a review screen.
9. User confirms the draft.
10. Daymark generates a service-led homepage and supporting page structure.
11. User lands in the editor with the hero section selected.
12. Daymark prompts the user to replace placeholders and confirm contact behavior.

### Ingestion Questions

| Question | Input Type | Notes |
| -------- | ---------- | ----- |
| What services do you offer? | Multi-entry chips | Allow 3-6 services |
| Where do you serve customers? | Text or region field | City, region, remote, on-site |
| What helps people trust you? | Checklist + custom | Licensed, insured, years open, fast response, family-owned |
| How do customers start? | Radio | Call, form, quote request, external booking link |
| Do you have testimonials? | Yes/no/later | Hide testimonial section if none |
| Do you have images? | Optional upload | Skip allowed |

### Generated Sections

- Service-focused hero.
- Trust/value cards.
- Services preview.
- Process or how-it-works.
- Testimonials only if provided.
- Contact CTA.

### UX Notes

- Never create fake testimonials.
- If contact delivery is not configured, label the CTA honestly.
- Make "I will add this later" a first-class option.
- Use examples in placeholders, but mark them clearly as placeholders.

### Success State

"Your service site draft is ready. Start by confirming your services and the action visitors should take."

## Story 4: Local Storefront / Visit-Based Business

As a storefront owner, I want visitors to quickly find my hours, location, offerings, and how to visit or contact me.

### A-to-Z Flow

1. User chooses a local storefront path.
2. Daymark asks whether customers visit in person.
3. Daymark asks for address or service area.
4. Daymark asks for hours.
5. Daymark asks for top offerings.
6. Daymark asks what visitors should know before coming.
7. Daymark asks for the primary action: directions, call, contact, menu, external shop.
8. Daymark asks for reviews or local proof.
9. Daymark shows a review screen.
10. User confirms the draft.
11. Daymark generates a location-forward site.
12. User lands in the editor with the quick info band highlighted.

### Ingestion Questions

| Question | Input Type | Notes |
| -------- | ---------- | ----- |
| Do customers visit you in person? | Radio | Yes, no, appointment-only |
| What is your address? | Address field | Allow "I serve customers remotely" |
| What are your hours? | Weekly hours input | Include "add later" |
| What do you offer? | Multi-entry chips | Products, services, menu categories |
| What should visitors know before coming? | Short text | Parking, appointments, walk-ins |
| What should visitors do first? | Radio | Get directions, call, contact, view menu |
| Do you have reviews? | Yes/no/later | Hide if none |

### Generated Sections

- Location-forward hero.
- Quick info band with hours, address, and contact.
- Offerings.
- Trust or local proof.
- Visit process.
- Reviews only if provided.
- Location CTA.

### UX Notes

- Show a live info-card preview while the user enters address and hours.
- Do not require a full address if the business is mobile or service-area based.
- Treat appointment-only as a first-class storefront mode.
- Use the user's primary CTA to shape the whole page.

### Success State

"Your local business draft is ready. Check your hours and visitor action first."

## Story 5: Portfolio / Studio

As a visual professional, I want a portfolio-forward website that shows my work first and helps visitors inquire.

### A-to-Z Flow

1. User chooses a portfolio or studio path.
2. Daymark asks what kind of work they want to show.
3. Daymark asks for optional work samples.
4. Daymark asks for specialties or project types.
5. Daymark asks for a short studio/about description.
6. Daymark asks how inquiries should happen.
7. Daymark asks whether pricing should be shown.
8. Daymark asks for proof, reviews, or featured clients if available.
9. Daymark shows a review screen.
10. User confirms the draft.
11. Daymark generates a portfolio-forward site.
12. User lands in the editor with the featured work section highlighted.

### Ingestion Questions

| Question | Input Type | Notes |
| -------- | ---------- | ----- |
| What kind of work do you show? | Select + custom | Photography, salon, tattoo, design, art, interiors |
| Do you have work samples? | Upload or skip | Make skip safe but visible |
| What project types do you want more of? | Multi-entry chips | Used for specialties |
| How should people inquire? | Radio | Email, form, external booking, social link |
| Do you want to show pricing? | Radio | No, starting at, custom quote, add later |
| Do you have proof? | Yes/no/later | Reviews, publications, clients |

### Generated Sections

- Visual hero.
- Featured work grid.
- Specialties.
- Studio intro.
- Inquiry process.
- Proof only if provided.
- Contact CTA.

### UX Notes

- Image upload should be optional but central.
- If no images are uploaded, generate clear placeholder slots and make "Add your first work sample" the first editor task.
- Do not invent clients, awards, follower counts, or credentials.
- Make external booking/social links explicit if Daymark does not provide those systems.

### Success State

"Your portfolio draft is ready. Add your best work first, then confirm how people should inquire."

## Cross-Story Editor Task List

After ingestion, every generated site should open with a small, contextual setup list:

1. Confirm the homepage headline.
2. Confirm the primary visitor action.
3. Replace placeholder content.
4. Add real proof or remove proof sections.
5. Save draft.
6. Publish snapshot.
7. Preview site inside Daymark.

## Validation Rules

- Block publish when required page data is missing.
- Warn, but do not block, for optional skipped sections.
- Flag placeholder testimonials, reviews, awards, credentials, and contact promises.
- Explain the difference between saved draft, published snapshot, site preview, export package, and final hosting.
- Treat "Not provided" as an intentional review state, not a silent omission.

## Reference Patterns

- Nielsen Norman Group: [Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/)
- GOV.UK Design System: [Question Pages](https://design-system.service.gov.uk/patterns/question-pages/)
- GOV.UK Design System: [Check Answers](https://design-system.service.gov.uk/patterns/check-answers/)
- Intercom: [First-Use Onboarding Patterns](https://www.intercom.com/blog/product-tours-first-use-onboarding/)
- Stripe Docs: [Hosted Onboarding](https://docs.stripe.com/connect/custom/hosted-onboarding)
