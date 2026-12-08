# SEO and Search Console launch checklist

## Files included
- `robots.txt` allows normal crawling. It intentionally does not advertise a sitemap until the real domain is known.
- `sitemap-template.xml` is a template only. Replace the example host with the final canonical HTTPS host, save it as `sitemap.xml`, and upload it to the site root.

## Before launch
1. Choose one canonical hostname (www or non-www) and redirect the alternate host to it at the host/DNS layer.
2. Confirm HTTPS works and all internal links use the same canonical host.
3. Add canonical `<link rel="canonical">` tags to every HTML page using that host. Do not publish a placeholder canonical URL.
4. Replace the host in the sitemap template and upload it as `sitemap.xml`.
5. Add `Sitemap: https://YOUR-REAL-DOMAIN/sitemap.xml` to `robots.txt`.
6. Add the domain property in Google Search Console and complete its DNS TXT verification exactly as Google instructs.
7. Submit the sitemap and inspect the homepage, guides, top picks and product hub.
8. Check Search Console for indexing issues and mobile usability after Google has crawled the live site.

No domain was supplied for this update, so final canonical URLs and Search Console ownership verification cannot be completed in code alone.
