# Best Education Abroad: redesign report

Live preview: https://besteducationabroad.vercel.app (deploys from `main`)
Reference: https://www.besteducationabroad.in (saved copies in `refernce_website_data/`)
Stack: Next.js 16 · React 19 · Tailwind CSS v4 · Motion (Framer Motion) · Lenis smooth scroll

---

## 1. Summary

| Area | Status |
| --- | --- |
| Content parity with the reference site | ✅ Every item on the saved pages is present (see §3) |
| Pages | ✅ 7 pages + 18 blog posts + 404 + old-link redirects |
| Responsive (320 → 1920 px) | ✅ No horizontal overflow, no clipped text, comfortable tap targets |
| Links | ✅ 18 internal routes, 0 broken; all external links open safely |
| Images | ✅ 0 broken; served directly from the CDN, 27% smaller than at first |
| Console / runtime errors | ✅ None |
| Security headers | ✅ CSP, HSTS, frame/clickjacking, MIME sniffing, referrer, permissions |
| Dependencies | ✅ `npm audit`: 0 vulnerabilities |
| Forms | ✅ Open WhatsApp or email with the details written out for BEA |
| Blog articles | ⚠️ Summaries only. Full article text was not in the saved pages |

---

## 2. Pages

| Route | What's on it |
| --- | --- |
| `/` | Banner hero (“Your Dream University Abroad Starts Here.”), Finland engineering spotlight, What we do (universities / students, with Finland ↔ India flags and both YouTube videos), Study destinations with world map, Finland application-fee update, Popular universities, Degree programmes, Blog, Enquiry form |
| `/go-global` | For Universities: India market development (full text of the original page) |
| `/for-students` | Student’s Zone: How BEA Works, services timeline, video, programmes, universities, Success Stories (11 students), Finland spotlight, consultation, trusted by, enquiry |
| `/destination` | Finland, Ireland, Canada, Japan, Europe & USA (flag backdrop changes as you scroll), Profile Assessment & Guidance (12 services), journey banner, consultation, trusted by |
| `/contact-us` | Book a Career Strategy Consultation (2026 & 2027 intakes), Call / WhatsApp / Email / Office cards, Our Experts (4), enquiry form, map, socials |
| `/blogs` | All 18 articles (both pages of the original), search, the original tags |
| `/blogs/[slug]` | Each article (summary, date, views, related articles) |
| `/other/[slug]` | Permanent redirect to `/blogs/[slug]` so old links keep working |

---

## 3. Content parity with besteducationabroad.in

Every text item on the three saved reference pages was extracted automatically and searched for in the rendered new site.

| Reference page | Items | Exact match | Same content, reworded or reformatted | Not found |
| --- | --- | --- | --- | --- |
| Home | 131 | 87 | 44 | **0** |
| For Universities (Go Global) | 32 | 21 | 11 | **0** |
| Blogs | 43 | 23 | 20 | **0** |

Notes on the “reworded / reformatted” items. All were checked by hand:

- **Phone number** is shown as `+91-966-771-6185` everywhere (the reference mixes that with `+91-9667716185`). Same number; all call and WhatsApp links use `919667716185`.
- **Degree programme lists** (Business, Engineering, MBBS & Nursing, Engineering & Technology, Humanities & Wellness Tourism, Diploma in Finland) are complete. They open in a detail popup when a programme card is clicked.
- **Spelling fixes:** “Abo Akademi” → “Åbo Akademi”; “Fasted Admission” → “Fastest admission”; “students's” → “student's”.
- **Popup copy:** the reference popup said “Lorem, ipsum dolor sit amet”; it now has real copy.
- **Blog tags** (“lapland university of applied sciences”, “post study work finland”) are on the Blogs page as clickable tags.
- **Footer “Visa” column** on the reference repeated the Quick Links exactly; it was merged into Quick Links.

Everything else from the reference is present:

- Contact: phone, email, WhatsApp, Instagram, Facebook, YouTube, Gurugram address, MSME / GSTIN line, “Student reviews – 5 stars”.
- Navigation: Home, For Universities, For Students, Destination, Contact Us, Blogs.
- Home: “Finland–India Market Development & Student Recruitment”, the BEA intro paragraphs, “For Universities: Build Your India Market” (8 services, Partner with BEA, video), “For Students & Parents: Plan Your Finland Education” (7 services, Get Your Eligibility Assessment, video), “Application Fee Introduced in Finland (2026-27 intake)”, all 18 popular universities with their notes and official-partner marks, the 6 degree programme groups, “News, Stories, and Tips.”, the enquiry form (name, email, mobile, country, programme, message), request for email updates, the welcome popup, the Google Translate language switcher, and the Finland engineering poster (“DM FINLAND for free profile assessment”).
- Go Global: every heading and paragraph, the 4 value points, “Why now”, and “Let's build your India pipeline together”.
- Blogs: all 12 posts with titles, images, dates and view counts.

**Second pass (from live-site screenshots of every page):**

- **For Students:** “Student's Zone”, How BEA Works (Transparent. Student-Centred. University Connected.; Our University Relationships; Our Student Services), the 6-point support list, all 11 success stories (Rishpa, Sabnam Rai, Preety, Ranbir, Avleen, Mukesh Kumar, Deepika, Neetu Kaur, Gagandeep Kaur with the Malcolm X quote, Divanshu Verma, Satpal Singh), Finland poster, “Book your consultation now / Start Your Global Education Journey Today”, and “Trusted by Students & Universities”.
- **Destination:** “For Profile Assessment & Guidance”, “Book a Consultation for complete guidance”, all 12 services (Finnish Online Training … English IELTS Online), “Your Study Abroad Journey, Our Expertise, Your Success Story”, and the consultation and trusted-by blocks. The placeholder card “deer” on the live site was left out.
- **Contact:** “Book a Career Strategy Consultation”, “Admission Open for 2026 & 2027 in-takes”, “Our Experts” with the quote and all four people (Dhiraj, Heikki Varis, Hillevi Ylitorvi, Arto), “Admissions to Universities are OPEN NOW / Book Your Appointment”, and the phone, email and address.
- **Blogs:** page 2 added (Why Should You Study Abroad?, Study in the Magical Lapland, Haaga-Helia UAS Helsinki, Study in Finland, Why Study in Finland, Common Visa Mistakes); view counts updated to the live numbers.
- **Not copied on purpose:** the success-story photos on the live site are residence-permit documents. They show personal ID details, so the new site shows name, programme and country only.

---

## 4. What changed vs the reference

**Design**
- Inter throughout (same as Bhoomi Builders), with bold, tightly set headings.
- Original palette: warm off-white, near-black, BEA yellow, logo green.
- Varied, non-template layouts: banner hero, slide-up Finland spotlight, asymmetric service cards, bento grids, stacked destination cards.
- Country flags used wherever a country appears. On the Destinations page, the flag behind the stack cross-fades as you scroll.

**Motion & interaction**
- Intro preloader with the BEA logo and wordmark (same choreography as Bhoomi), once per visit.
- Page changes: yellow/black wipe showing what is loading (page name or article title).
- Aeroplane cursor (mouse only) that turns to face the direction you move and inverts what is under it. It stays with the pointer; there is no idle flight.
- Lenis smooth scrolling, magnetic buttons with click ripple, scroll reveals.
- Synthesised UI sounds (no audio files), with a mute toggle in the header.
- Popup pickers for country (with flags) and degree programme (with photos and search).
- Language picker: all 249 Google Translate languages with flags and search.
- Destinations world map on the home page: a dashed flight path from India to the chosen country.

**Fixed along the way**
- Hash links (e.g. `/destination#canada`) land on the right section.
- Back / forward restores your scroll position.
- No scroll traps (destination cards, popups, mobile menu).
- The home page has a real `<h1>` (the banner headline is an image).
- Tap targets of at least 40 px on phones; headings and cards resized so nothing clips at 320 px.

---

## 5. Performance

- Images are served directly from Vercel's CDN (no on-demand optimiser delay or quota). Photos were re-compressed from 3.2 MB to 2.4 MB (WebP).
- The hero banner is fetched with high priority; everything else lazy-loads. University logos load immediately (188 KB total) so the logo strip never shows blanks.
- One font family (Inter), self-hosted.
- Google Translate's script loads only when someone opens the language picker or has already chosen a language.
- The world map is a 10 KB (gzipped) SVG; flags are small SVGs.
- Reveal animations avoid blur filters (cheap to scroll on phones); everything respects “reduce motion”.

---

## 6. Security

Response headers on every page (`next.config.ts`):

| Header | Value / purpose |
| --- | --- |
| Content-Security-Policy | Only self + the services used (Google Translate, YouTube no-cookie embeds and thumbnails, Google Maps); `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, `upgrade-insecure-requests` |
| Strict-Transport-Security | 2 years, subdomains, preload |
| X-Frame-Options | `DENY` (no clickjacking) |
| X-Content-Type-Options | `nosniff` |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Permissions-Policy | camera, microphone, geolocation, payment, USB off |
| Cross-Origin-Opener-Policy | `same-origin` |
| X-Powered-By | removed |

Other checks:
- `npm audit`: 0 vulnerabilities.
- Every link that opens a new tab has `rel="noreferrer"` (no reverse-tabnabbing).
- The only raw HTML injection is the fixed intro-timing script (no user input).
- All form fields have length limits and type validation; React escapes all output.
- The language cookie is `SameSite=Lax`.
- No secrets in the repo; there are no API keys or endpoints yet.

The CSP was tested locally with 0 violations. **Google Translate could not be tested here** (Google is blocked in this build environment). Please try a language switch on the live site once. If it fails, the browser console will name the blocked domain, which can be added in `next.config.ts`.

---

## 7. QA results

Automated checks on **26 routes** (all pages, every blog post, the redirect and the 404) at **320, 390, 768, 1024, 1440 and 1920 px**:

| Check | Result |
| --- | --- |
| Horizontal overflow | 0 |
| Clipped text | 0 |
| Broken images | 0 |
| Images without alt | 0 |
| Exactly one `<h1>` per page | ✅ |
| Tap targets ≥ 24 px on phones | ✅ (one false positive: the WhatsApp button measured mid pop-in on the 404 page) |
| Broken internal links | 0 / 24 |
| Console / runtime errors | 0 |
| Scroll reaches the bottom on every page, no stuck areas | ✅ |
| Back button restores position | ✅ (exact, also after back then forward) |
| Panels, assistant, popups lock the page and release it on close | ✅ |
| Link to `/destination#finland` lands on the section below the header | ✅ |
| Header nav on one line at 1024, 1280, 1440 px | ✅ |
| Hero fits one screen at 1920×1080, 1440×900, 1366×768, 1280×720 | ✅ |

---

## 8. To do / known limitations

1. **Forms**: done. Enquiries open in WhatsApp or email, and the visitor presses Send.
2. **Blog articles**: only the summaries were in the saved pages. Paste the full text per article (`app/blogs/[slug]/page.tsx`, or move posts to MDX or a CMS).
3. **Missing images**: Diaconia and Algoma logos (add to `public/images/unis/`, set `logo` in `lib/site.ts`). The 6 page-2 blog posts reuse existing photos until their own images are added.
4. **Verify once on the live site**: Google Translate, YouTube thumbnails and the contact map (all blocked in the build environment, allowed by the CSP).
5. **Custom domain**: add `besteducationabroad.in` in Vercel → Project → Settings → Domains when ready.
6. `refernce_website_data/` can be deleted once you are happy with the content.

---

## 9. Latest pass: bigger header, copy clean-up, scroll check

**Header**
- Nav links 14 → 16 px, utility bar 13 → 14 px, site name 15 → 18 px, language button 16 px, “Free assessment” 14 → 15 px. The header bar is 64 → 72 px tall.
- Nothing wraps: the site name is hidden between 1024 and 1279 px, where only the logo shows. The page tops (home hero and inner pages) were moved to match the taller header.

**Copy and visual clean-up** (removed what read as generated filler)
- Removed the “(scroll)” text button from the hero.
- Removed the invented line on the expert panel (“Part of the Best Education Abroad team, a diverse group…”). The panel now shows only the name, role and contact buttons.
- Assistant subtitle “AI · voice ready · replies in seconds” changed to “Ask by typing or by voice”.
- Replaced the sparkle “AI” icons with plain ones: a chat bubble on the assistant button and a question mark on “Other / not sure”.
- The assistant button is now a compact round button that shows “Ask BEA” on hover or keyboard focus. It no longer covers the hero text in the bottom-left corner.
- Wording taken from the original site, such as the hero headline and the footer text, was left unchanged.

**Bugs found and fixed**
| Bug | Where | Fix |
| --- | --- | --- |
| Page scrolled sideways on small phones (365 px of content on a 320 px screen) | Home, “What we do” cards | Grid columns can now shrink |
| Page scrolled sideways at 390 px | Destinations, the long “Book a Consultation…” button | Long button labels wrap again; only the header button keeps one line |
| “Accommodation Assistance” cut off | Destinations service tiles, 390 px | Long words break inside the tile |
| Back button could land short of the saved spot if the page was still loading images | All pages | Restore retries for up to 2 s until the saved position is reached |
| Two nav items wrapped onto two lines at 1440 px after the size increase | Header | Labels kept on one line, spacing adjusted |

**Scroll behaviour verified** (real wheel input with smooth scrolling on, 1366×850 and 390×844)
- Every page scrolls to the very bottom with no stuck areas, including the sticky destination flags and the home Finland panel.
- Back returns to the exact position (2850 → 2850). Forward and new pages start at the top. Links with `#section` scroll to the section, which stops just below the header.
- While an expert or success-story card is open, or the assistant panel or the language picker, the page behind stays still. When it closes, scrolling works normally again. Scrolling inside the assistant and the picker works.
- The mobile menu opens and closes without leaving the page locked.
- No console errors. The only network errors in testing were for Google Translate and YouTube, which this test machine cannot reach.

## 10. Find Out and university pages

`/find-out` is one search over every BEA university and course. It shows BEA's recommendations first, understands countries, levels, short forms and spelling mistakes, and shows each university by its photo. The earlier tools (shortlist, compare, roadmap, eligibility, budget, scholarships) were removed at the client's request.

Each university has a page with a photo, key facts and its full course list, copied from its official website on 30 December 2026. Students tick courses and ask on WhatsApp or with the contact form. Up-Level has no course list yet: the institute's official page still has to be confirmed.

Photos of Algoma, Diak, Helsinki, Karelia, Lapland, Limerick, Maynooth, Oulu, SeAMK, St. Clair, TIU and Xamk show the campus. The others show the campus city and say so.

Checked in Chromium on a production build: 15 pages at 320 to 1920 px (no sideways scroll, one main heading each, 37 internal links working) and 10 student journeys.

Still open:

- Set `BEA_ADMIN_PASSWORD` and connect Blob storage before staff can use the panel editor.
- Confirm which institute Up-Level is. The site uplevel.it offers 4-month courses in Italian.
- The home banner picture still contains the words "Official university partner".
- Courses, fees and dates change each intake, so recheck them before each one.
