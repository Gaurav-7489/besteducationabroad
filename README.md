# Best Education Abroad — website redesign

A redesign of [besteducationabroad.in](https://www.besteducationabroad.in/) built with **Next.js 16**, **Tailwind CSS v4**, **Motion** (Framer Motion) and **Lenis** smooth scrolling.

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
| `/` | Hero, services for universities & students (with videos), Finland application-fee update, popular universities, degree programmes, blog, enquiry form |
| `/find-out` | Find Out hub, with `universities`, `destinations` (and one page per country), `courses`, `eligibility`, `budget`, `scholarships`, `compare` and `roadmap` under it |
| `/universities/[slug]` | One page per university: courses to select, fees, entry rules, dates, contact and WhatsApp |
| `/go-global` | For Universities — India market development |
| `/for-students` | Student services, programmes, universities |
| `/destination` | 15 countries, Italy first |
| `/blogs`, `/blogs/[slug]` | All articles (old `/other/<slug>` links redirect here) |
| `/contact-us` | Contact details, enquiry form, map |

Kept from the old site: phone/email/WhatsApp/social links, Google Translate language switcher, enquiry forms (pages, timed popup), footer request for email updates, YouTube videos, university list, programme list, blog list, MSME note.

## Editing content

All text, universities, programmes and blog posts live in **`lib/site.ts`**. Images are in `public/images`.

## Find Out

Data, rules and screens are separate:

- `lib/discovery/data/`: universities, courses, scholarships, country guides and the list of sources. Each figure names its source. Entries marked `bea` come from BEA's own list and still need an official page. When you check a figure again, update the source's date.
- `lib/discovery/*.ts`: search, eligibility, budget and roadmap rules. Tests are in `tests/discovery.test.ts` (`npm test`).
- `components/findout/`: the screens. The 3D scene loads after the text and is replaced by a still picture on reduced motion or without WebGL.

A student's plan stays in their own browser. Marks and test scores are kept only until the tab closes.

Links can start a tool filled in, for example `/find-out/eligibility?university=seamk`, `/find-out/budget?programme=...` or `/find-out/universities?destination=japan`.

Euro to rupee rates come from the European Central Bank's daily file. If it can't be reached, students can type a rate.

Events (`find_out_opened`, `university_shortlisted` and so on, see `lib/discovery/track.ts`) go to Google Tag Manager's `dataLayer` or Vercel Analytics once one of them is installed.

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
