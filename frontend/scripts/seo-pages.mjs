/**
 * BUILD-TIME SEO: ONE STATIC HTML FILE PER ROUTE.
 *
 * The site is a client-rendered SPA, so Vite emits one index.html — the same
 * empty shell for every address. Googlebot renders JavaScript and copes; most
 * AI crawlers (GPTBot, OAI-SearchBot, Claude-SearchBot, PerplexityBot) and
 * every link-preview scraper do not, and see one title and an empty
 * <div id="root"> at every URL. After the bundle is written, this plugin emits:
 *
 *   dist/index.html        /             with its own head + readable content
 *   dist/<route>.html      /about, ...   the same, per route (no directories:
 *                                        nginx would 301 /about → /about/)
 *   dist/404.html          noindex shell for addresses that match no route
 *   dist/dashboard.html    noindex, nofollow shell for the admin app
 *   dist/sitemap.xml       every indexable route
 *   dist/robots.txt        crawler rules, AI search crawlers named explicitly
 *   dist/llms.txt          plain-text site summary for LLM tools
 *
 * Head copy comes from src/content/site.js and JSON-LD from pageGraph() in
 * src/lib/structuredData.js — the same calls the pages make at run time — so
 * the static HTML and the rendered page cannot disagree. Body copy comes from
 * src/content/crawlable.js (and src/content/services.js for /services).
 *
 * React replaces the static body on first render; index.html hides it for
 * JavaScript visitors until then. Serving these files needs nginx to try
 * `$uri.html` — see the deployment note in the repository README/handoff.
 */
import fs from "node:fs";
import path from "node:path";
import {
  SITE_ORIGIN,
  SITE_NAME,
  SITE_FULL_NAME,
  SITE_TAGLINE,
  DEFAULT_SHARE_IMAGE,
  BUSINESS,
  PAGES,
  INDEXABLE_PATHS,
  absoluteUrl,
} from "../src/content/site.js";
import { GROUPS } from "../src/content/services.js";
import { CRAWLABLE } from "../src/content/crawlable.js";
import { pageGraph } from "../src/lib/structuredData.js";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const ROBOTS_INDEX = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

/* ── head ──────────────────────────────────────────────────────────────── */

function headTags({ path: p, title, description, noindex, nofollow, graph }) {
  const url = p ? absoluteUrl(p) : null;
  const robots = noindex ? `noindex, ${nofollow ? "nofollow" : "follow"}` : ROBOTS_INDEX;
  const meta = (attr, key, value) => `<meta ${attr}="${key}" content="${esc(value)}" />`;

  const tags = [
    `<title>${esc(title)}</title>`,
    meta("name", "description", description),
    meta("name", "robots", robots),
  ];
  if (url && !noindex) tags.push(`<link rel="canonical" href="${esc(url)}" />`);

  tags.push(
    meta("property", "og:site_name", SITE_NAME),
    meta("property", "og:type", "website"),
    meta("property", "og:locale", "en_US"),
    ...(url ? [meta("property", "og:url", url)] : []),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("property", "og:image", DEFAULT_SHARE_IMAGE),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("property", "og:image:alt", title),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", title),
    meta("name", "twitter:description", description),
    meta("name", "twitter:image", DEFAULT_SHARE_IMAGE),
  );

  /* `data-ts-meta` marks these as owned by usePageMeta, which removes and
     rewrites every managed JSON-LD script on mount and on each navigation —
     without it the first page's graph would outlive a client-side route
     change and describe the wrong page. */
  for (const node of graph || []) {
    tags.push(
      `<script type="application/ld+json" data-ts-meta>${JSON.stringify(node).replace(/</g, "\\u003c")}</script>`,
    );
  }
  return tags.join("\n    ");
}

/* ── body ──────────────────────────────────────────────────────────────── */

const link = (href, label) => `<a href="${esc(href)}">${esc(label)}</a>`;
const list = (items) => (items?.length ? `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : "");
const paras = (ps) => (ps ? (Array.isArray(ps) ? ps : [ps]).map((x) => `<p>${esc(x)}</p>`).join("") : "");

function servicesContent() {
  return {
    h1: "Everything we build.",
    lead: "Three groups of capability that are normally sold by three different companies. Here they're decided together, which is the only way the handoffs stop costing you anything.",
    sections: GROUPS.map((g) => ({
      h2: g.name,
      p: [g.lead],
      sub: g.entries.map((e) => ({ h3: e.name, p: e.body, items: e.items })),
    })),
  };
}

function staticBody(p, content) {
  const nav = INDEXABLE_PATHS.map((x) => `<li>${link(x, PAGES[x].label)}</li>`).join("");
  const a = BUSINESS.address;

  const main = content
    ? [
        `<h1>${esc(content.h1)}</h1>`,
        content.lead ? `<p>${esc(content.lead)}</p>` : "",
        ...content.sections.map(
          (s) =>
            `<section><h2>${esc(s.h2)}</h2>${paras(s.p)}${list(s.items)}${(s.sub || [])
              .map((x) => `<h3>${esc(x.h3)}</h3>${paras(x.p)}${list(x.items)}`)
              .join("")}${s.cta ? `<p>${link(s.cta.href, s.cta.label)}</p>` : ""}</section>`,
        ),
      ].join("\n")
    : "";

  return `<div class="bits-static">
<header><p><a href="/">${esc(SITE_FULL_NAME)}</a></p><nav aria-label="Primary"><ul>${nav}</ul></nav></header>
<main>
${main}
</main>
<footer>
<h2>Contact</h2>
<address><strong>${esc(SITE_FULL_NAME)}</strong><br />${esc(a.streetAddress)}<br />${esc(a.addressLocality)}, ${esc(
    a.addressRegion,
  )} ${esc(a.postalCode)}<br />USA<br />Phone: <a href="tel:${esc(BUSINESS.phoneE164.replace(/-/g, ""))}">${esc(
    BUSINESS.phoneDisplay,
  )}</a><br />Email: <a href="mailto:${esc(BUSINESS.email)}">${esc(BUSINESS.email)}</a></address>
<p>${esc(SITE_TAGLINE)}</p>
</footer>
</div>`;
}

/* ── files ─────────────────────────────────────────────────────────────── */

function render(template, head, body) {
  const start = template.indexOf("<!-- seo:start -->");
  const end = template.indexOf("<!-- seo:end -->");
  if (start < 0 || end < 0) throw new Error("seo-pages: index.html is missing the <!-- seo:start/end --> markers");
  return (
    template.slice(0, start) +
    `<!-- seo:start -->\n    ${head}\n    ` +
    template.slice(end)
  ).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

function sitemap() {
  const urls = INDEXABLE_PATHS.map((p) => `  <url>\n    <loc>${absoluteUrl(p)}</loc>\n  </url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<!-- Generated by scripts/seo-pages.mjs from src/content/site.js. Every public,
     indexable, canonical route; no lastmod (no honest per-page dates exist). -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function robots() {
  return `# ${SITE_ORIGIN}/robots.txt — generated by scripts/seo-pages.mjs
# The public marketing site is fully crawlable, including by AI search and
# assistant crawlers. Only the private admin app and the API are excluded.

User-agent: *
Allow: /
Disallow: /dashboard
Disallow: /api/

# AI search / answer engines — named explicitly so the intent is unambiguous.
# These decide whether BITS can be cited in ChatGPT Search, Claude, Perplexity,
# Bing Copilot and Apple's search surfaces. (Google AI Overviews and AI Mode
# use ordinary Googlebot, covered by the * group above.)
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Bingbot
User-agent: Applebot
Allow: /
Disallow: /dashboard
Disallow: /api/

# Model-training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot,
# Applebot-Extended) fall under the * group and are allowed. To opt out of
# training without affecting search visibility, add for example:
#   User-agent: GPTBot
#   Disallow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
}

function llms() {
  const a = BUSINESS.address;
  const pages = INDEXABLE_PATHS.map((p) => `- [${PAGES[p].label}](${absoluteUrl(p)}): ${PAGES[p].description}`).join("\n");
  const services = GROUPS.map(
    (g) => `### ${g.name}\n${g.lead}\n\n${g.entries.map((e) => `- **${e.name}** — ${e.body}`).join("\n")}`,
  ).join("\n\n");
  return `# ${SITE_FULL_NAME}

> BITS (Business IT Services) is a technology company that builds websites, custom web software, AI automation, AI voice calling agents, AI chatbots and digital growth systems for businesses, teams and markets across time zones. ${SITE_TAGLINE}

## Pages

${pages}

## Services

${services}

## How BITS works

Six stages, run in the open: Discover, Design, Engineer, Test, Launch, Evolve. BITS stays responsible after launch — maintenance, security updates, performance tuning, analytics and long-term support. Clients own their code, accounts and infrastructure (no lock-in).

## Contact

- Company: ${SITE_FULL_NAME}
- Address: ${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}, USA
- Phone: ${BUSINESS.phoneDisplay}
- Email: ${BUSINESS.email}
- Start a project: ${SITE_ORIGIN}/contact
`;
}

export default function seoPages() {
  return {
    name: "bits-seo-pages",
    apply: "build",
    writeBundle(options) {
      const outDir = options.dir;
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      const write = (file, text) => fs.writeFileSync(path.join(outDir, file), text);

      for (const p of INDEXABLE_PATHS) {
        const page = PAGES[p];
        const content = p === "/services" ? servicesContent() : CRAWLABLE[p];
        if (!content) this.warn(`seo-pages: no crawlable content for ${p} — static body has nav and contact only`);
        const head = headTags({ path: p, title: page.title, description: page.description, graph: pageGraph(p) });
        write(p === "/" ? "index.html" : `${p.slice(1)}.html`, render(template, head, staticBody(p, content)));
      }

      write(
        "404.html",
        render(
          template,
          headTags({ title: "404 — Page not found — BITS", description: "That route doesn't resolve.", noindex: true }),
          staticBody(null, { h1: "Page not found.", lead: "That route doesn't resolve.", sections: [] }),
        ),
      );
      write(
        "dashboard.html",
        render(
          template,
          headTags({ title: "Dashboard — BITS", description: "Private admin area.", noindex: true, nofollow: true }),
          "",
        ),
      );

      write("sitemap.xml", sitemap());
      write("robots.txt", robots());
      write("llms.txt", llms());
    },
  };
}
