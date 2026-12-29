# Project architecture rules

- All public pages use the shared SEO component for canonical, Open Graph, Twitter, and sitewide MedicalBusiness metadata so the canonical host and practice facts stay consistent.
- Public indexable routes are maintained in the existing sitemap generator; utility routes such as unsubscribe remain noindex and excluded.

- Booking CTAs use the shared scheduler URL in src/lib/booking.ts directly; /book embeds that same URL without request UI, keeping booking destinations consistent.
