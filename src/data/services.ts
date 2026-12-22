import type { Service } from "@/lib/domain/service";

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web development",
    short: "Fast, responsive websites and web apps built to be found and to last.",
    seoTitle: "Web Development: Next.js, React & WordPress Sites",
    seoDescription:
      "Custom websites and web apps built with Next.js, React, Laravel and WordPress. Fast, search-friendly, and looked after once they’re live.",
    lead:
      "From marketing sites to full web applications, we build on modern frameworks so your site loads fast, ranks well and grows with you.",
    body: [
      { title: "Built on modern frameworks", text: "We use React, Next.js and Node.js to build sites that are quick to load and simple to maintain. Performance is part of the build, not a fix afterwards, so pages stay fast as content grows." },
      { title: "Search visibility from the start", text: "Search visibility is designed in from the start: clean structure, sensible URLs, meta and schema markup, and fast load times that search engines reward." },
      { title: "Looked after once it’s live", text: "Once live, we keep things running with backups, security monitoring and performance checks, so you can focus on your business instead of the technical side." },
    ],
    capabilities: [
      "Marketing and corporate websites",
      "Web applications and portals",
      "Content management with WordPress or headless CMS",
      "Performance and Core Web Vitals work",
      "Technical SEO and structured data",
      "Ongoing maintenance and support",
    ],
    stack: ["Next.js", "React", "Node.js", "TypeScript", "Tailwind CSS", "Laravel", "PHP", "WordPress", "PostgreSQL", "MySQL", "Vercel"],
    work: ["davidas-jewelry-replatform", "gretrix-lending-platform"],
  },
  {
    slug: "e-commerce-solutions",
    title: "E-commerce",
    short: "Online stores that are secure, quick and built to convert.",
    seoTitle: "Shopify & WooCommerce E-commerce Development",
    seoDescription:
      "Shopify, WooCommerce and custom online stores that load fast, check out smoothly and grow with your catalogue, with payments, inventory and SEO built in.",
    lead:
      "We build stores on Shopify, BigCommerce and WooCommerce, or from scratch when your catalogue or checkout needs something the platforms can’t do.",
    body: [
      { title: "Storefronts that fit your brand", text: "Your store is the core of your online business. We design storefronts that look right for your brand and make it easy for a visitor to become a customer, on any screen size." },
      { title: "Payments customers can trust", text: "Payments go through trusted providers like Stripe and PayPal, configured to industry standards so customer data stays safe and checkout stays smooth." },
      { title: "Room to grow", text: "As you add products, markets or payment methods, the store keeps up. We build with growth in mind so you’re never rebuilding from zero." },
    ],
    capabilities: [
      "Shopify, BigCommerce and WooCommerce stores",
      "Custom storefronts and headless commerce",
      "Payment gateway integration (Stripe, PayPal, Authorize.net)",
      "Inventory, shipping and ERP connections",
      "Mobile-first checkout",
      "Product SEO and structured data",
    ],
    stack: ["Shopify", "WooCommerce", "BigCommerce", "Magento", "Stripe", "PayPal", "Razorpay", "Mailchimp", "Algolia", "Square"],
    work: ["vshred-shopify-upsells", "drt-motorsports-storefront"],
  },
  {
    slug: "blockchain-development",
    title: "Blockchain",
    short: "Smart contracts, dApps and private chains built with security first.",
    seoTitle: "Blockchain Development: Smart Contracts & dApps",
    seoDescription:
      "Smart contracts, dApps and private chains on Ethereum, Solana and Hyperledger, built security-first with code review and audits before launch.",
    lead:
      "We help businesses use blockchain where it genuinely helps: transparent records, automated agreements and secure, decentralised applications.",
    body: [
      { title: "Strategy before code", text: "It starts with strategy. We work out whether a private, permissioned or public chain fits your goals, then design a roadmap before writing a line of code." },
      { title: "Contracts and apps people can use", text: "We build on Ethereum, Solana, Polkadot and Hyperledger, writing smart contracts in Solidity and decentralised apps that people can actually use." },
      { title: "Security at every step", text: "Security is not an afterthought. Every contract and dApp goes through code review and audit, and we keep monitoring nodes and contracts after launch." },
    ],
    capabilities: [
      "Blockchain consulting and roadmaps",
      "Smart contract development and audits",
      "Decentralised applications (dApps)",
      "Tokenisation and DeFi products",
      "Private and permissioned chains",
      "Integration with existing systems and ERPs",
    ],
    stack: ["Ethereum", "Solidity", "Solana", "Hyperledger", "Web3.js", "Chainlink", "IPFS", "Rust"],
    work: [],
  },
  {
    slug: "custom-software-development",
    title: "Custom software",
    short: "Tailored applications that fit how your business actually works.",
    seoTitle: "Custom Software Development: SaaS, APIs & Tools",
    seoDescription:
      "Internal tools, SaaS platforms and APIs built around how your business really works, integrated with your existing systems. You keep the code.",
    lead:
      "When off-the-shelf tools stop fitting, we design and build software around your real processes, from internal tools to full enterprise platforms.",
    body: [
      { title: "Designed around your team’s work", text: "We start by understanding the work your team does every day, then design software that removes the friction instead of adding a new layer of it." },
      { title: "Connected to what you already run", text: "Applications are built to integrate with what you already run, whether that’s a database, a payment system or an existing ERP, so nothing lives in a silo." },
      { title: "Built to scale, and yours to keep", text: "Scalable architecture means the system handles today’s load and tomorrow’s without a rewrite, and you keep ownership of the code." },
    ],
    capabilities: [
      "Internal tools and dashboards",
      "SaaS products and platforms",
      "APIs and system integrations",
      "Cloud-based applications",
      "Automation of manual processes",
      "Long-term support and iteration",
    ],
    stack: ["Node.js", "TypeScript", "Laravel", "Python", "PostgreSQL", "MongoDB", "Redis", "React", "AWS", "Docker", "Kubernetes"],
    work: ["gretrix-lending-platform", "100x-brokerage-trading-platform"],
  },
  {
    slug: "ai-integration",
    title: "AI integration",
    short: "AI features and automation built into the tools you already use.",
    seoTitle: "AI Integration: Chatbots, Automation & LLM Features",
    seoDescription:
      "AI chatbots, content pipelines and workflow automation built into your website, store or internal tools, with human review where it matters.",
    lead:
      "We add AI where it saves real time: assistants that answer customers, pipelines that turn raw material into finished content, and automation that takes manual work off your team.",
    body: [
      { title: "The task first, then the model", text: "We start with the task, not the model. Most useful AI work is narrow: answering the same customer questions, drafting content from material you already have, or sorting and routing what comes in. We pick the one that pays back first." },
      { title: "Inside the tools you already use", text: "We’ve built an AI concierge for a food and wine marketplace, a WordPress chatbot plugin, and a pipeline that turns install videos into written guides for an off-road parts retailer. Each one sits inside the site or store the business already runs." },
      { title: "Checked before it matters", text: "AI output is checked before it matters. We add review steps, logging and clear fallbacks, so a wrong answer is caught by a person rather than a customer, and you can see what the system did and why." },
    ],
    capabilities: [
      "AI chatbots and assistants for websites and stores",
      "Content pipelines from video, documents and data",
      "Workflow automation with AI steps",
      "Search and recommendations over your own content",
      "Integration with Shopify, WordPress and custom systems",
      "Review steps, logging and cost monitoring",
    ],
    stack: ["Python", "Node.js", "TypeScript", "Shopify", "WordPress", "Zapier", "PostgreSQL"],
    work: ["turnoffroad-ai-automation", "taste-marketplace"],
    image: "/work/turnoffroad-mockup.png",
  },
  {
    slug: "seo-services",
    title: "SEO services",
    short: "SEO services that help the right customers find your business.",
    seoTitle: "SEO Services: Technical, On-Page & Local SEO",
    seoDescription:
      "Technical, on-page and local SEO that helps the right customers find you, from keyword research and site fixes to monthly reporting on enquiries.",
    lead:
      "Build a stronger organic presence with practical technical, on-page and local SEO. We help businesses target relevant searches, improve their website experience and turn organic visits into meaningful enquiries.",
    body: [
      { title: "Research and a clear plan", text: "We begin with keyword research, search-intent analysis and a review of your competitors. This gives us a clear plan for the pages and topics most relevant to your services, audience and business goals." },
      { title: "Technical and on-page work", text: "Our technical and on-page SEO work can address crawlability, site structure, page titles, headings, internal links, structured data and mobile performance. We prioritise improvements that make your pages clearer and easier for people and search engines to use." },
      { title: "Local content and reporting", text: "For businesses serving Mandi, Himachal Pradesh or wider markets, we shape local and location-focused content around the areas you actually serve. Ongoing reporting tracks organic visibility, traffic and enquiries, helping guide the next improvements." },
    ],
    capabilities: [
      "Keyword research, search intent and competitor analysis",
      "Technical SEO audits and implementation",
      "On-page SEO and content optimisation",
      "Content strategy",
      "Local SEO",
      "Organic performance reporting and ongoing optimisation",
    ],
    stack: ["Search Console", "Analytics", "Google Tag Manager", "Ahrefs", "Semrush", "Lighthouse", "Cloudflare", "Schema.org", "Core Web Vitals"],
    work: ["davidas-jewelry-replatform", "daiki-media"],
  },
  {
    slug: "software-integrations-consulting",
    title: "Integrations & consulting",
    short: "Connecting your systems and choosing the right technology.",
    seoTitle: "Software Integration & Technology Consulting",
    seoDescription:
      "Connect your systems, automate manual data entry and choose the right technology, with honest advice and staged rollouts that don’t disrupt your team.",
    lead:
      "We help you pick the right tools, connect them to what you already have and roll them out without disrupting the business.",
    body: [
      { title: "Systems that talk to each other", text: "Most companies run a patchwork of systems that don’t talk to each other. We map the data flows, then build the integrations that turn manual re-entry into automation." },
      { title: "Honest technology advice", text: "When you’re choosing new technology, we give you an honest recommendation based on your team, budget and roadmap, not on what’s fashionable." },
      { title: "Staged, reversible rollouts", text: "Rollouts are staged and reversible. Your team keeps working while the new system comes online alongside the old one." },
    ],
    capabilities: [
      "Technology selection and roadmaps",
      "API and third-party integrations",
      "Data migration",
      "Process automation",
      "Cloud and infrastructure advice",
      "Team training and handover",
    ],
    stack: ["REST", "GraphQL", "Zapier", "AWS", "Stripe", "Salesforce", "HubSpot", "Airtable", "Firebase", "Supabase"],
    work: ["sydney-props-rental-integration", "turnoffroad-ai-automation"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
