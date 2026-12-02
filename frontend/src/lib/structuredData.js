import {
  SITE_ORIGIN,
  SITE_NAME,
  SITE_TAGLINE,
  DEFAULT_SHARE_IMAGE,
  BUSINESS,
  PAGES,
  absoluteUrl,
} from "../content/site.js";
import { GROUPS } from "../content/services.js";

/**
 * Schema.org graphs for the public site.
 *
 * RELATIVE IMPORTS ONLY, on purpose: scripts/seo-pages.mjs loads this module
 * through plain Node at build time to write the same graph into each route's
 * static HTML, and Node does not know the `@/` alias.
 *
 * Ground rule for everything in this file: every value is a fact that is
 * already stated somewhere a visitor can read it — the footer's address, phone
 * and email, the services catalogue on /services, the page titles. Nothing
 * here is inferred, rounded up, or filled in with a plausible-sounding guess.
 *
 * That is why several properties Google will happily consume are absent:
 *
 *   foundingDate,         no public source on the site
 *   numberOfEmployees
 *   openingHours          no published hours
 *   sameAs                no social profiles are linked anywhere on the site,
 *                         and sameAs is an identity claim — a guessed handle
 *                         is a claim about someone else's account. Add the
 *                         real profile URLs here the day they are published;
 *                         for AI search it is one of the strongest entity
 *                         signals there is.
 *   aggregateRating,      there are no published reviews. Marking up ratings
 *   review                that do not exist is the single fastest way to earn
 *                         a manual action, quite apart from being false
 */

/** Stable @id anchors, so the nodes can reference each other by identity. */
const ORG_ID = `${SITE_ORIGIN}/#organization`;
const SITE_ID = `${SITE_ORIGIN}/#website`;

/**
 * Organization, not LocalBusiness.
 *
 * The address, phone and email are real and published in the footer, so they
 * are included. But LocalBusiness is a claim about a place of business a
 * customer visits, with opening hours and a Maps-facing intent. BITS sells
 * engineering delivered across time zones and publishes no hours, so
 * Organization is both the honest type and the one that feeds the knowledge
 * panel. ProfessionalService becomes right the day stated hours exist.
 */
export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: BUSINESS.fullName,
  legalName: BUSINESS.fullName,
  url: `${SITE_ORIGIN}/`,
  slogan: SITE_TAGLINE,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_ORIGIN}/images/favicon-bits.png`,
    width: 512,
    height: 512,
  },
  image: DEFAULT_SHARE_IMAGE,
  description:
    "BITS (Business IT Services) is a technology company that builds websites, custom web software, AI automation, AI voice calling agents, AI chatbots and digital growth systems for businesses operating across time zones.",
  telephone: BUSINESS.phoneE164,
  email: BUSINESS.email,
  address: { "@type": "PostalAddress", ...BUSINESS.address },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.email,
    availableLanguage: ["en"],
    url: `${SITE_ORIGIN}/contact`,
  },
  /**
   * The entity's subject matter, in the site's own words.
   *
   * This is the property that does the most work for AI search: it states, in
   * one machine-readable place, the set of things this company is about,
   * rather than leaving a model to infer it from prose spread over seven
   * routes. Every entry is a service with its own section on /services.
   */
  knowsAbout: [
    "Web development",
    "Website creation",
    "Responsive web design",
    "Website maintenance",
    "Search engine optimisation",
    "Website dashboards",
    "Custom web software",
    "E-commerce development",
    "CRM systems",
    "Booking systems",
    "SaaS platforms",
    "AI integration",
    "AI automation",
    "AI voice calling agents",
    "Voice agent dashboards",
    "AI chatbots",
    "Social media management",
    "Meta Ads",
    "Content creation",
    "Digital growth",
  ],
};

/**
 * No `potentialAction`/SearchAction here on purpose: the sitelinks search box
 * it powers requires a real on-site search endpoint, and this site has none.
 */
export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE_ID,
  url: `${SITE_ORIGIN}/`,
  name: SITE_NAME,
  alternateName: BUSINESS.fullName,
  publisher: { "@id": ORG_ID },
  inLanguage: "en-US",
};

/** A WebPage node bound to the site and organisation by reference. */
export function webPage({ path, name, description, breadcrumb, type = "WebPage" }) {
  const url = absoluteUrl(path);

  const node = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-US",
    primaryImageOfPage: { "@type": "ImageObject", url: DEFAULT_SHARE_IMAGE },
  };

  if (breadcrumb) node.breadcrumb = { "@id": `${url}#breadcrumb` };

  return node;
}

/**
 * BreadcrumbList for a one-level-deep page. The site's hierarchy really is
 * this flat — Home, then six siblings — and saying so plainly is the useful
 * thing; an invented intermediate tier would describe a structure no link on
 * the site follows.
 */
export function breadcrumbList({ path, name }) {
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
      { "@type": "ListItem", position: 2, name, item: url },
    ],
  };
}

/**
 * The services catalogue as an OfferCatalog, derived from the same GROUPS
 * array that renders /services, so the markup and the visible page cannot
 * drift apart. No `price`: nothing on this site publishes one.
 */
export function serviceCatalog(groups) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${SITE_ORIGIN}/services#catalog`,
    name: "BITS services",
    url: `${SITE_ORIGIN}/services`,
    provider: { "@id": ORG_ID },
    itemListElement: groups.map((group, i) => ({
      "@type": "OfferCatalog",
      position: i + 1,
      name: group.name,
      description: group.lead,
      itemListElement: group.entries.map((entry, j) => ({
        "@type": "Offer",
        position: j + 1,
        itemOffered: {
          "@type": "Service",
          name: entry.name,
          description: entry.body,
          serviceType: entry.name,
          provider: { "@id": ORG_ID },
          ...(entry.items ? { category: entry.items.join(", ") } : {}),
        },
      })),
    })),
  };
}

/**
 * The two nodes every public page carries. Repeating the organisation on each
 * route is deliberate: a crawler that lands directly on /contact should still
 * learn who publishes it, and the @id keeps the repetitions one entity.
 */
export const siteGraph = [organization, website];

/**
 * The complete graph for a route — the one function both the page (at run
 * time) and scripts/seo-pages.mjs (at build time) call, so the JSON-LD a
 * crawler reads in the static HTML is the JSON-LD the rendered page carries.
 */
export function pageGraph(path) {
  const page = PAGES[path];
  const graph = [
    ...siteGraph,
    webPage({
      path,
      name: page.title,
      description: page.description,
      breadcrumb: path !== "/",
      type: page.pageType,
    }),
  ];

  // The home page *is* the root; a single-item breadcrumb describes nothing.
  if (path !== "/") graph.push(breadcrumbList({ path, name: page.label }));
  if (path === "/services") graph.push(serviceCatalog(GROUPS));

  return graph;
}
