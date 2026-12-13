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
