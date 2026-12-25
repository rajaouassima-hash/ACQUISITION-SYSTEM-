# DIGILAK — Acquisition System

Booking-first website for DIGILAK. Built with Next.js, React and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

## Configure lead delivery

Add these environment variables in Vercel or `.env.local`:

- `RESEND_API_KEY` — Resend API key
- `LEADS_EMAIL` — destination email (defaults to `digilakagency@gmail.com`)
- `RESEND_FROM` — verified sender, e.g. `DIGILAK <contact@yourdomain.ma>`

The booking form collects a preferred date/time. The requested slot is not automatically reserved; DIGILAK must confirm it with the lead.
