# Direct appointment booking only

## Goal and boundaries
Remove appointment-request choices from the website and send booking actions directly to the existing OptiMantra scheduler. Keep `/book` working. Make preview changes only; do not publish or deploy.

Preserve the general contact form, phone number, crisis/988 content, pricing, insurance copy and state-specific plans, and unrelated page content and styling. Do not modify database tables, stored blog text, submission records, or backend functions.

## Confirmed current booking paths
- `/book` currently shows a callback introduction and request form before an external scheduler link; it does not currently embed the scheduler.
- The shared appointment dialog also renders the request form. Provider cards, the quiz, insurance checker, mobile floating button, and exit popup use that dialog.
- Header, homepage, announcement, footer, service/condition pages, and blog booking links currently point to `/book`.
- Blog content renders stored `/book` links and CTA markers, including labels such as “Request a first visit.” These can be corrected when displayed without editing stored posts.

## Implementation order
1. **Reuse one exact scheduler address.** Put the existing scheduler URL in a shared constant. Keep the separate existing Patient Portal login address unchanged.
2. **Make every booking action direct.** Replace `/book` booking destinations and request-dialog triggers with links to the exact scheduler. Use “Book Appointment,” retaining existing simple “Book” wording where appropriate. Include desktop/mobile header controls, announcement, homepage buttons, provider cards, quiz result, insurance checker booking controls, footer, floating mobile button, About, Services, Iowa section, condition pages, and blog booking links.
3. **Remove request-only UI.** Remove the appointment request form and dialog/context from the active frontend and remove their unused frontend files. Remove the callback-only exit popup rather than leaving a booking/request choice. Keep contact and crisis interfaces untouched. Remove obsolete callback-choice descriptions from `/book` and appointment-request wording in homepage booking metadata; leave historical/legal non-action references and backend records untouched.
4. **Make `/book` scheduler-first.** Replace the introductory/request sections with the scheduler embedded at the top of the main page, using the same URL and existing visual treatments. Place the existing phone fallback and insurance section below it. Include a direct scheduler link as a fallback, without any request form or option picker. Check whether OptiMantra permits embedding; if it blocks embedding, report that limitation and use the same direct scheduler link first, without claiming an embedded scheduler loaded.
5. **Handle remaining request links narrowly.** Normalize blog CTA markers and inline `/book` links to “Book Appointment” and the scheduler at render time; preserve stored articles and non-booking links. Audit verification-labelled links currently pointing to `/book`: preserve insurance statements, and remove any appointment-request behavior rather than retaining a hidden callback path. Do not change the general contact form or its wording.

## Technical details and expected files
- Add a shared scheduler constant under `src/lib`.
- Update `src/App.tsx` to remove the request-dialog wrapper and callback-popup mount.
- Remove request-only frontend files: `QuickAppointmentForm.tsx`, `AppointmentDialogProvider.tsx`, `appointment-dialog-context.ts`, and `ExitIntentDialog.tsx`.
- Update `src/pages/BookAppointment.tsx`, `Index.tsx`, `About.tsx`, `Services.tsx`, `ConditionPage.tsx`, and `BlogPost.tsx`.
- Update `src/components/Header.tsx`, `AnnouncementBar.tsx`, `StickyMobileCTA.tsx`, `ProviderCards.tsx`, `PsychiatryQuiz.tsx`, `InsuranceChecker.tsx`, `IowaLaunchSection.tsx`, `Footer.tsx`, `BlogArticleContent.tsx`, and booking-path references in `CostEstimate.tsx` / `InsuranceLogosStrip.tsx` as needed.
- Update only booking-related metadata/comment wording in `index.html`.
- Add a small regression test for scheduler destinations and legacy blog CTA normalization; update project booking memory, the relevant architecture rule, and the current task list.
- Do not touch backend submission functions or generated database files. Leave the sitemap unchanged, including during build checks.

## Verification
- Search the complete active frontend for appointment/visit request wording, callback booking paths, dialog triggers, and `/book` booking destinations. Classify historical/legal text and backend identifiers separately; confirm there are no remaining appointment-request options.
- Run the available tests and check compilation/build. Avoid the sitemap-writing prebuild step or verify and restore any generated sitemap changes before committing.
- Browser-check desktop at 1280×1800 and a true desktop-header width above 1400px, plus mobile. Click the header booking link (opening the menu first where necessary) and homepage hero link: each booking click must open the exact scheduler without an intermediate request form. Visit `/book` directly and verify scheduler-first presentation, no request fields/options, phone fallback, and unchanged insurance content below.
- Check actual scheduler loading where reachable; distinguish a successfully loaded scheduler from an external access/embedding restriction. Do not submit any patient forms or book appointments.
- Spot-check remaining booking surfaces, published blog CTA rendering, the preserved contact form, and crisis exclusions.

## Completion report
Provide every changed file, the exact scheduler URL, search results confirming no booking-request options, and desktop/mobile click-test results for header, homepage hero, and `/book`. Report any blocked external checks explicitly. Commit only changes for this request and do not publish.

Exact scheduler URL:

```text
https://www.optimantra.com/optimus/om/patientaccess/servicesallV2?pid=QlFYZ050NjhIYUdXVlFiMTdyMEJGQT09&lid=ek9EZkY4WjFZOVhZTWtNa25OcHFTQT09
```
