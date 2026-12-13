# See you next week (working name)

Free wellbeing videos and activities for South African children, Grade 1–7.
Two courses are free; Focused support topics cost R25 a month, paid by a grown-up.

The name lives in one place: `src/data/site.ts` (`name`) and the `<title>` in `index.html`.

## What's built

- **Sign-up with no email:** age first. Under-18s must tick "My parent or guardian knows I am using this app". Then a username (with a "Suggest one" button) and a password.
- **One-time pop-up** after sign-up: all videos are signed off by a registered psychologist. The same line is always visible as a badge on Home and each lesson, in the footer and on the **Our content** page.
- **"Get help now"** button in the header of every page, opening the full helplines page.
- **Helpline bubble** fixed bottom-left on every page: Childline, SADAG crisis line, GBV Command Centre (abuse), 10111 and 112.
- **Focused support:** every topic page shows Childline and SADAG and says clearly that the app is not an emergency service. Sensitive topics add a "watch with a grown-up" line.
- **Privacy policy for parents**, written for POPIA, including the Information Officer and Information Regulator registration (placeholders).
- **Grown-up subscription page:** the parent's email is asked for here only, with two consent tick boxes.
- **Settings:** change age (asks for the guardian tick if needed), log out, delete account (POPIA right to deletion).
- No photo uploads and no free-text messages anywhere.

## Before launch: fill in the placeholders

Search the code for `[`. Most live in `src/data/site.ts`:
organisation name and registration, Information Officer and Information Regulator registration number,
the psychologist's name and HPCSA number, contact emails, the date of the privacy policy,
and hosting details in the privacy policy (`src/pages/Info.tsx`).
Check every phone number in `src/data/helplines.ts`.

## Run it on your computer

```bash
npm install
npm run dev
```

Without Supabase keys it runs in **test mode**: accounts are saved in the browser only, and the subscription
unlocks without payment.

## Connect Supabase (one time)

1. In Supabase: **SQL Editor → New query**, paste all of `supabase/schema.sql`, and **Run**.
2. **Authentication → Sign In / Providers → Email**: turn **off** "Confirm email".
   (Children sign up with a username only. Each username becomes a login address on a domain that never
   receives mail, so a confirmation email could never arrive.)
3. On Vercel the keys are already there if Supabase is linked through the Vercel integration
   (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`). The site reads those names.
   To run against Supabase locally, copy `.env.example` to `.env.local` and fill it in.

Never put the `service_role` key in the website or in any `VITE_` or `NEXT_PUBLIC_` variable.

## Deploy on Vercel

Import the GitHub repository in Vercel. Framework preset: **Vite** (build `npm run build`, output `dist`).
`vercel.json` sends every path to the app so links like `/support` work on refresh.

## Payments (not built yet)

With Supabase connected, "Start for R25 a month" saves the parent's email and consent as a **pending** subscription.
The database only lets the payment provider's server (using the service key) switch it to **active**.
Next step: choose a South African payment provider with recurring billing, and add a webhook that sets
`subscriptions.status = 'active'`. Also add a "Cancel subscription" option for parents.

## Project layout

- `src/data/` – site details, helplines, courses, topics (edit content here)
- `src/lib/` – storage: Supabase, or the browser in test mode
- `src/pages/` – the screens
- `src/components/` – layout, help bubble, notices, icons
- `supabase/schema.sql` – database tables, security rules and account deletion
