# BEA SmartConnect

A visitor fills in a form and presses **Submit Enquiry** once. The site draws a branded PNG card, then emails it and sends it on WhatsApp to BEA with a few lines of contact text. The visitor never leaves the page.

**Status: neither channel has been switched on or tested against the real providers yet.** Until at least one is set up, every submission ends in "We couldn't submit your enquiry right now", because nothing would reach BEA.

## How it works

```text
form ─ validate() ─ buildDocument() ─ renderCard()            in the browser
  └─▶ POST /api/enquiries   checks everything again           on the server
        ├─▶ Resend                 email + PNG attachment
        └─▶ WhatsApp Cloud API     PNG upload, then image message
```

| Where | What |
| --- | --- |
| `lib/smartconnect/types.ts`, `options.ts`, `forms.ts` | Enquiry types, choices, fields |
| `lib/smartconnect/validation.ts` | Checks used by both browser and server |
| `lib/smartconnect/templates.ts`, `card/` | Enquiry to document, document to PNG |
| `lib/smartconnect/message.ts` | WhatsApp caption, email subject and body |
| `lib/smartconnect/time.ts` | 24-hour times, dates, time zone names |
| `lib/smartconnect/submit.ts` | Browser side of a submission |
| `lib/smartconnect/delivery/` | Email and WhatsApp adapters, retries, PNG check |
| `app/api/enquiries/route.ts` | Submission endpoint |
| `app/api/whatsapp/webhook/route.ts` | Delivery updates from Meta |

## Set up email (Resend)

1. Create an account at resend.com and add a domain BEA controls. A subdomain such as `mail.besteducationabroad.in` leaves existing mailboxes alone. Add the DNS records Resend shows.
2. Create an API key that can only send.
3. In Vercel > Project > Settings > Environment Variables set `EMAIL_API_KEY` and `EMAIL_FROM` (for example `Best Education Abroad <enquiries@mail.besteducationabroad.in>`), then redeploy.

Enquiries go to the address in `lib/site.ts` unless `BEA_ENQUIRY_EMAIL` is set.

**Cost:** the free plan covers 100 emails a day and 3,000 a month. Sending pauses at the limit; it does not bill.

## Set up WhatsApp (Meta Cloud API)

The sending number must be a **different number** from the BEA number that receives the enquiries, because a number can't message itself. Use one that isn't active in the WhatsApp app.

1. At developers.facebook.com create a Business app, add WhatsApp and register the sending number.
2. Create a System User with a permanent token that has `whatsapp_business_messaging`.
3. Set `WHATSAPP_ACCESS_TOKEN` and `WHATSAPP_PHONE_NUMBER_ID`.
4. Add the webhook `https://<site>/api/whatsapp/webhook`, subscribe to `messages`, and set `WHATSAPP_WEBHOOK_VERIFY_TOKEN` (any long random text) and `WHATSAPP_APP_SECRET`. Without it nobody finds out when Meta accepts a message and then can't deliver it.
5. Choose one of the two routes below.

### Route A: image with caption (default, no charge within the free tier)

Exactly the requested format. Meta only delivers it **while BEA's receiving number has written to the sending number in the last 24 hours**, so someone at BEA has to send it any message every day. If a day is missed, WhatsApp delivery fails with code 131047 until the next message; email is unaffected. Meta includes 1,000 of these messages per sending number per month. Without a payment method on the account, Meta stops there instead of charging.

### Route B: approved template (paid, always works)

Set `WHATSAPP_TEMPLATE_NAME`. **Every message is charged**: about ₹0.115 plus GST for India, according to several third-party price lists. Confirm it on Meta's own rate card before turning this on. A payment method is needed.

Create two templates in WhatsApp Manager, category Utility, language English, header Image:

`bea_enquiry`

```text
*Reference:* {{1}}
*Name:* {{2}}
*Phone:* {{3}}
*Email:* {{4}}

Full details are in the image.
```

`bea_enquiry_no_email` (same name plus `_no_email`): the same without the email line, for callbacks. The closing sentence is there because Meta rejects templates that end in a variable or have too little fixed text. Meta decides on approval and category.

### Good to know

- WhatsApp crops tall images in the chat. Tapping one opens the full card.
- Meta keeps uploaded images for up to 30 days.

## Delivery status

Every attempt is one log line in Vercel, with the reference and no personal details:

```json
{"event":"enquiry_delivery","reference":"BEA-CBK-29FB6A","channel":"whatsapp","status":"accepted","id":"wamid..."}
```

| Status | Meaning |
| --- | --- |
| `not_configured` | Credentials missing |
| `accepted` | The provider took it. Not proof of arrival |
| `delivered` | Meta confirmed it reached the phone (webhook) |
| `failed` | Refused, with the provider's code |
| `unknown` | No answer; it may have been sent, so it isn't repeated |

Email arrival is shown in the Resend dashboard. Between the click and the first of these, an attempt is pending; that state is held in memory only.

The visitor sees the confirmation once at least one channel has accepted. The other channel carries on in the background, with up to three attempts for temporary failures. If both fail, the form stays filled in and pressing Submit again reuses the same reference and image.

## Limits without a database

- If one channel fails for good after the other worked, the log line is the only record. Nothing resends it later.
- Duplicate protection and the limit of 10 submissions per 10 minutes per visitor are kept in each server instance's memory. Email is protected everywhere by an idempotency key for 24 hours; WhatsApp has no such feature, so a lost connection at the wrong moment could produce the same card twice, with the same reference.
- The server checks the details and that the image is a complete PNG of the right shape. It can't read the picture, so a forged request could carry a different one. Treat the text lines as the checked version.

If this matters later, a small queue or table on a free tier would solve the first two. That would be a new service, so it needs approval first.

## Privacy

Images are never stored by the site or given a public address. They pass through the server to Resend and Meta, which keep their own copies under their own policies. Credentials are read on the server only. The form says that details go to BEA by email and WhatsApp. Footer requests for email updates are separate and still go through WhatsApp by the visitor's own choice.

## Open an enquiry from a button

```tsx
<EnquiryButton enquiry={{ kind: "destination", values: { country: "Finland" }, source: "Finland card" }}>
  Plan Finland
</EnquiryButton>
```

`values` fills in what you already know, and the visitor can change all of it. `EnquiryOverlay` does the same for a whole card. In a click handler, call `openEnquiry(...)`.

## Add a template

1. **`types.ts`**: add the new kind and its fields to `Enquiry`.
2. **`forms.ts`**: add its fields to `forms`, a title to `kindTitles` and, if visitors should be able to pick it, a line in `kindChoices`.
3. **`templates.ts`**: add an entry with an unused three-letter `code`, a `file` name, a `look`, a `subject` and a `build` function that returns sections made of blocks.

TypeScript reports anything you miss, and the tests cover every kind automatically. For a new kind of block, add it to `Block` and to `block()` in `card/blocks.ts`. For a new header style, add to `Look` and to `themes` in `card/render.ts`.

## Sources for provider rules and prices

Read through web search in December 2026; the pages themselves could not be opened from the build environment.

- [WhatsApp pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) and the [October 2026 change](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages)
- [WhatsApp image messages](https://developers.facebook.com/docs/whatsapp/cloud-api/messages/image-messages/), [error codes](https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes/), [template review](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review)
- [India rate, third party](https://amomic.in/blog/whatsapp-business-api-pricing-india)
- [Resend limits](https://www.resend.com/docs/knowledge-base/account-quotas-and-limits.md), [idempotency keys](https://resend.com/docs/dashboard/emails/idempotency-keys)
- [Vercel function limits](https://vercel.com/docs/functions/limitations), [terms](https://vercel.com/legal/terms): the free Hobby plan is for personal or non-commercial use only
