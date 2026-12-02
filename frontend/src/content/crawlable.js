/**
 * The text of each public page, as plain structure, for the static HTML that
 * scripts/seo-pages.mjs writes at build time.
 *
 * WHY THIS EXISTS. The site renders entirely in the browser. Googlebot runs
 * JavaScript and sees the real page; most AI crawlers (GPTBot, OAI-SearchBot,
 * Claude-SearchBot, PerplexityBot) and every link-preview scraper do not, so
 * without this they receive an empty <div id="root"> at every address. This
 * file is what they read instead.
 *
 * THE RULE: MIRROR THE PAGE, NEVER ADD TO IT. Every heading and sentence here
 * is copy a visitor reads on that route, transcribed from the rendered page.
 * Serving crawlers text the page does not show is cloaking. When a page's
 * copy changes, change it here in the same commit.
 *
 * Visitors with JavaScript never see this markup: React replaces the contents
 * of #root on its first render, and index.html hides it until then (see the
 * `bits-js` class). Visitors without JavaScript get a readable page.
 *
 * /services is not here: its body is generated from src/content/services.js,
 * the same array the page renders.
 *
 * Shape: { h1, lead, sections: [{ h2, p?: [], items?: [], sub?: [{ h3, p?, items? }] }] }
 */
export const CRAWLABLE = {
  "/": {
    h1: "Build. Automate. Scale. Without borders.",
    lead: "BITS engineers websites, AI systems and growth infrastructure for businesses, teams and markets that don't sit in one place.",
    sections: [
      {
        h2: "We build the digital infrastructure businesses actually run on.",
        p: [
          "Websites that carry the work. AI that removes the repetition. Growth systems that keep the pipeline full.",
          "Mission: help businesses use genuinely powerful technology without inheriting unnecessary complexity.",
          "Vision: build digital systems that can operate, adapt and scale across markets and time zones.",
          "Method: design for humans, engineer for scale, automate the repetitive, measure what matters.",
        ],
      },
      {
        h2: "Services",
        sub: [
          {
            h3: "Engineer",
            p: "Websites aren't pages. They're business infrastructure — built to carry traffic, transactions and the people who run them.",
            items: ["Website Development", "E-Commerce", "LMS & Online Classes", "CRM Systems", "Booking Systems", "Admin Dashboards", "SaaS Platforms", "SEO"],
          },
          {
            h3: "Automate",
            p: "Every repeated task is a system waiting to be written. AI that answers, qualifies and follows up — while the team does the work only people can do.",
            items: ["AI Tools Integration", "Custom AI Automation", "AI Voice Calling Agents", "AI Chatbots", "Lead Automation", "Workflow Automation"],
          },
          {
            h3: "Grow",
            p: "Reach is a system too. Planned, produced, measured. Content and campaigns that compound instead of disappearing into the feed.",
            items: ["Social Media Management", "Meta Ads", "Content Creation", "Campaign Strategy", "Audience Development"],
          },
          {
            h3: "Operate",
            p: "Launch is the start of the work, not the end of it. Monitoring, updates and reporting — so the thing we built keeps earning its place.",
            items: ["Website Maintenance", "Security & Updates", "Performance Tuning", "Analytics Dashboards", "Business Reporting", "Long-Term Support"],
          },
        ],
      },
      {
        h2: "Web systems",
        p: [
          "A website is the part of the business that never sleeps. So we treat it as infrastructure — architected, instrumented and maintained, with a dashboard that tells you what it's doing.",
        ],
        sub: [
          { h3: "Website creation", p: "Modern, responsive websites built around how the business actually sells." },
          { h3: "Responsive web design", p: "Composed for desktop, laptop, tablet and phone — not squeezed into them." },
          { h3: "Website maintenance", p: "Security, updates, performance and ongoing technical support after launch." },
          { h3: "SEO", p: "Search-engine optimisation for visibility and durable organic growth." },
          { h3: "Website dashboard", p: "Analytics, users, content, reports and business statistics in one place." },
          {
            h3: "Custom web solutions",
            p: "Systems shaped to the operation rather than the other way around.",
            items: ["E-Commerce", "LMS", "Online Classes", "CRM", "Booking", "SaaS", "Custom Software"],
          },
        ],
      },
      {
        h2: "Systems that answer for you.",
        p: [
          "AI tools integrated into the workflow you already have, plus custom automation for the tasks nobody should still be doing by hand.",
          "Signal in: inbound call, website chat, WhatsApp, form. Agent: qualify, answer, book, escalate. Outcome: transcript, summary, lead record, follow-up.",
        ],
        sub: [
          {
            h3: "AI voice calling agents",
            p: "Agents that hold a real conversation — inbound and outbound — and hand people over the moment a person is what's needed.",
            items: ["Inbound calls", "Outbound calls", "Customer support", "Lead qualification", "Follow-ups", "Appointment booking", "FAQ handling"],
          },
          {
            h3: "AI chatbots",
            p: "One assistant across the website, WhatsApp and messaging platforms — answering at 3am the same way it answers at 3pm.",
            items: ["Website chat", "WhatsApp", "Messaging platforms", "Support", "Lead capture", "Conversation automation", "24/7 engagement"],
          },
        ],
      },
      {
        h2: "Attention, engineered.",
        p: [
          "Building the product is half of it. The other half is making sure the right people keep finding it — deliberately, and on a schedule.",
        ],
        sub: [
          {
            h3: "Social media",
            p: "Strategy, content, scheduling and audience development held to one consistent brand voice — so the feed reads like the company, not like a rota.",
            items: ["Strategy", "Content calendar", "Scheduling", "Audience development", "Brand consistency"],
          },
          { h3: "Meta Ads" },
          { h3: "Content" },
        ],
      },
      {
        h2: "Built without borders.",
        p: [
          "Technology designed for businesses, teams and markets across time zones — with a workflow that doesn't assume everyone shares a working day.",
          "Working hours across India, London, New York, Dubai, Singapore and Sydney. These are working hours, not client locations.",
        ],
      },
      {
        h2: "How the work moves.",
        p: ["Six stages, run in the open. You always know which one we're in and what comes out of it."],
        sub: [
          { h3: "01 Discover", p: "What the business needs to do, who it's for, and what's currently in the way." },
          { h3: "02 Design", p: "Structure, hierarchy and interface — decided before a line of production code exists." },
          { h3: "03 Engineer", p: "Built with performance, accessibility and future change treated as requirements." },
          { h3: "04 Test", p: "Devices, breakpoints, edge cases and real-world conditions before anyone else sees it." },
          { h3: "05 Launch", p: "Deployed, instrumented and handed over with the documentation to run it." },
          { h3: "06 Evolve", p: "Measured, maintained and extended — because launch is a milestone, not a finish line." },
        ],
      },
      {
        h2: "Reasons, not reassurances.",
        sub: [
          { h3: "Custom, not templated", p: "Built for the operation in front of us." },
          { h3: "AI-first engineering", p: "Automation designed in, not bolted on later." },
          { h3: "Interface quality", p: "UI and UX treated as the product, not decoration." },
          { h3: "Performance & scale", p: "Fast under load, and architected to grow." },
          { h3: "Security & SEO aware", p: "Considered from the first commit onward." },
          { h3: "Long-term support", p: "We stay responsible after the launch date." },
        ],
      },
      {
        h2: "Start something that scales.",
        p: ["Tell us the problem in plain language. We'll come back with the system that solves it, what it takes, and how long it runs."],
        cta: { label: "Start a project", href: "/contact" },
      },
    ],
  },

  "/about": {
    h1: "We build the layer underneath.",
    lead: "BITS (Business IT Services) is a technology company working across four disciplines that most businesses are forced to buy separately — engineering, design, AI and growth — and that only work properly when they're decided together.",
    sections: [
      {
        h2: "Four disciplines, one team",
        sub: [
          { h3: "Technology", p: "Engineering that holds up — architecture, performance, security and the unglamorous parts that decide whether a system lasts." },
          { h3: "Design", p: "Interfaces built around how people actually read, decide and act. Hierarchy before decoration, always." },
          { h3: "AI", p: "Automation and agents applied where they remove real work, and deliberately left out where they don't." },
          { h3: "Growth", p: "Content, campaigns and measurement — so what gets built keeps meeting the people it was built for." },
        ],
      },
      {
        h2: "Mission and vision",
        p: [
          "Mission: help businesses use genuinely powerful technology without inheriting unnecessary complexity.",
          "Vision: create digital systems capable of operating, adapting and scaling globally.",
        ],
      },
      {
        h2: "Principles",
        sub: [
          { h3: "Design for humans.", p: "Every interface is used by someone in a hurry, on a bad connection, halfway through something else. That's the default we design for." },
          { h3: "Engineer for scale.", p: "Decisions get made against where the system is going, not only where it is on launch day." },
          { h3: "Automate the repetitive.", p: "If a person does it the same way twice a day, it belongs in software — and their time belongs somewhere harder." },
          { h3: "Build for outcomes.", p: "Features are a means. The measure is whether the business can do something it couldn't do before." },
          { h3: "Think beyond launch.", p: "Shipping is the point at which the real feedback starts. We plan for the second year, not just the first week." },
        ],
      },
    ],
  },

  "/why-us": {
    h1: "No claims we can't back up.",
    lead: "Most agency sites open with numbers nobody can verify. This one doesn't. What follows is what we actually do, how we work, and the things we refuse to do — all of it checkable against the work itself.",
    sections: [
      {
        h2: "The case",
        sub: [
          { h3: "Custom solutions", p: "Nothing here is a theme with the colours changed. The system gets shaped to how the business actually operates — which is usually the reason off-the-shelf stopped working." },
          { h3: "Modern engineering", p: "Current tooling, current standards, and code written to be read by whoever inherits it. No stack chosen because it was familiar five years ago." },
          { h3: "Exceptional UI/UX", p: "Interface quality treated as product quality. Hierarchy, legibility and flow decided deliberately, then tested against people who weren't in the room." },
          { h3: "AI-first development", p: "Automation considered at design time, not retrofitted. That's the difference between AI that removes work and AI that adds a dashboard nobody opens." },
          { h3: "Performance", p: "Measured, budgeted and defended. Fast is a feature that every other feature depends on." },
          { h3: "Scalability", p: "Architected for the traffic and the team you're heading toward, so growth is a configuration change rather than a rebuild." },
          { h3: "Security awareness", p: "Dependencies, access, data handling and update discipline treated as ongoing responsibilities rather than a launch-day checklist." },
          { h3: "SEO awareness", p: "Semantics, structure, performance and crawlability built in from the first commit — not added by a separate team afterwards." },
          { h3: "Responsive communication", p: "You know what stage the work is in, what's blocked, and what's next. Silence is not part of the process." },
          { h3: "Global-ready workflow", p: "Async by default, documented as we go, and built to work across time zones without waiting for one shared working day." },
          { h3: "Long-term support", p: "We stay responsible for what we build. Maintenance, iteration and the second year are part of the conversation from the start." },
        ],
      },
      {
        h2: "And what we won't do.",
        p: ["A list of strengths proves nothing on its own. This is the half you can hold us to."],
        sub: [
          { h3: "No invented metrics", p: "We won't quote numbers we can't show you the source of." },
          { h3: "No borrowed logos", p: "Client marks appear here when there are clients who've agreed to appear here." },
          { h3: "No template resold as custom", p: "If a template genuinely fits, we'll say so — and charge accordingly." },
          { h3: "No lock-in", p: "You own the code, the accounts and the infrastructure. Always." },
          { h3: "No silent handoff", p: "Nothing gets delivered as a zip file and a good-luck message." },
        ],
      },
    ],
  },

  "/contact": {
    h1: "Say the word.",
    lead: "Tell us what you're trying to do — three fields, then a reply from the people who would actually build it.",
    sections: [
      {
        h2: "What are you looking to do?",
        items: ["Build", "Automate", "Scale", "Collaborate", "Something else"],
        p: ["No newsletter. No sales sequence."],
      },
      {
        h2: "Book a call",
        p: ["Choose a convenient time and we'll call you."],
      },
    ],
  },

  "/capabilities": {
    h1: "Capabilities",
    lead: "A human hand and a machine hand reach toward each other across an empty frame and meet at a single point.",
    sections: [
      {
        h2: "Function isn't enough.",
        p: ["The same shoe, twice: an untextured grey model, and the finished object. Moving the pointer across the frame refines it."],
      },
      {
        h2: "Beauty is only the surface.",
        p: ["An aircraft, scrubbed by scrolling: it separates into its components, the camera passes through the engine core, and it reassembles."],
      },
      {
        h2: "Every surface has an engine.",
        p: ["Intent is the hard part. Precision is the rest of it. What you have just scrolled through is the same argument we make in code: the finish is not the work, it is what the work makes possible."],
        cta: { label: "Start a project", href: "/contact" },
      },
    ],
  },

  "/lab": {
    h1: "The interface is the thin part.",
    lead: "Everything a visitor touches is a surface. What decides, repeats and keeps working when nobody is watching sits behind it — and that is the part that determines whether the surface was worth building.",
    sections: [
      {
        h2: "A closed system. One line of light. Then it opens.",
        items: ["Web Systems — the surface", "AI Systems — the judgement", "Automation — the moving parts", "Digital Growth — the compound"],
        p: ["BITS builds both halves, in that order. The site is what you see of it."],
      },
      {
        h2: "What runs is the product.",
        p: ["Websites, AI systems, automation and growth are not four services bolted together. They are one machine with four faces, and the only question worth asking is which one you happen to be standing in front of."],
        cta: { label: "Open a project", href: "/contact" },
      },
    ],
  },
};
