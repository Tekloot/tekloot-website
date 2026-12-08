# TekLoot website audit — 8 December 2026

## Scope
Reviewed the supplied static website source, all HTML pages, CSS, JavaScript, product data and local image assets. This is a code/content review, not a live-domain crawl, real-device browser test or legal review.

## Improvements implemented
- Consent-gated Google Analytics 4 integration. GA4 remains inactive until a valid Measurement ID is configured and the visitor opts in.
- Accept, reject and manage controls, remembered consent and a footer control to reopen cookie settings.
- `product_view`, `guide_view` and `affiliate_click` tracking support. Affiliate events require explicit `data-affiliate="true"` marking and an actual approved destination.
- New Contact page and configurable contact email. The address is intentionally blank until the site owner supplies a monitored inbox.
- Expanded About page with editorial methodology and transparency language.
- 1080p vs 1440p build comparison section.
- Product cards now include “Best for” and “Check before buying” prompts.
- SEO setup guide, robots.txt and a domain-dependent sitemap template.
- Generic Organization structured data without fabricated domain, address or contact details.
- Improved image loading attributes and converted large local PNGs to WebP where materially smaller.
- Replaced external catalogue image hotlinks with local supplied artwork where available; where no supplied local image exists, the product card uses its image-unavailable fallback.
- Added a product verification checklist and Looker Studio dashboard setup guide.
- Retained previous mobile navigation and Product Hub duplicate-sort fixes.

## Remaining launch blockers

### Must complete before launch
1. **Domain and hosting:** confirm final domain, HTTPS and canonical host (www or non-www). Add canonical tags and replace the sitemap template host only after this is known.
2. **Business identity/contact:** add responsible operator's legal/business name where applicable and a monitored email address. Contact email config is blank by design.
3. **Privacy/legal review:** verify actual hosting logs, cookie/storage behaviour, GA4 settings, affiliate providers and applicable Dutch/EU requirements. The banner is a technical consent gate, not a legal compliance certification.
4. **Affiliate programme approval:** no live Amazon or Megekko affiliate URLs are connected. Add only approved tracking links and update disclosure wording to name programmes actually used.
5. **Product accuracy:** all products are marked for manual review in `PRODUCT-REVIEW-CHECKLIST.csv`. Confirm exact model numbers, component compatibility, source material, image rights, retailer availability and prices.

### High-value next steps
1. Verify Search Console domain ownership through DNS and submit the completed sitemap.
2. Connect GA4 to Looker Studio after real traffic arrives; retailer dashboards remain the source for orders and commissions.
3. Add reliable price/availability feeds only if they can be maintained with timestamps. No live prices, stock, ratings or benchmark FPS figures are claimed.
4. Validate third-party image rights and keep the catalogue on licensed local assets where possible.
5. Run real-device visual, accessibility and Core Web Vitals testing after deployment.
6. Consider an interactive PC build selector only after the core affiliate journey and content have been validated.

## Verification performed in this build
- `node --check` passed for site JavaScript files.
- HTML local references and duplicate IDs checked.
- Product image paths checked; product cards have a fallback for missing imagery.
- Local PNG artwork converted to WebP where materially smaller.

## Not verified / cannot be completed without owner input
- GA4 Measurement ID and live data collection.
- Search Console DNS ownership verification.
- Final canonical domain, canonical tags and production sitemap.
- Approved affiliate URLs and affiliate programme terms.
- Legal business name, contact email and final privacy/legal review.
- Live domain performance, browser/device QA and image licensing.
