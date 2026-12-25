# ACQUISITION SYSTEM

An independent B2B acquisition and diagnostic-booking website for Moroccan businesses. Built with Next.js 15, React 19 and TypeScript.

## Local development

Use Node.js 22 or later.

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

The GitHub Actions workflow runs all three checks on pushes and pull requests targeting `main`.

## Lead delivery configuration

Configure these environment variables in Vercel (or in `.env.local` for local testing):

- `RESEND_API_KEY` — required Resend API key.
- `LEADS_EMAIL` — destination inbox for enquiries. Defaults to `digilakagency@gmail.com` until a dedicated ACQUISITION SYSTEM inbox is configured.
- `RESEND_FROM` — a sender identity verified in your Resend account. Configure this for production email delivery, for example `ACQUISITION SYSTEM <contact@yourdomain.ma>`.

Never commit API keys or other secrets to Git.

## Booking behaviour

The form collects company details, contact information, a preferred date and one of the listed time slots. The date is validated using the `Africa/Casablanca` timezone. A requested time is not a confirmed booking: the team must verify availability and contact the lead.

The contact API validates the payload on the server, limits request size, validates the contact and booking fields, uses a hidden honeypot field for basic bot filtering, and applies a timeout to the email-provider request.

## Deployment

Connect this repository to Vercel and deploy the `main` branch. Add the lead-delivery environment variables before testing the form end-to-end. A successful build does not, by itself, prove that the live email integration is configured.
