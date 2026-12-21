# Google Search Console follow-up

The signed-in Google account showed the Search Console welcome page with **Add a website** on 21 December 2026, so the portfolio domain was not present as a verified property in that account. The site is prepared for crawling, but Search Console verification and indexing have not been claimed.

1. Open [Google Search Console](https://search.google.com/search-console/) with the portfolio owner's Google account. Choose **Add a website → Domain** and enter `ankit-joshi.com.np` without a protocol or `www`.
2. Copy the exact TXT verification value Google provides. In the Vercel DNS zone for `ankit-joshi.com.np`, add that value as a TXT record at the apex (`@`). Keep the existing A, CNAME, CAA, and any other TXT records. Do not replace them.
3. Once public DNS resolves the TXT value, select **Verify** in Search Console. Leave the TXT record in place to retain verification.
4. In **Sitemaps**, submit `https://ankit-joshi.com.np/sitemap.xml` once. The sitemap includes the portfolio homepage and the portrait image.
5. Use **URL Inspection** for `https://ankit-joshi.com.np/`. Check the canonical URL, live page fetch, and indexing eligibility, then request indexing once for the updated homepage.
6. Monitor **Page indexing** and **Performance** after Google has had time to crawl. Inclusion in Google Search or Google Images is not guaranteed.

Google's instructions: [verify ownership](https://support.google.com/webmasters/answer/9008080), [submit a sitemap](https://support.google.com/webmasters/answer/10351509), [inspect a URL](https://support.google.com/webmasters/answer/9012289), and [image sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps).
