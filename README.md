# ClearCare Guide

ClearCare Guide is a commission-free directory for senior living, assisted living, memory care, independent living, and continuing care. Families can browse published monthly price ranges, or contact a community for a quote, and reach communities directly.

Verified community inventory lives in `data/verified-listings.csv`.

## Local development

```bash
npm install
npm run dev
```

The app uses Postgres when `DATABASE_URL` is set. Locally it uses PGlite with no extra database setup.

## Optional environment variables

- `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` enable live recurring checkout. Without them, `/for-communities` uses a preview checkout so the upgrade flow can be tested.
- `CLEARCARE_ADMIN_TOKEN` unlocks `/admin`.

## Scripts

- `npm run build` builds the app and applies database migrations when `DATABASE_URL` is present.
- `npm start` serves the production build.
