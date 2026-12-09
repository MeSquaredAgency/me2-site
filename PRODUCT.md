# Product

<!-- impeccable:product-schema 1 -->

A short record of who mesquaredagency.com is for, what Me² sells and what has to stay true. The detail lives elsewhere and wins if this file disagrees: `src/content/site.ts` (copy of record), CLAUDE.md (standing rules), BRIEF.md (full spec; its §5, §6 and Appendix A still describe v0.14) and DECISIONS.md. Correct this file when they change.

## Platform

web

## Users

- **Primary:** owners, principals and operations managers of established Australian businesses, in any industry, whose teams are stretched by back-office work: invoices, inboxes, reports, data entry, chasing. They come to decide whether they can hand that work to someone they trust, and whether to get in touch.
- **Also:** the same owners when they need a website designed and built; and people applying for Me² roles in Phnom Penh (`/careers/`).

## Product Purpose

Me² runs the back office of established businesses: everything behind the front line, from operations, admin and customer service to finance, marketing, social media and paid ads. The work is done by trained people backed by AI agents. Me² also designs and builds websites and digital products.

The site has one job: the visitor clicks **Talk to us** and sends an enquiry. Success is a real enquiry reaching hello@.

## Positioning

- **People first, backed by AI.** Never the other way round, and never AI on its own. Every client gets one dedicated Me² person as their main contact (say "dedicated", never "exclusive"), and the work in each field is done by Me²'s specialist in it.
- **One team for everything behind the front line,** instead of an agency, a developer and a bookkeeper pointing at each other.
- **Trust is what's being bought.** A person checks every output before it leaves; mistakes are owned and fixed at no charge; there's no lock-in; the client keeps their data, logins and the written processes.

## Operating Context

- **Offers ("Start here"):** the whole back office (one monthly fee), an extra set of hands (one job), and websites and digital products. Each is quoted to the client's requirements, with no figures on the page (EC, 16 Oct 2026). Coming next: legal, tech development, consulting and strategy.
- **Terms EC has confirmed:** start within 2 weeks; month to month with 30 days' notice; replies usually within 2 hours, evenings and weekends included; client data is never used to train AI.
- **Team:** based in Phnom Penh, Cambodia, disclosed on the page and in the privacy policy. Founder: Patrick. EC owns the site and approves every merge, deploy and anything that emails real people.

## Capabilities and Constraints

- **Pages:** the one-page home, service pages (`/services/…`), a use-case example, careers (a page per role, application form with CV), privacy, thanks/not-sent and 404. Titles and descriptions in `src/data/routes.json`.
- **Ways to get in touch:** the three-field enquiry form (name, email, message), email, a WhatsApp link, and an AI receptionist chat that always says it's an AI and hands over to a person (docs/chat.md). No booking link yet.
- **Data rule:** sales forms take contact details and a short description only; the careers form also takes a CV, work links and a note. Never fields for financial, health or identity information.
- **Build:** static Astro site on Cloudflare Workers; `main` is live. Identity lives only in `src/config/site.config.ts`; switches in `src/config/flags.ts`, and the site must look complete with every switch off. Dependencies and out-of-scope items are listed in CLAUDE.md.
- **Still open:** the contracting entity (`showLegalEntity` off), the booking tool, Patrick's founder note (his own words, not yet supplied) and the founding date.

## Brand Commitments

- **Name:** always `Me²` on the page. "Me Squared" only in alternateName, aria-labels and mailto subjects. Never ME2, Me2 or MeSquared.
- **Voice:** Australian English, sentence case, plain-spoken and straight with people. Say each idea once. Banned words: revolutionary, game-changing, supercharge, seamless, cutting-edge, unlock, guarantee, guaranteed. "Back end" isn't used.
- **Fixed lines:** hero "We run the back office. You run the business." (EC, 14 Oct 2026; ask before changing). Close "Your business, squared."
- **AI's place:** none in the hero or the first scroll; lower down it appears as the tool your person uses.
- **Not approved or retired:** the "from me to we." tagline and the designer's reflected "we" logo; the v0.14 offer names AI Roles and Effective Business Units.
- **Look:** recorded in CLAUDE.md (Design) and `src/styles/tokens.css`; there is no DESIGN.md yet.

## Evidence on Hand

- **Selected work, each cleared by EC:** APN Real Estate, Serenive Beauty & Spa and Me² Media (Me²'s own service); all Design and Build, 2026. Screenshots in `src/assets/work/`.
- **Logo:** `src/assets/brand/` (SVG source; run `npm run brand` after changes).
- **Photos:** credited stock, as atmosphere only (docs/media.md).
- **None yet, and never to be invented:** back-office case studies, testimonials, statistics or results, client logos, prices. Kinds of business appear only as labelled use-case examples, never as a market or client list. No individuals named except Me² staff who have agreed. No AI-generated people, and no stock people shown as staff or clients.

## Product Principles

1. Say what Me² does at first sight, and show the business, not only a symbol.
2. A person owns every piece of work; AI is the tool they use.
3. Earn trust with real claims only.
4. One clear next step: Talk to us.
5. Any industry: examples of the work, never a target market.

## Accessibility & Inclusion

WCAG 2.1 AA: only the checked text/background pairs (BRIEF §5), visible focus, one H1, a skip link, `lang="en-AU"`, reduced motion respected and tap targets of at least 44px. Lighthouse targets: 90 performance, 95 accessibility, best practices and SEO.
