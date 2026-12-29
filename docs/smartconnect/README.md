# Enquiry forms

The visitor fills in a form and picks **Send on WhatsApp** or **Send by email**. That app opens with a short text addressed to BEA, and the visitor presses Send. Nothing is sent or stored by the site, so it needs no keys and costs nothing.

- `lib/smartconnect/options.ts`: the choices in each list. Every list has a "Not sure" option.
- `lib/smartconnect/forms.ts`: which fields each enquiry asks for, titles and subjects.
- `lib/smartconnect/message.ts`: the text and links. Empty fields are left out.
- `lib/site.ts`: BEA's phone number and email address.

To add an enquiry type, add it to `types.ts`, then to `forms`, `kindTitles`, `kindSubjects` and `kindChoices` in `forms.ts`. TypeScript reports anything you miss. Run `npm test`.

To open a form from a button with details filled in:

```tsx
<EnquiryButton enquiry={{ kind: "destination", values: { country: "Finland" } }}>Plan Finland</EnquiryButton>
```
