# Add Florence Deuel as an Arizona-only provider

## Scope
Add Florence after Rebecca and Angela using the exact supplied biography, credentials, focus areas, and portrait. Preserve the existing providers, insurance, prices, booking flow, and unrelated content. Do not publish or deploy.

## Changes
1. Import the attached JPEG unchanged through Lovable’s durable project asset flow, saving `src/assets/florence-deuel.jpeg.asset.json`. Use the supplied alt text exactly. Fit the portrait into the existing photo frames without stretching or cropping her face; do not generate a replacement or retouch it.
2. Add a full Florence section to `/about`, after Angela and before the values section. Match the existing “Meet Your Provider” label, heading, paragraph spacing, photo frame, Areas of Focus chips, and Credentials & Background bullets. Include all four supplied paragraphs and all five credential lines verbatim, with no invented details or age-group section. Add a Book Appointment button using the existing shared scheduler URL.
3. Append Florence to the shared provider-card list with her photo, name, PMHNP-BC, the supplied Arizona-only short description, and the four supplied focus areas. Keep Rebecca and Angela’s cards unchanged. Her Book Appointment link goes directly to the scheduler, and Read Bio links to `/about#florence`.
4. Keep the existing card format and ordering. The shared cards currently appear on the homepage and condition-detail pages, so both will include Florence. Make only the minimal provider-list introduction/footer adjustments needed to avoid implying every provider is licensed in Iowa. On condition pages, use a neutral provider introduction rather than implying Florence treats specific conditions not supplied by you. Leave all clinical page content unchanged.
5. Search provider names in metadata and `public/llms.txt` again before editing. Neither currently lists individual providers, so no metadata or llms changes are planned; if a named-provider listing is found, append Florence with Arizona-only scope without changing existing entries. Do not change sitemap or introduce a new page.

## Technical details
- Use `SCHEDULING_URL` from `src/lib/booking.ts`; do not change its value or introduce a form or dialog.
- Extend the existing card data only as needed for Florence’s identifier and short description; preserve existing providers’ data and photo handling.
- Planned app changes: the new portrait pointer, `src/pages/About.tsx`, `src/components/ProviderCards.tsx`, and the provider-list introduction in `src/pages/ConditionPage.tsx`.
- Keep the request tracked in `roadmap.md` during implementation. Commit only this request’s changes; never publish.

## Verification
- Run existing tests and check the latest build result; resolve errors before reporting completion.
- Check `/about` at desktop and mobile widths: Florence appears after Angela, all supplied text is present, the portrait loads with nonzero natural width, proportions are preserved, and her face remains visible.
- Check the homepage and condition-detail provider lists at desktop and mobile widths: all three providers appear in order, existing cards are preserved, Florence is explicitly Arizona-only, and there is no horizontal overflow.
- Check Florence’s Read Bio destination and exercise her booking link to confirm it opens the existing OptiMantra scheduler directly without submitting any form.
- Search the final site sources for Florence and report all appearances, every changed file, test/build results, and any blocked browser check. Confirm no Florence copy says she serves Iowa and nothing was published.
