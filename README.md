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

Bookings are saved to a Google Sheet through a Google Apps Script Web App (see `google-apps-script/Code.gs`). Configure these environment variables in Vercel (or in `.env.local` for local testing):

- `GOOGLE_SCRIPT_URL` — the deployed Apps Script `/exec` URL.
- `GOOGLE_SCRIPT_API_KEY` — the shared secret also stored in the Apps Script project's Script Properties as `API_KEY`.

Never commit API keys or other secrets to Git.

## Booking behaviour

The form collects company details, contact information, a preferred date and one of the listed time slots. The date is validated using the `Africa/Casablanca` timezone. A requested time is not a confirmed booking: the team must verify availability and contact the lead.

The contact API validates the payload on the server, limits request size, validates the contact and booking fields, uses a hidden honeypot field for basic bot filtering, and applies a timeout to the Google Sheets request.

## Deployment

Connect this repository to Vercel and deploy the `main` branch. Add the lead-delivery environment variables before testing the form end-to-end. A successful build does not, by itself, prove that the live Google Sheets integration is configured.
