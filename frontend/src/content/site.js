/**
 * Site identity and per-route head copy — the single source for both halves
 * of the SEO setup:
 *
 *   - at RUN time, the pages pass PAGES[path] to usePageMeta, which writes the
 *     head after React mounts (what Googlebot sees after its render pass);
 *   - at BUILD time, scripts/seo-pages.mjs writes one static HTML file per
 *     route with the same head already in it (what every crawler that does
 *     not run JavaScript sees: GPTBot, OAI-SearchBot, Claude-SearchBot,
 *     PerplexityBot, Bingbot's first pass, and every social card scraper).
 *
 * Plain JavaScript with no imports and no `@/` alias, on purpose: the build
 * script loads this file straight through Node, where the alias does not exist.
 *
 * Every fact below is published on the site itself (footer, contact page,
 * services). Nothing here is inferred or rounded up.
 */

/** Canonical production origin: https, no www, no trailing slash. */
export const SITE_ORIGIN = "https://bitsnj.com";
export const SITE_NAME = "BITS";
export const SITE_FULL_NAME = "BITS — Business IT Services";
export const SITE_TAGLINE = "Build. Automate. Scale. Without Borders.";

/** Share card used when a route does not name its own. 1200x630. */
export const DEFAULT_SHARE_IMAGE = `${SITE_ORIGIN}/images/og-bits.png`;

/** Contact facts exactly as the footer prints them. */
export const BUSINESS = {
  name: "BITS",
  fullName: "Business IT Services",
  email: "info@bitsnj.com",
  phoneDisplay: "609-233-3488",
  phoneE164: "+1-609-233-3488",
  address: {
    streetAddress: "319 Upas Ave S",
    addressLocality: "Galloway",
    addressRegion: "NJ",
    postalCode: "08205",
    addressCountry: "US",
  },
};

/**
 * Per-route head copy. Titles are unique and lead with what the page is
 * about; descriptions say what a searcher will find, in the site's own words.
 *
 * `label` is the breadcrumb / navigation name. `indexable: false` keeps a
 * route out of the sitemap and llms.txt and marks it noindex.
 */
export const PAGES = {
  "/": {
    label: "Home",
    title: "BITS (Business IT Services) — Websites, AI & Growth Systems",
    description:
      "BITS (Business IT Services) builds websites, custom web software, AI voice agents, chatbots and digital growth systems for businesses across time zones. Based in New Jersey.",
  },
  "/about": {
    label: "About",
    title: "About BITS — Technology, Design, AI and Growth in One Team",
    description:
      "BITS (Business IT Services) works across four disciplines businesses are usually forced to buy separately — technology, design, AI and growth — and decides them together.",
  },
  "/services": {
    label: "Services",
    title: "Services — Web Development, AI Automation & Meta Ads | BITS",
    description:
      "Website creation, custom web solutions, SEO, AI automation, AI voice calling agents, chatbots, social media management, Meta Ads and content creation from BITS.",
  },
  "/why-us": {
    label: "Why Us",
    title: "Why Us — Custom, AI-First Engineering Without Invented Proof | BITS",
    description:
      "Custom engineering, AI-first development, interface quality, performance, scalability and long-term support — stated plainly, without invented proof.",
  },
  "/contact": {
    label: "Contact",
    title: "Contact BITS — Start a Project or Book a Call",
    description:
      "Tell BITS what you're trying to build — three fields and a reply from the people who would actually build it — or book a call. info@bitsnj.com · 609-233-3488.",
    pageType: "ContactPage",
  },
  "/capabilities": {
    label: "Capabilities",
    title: "Capabilities — Human Intent, Machine Precision | BITS",
    description:
      "Human intent and machine precision, meeting at a point. A scroll-controlled study of what BITS builds and the engineering under the surface.",
  },
  "/lab": {
    label: "Lab",
    title: "Lab — The Web, AI and Automation Behind the Interface | BITS",
    description:
      "A scroll-controlled sequence from BITS: a closed system opens, the core lights, and the web, AI and automation running behind the interface become the point.",
  },
};

/** Routes that belong in the sitemap, llms.txt and the static build. */
export const INDEXABLE_PATHS = Object.keys(PAGES).filter((p) => PAGES[p].indexable !== false);

/** Absolute URL for a path, in canonical form. */
export const absoluteUrl = (path) => (path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`);
