// Details that must be filled in before launch. Anything in [BRACKETS] is a
// placeholder: search the code for "[" to find them all.

export const SITE = {
  name: 'See you next week',
  organisation: '[ORGANISATION NAME, e.g. a registered NPC]',
  registrationNumber: '[COMPANY / NPO REGISTRATION NUMBER]',
  contactEmail: '[hello@yourdomain.co.za]',

  // POPIA: the Information Officer must be registered with the Information Regulator.
  informationOfficer: {
    name: '[INFORMATION OFFICER NAME]',
    email: '[privacy@yourdomain.co.za]',
    regulatorRegistration: '[INFORMATION REGULATOR REGISTRATION NUMBER]',
  },

  // Clinical sign-off shown in the pop-up, footer and "Our content" page.
  clinicalLead: {
    name: '[NAME SURNAME]',
    title: 'Registered Psychologist',
    council: 'HPCSA',
    registration: '[PS 0000000]',
  },

  /** Name of the paid section, with the line that explains it. */
  supportName: 'More focused support',
  supportLine: 'More videos for big feelings like sadness, worry and grief.',

  priceRand: 25,
  privacyPolicyUpdated: '[DATE]',
};
