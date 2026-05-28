# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Next.js dev server at http://localhost:3000
- `npm run build` — production build
- `npm run start` — run the built app
- `npm run lint` — `next lint` (ESLint with `eslint-config-next`)

There is no test runner configured.

## Architecture

Next.js 14 App Router + React 18 + TypeScript (strict) + Tailwind. Dark-mode-only marketing site rebuilt from pifoundation.in.

**Routing** lives entirely under `src/app/`:
- `/` (`page.tsx`) composes the home sections from `src/components/home/` (Hero, WhyBothMatter, HowItWorks, Tracks, Founder, BiggerPicture, CTA), wrapped by `Navbar` and `Footer`.
- `/now`, `/upcoming` — offering pages built around the shared `OfferingCard` component.
- `/donate` — renders `DonateFlow`, a client-only multi-step UPI donation flow (campaigns → custom → info → pay → done). The "Confirm donation" handler is a stub; real persistence (live site uses Supabase + storage bucket + Google Sheets sync) must be wired in `handleConfirmDonation` inside `src/components/donate/DonateFlow.tsx`. UPI ID and payee name are constants at the top of that file.
- Several nav links (`/viber`, `/betteru*`, `/portal/*`, etc.) intentionally 404 — the rebuild is marketing-only.

**Path alias:** `@/*` → `src/*` (configured in `tsconfig.json`).

**Design system** is the load-bearing piece — components reference Tailwind tokens, not raw colors:
- All colors are HSL CSS variables defined in `src/app/globals.css` and exposed via `tailwind.config.ts` (`primary`, `gold`, `surface`, `card`, `muted`, etc.). The brand accent `#F5C619` lives as `--gold` / `--primary`; use `bg-primary` / `text-primary`, never hard-coded hex.
- Custom utilities in `globals.css`: `text-gradient-gold` (heading gradient), `glow-gold` / `glow-gold-strong` (box shadows), `line-gold` (divider), `bg-card-gradient`. Reuse these instead of redefining gradients inline.
- Fonts are Carter One (display) and M PLUS 1 (body), loaded via `next/font/google` in `src/app/layout.tsx` and exposed as `font-display` / `font-sans`.
- Reveal animations use `framer-motion`'s `whileInView` pattern — match the existing convention when adding sections.

**Assets:** brand source files are under `pifo-brand/`; only the variants copied into `public/logos/` and `public/images/` are served. Remote images from `pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev` are whitelisted in `next.config.mjs`.

## Parity caveats vs the live site

When extending features, note these intentional gaps documented in the README:
- Donations stop at a local "Thank You" — no backend.
- Waitlist forms only toggle local success state (live site posts to Supabase + Google Sheets via edge function).
- The donate page renders a stylised placeholder QR; swap to `qrcode.react` if a real scannable QR is needed (the UPI deep link itself is constructed correctly).
