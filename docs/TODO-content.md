# Remaining content, grouped by page

Only replace the placeholders below with information approved by GROUPE ATTIC. Packages remain unpublished, subsidiaries inactive, and all legal pages pending written approval. Their routes are noindex and excluded from the sitemap until their status allows publication.

## Home (`/`)

- No content placeholders remain on the home page.

## Packages (`/offers/package-1` through `/offers/package-6`)

All six records in `content/packages.json` remain unpublished. For each package, provide:

- `name`, `tagline`, `targetClient`, and `description`
- `includes[]` and `deliverables[]`
- `duration`
- `rate.currency`, `rate.unit`, and `rate.note`; set `rate.amount` only to an approved amount
- `colour` and `cta`

Package 4 must use green and needs its approved six-digit hex colour. Do not publish any package until every placeholder is replaced and the rate information is explicitly approved. The build check rejects a published package containing `[PLACEHOLDER]`.

## Subsidiary hub (`/subsidiaries`) and group portal (`/portal`)

- The four subsidiaries and their exact clause 11 environmental commitments are now in `content/subsidiaries.json`.
- Keep `active: false` until each subsidiary is approved for launch. These slot views must not list services or activities.

## Individual subsidiaries

- `/subsidiaries/electronics-communication`
- `/subsidiaries/logistics-delivery`
- `/subsidiaries/cleaning`
- `/subsidiaries/sports-assets`

The four routes are implemented but inactive, noindex, and not linked from public pages or the sitemap. Each uses the exact name and commitment from Appendix B clause 11, the provisional group emblem, the required “Coming soon, details to be confirmed” note, and the diagnostic CTA. Provide a subsidiary-specific emblem if the provisional group emblem is not correct; do not add services or activity descriptions without approved source content.

## Legal hub (`/legal`)

- All six source documents and their clause anchors are populated from the client-provided legal source.
- The hub remains noindex and outside the sitemap while any document is `pending-approval`.
- Every document currently displays `Last updated: [DATE]`. The referenced `config/site.ts` does not exist yet; create/populate it only when the client supplies approved values.

## Legal Notice (`/legal/legal-notice`)

- Replace `[DATE]`, `[SITE_URL]`, `[PUBLISHER_NAME]`, `[RCCM]`, `[NINEA]`, `[REGISTERED_OFFICE_ADDRESS]`, `[E-mail address]`, `[Telephone / WhatsApp]`, `[Name]`, `[Address]`, `[Country]`, and `[Provider name]` with client-approved values.
- Preserve the source wording and clause numbers 1–7 and 10–16. Status: `pending-approval`.

## Intellectual Property (`/legal/intellectual-property`)

- Replace `[DATE]` with the approved date.
- Preserve source wording and clauses 8–9. Status: `pending-approval`.

## Terms of Use (`/legal/terms-of-use`)

- Replace `[DATE]` with the approved date.
- Preserve source wording and clauses 17–25. Status: `pending-approval`.

## Privacy Policy (`/legal/privacy-policy`)

- Replace `[DATE]`, both occurrences of `[E-mail address]`, and `[Hosting provider]` with client-approved values.
- Preserve source wording and clauses 26–33. Status: `pending-approval`.

## Cookie Policy (`/legal/cookie-policy`)

- Replace `[DATE]` with the approved date.
- Preserve source wording and clause 34. Status: `pending-approval`.
- The banner now provides direct accept/refuse controls. Select and configure any audience-measurement provider only with client approval; the current site has no measurement provider configured.

## Environmental and Ecological Policy (`/legal/environmental-policy`)

- Replace `[DATE]` and `[SITE_URL]` with approved values.
- Preserve Appendix B clauses 1–15 exactly. Status: `pending-approval`.
- The About page links to the environmental-policy anchor and shows a source-exact excerpt.

## Contact (`/contact`)

- Supply the verified public email address, telephone number, postal contact details, and any approved messaging channel.
- Connect the form to an approved secure submission destination before enabling real collection. The current form is a non-submitting demonstration.

## Careers (`/careers`) and group portal (`/portal`)

- Provide approved recruitment, application, partnership, and contact procedures before collecting applications or submissions.

## Footer and company information

- Confirm legal name, registration details (RCCM/NINEA), share capital, registered address, publication director, hosting provider, and official contact details.
- Confirm final domain, social accounts, and any production portal URL before publishing them.

## Expertise and programme pages

- Confirm the exact scope, deliverables, responsibilities, and availability of each service and programme with ATTIC before presenting them as firm commitments.
- Have the general management, finance, investment, and OHADA guides reviewed by qualified subject-matter professionals before publication.

## Sectors & OHADA (`/sectors-ohada`) and OHADA Actes (`/ohada/uniform-acts`)

- Provide verified country-specific procedural details before publishing any local procedures.
- Supply and validate source data and licensing for a geographic map before presenting one.
- Recheck official OHADA text links and versions at publication time. The current selector intentionally does not invent national procedures.

## Resources (`/resources` and individual guide pages)

- Record exact source pages and download details for the three illustrative Unsplash photographs; confirm they do not imply ATTIC staff, clients, or projects.
- Review legal and financial guidance with appropriately qualified specialists.

## Site operation

- Configure the production domain, HTTPS hosting, form destination, and privacy/contact procedures before launch.
- Recheck page titles, robots directives, and sitemap membership after changing any `published`, `active`, or legal `status` field.

## Languages

- FR, EN, and ES are active in the header. The selected language is saved in the browser, and the document language, page title, and description follow the selection.
- Authored public-site translations are maintained in `src/locales.ts`. Review every route in all three languages before launch and add entries for any remaining untranslated copy, especially future content records.
- The supplied legal documents remain unchanged in their original English, with all placeholders and clause numbering preserved. Their routes remain `pending-approval` and `noindex`; obtain and approve French and Spanish legal translations before publishing those pages.
- Package records remain unpublished and empty until approved source content is supplied; translate each record when it is prepared for publication.
