TEKLOOT WEBSITE — RESTORED DESIGN + ANALYTICS

This package restores the earlier TekLoot visual design from the refined website version. It keeps the analytics and SEO setup as supporting functionality without changing the overall look.

BEFORE LAUNCH
1. Open analytics-config.js and replace G-XXXXXXXXXX with your real GA4 Measurement ID. Analytics remains off until visitors explicitly consent.
2. Replace the placeholder domain in sitemap-template.xml and deploy it as sitemap.xml once your domain is registered.
3. Follow SEO-SETUP.md to configure canonical URLs and Google Search Console.
4. Review PRODUCT-REVIEW-CHECKLIST.csv before publishing product recommendations.
5. Add approved affiliate URLs when available. Affiliate click events can be tracked by adding data-affiliate="true", data-product-id, data-product-name and data-retailer attributes to affiliate links.
6. Review privacy/disclosure details and add your operator/contact information before commercial launch.

HOSTING
This is a static HTML/CSS/JavaScript website. It can be deployed on Cloudflare Pages with no build command; set the output directory to the repository root.

The site has not been published or connected to a live GA4 property.
