# BEA SmartConnect

Turns every enquiry on the site into a branded PNG card and a matching text message, which the visitor sends to BEA themselves. Everything runs in the visitor's browser: no API, database or paid service.

## How it works

```text
form or button ─ openEnquiry() ─▶ EnquirySheet ─ validate() ─▶ buildDocument()
                                                                  ├─▶ renderCard()       PNG card (canvas)
                                                                  ├─▶ whatsappMessage()  wa.me text
                                                                  ├─▶ emailUrl()         mailto
                                                                  └─▶ plainMessage()     "Read as text"
```

All four outputs come from one `EnquiryDocument`, so the image and the text always say the same thing.

| Where | What |
| --- | --- |
| `lib/smartconnect/types.ts` | The enquiry types |
| `lib/smartconnect/options.ts`, `forms.ts` | Choices, and which fields each enquiry asks for |
| `lib/smartconnect/validation.ts` | Format checks and text clean-up |
| `lib/smartconnect/templates.ts` | Template registry: enquiry to document |
| `lib/smartconnect/message.ts`, `whatsapp.ts`, `email.ts` | Text versions and links |
| `lib/smartconnect/context.ts` | Opening the sheet, page names, in-memory draft |
| `lib/smartconnect/card/` | Drawing. Loaded only when a card is made |
| `components/smartconnect/` | Sheet, review and buttons |
| `components/forms/EnquiryForm.tsx` | The form, used on pages, in the sheet and in the popup |

Phone, WhatsApp and email come from `contact` in `lib/site.ts`. The WhatsApp number is taken from `phoneHref`.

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
3. **`templates.ts`**: add an entry with an unused three-letter `code`, a `file` name, a `look` and a `build` function that returns sections made of blocks.

TypeScript reports anything you miss, and the tests cover every kind in the registry automatically. The blocks available are `place`, `programme`, `university`, `person`, `schedule`, `steps`, `highlight`, `rows`, `tags` and `text`. For a new kind of block, add it to `Block`, to `blockFields()` in `message.ts` and to `block()` in `card/blocks.ts`. For a new header style, add to `Look` and to `themes` in `card/render.ts`.

## What WhatsApp allows

- A `wa.me` link can carry text but not an image. The card goes through the device's own sharing menu, where the visitor picks WhatsApp and then BEA.
- A site can't choose the recipient or know whether anything was delivered, so the interface never says "sent".
- Without file sharing, the visitor gets Download PNG, WhatsApp text and instructions to attach the card.

## Privacy

Cards are made on the device and dropped when the sheet closes. Typed details stay in memory until the page is reloaded and are never written to storage, logs or analytics. References are random labels, not registrations. Asking for email updates in the footer is separate from sending an enquiry.

## Tests

```bash
npm test
```

`samples/` holds cards and messages made through the real site with fictional people. `before/` and `after/` show the interface changes.
