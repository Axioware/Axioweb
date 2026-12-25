# Axioware technical SEO audit

**25 December 2026 · [axioware.tech](https://axioware.tech/)**

The first priority is to publish the new case studies and resolve the disagreement between the site's redirects and canonical tags. The homepage already serves readable HTML to crawlers, but its mobile load was slow in the lab test.

I compared 52 prerendered routes in the local build with 71 public URL checks, including redirects, assets and deliberately invalid URLs. I also ran Lighthouse 12.8.2 on the live homepage using simulated mobile conditions. This audit covers technical SEO outside keyword research. Google-selected canonicals, Google index coverage and real-user performance remain unverified.

| Priority | Finding | Recommended action |
| --- | --- | --- |
| 1 | The new AlignLife and AGI case-study URLs return 404 in production | Release the detail pages, catalogue links and sitemap together. Redirect the old AlignLife URL once the replacement serves 200. |
| 1 | Canonical tags and sitemap list URLs that redirect | Pick one host and trailing-slash convention. Align redirects, canonicals, links and sitemap entries. |
| 2 | The mobile homepage took 7.9 seconds to render its largest visible element in Lighthouse | Resize large images, serve responsive variants and defer code and assets used later on the page. |
| 2 | Some indexable service pages are missing from the sitemap | Decide which URLs should be found in Search, then generate the sitemap from that list. |
| 3 | Duplicate title suffixes and outdated structured data | Fix the duplicated brand name, fill metadata gaps and simplify the site identity markup. |

## What is already working

- **Core pages ship readable HTML.** The homepage, solution pages and current case-study catalogue deliver page content, headings and metadata in the initial response. Navigation uses real links with `href` values. I found no broken internal page links among the sampled live pages and checked link destinations. [Google's JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) · [Crawlable links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
- **Google can discover the sitemap.** Both the sitemap and robots file respond successfully and the robots file points to the sitemap. All 14 listed destinations ultimately return 200 and allow indexing. Most main pages have distinct meta descriptions. [Live sitemap](https://axioware.tech/sitemap.xml) · [Live robots.txt](https://axioware.tech/robots.txt) · [Google's sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- **Missing pages return the correct status.** The retired pricing page and deliberately invalid paths return HTTP 404 with the branded error page. The apex HTTP homepage redirects to HTTPS. [Google's guidance on HTTP status codes](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes)
- **Case-study detail has substance.** The existing AlignLife page shows actual implementation evidence. The local replacement adds clear outcomes and the new detail pages include visible breadcrumbs. The sampled JSON-LD parsed successfully. Rich-result eligibility is a separate check. [Google's helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Breadcrumb markup](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)

## 1. Release the case studies and consolidate URLs

The local build serves `/case-studies/alignlife` and `/case-studies/agi-driving-academy`, and both appear in the local sitemap. Both currently return HTTP 404 in production. The live catalogue still features AlignLife under `/case-studies/alignlife-chiropractic`. In the next release, publish the pages and their assets, update catalogue and homepage links, and add a permanent redirect from the old AlignLife URL to the new one. The local alias renders the new content with a canonical tag today. Use a server or edge redirect in production so visitors and crawlers go directly to the new page. [Live catalogue](https://axioware.tech/case-studies/) · [Current AlignLife page](https://axioware.tech/case-studies/alignlife-chiropractic/) · [Google's redirect guidance](https://developers.google.com/search/docs/crawling-indexing/301-redirects)

The live `/about` returns a 308 redirect to `/about/`, whose canonical points back to `/about`. The same slash mismatch occurs across the 13 non-root URLs in the live sitemap. `www.axioware.tech` also serves a duplicate homepage with an apex canonical. Keeping the production trailing-slash convention would preserve the URLs that already serve 200. If Axioware keeps slashless URLs instead, change the serving rules so they return 200 directly. Either way, send variants to the preferred apex URL with one permanent redirect, preserve query parameters, and use the final URLs in HTML canonicals, navigation, breadcrumb markup and the sitemap. [Google's guidance on duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

Check equivalent legacy paths such as `/portfolio`, `/custom-ai-workflows` and `/ai-receptionist-for-dental-clinics`. These serve duplicate pages with alternate canonicals. Redirect them to their matching current pages. `/book-consultation` currently returns 404 despite a local client-side alias, so add a permanent redirect to `/book-demo` if the former URL was shared publicly. Keep the 404 for genuinely retired pages. [Google's redirect guidance](https://developers.google.com/search/docs/crawling-indexing/301-redirects)

## 2. Improve mobile load performance

One mobile Lighthouse run reported **60/100 performance**, **7.9 seconds LCP**, **0 layout shift** and **170 ms total blocking time**, with about **4.1 MiB transferred**. The audit flagged the oversized white navigation logo, dashboard screenshots and founder portrait, as well as unused JavaScript. The site's lab SEO score was 100, which does not test the case-study publishing gap, Google index coverage or true mobile performance. [How Google explains PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about)

Start with smaller logo files sized for their display and retina requirements, responsive modern image variants for the dashboard and founder imagery, and lazy loading for media below the fold. Keep the above-the-fold LCP element discoverable in the initial HTML. Reduce JavaScript loaded for other routes and interaction-heavy components while preserving prerendered content. Retest the homepage and representative solution and case-study pages. Use the mobile Core Web Vitals report to assess real-user LCP, INP and CLS when sufficient data is available. Google's good thresholds are LCP at or below 2.5 seconds, INP at or below 200 ms and CLS at or below 0.1 at the 75th percentile. [Google's Core Web Vitals guidance](https://developers.google.com/search/docs/appearance/core-web-vitals)

## 3. Make indexing choices explicit

- **Service pages.** The indexable `/services`, `/services/voice-agents` and `/services/ai-receptionist` already serve 200 but are absent from the live sitemap. Include useful, distinct pages that Axioware still offers and link to them from relevant pages. Generate the sitemap from published, indexable canonical routes and check that every entry serves 200 directly. Use `lastmod` when it reflects a meaningful page update. Google ignores `priority` and `changefreq`. [Google's sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- **Blog.** The local blog index and 16 article pages use `noindex,nofollow`. The live blog index and a sampled article show the same directive. If the blog is intended to attract search traffic, review which articles contain useful original material, then enable indexing and add sitemap entries and contextual links for those pages. [Google's robots meta tag guidance](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) · [Helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- **Dental voice demo.** `/dental-agent` serves 200 with an empty title and no description, canonical or indexing directive. If it is for visitors with a direct link, add `noindex` and keep it crawlable so Google can read the directive. If it is an intentional Search landing page, give it a distinct title, description and self-canonical. [Google's noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

## 4. Clean up page metadata and structured data

- **Titles and headings.** The live homepage and chiropractor page end their HTML titles with `| Axioware | Axioware`. Remove the duplicate suffix at the shared SEO component boundary and give the Contact page's primary heading an H1. Keep the existing distinct descriptions where they accurately summarise the page. [Google's title-link guidance](https://developers.google.com/search/docs/appearance/title-link) · [Snippet guidance](https://developers.google.com/search/docs/appearance/snippet)
- **Business identity.** The static template emits sitewide Organization, WebSite and ProfessionalService markup, and some pages add a second Organization or ProfessionalService node. Consolidate to one consistent business identity with a stable `@id`, preferred URL, logo and verified public profiles. Keep business details aligned with the visible site and retain valid breadcrumbs. [Google's Organization markup guidance](https://developers.google.com/search/docs/appearance/structured-data/organization) · [Structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- **Retired search features.** The global WebSite markup advertises a `SearchAction` for `/search`, which returns 404. Remove the action and retain the homepage WebSite markup for the site name. Google retired the sitelinks search box in 2024 and FAQ rich results in May 2026. Keep useful FAQ copy visible and treat removal of the legacy FAQ schema as low-priority cleanup. [Sitelinks search box retirement](https://developers.google.com/search/blog/2024/10/sitelinks-search-box) · [Google Search documentation updates](https://developers.google.com/search/updates)

## Verify the next release in Google Search Console

1. Confirm access to the `axioware.tech` Domain property. A Google verification TXT record exists in DNS. The HTML verification tag in the source template is inside the block replaced during prerendering and is absent from the served homepage. If the current owner uses HTML-tag verification, preserve the tag during rendering or verify through DNS. [Search Console ownership verification](https://support.google.com/webmasters/answer/9008080)
2. Submit the refreshed sitemap once both case pages return 200 directly at their canonical URLs. Check Page indexing and inspect the homepage, industry pages, both case studies and any newly included service pages. Compare the declared canonical with the Google-selected canonical when Google has crawled the URL. [URL Inspection](https://support.google.com/webmasters/answer/9012289) · [Sitemaps report](https://support.google.com/webmasters/answer/7451001)
3. Review mobile Core Web Vitals after the performance work. Track the affected URL groups and use repeatable lab tests for new pages that lack field data. [Core Web Vitals report](https://support.google.com/webmasters/answer/9205520)

## Release follow-up

Both new case-study pages now return HTTP 200 in production. The next build uses the apex host and the existing trailing-slash convention, generates the sitemap from 26 published canonical routes, and keeps the blog and standalone dental demo out of that sitemap. The blog still needs an editorial decision before indexing. The dental solution page remains indexable.

### Permanent redirects to configure at the edge

Use HTTP 301 and preserve the query string. Match each legacy path with and without its trailing slash on both apex and www. Give these rules priority over the general www redirect. The existing slash redirect can continue to serve current apex page paths. [Cloudflare redirect settings](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/settings/)

| Legacy path | Destination on `https://axioware.tech` |
| --- | --- |
| `/case-studies/alignlife-chiropractic` | `/case-studies/alignlife/` |
| `/portfolio` | `/case-studies/` |
| `/custom-ai-workflows` | `/custom-ai-solutions/` |
| `/ai-receptionist-for-dental-clinics` | `/ai-receptionist-for-dentists/` |
| `/book-consultation` | `/book-demo/` |

For the www rule, match `http.host eq "www.axioware.tech"`, use the dynamic target `concat("https://axioware.tech", http.request.uri.path)` and preserve the query string. Check the www homepage, a nested URL with a query string, and each legacy variant after activation. Requests for retired or unknown pages should still end in HTTP 404. [Cloudflare dashboard instructions](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-dashboard/)

After the new build is deployed, fetch `/sitemap.xml` and spot-check that the listed pages return 200 directly. Submit that sitemap in Search Console and inspect both case-study URLs.
