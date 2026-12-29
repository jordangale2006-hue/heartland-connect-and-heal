# Remove Blue Cross Blue Shield from Iowa insurance options

## Scope
Make an Iowa-only insurance update. Iowa will show exactly Medicare, Aetna, Cigna, and Cashpay (self-pay). Preserve Arizona’s complete list, its Blue Cross Blue Shield option, its Medicaid/AHCCCS exclusion, and its notice verbatim. Keep booking actions, provider-network caveats, pricing, appearance, and other content unchanged.

## Confirmed current behavior
- `src/data/insurances.ts` supplies both state lists and still includes Wellmark in Iowa.
- The homepage and `/book` use the same `InsurancesAccepted` section, so changing the Iowa data updates both tile lists.
- The checker already uses state-specific options and clears the selected plan when changing states; no checker logic rewrite is needed.
- Iowa carrier claims also appear in the announcement, homepage introduction and FAQ, Iowa information section, homepage logo strip, and `public/llms.txt`.
- The homepage FAQ supplies its structured data directly from the same answers.
- The Iowa notice under the tiles already contains no Wellmark mention. Leave that notice unchanged.

## Changes
1. In `src/data/insurances.ts`, remove Wellmark from the Iowa array and Iowa notice. Remove its unused import and brand definition. Preserve the Arizona array and brand styling.
2. In `src/components/AnnouncementBar.tsx`, use “Now accepting Iowa patients — Medicare, Aetna, Cigna & self-pay.” Preserve the existing prefix, dismissal, and booking link.
3. In `src/pages/Index.tsx`, remove Wellmark from the Iowa carrier list in the introductory text and FAQ answer. Keep all other sentences and the provider-network caveat. The FAQ structured data will follow automatically.
4. In `src/components/IowaLaunchSection.tsx`, list Medicare, Aetna, and Cigna; retain the separate self-pay paragraph and all other cards and links.
5. In `src/components/InsuranceLogosStrip.tsx`, remove the additional Wellmark tile. Retain the existing Arizona carriers and add a short clarification that Blue Cross Blue Shield is an Arizona-only option, without changing the grid’s styling.
6. In `public/llms.txt`, remove Wellmark only from the Iowa sentence. Leave the Arizona sentence untouched.
7. In `src/test/insurance-wording.test.ts`, update the expected Iowa array to exactly four entries and add focused assertions that BCBS is excluded from Iowa and retained in Arizona. Keep the existing complete Arizona-list assertion.

## Verification
- Run the existing tests and review the fresh project build check; run a type check only if the platform check is unavailable or times out.
- Verify the rendered homepage and `/book` at desktop and mobile widths: exactly four Iowa tiles in order, no removed-tile placeholder or horizontal overflow, unchanged Arizona tiles and notices.
- Verify the announcement, introductory text, Iowa information section, visible FAQ, and FAQ structured data contain the revised Iowa list.
- In the checker, confirm Iowa has no Wellmark/BCBS option; use Other / Not listed to confirm the existing verification path remains available. Confirm Arizona + BlueCross BlueShield produces its contracted-carrier result and provider-network caveat. Switch that selection to Iowa and verify it clears with no positive BCBS result. Check Iowa self-pay and the Arizona Medicaid exclusion. Submit no forms.
- Repeat the whole-project carrier search and report all remaining active BCBS references with their Arizona-only context. Identify historical archived plans and the unused Wellmark asset pointer separately; they are not current insurance claims and will remain untouched.
- Report every changed file, both final Iowa tile lists, checker outcomes, Arizona preservation, and any blocked checks.

## Delivery boundary
Make only the requested source changes and focused test update. Save only intentionally changed files in the implementation commit. Do not alter blog posts, database rows, sitemap, dependencies, or unrelated files. Do not publish, deploy, or run paid marketing. The live custom domain will not change until a later authorized publication.
