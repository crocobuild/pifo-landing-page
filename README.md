# PiFo Landing Page

A faithful Next.js + TypeScript rebuild of [pifoundation.in](https://pifoundation.in) — the public marketing pages of PiFo (Product Innovators Foundation).

## Stack

- **Next.js 14** (App Router) + **React 18**
- **TypeScript** strict mode
- **Tailwind CSS** with the original PiFo design tokens (gold `#F5C619` accent, dark base, Carter One + M PLUS 1 typography from Google Fonts)
- **framer-motion** for the `whileInView` reveal animations on the home sections
- **lucide-react** icons (matching the icon set used by the live site)

## Routes

| Path | Source |
| --- | --- |
| `/` | `src/app/page.tsx` — composes Navbar, Hero, WhyBothMatter, HowItWorks, Tracks, Founder, BiggerPicture, CTA and Footer. |
| `/now` | `src/app/now/page.tsx` — what's live (BetterU book). |
| `/upcoming` | `src/app/upcoming/page.tsx` — upcoming offerings (BetterU community, AIPD book/cohort, Sensibowl book). |
| `/donate` | `src/app/donate/page.tsx` — multi-step donation flow with the original five campaigns + custom amount, UPI QR, and confirmation. |

The `Navbar` also links to `/viber`, `/betteru`, `/betteru/book`, `/betteru/community` for parity with the live nav. Those pages aren't built in this rebuild — Next.js will return a 404 until you scaffold them.

## Project layout

```
src/
├── app/
│   ├── layout.tsx        — fonts (Carter One + M PLUS 1), metadata, theme
│   ├── globals.css       — design tokens, gold gradient, glow utilities
│   ├── page.tsx          — home
│   ├── now/page.tsx
│   ├── upcoming/page.tsx
│   └── donate/page.tsx
├── components/
│   ├── Navbar.tsx        — fixed top, mobile drawer
│   ├── Footer.tsx        — 4-col, copyright, tagline
│   ├── OfferingCard.tsx  — shared by /now and /upcoming
│   ├── home/             — Hero, WhyBothMatter, HowItWorks, Tracks,
│   │                       Founder, BiggerPicture, CTA
│   └── donate/DonateFlow.tsx — client multi-step UPI flow
└── lib/utils.ts
public/
├── logos/                — Pifo wordmark + mark variants from the brand kit
└── images/               — hero background, founder photo, Viber icon (downloaded from the live site)
```

## Brand assets

The original brand pack ships under `pifo-brand/`. The Default / White / Yellow logo variants used in the site are mirrored to `public/logos/` so that Next can serve them.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Notes on parity vs the live site

- **Donations:** the live site posts to Supabase and uploads receipts to a Supabase storage bucket. This rebuild keeps the same UX flow but stops at a local "Thank You" — wire your own backend in `DonateFlow.tsx` (`handleConfirmDonation`).
- **Waitlists:** the live site mirrors waitlist signups to Google Sheets via a Supabase edge function. The waitlist forms here just toggle a success state.
- **QR code:** the live site uses `qrcode.react`. To keep the dependency list lean this rebuild renders a stylised placeholder QR; swap it for `qrcode.react` if you need a real scan target. The UPI deep link is still constructed correctly for the "Open UPI App" button.
- **Pages not built:** `/viber`, `/betteru`, `/betteru/book`, `/betteru/community`, `/brand`, `/community/ask`, `/portal/*`. The home page links to `/viber` and `/betteru` because those are the open tracks today.

## Customising

All colour and typography tokens live in `tailwind.config.ts` and `src/app/globals.css`. The gold accent is exposed as `bg-primary` / `text-primary` and the gradient on headings is the `text-gradient-gold` utility.
