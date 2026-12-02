# Best Education Abroad — website redesign

A redesign of [besteducationabroad.in](https://www.besteducationabroad.in/) built with **Next.js 16**, **Tailwind CSS v4**, **Motion** (Framer Motion) and **Lenis** smooth scrolling.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy on Vercel

Import the repo in Vercel; it detects Next.js automatically. No environment variables are needed.

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, services for universities & students (with videos), Finland application-fee update, popular universities, degree programmes, blog, enquiry form |
| `/go-global` | For Universities — India market development |
| `/for-students` | Student services, programmes, universities |
| `/destination` | Finland, Ireland, Canada, Japan, Europe & USA |
| `/blogs`, `/blogs/[slug]` | All articles (old `/other/<slug>` links redirect here) |
| `/contact-us` | Contact details, enquiry form, map |

Kept from the old site: phone/email/WhatsApp/social links, Google Translate language switcher, enquiry form with OTP step, email + OTP signup (footer and timed popup), YouTube videos, university list, programme list, blog list, MSME note.

## Editing content

All text, universities, programmes and blog posts live in **`lib/site.ts`**. Images are in `public/images`.

## Things to finish

- **Forms** are front-end only. Connect them in `lib/forms.ts` (`requestOtp`, `verifyOtpAndSubmit`).
- **Blog posts** show only the summary that was in the saved pages. Paste each full article into `app/blogs/[slug]/page.tsx` (or move posts to MDX/a CMS).
- Logos for **Diaconia** and **Algoma** were not in the saved pages; add them to `public/images/unis/` and set `logo` in `lib/site.ts`.
- `refernce_website_data/` holds the saved original pages; it can be deleted once you're happy.
