# Tom Torrance Heating & Cooling website

Marketing site for Tom Torrance Heating & Cooling, a family and veteran owned HVAC and water heater contractor in Waterford, PA, serving Erie County.

- Live site: https://www.tomtorranceheatingcooling.com (the apex domain redirects to `www`, so `www` is the canonical host)
- Stack: Next.js 16 (App Router, static pages), React 19, Tailwind CSS 3, hosted on Vercel
- Deploys: every push builds a Vercel preview; merging to `main` deploys production

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (must pass before merging)
npm run lint       # ESLint (flat config, eslint-config-next)
```

## Where things live

| What | File |
|---|---|
| Business facts: name, phone, address, hours, license, founding year, towns, profiles | `lib/site.js` |
| List of pages, their names, parents and last-modified dates | `lib/routes.js` |
| Page copy | `lib/content.js` and each `app/**/page.jsx` |
| FAQs (shown on pages and used for FAQ markup and llms-full.txt) | `lib/faqs.js` |
| Structured data (JSON-LD) builders | `lib/schema.js` |
| Per-page title, description, canonical and social tags | `lib/seo.js` (`buildMetadata`) |
| robots.txt | `app/robots.js` |
| sitemap.xml | `app/sitemap.js` |
| llms.txt and llms-full.txt | `lib/llms.js`, `app/llms.txt/route.js`, `app/llms-full.txt/route.js` |
| Link-preview image (1200x630) | `app/og/route.jsx`, served at `/og` |
| Redirects (old domain, old URLs) and security headers | `next.config.js` |
| 404 page | `app/not-found.jsx` |

**Change a business fact in `lib/site.js` only** (phone, address, hours, founding year, license, towns, Clean & Check dates). The pages, the footer, the JSON-LD, llms.txt and the link-preview image all read it, so the name, address and phone stay identical everywhere. Search engines and AI assistants lose confidence in a business when its details disagree between pages or with its Google Business Profile.

## Common edits

**Change the phone, hours or address.** Edit `business` in `lib/site.js`. Make the same change on the Google Business Profile, Bing Places, Yelp, BBB and Facebook the same day.

**Edit a page's text.** Edit the page, then set that page's `lastModified` in `lib/routes.js` to today's date. That date goes into the sitemap and the page's structured data. Only change it when the content really changes; search engines stop trusting dates that change on every deploy.

**Add or edit an FAQ.** Edit `lib/faqs.js`. Put the answer in the first sentence, make it understandable on its own, and only state facts the business stands behind. The FAQ appears on the page, in its FAQ markup and in `/llms-full.txt` automatically.

**Add a page.**
1. Create `app/<path>/page.jsx`. Copy an existing service page for the pattern: `buildMetadata(...)`, `pageGraph(...)` rendered with `<JsonLd>`, `<Breadcrumbs>`, `<QuickAnswer>` and `<FAQSection>`.
2. Add the page to `lib/routes.js` (path, name, parent, lastModified, one-line summary). The sitemap, breadcrumbs and llms.txt pick it up from there.
3. Link to it from the header or footer and from related pages.
4. Run the checks below.

**Do not build one page per town** with the same text and the town name swapped. Google treats that as doorway pages. A town page is only worth it with real local substance, such as jobs done there.

## Checks to run before merging

```bash
npm run build && npx next start -p 3000 &
npm run audit:seo -- http://localhost:3000            # titles, descriptions, canonicals, H1s, alt text, JSON-LD per page
npm run validate:schema -- http://localhost:3000 /path/to/schemaorg-current-https.jsonld
```

`validate:schema` checks every JSON-LD node against the official schema.org vocabulary (download `schemaorg-current-https.jsonld` from https://github.com/schemaorg/schemaorg/tree/main/data/releases), checks that every FAQ in the markup is visible on its page, and fails if any review or rating markup about the business appears. Also spot-check a page in Google's Rich Results Test (https://search.google.com/test/rich-results) and the Schema Markup Validator (https://validator.schema.org).

## Structured data

Every page has one JSON-LD `@graph`:

- `HVACBusiness` (`/#business`): the one entity for the company, with name, other names it is listed under, address, phone, hours, service area (Erie County and its towns), founder, founding year, license, services offered and profile links (`sameAs`).
- `WebSite` (`/#website`) published by the business.
- The page itself (`WebPage`, `CollectionPage`, `AboutPage` or `ContactPage`) with `dateModified`, linked to the business and its breadcrumb.
- `BreadcrumbList` matching the visible breadcrumb.
- `Service` on each service page, provided by the business, with its sub-services.
- `FAQPage` built from the FAQs that are visible on that page.

Deliberately left out:

- **No `AggregateRating` or `Review` of the business.** Google treats a business's ratings of itself on its own site as self-serving and never shows stars for them, and invented numbers break its spam policies. The old site claimed 5.0 from 50 reviews, which nothing on the site backed up.
- **No `geo` coordinates** until they are confirmed from the Google Business Profile pin. The old value could not be verified and a wrong pin is worse than none.
- **No email address**, because none is published on the site.

Google stopped showing FAQ rich results on May 7, 2026 (https://www.seroundtable.com/google-drops-faq-rich-results-41298.html), so FAQ markup will not produce a special search result. The visible FAQs are what matter: they answer the exact questions people ask search engines and AI assistants, in a form those systems can quote.

## Crawlers and AI assistants

`app/robots.js` allows everything except `/api/`, including all AI crawlers. The file groups them so the policy is easy to change:

- **Search engines:** Googlebot, Bingbot (Bing also powers Copilot), Applebot, DuckDuckBot.
- **AI search and user-triggered fetchers** (these cite and link the site in answers): OAI-SearchBot and ChatGPT-User (ChatGPT), Claude-SearchBot and Claude-User, PerplexityBot and Perplexity-User, DuckAssistBot, Meta, Amazon and Mistral agents.
- **AI training:** GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, meta-externalagent, Amazonbot, CCBot.

To stay visible in AI answers but opt out of model training, set the training group to `disallow: '/'` and leave the others allowed. Blocking `Google-Extended` does not affect Google Search or AI Overviews.

`/llms.txt` (summary and page index) and `/llms-full.txt` (all facts and FAQs) follow https://llmstxt.org. No major AI search engine has confirmed it reads them, so they are a cheap extra; the pages themselves are what gets crawled and cited.

## IndexNow (Bing and Copilot)

`public/653b316143e07a3880751c8335230c29.txt` is the IndexNow key. After a production deploy that changes content, run:

```bash
npm run indexnow                   # submits every URL in the live sitemap
npm run indexnow -- /reviews /     # or specific paths
```

Bing, Yandex, Naver, Seznam, Yep and Amazon share IndexNow submissions. Google does not use IndexNow; it reads the sitemap submitted in Search Console.

## Old domain

The previous site at `tomtorranceheatingandcooling.com` is still indexed and shows an old phone number. `next.config.js` already permanently redirects (HTTP 308, which search engines treat like a 301) each known old URL to its new page, and any other old URL to the same path on the new site, so pages that exist on both keep their rankings and dead ones return a real 404. The redirects take effect once that domain is added to this Vercel project (Project, Settings, Domains).

## Facts to confirm

These conflict between the site and outside listings. Fix them at the source and in `lib/site.js`:

- **Founding year:** the site says 1985; BBB says the business started in 1991; Superpages says 1989. AI assistants notice contradictions like this.
- **Business name:** directories (BBB, Yelp, Manta, MapQuest, Nextdoor) list "Tom Torrance Heating, Cooling and Refrigeration". `lib/site.js` lists those names as alternates so they join up, but the Google Business Profile and directories should ideally match the site.
- **License wording:** the site has always said "License PA066651". That number format matches a Pennsylvania Home Improvement Contractor registration; if that is what it is, say so in `lib/site.js` and the schema (`credentialCategory: 'registration'`).
- **Google Business Profile and Facebook URLs:** add them to `business.sameAs` once confirmed.
- **Old phone (814) 885-2440** on the old domain.
