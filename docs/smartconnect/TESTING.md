# Test report

Production build, Chromium 1243 (headless, Linux), 29 December 2026.

| Check | Result |
| --- | --- |
| Unit tests (`npm test`) | 38 of 38 pass |
| Type check and production build | Pass |
| All 10 enquiry types filled in through the site and downloaded as PNG | Pass |
| Browser checks: validation, prefill, edit, regenerate, share, cancel, share failure, download, links, popup, footer, assistant, keyboard, offline load, image failure and retry | 40 of 40 pass |
| No sideways scrolling at 320, 390, 768 and 1024 px on 5 pages | Pass |
| Long names and emails, 1,000-character message, Hindi, Chinese, Cyrillic, emoji | Nothing clipped |
| `npm run lint` | Can't run: `next lint` was removed in Next.js 16 and the project has no ESLint setup. It failed before this work too |

The sharing menu was simulated: the tests confirm that the PNG is passed to `navigator.share` during the visitor's tap, and that success, cancel and failure are handled.

## Not tested

Android Chrome, iOS Safari, desktop Safari, Edge, Firefox, WhatsApp Web and phones without WhatsApp. No real message was sent. Before launch, share one card to the BEA number from an Android phone and an iPhone, and check that the image arrives.
