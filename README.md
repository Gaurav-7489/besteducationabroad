# Best Education Abroad — website redesign

A redesign of [besteducationabroad.in](https://www.besteducationabroad.in/) built with **Next.js 16**, **Tailwind CSS v4**, **Motion** (Framer Motion) and **Lenis** smooth scrolling.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy on Vercel

Import the repo in Vercel; it detects Next.js automatically. The site runs without environment variables, but enquiries are only delivered once email or WhatsApp is set up (see below and `.env.example`).

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, services for universities & students (with videos), Finland application-fee update, popular universities, degree programmes, blog, enquiry form |
| `/go-global` | For Universities — India market development |
| `/for-students` | Student services, programmes, universities |
| `/destination` | Finland, Ireland, Canada, Japan, Europe & USA |
| `/blogs`, `/blogs/[slug]` | All articles (old `/other/<slug>` links redirect here) |
| `/contact-us` | Contact details, enquiry form, map |

Kept from the old site: phone/email/WhatsApp/social links, Google Translate language switcher, enquiry forms (pages, timed popup), footer request for email updates, YouTube videos, university list, programme list, blog list, MSME note.

## Editing content

All text, universities, programmes and blog posts live in **`lib/site.ts`**. Images are in `public/images`.

## Enquiries (BEA SmartConnect)

Submit Enquiry creates a branded PNG card and sends it to BEA by email and WhatsApp automatically. **Delivery needs credentials**: setup, costs and limits are in [docs/smartconnect/README.md](docs/smartconnect/README.md).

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
