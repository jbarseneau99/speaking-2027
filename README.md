# J. Brant Arseneau · 2027 Global Speaking & Events

A working site for Brant’s nine 2027 events, from Davos (January 18–22) through Abu Dhabi Finance Week (December, dates unconfirmed). The Network tab is a versioned directed graph of people, companies, events, places, and opportunities, with List and 3D Graph views.

The visual language follows the ADFW 2026 trip site: cream paper, Fraunces headings, Outfit body type, and saved notes in the browser.

## Local development

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

The production build is served from `/speaking-2027/`, matching the GitHub Pages project site at `https://jbarseneau99.github.io/speaking-2027/`. After `npm run dev`, open `http://127.0.0.1:5173/speaking-2027/`.

## What stays in this browser

Checklist ticks, outreach status and notes, ledger notes, custom event notes, opportunity notes, and the selected graph version are stored in `localStorage`. Use **Export JSON**, **Import JSON**, and **Reset to defaults** in the top bar, or in the Network tab footer. Exports include the versioned directed graph payload.

## Privacy

Booking references, e-ticket numbers, receipt IDs, phone numbers, and personal email addresses are left out of the source and the built site. Official organizer addresses and public URLs from the research notes may appear.

`npm run build` fails if a blocked identifier is present.
