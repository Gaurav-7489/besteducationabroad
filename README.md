# Best Education Abroad — website redesign

A redesign of [besteducationabroad.in](https://www.besteducationabroad.in/) built with **Next.js 16**, **Tailwind CSS v4**, **Motion** and **Lenis** smooth scrolling.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy on Vercel

Import the repo in Vercel; it detects Next.js automatically. The site runs without environment variables. The weekly panel editor and AI answers need the ones listed below.

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, weekly country panel, Finnish universities, destinations (Finland, Europe, then the rest), more universities, services, degree programmes, blog, enquiry form |
| `/find-out` | One smart search over every university and course, with BEA's recommendations shown first |
| `/universities/[slug]` | One page per university: campus photo, key facts, all courses to select, WhatsApp and contact |
| `/go-global` | For Universities — India market development |
| `/for-students` | Student services, programmes, universities |
| `/destination` | 21 countries: Finland first, then Europe, then the rest |
| `/destination/[slug]` | One page per country: what you can study there and every university |
| `/blogs`, `/blogs/[slug]` | All articles (old `/other/<slug>` links redirect here) |
| `/contact-us` | Contact details, enquiry form, map |

Kept from the old site: phone/email/WhatsApp/social links, Google Translate language switcher, enquiry forms (pages, timed popup), footer request for email updates, YouTube videos, university list, programme list, blog list, MSME note.

## Editing content

All text, universities, programmes and blog posts live in **`lib/site.ts`**. Images are in `public/images`.

## Universities and courses

- `lib/discovery/data/courses.ts`: every course, one per line, under its university and level. Add or remove a line to change the site.
- `lib/discovery/data/universities.ts`: description, campus photo and key facts, each with its official page. Change `CHECKED` when you check them again.
- `lib/discovery/data/italy.ts` and `guide.ts`: the Italian universities, and the ones from BEA's 2026–27 fee guide.
- `lib/discovery/data/topics.ts`: what a word stands for ("cooking" finds culinary and hospitality degrees). If a search misses something, add the word here.
- `lib/discovery/search.ts`: the search rules (countries, levels, short forms such as "AI" or "MBA", and spelling mistakes). Tests are in `tests/discovery.test.ts` (`npm test`).
- `public/images/campuses/`: photos from Wikimedia Commons, Unsplash and BEA's posters. Most licences ask for the photographer's name, so keep `credit` when you change one.

A link can carry a search, for example `/find-out?q=nursing+in+finland`.

The order of countries, and which group each belongs to (`region`), is set by `destinations` in `lib/site.ts`; universities show in the order they are listed there.

## Page changes

Menu pages use the full-screen change. Every other link lets the photo travel to the new page: mark the photo in the link with `data-photo` and the one on the new page with `data-photo-main`. Both are in `components/PageTransition.tsx`.

## Weekly country panel

The panel on the home and student pages has a small pencil button. Staff enter the password, then change the country, text, subjects, poster and background. It needs:

| Variable | Value |
| --- | --- |
| `BEA_ADMIN_PASSWORD` | the staff password. Never commit it: this repository is public |
| `BLOB_READ_WRITE_TOKEN` | added by Vercel when you connect a **public** Blob store to the project |
| `BEA_DATA_DIR` | for local testing only, instead of Blob: a folder to save to |

## Enquiries (BEA SmartConnect)

Every enquiry form has two buttons, **Send on WhatsApp** and **Send by email**. Each opens that app with a short text addressed to BEA, and the visitor presses Send. No keys, accounts or costs. To add or change fields see [docs/smartconnect/README.md](docs/smartconnect/README.md).

## Things to finish

- **Blog posts** show only the summary that was in the saved pages. Paste each full article into `app/blogs/[slug]/page.tsx` (or move posts to MDX/a CMS).
- Logos for **Diaconia** and **Algoma** were not in the saved pages; add them to `public/images/unis/` and set `logo` in `lib/site.ts`.
- `refernce_website_data/` holds the saved original pages; it can be deleted once you're happy.

## AI assistant ("Ask BEA")

A chat assistant on every page (bottom-left), with free voice:

- **AI answers** stream from Claude (`claude-opus-5-5`, low effort for speed) through `app/api/assistant/route.ts`. Its knowledge is generated from `lib/site.ts`, so it always matches the site. Refusal fallbacks (`fallbacks: "default"`) are on.
- **Voice in and out is free**: the browser's built-in Web Speech API (mic → text, replies read aloud sentence by sentence). Works in Chrome, Edge and Safari; Firefox gets text chat only.
- **Without an API key** the assistant still works: it answers instantly from the site's own data (`lib/assistant/local.ts`).

To switch on AI answers, add these in Vercel → Project → Settings → Environment Variables, then redeploy:

| Variable | Value |
| --- | --- |
| `ANTHROPIC_API_KEY` | your key from console.anthropic.com (required for AI answers) |
| `BEA_ASSISTANT_MODEL` | optional, default `claude-opus-5-5` (e.g. `claude-haiku-5-5` for the cheapest/fastest replies) |
| `BEA_ASSISTANT_FAST` | optional, `1` turns on fast mode (faster output, 2× price) |

Each visitor is limited to 20 messages per 5 minutes per server instance.

## Speed

- The stacked country cards (`app/destination/DestinationStack.tsx`) only animate and draw the two or three cards in play. Keep it that way: with all of them moving at once, browsers drew blank or black cards.
- Write `import * as motion from "motion/react-m"` for animated elements; the animation engine then loads in its own file (`components/MotionProvider.tsx`).
- Drop new photos into `public/images` as WebP, about 1400 px wide. `npm run dev` and `npm run build` make the smaller copies phones use.
- Pictures, flags and videos are cached for a month in the browser. When you replace one, give it a new file name.
- The enquiry form, popups and chat bubble load after the page, the chat bubble last.
