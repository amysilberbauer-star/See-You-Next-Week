# Before people start testing See you next week

## Translations to check with first-language speakers

All isiZulu and isiXhosa text is a draft. Ask a first-language speaker of each
(ideally someone with counselling experience) to check it before testers see it.

Check these first:

- **The Feelings tracker tab name**
  - isiZulu: "Ukulandelela imizwa"
  - isiXhosa: "Ukulandela iimvakalelo"
- **The 10 feelings words** on the Feelings tracker page, e.g. "Ngesabile" / "Ndiyoyika" (scared).
- **Safety wording:** the "not an emergency service" line, the Get help page, the helpline bubble and the Childline note on the Feelings tracker.
- **Sign-up**, including "My parent or guardian knows I am using See you next week."

Where the words live:

- isiZulu: `src/i18n/zu.ts`
- isiXhosa: `src/i18n/xh.ts`
- English (the original): `src/i18n/en.ts`

The easiest way to review: open the site, choose the language in Settings,
and click through every page.

## Also before testing

- [ ] Run `supabase/schema.sql` in Supabase and turn off "Confirm email"
- [ ] Fill in the psychologist, organisation and Information Officer details in `src/data/site.ts`
- [ ] Attorney checks the privacy policy (including the Feelings tracker section)
- [ ] Register the domain (steps below)

## Register the domain: seeyounextweek.co.za

Until this is done, the site lives at see-you-next-week.vercel.app. That works, but a
.co.za address looks more trustworthy to parents and schools.

### 1. Buy the domain (about 10 minutes, roughly R100 a year)

1. Go to a South African domain seller, for example domains.co.za, Afrihost,
   xneelo or HOSTAFRICA. They all sell .co.za domains.
2. Search for `seeyounextweek.co.za` and check it's available.
3. Buy only the domain. You don't need their hosting, website builder or email
   packages, because Vercel already hosts the site.
4. Register it in your organisation's name (your NPC/NPO) if you have one, so the
   organisation owns it, not a person.
5. Turn on **auto-renew**. If it lapses, someone else can take the name.

Optional: since you're an NPO, you could also buy `seeyounextweek.org.za` and point
it to the same site.

### 2. Connect it to Vercel

1. Log in at vercel.com, open the **see-you-next-week** project.
2. Go to **Settings → Domains**.
3. Type `seeyounextweek.co.za` and click **Add**. When asked, also add
   `www.seeyounextweek.co.za` and choose to redirect it to the main address.
4. Vercel will show you DNS records to add. They usually look like this, but
   **copy exactly what Vercel shows you**:

   | Type  | Name | Value                  |
   |-------|------|------------------------|
   | A     | @    | 76.76.21.21            |
   | CNAME | www  | cname.vercel-dns.com   |

### 3. Add the records at your domain seller

1. Log in to the seller where you bought the domain.
2. Find **DNS settings** (sometimes called "DNS management" or "Zone editor").
3. Add the two records from step 2. Delete any old A record for `@` and any
   "parking page" record the seller added.
4. Save.

### 4. Wait and check

- It usually works within an hour, but can take up to 48 hours.
- Vercel's Domains page shows a green tick when it's connected. Vercel sets up the
  padlock (HTTPS) automatically.
- Open https://seeyounextweek.co.za on your phone and laptop to check.

### 5. Afterwards

- In Supabase, go to **Authentication → URL Configuration** and set the
  **Site URL** to `https://seeyounextweek.co.za`.
- The old vercel.app address keeps working, so nothing breaks for testers already
  using it.
