# Test report, 29 Dec 2026

Production build, Chromium, fictional people. **Resend and Meta were replaced by local stand-ins** that record each request, so these results show what the site sends and how it reacts. They do not show a real email or WhatsApp message arriving.

| Check | Result |
| --- | --- |
| `npm test` | 50 of 50 pass |
| TypeScript, production build | Pass |
| `npm run lint` | Can't run: Next.js 16 removed `next lint` and the project has no ESLint setup |
| All 10 enquiry types plus a very long, multi-script one, through the real pages | Each sent one email and one WhatsApp image, same reference, byte-identical PNG |
| Submission flow, popup, API and webhook | 29 of 29 pass |

The flow checks cover: empty form, 24-hour picker, time zone names in winter and summer, both channels down (no success text, details kept), one channel down, three rapid submits (one request), nothing opened or stored in the browser, popup staying open while sending, 320 and 390 px widths, foreign origin, wrong image, wrong details, oversized upload, rate limit, signed and forged webhooks. Unit tests add timeouts, throttling, missing credentials, retry limits, template messages and logs without personal details.

`samples/` holds each card with the exact WhatsApp and email text recorded in this run.

## Blocked

| Check | Needs |
| --- | --- |
| Real email received, opened, Reply-To used | `EMAIL_API_KEY`, `EMAIL_FROM` and a verified domain |
| Real WhatsApp image received | A sending number, `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID` |
| Template route | Two templates approved by Meta, a payment method and approval of the cost |
| Safari, Firefox, Edge, real phones | Devices |

No screenshots of received messages exist, because none were sent.
