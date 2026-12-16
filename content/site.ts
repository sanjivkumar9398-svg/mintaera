/**
 * ─────────────────────────────────────────────────────────────
 *  MINTAERA CONSULTING — MAIN WEBSITE TEXT
 * ─────────────────────────────────────────────────────────────
 *  Edit anything here and the site updates.
 *  Solution (service) pages live in content/services.ts.
 */
import { solutions } from "./services";

export const site = {
  name: "Mintaera Consulting LLP",
  tagline: "Business Growth. Sales Strategy. Revenue Acceleration.",
  email: "hello@mintaera.com",
  phone: "+91 8306278224",
  address: "115/116 Ajmer Road, Parshvanth Colony, Jaipur, RJ 302019, India",
  addressShort: "115/116 Ajmer Road, Parshvanth Colony, Jaipur, RJ 302019, India",
  legalName: "Mintaera Consulting LLP",
  contactUrl: "/contact",
  // Contact form → Google Sheet (same Apps Script the previous site used)
  sheetUrl:
    "https://script.google.com/macros/s/AKfycbygCN8KHzinoBDT50kbsUcdnhKuhZiSHFHil7CLCHkvPvcXZroi2953FCLWp5TqQBvA4w/exec",
  socials: {
    linkedin: "https://www.linkedin.com/company/mintaeraconsulting/",
    x: "https://x.com/",
    instagram: "https://www.instagram.com/mintaera__",
  },
};

// Services mega menu (header): one tab per solution, items link to its page.
const solutionIcons = [
  ["search", "megaphone", "calendar", "workflow", "handshake"],
  ["compass", "rocket", "chart", "target", "settings"],
  ["graduation", "book", "mic", "shield", "gauge"],
  ["database", "bot", "route", "dashboard", "trending"],
];
export const megaServices = solutions.map((s, gi) => ({
  group: s.name,
  slug: s.id,
  blurb: s.short,
  items: s.includes.map((t, i) => ({ title: t, desc: s.inside[i], icon: solutionIcons[gi][i] })),
}));

export type Industry = {
  title: string;
  slug: string;
  desc: string;
  icon: string;
  img: string;
  intro: string;
  challenges: string[];
  fit: { id: string; why: string }[];
};

export const industryList: Industry[] = [
  {
    title: "Information Technology & Software", slug: "information-technology-and-software", icon: "monitor", img: "/img/n0.webp",
    desc: "Pipeline and partnerships for IT services and product firms.",
    intro: "IT services and software companies sell to busy, technical buyers who are approached every day. Winning them takes precise targeting, credible outreach and a sales process that does not depend on a single founder.",
    challenges: ["Pipeline depends on referrals and a few large accounts", "Long, multi-stakeholder deals that stall after the proposal", "Technical teams pulled into selling with no shared playbook"],
    fit: [
      { id: "dealflow-360", why: "Target the right accounts and keep a steady flow of qualified meetings." },
      { id: "salesforge", why: "Give delivery-minded teams a pitch and playbook built for business buyers." },
      { id: "revpulse", why: "Track long deals by stage and owner so nothing slips." },
    ],
  },
  {
    title: "SaaS & Technology Startups", slug: "saas-and-technology-startups", icon: "rocket", img: "/img/n1.webp",
    desc: "Go-to-market, outbound and early revenue for new products.",
    intro: "Early-stage and growing SaaS companies need to prove repeatable revenue fast. That means knowing exactly who to sell to, building a go-to-market motion and turning founder-led sales into a process a team can run.",
    challenges: ["Unclear ideal customer and positioning", "Founder-led sales that does not scale", "Trial and demo interest that does not convert"],
    fit: [
      { id: "revenue-nexus", why: "Define your ideal customer, positioning and go-to-market plan." },
      { id: "dealflow-360", why: "Run outbound and book demos with real decision makers." },
      { id: "revpulse", why: "Set up a CRM and forecasting that investors and teams trust." },
    ],
  },
  {
    title: "Manufacturing & Industrial", slug: "manufacturing-and-industrial", icon: "factory", img: "/img/n2.webp",
    desc: "Distributor, dealer and B2B buyer acquisition.",
    intro: "Manufacturers often rely on long-standing relationships and a handful of distributors. New markets, new buyers and digital-first procurement call for a more structured way to find and win business.",
    challenges: ["Growth limited to existing distributors and relationships", "Little visibility into enquiries and follow-up", "Sales teams without a consistent approach to new buyers"],
    fit: [
      { id: "dealflow-360", why: "Find and approach new dealers, distributors and B2B buyers." },
      { id: "revenue-nexus", why: "Plan entry into new regions, segments or product lines." },
      { id: "revpulse", why: "Bring enquiries, quotes and follow-ups into one system." },
    ],
  },
  {
    title: "Healthcare & Wellness", slug: "healthcare-and-wellness", icon: "heart", img: "/img/n3.webp",
    desc: "Structured outreach to clinics, providers and partners.",
    intro: "Healthcare and wellness businesses sell to clinics, providers, institutions and partners who value trust and clarity. Growth comes from well-targeted outreach, a clear value story and reliable follow-up.",
    challenges: ["Hard to reach the right decision makers in institutions", "Long evaluation cycles with many stakeholders", "Partnership leads that go cold without follow-up"],
    fit: [
      { id: "dealflow-360", why: "Research and reach the right clinics, providers and partners." },
      { id: "salesforge", why: "Sharpen a pitch that speaks to outcomes and trust." },
      { id: "revpulse", why: "Keep every partnership conversation tracked and moving." },
    ],
  },
  {
    title: "Real Estate", slug: "real-estate", icon: "building", img: "/img/n4.webp",
    desc: "Lead follow-up, sales process and CRM discipline.",
    intro: "Real estate businesses generate plenty of enquiries, but revenue depends on how quickly and consistently each one is followed up. A clear sales process and CRM discipline make the difference.",
    challenges: ["Enquiries that are not followed up fast enough", "Inconsistent site-visit and closing process", "No single view of leads across channels and agents"],
    fit: [
      { id: "revpulse", why: "Capture every enquiry in one CRM with automated follow-ups." },
      { id: "salesforge", why: "Train teams on a consistent visit-to-close process." },
      { id: "revenue-nexus", why: "Focus marketing and sales on the buyers most likely to convert." },
    ],
  },
  {
    title: "Professional Services", slug: "professional-services", icon: "briefcase", img: "/img/n5.webp",
    desc: "Steady client pipelines for firms that sell expertise.",
    intro: "Consultancies, agencies of expertise and advisory firms usually grow through reputation and referrals. A steady pipeline needs proactive business development that still feels personal.",
    challenges: ["New business relies almost entirely on referrals", "Partners have little time for prospecting", "Proposals sent without a structured follow-up"],
    fit: [
      { id: "dealflow-360", why: "Build a consistent rhythm of outreach and qualified meetings." },
      { id: "revenue-nexus", why: "Clarify which clients and services to grow first." },
      { id: "salesforge", why: "Turn partner know-how into a repeatable way to win work." },
    ],
  },
  {
    title: "Logistics & Supply Chain", slug: "logistics-and-supply-chain", icon: "truck", img: "/img/n6.webp",
    desc: "Account targeting and long-cycle deal management.",
    intro: "Logistics and supply-chain companies win large accounts through long, relationship-driven cycles. Precise account targeting and disciplined deal management keep those cycles moving.",
    challenges: ["Large accounts with long, complex buying cycles", "Opportunities spread across regions and teams", "Limited visibility into deal stage and forecast"],
    fit: [
      { id: "dealflow-360", why: "Target and open conversations with the right accounts." },
      { id: "revpulse", why: "Track every opportunity by stage, owner and next step." },
      { id: "revenue-nexus", why: "Prioritise lanes, regions and segments with the most potential." },
    ],
  },
  {
    title: "Marketing & Creative Agencies", slug: "marketing-and-creative-agencies", icon: "sparkles", img: "/img/n7.webp",
    desc: "Predictable new-business flow beyond referrals.",
    intro: "Agencies are great at growing their clients and often too busy to grow themselves. Predictable new business needs its own process, owner and rhythm, not just bursts between projects.",
    challenges: ["Feast-and-famine new business", "Pitches that sound like every other agency", "No owner for prospecting between client projects"],
    fit: [
      { id: "dealflow-360", why: "Keep outreach running even when the team is busy delivering." },
      { id: "salesforge", why: "Sharpen positioning and pitches so you stand out." },
      { id: "revenue-nexus", why: "Choose the niches and services to lead with." },
    ],
  },
];
export const findIndustry = (slug: string) => industryList.find((i) => i.slug === slug);
export const megaIndustries = industryList;

export const hero = {
  badge: "Business Growth. Sales Strategy. Revenue Acceleration.",
  line1: "Your business has potential. Let’s turn it into",
  line2: "revenue.",
  body:
    "At Mintaera, we help businesses build stronger sales strategies, acquire the right customers, optimize revenue operations, and create scalable growth opportunities.",
  primaryCta: "Let’s Talk Growth",
  secondaryCta: "Explore Our Solutions",
};

export const stats = [
  { value: "500+", label: "Qualified meetings booked" },
  { value: "$5M+", label: "Pipeline generated for clients" },
  { value: "15+", label: "Clients served" },
  { value: "< 1 hr", label: "Average first response to new leads" },
]

export const clients: { name: string; logo?: string }[] = [
  { name: "ZiT Car Rentals" },
  { name: "Mitsogo" },
  { name: "Springworks" },
  { name: "BlackBuck" },
  { name: "Supreme Industries" },
]

// "Challenges we solve" (home). slug = the solution that fixes it.
export const challenges = {
  eyebrow: "Challenges we solve",
  title: "Recognise",
  titleAccent: "any of these?",
  side: "Most growth problems show up in a handful of familiar ways. Each one has a structured fix.",
  items: [
    { title: "Leads aren’t turning into customers", slug: "dealflow-360" },
    { title: "Revenue growth has stalled", slug: "revenue-nexus" },
    { title: "Sales results vary across the team", slug: "salesforge" },
    { title: "No clear view of the pipeline", slug: "revpulse" },
    { title: "We’re not sure who to target", slug: "dealflow-360" },
    { title: "Our sales process depends on individuals", slug: "revenue-nexus" },
  ],
};

export const servicesIntro = {
  eyebrow: "Our solutions",
  title: "Solutions designed to",
  titleAccent: "move business forward.",
  body: "From strategic direction to end-to-end sales support, we help businesses strengthen every stage of their revenue journey.",
};

// "The market has changed" section
export const evolution = {
  eyebrow: "Still struggling to build a predictable pipeline?",
  title: "The market has changed.",
  titleAccent: "Your approach needs to change too.",
  stages: ["Traditional", "Digital-first", "AI-powered", "Agentic AI"],
  paragraphs: [
    "From traditional business models to digital-first strategies, from conventional sales to AI-powered execution, and now from AI tools to Agentic AI. The way businesses grow is evolving every second.",
    "At Mintaera, we help founders and businesses adapt, compete, and grow smarter. With experience across North America, Europe, the Middle East, APAC, and other global markets, we bring together creativity, strategy, and execution to solve real business challenges.",
  ],
  regions: ["North America", "Europe", "Middle East", "APAC", "Other global markets"],
  helpTitle: "We help businesses",
  help: [
    "Generate stronger pipelines",
    "Rethink sales strategies",
    "Train and empower sales teams",
    "Optimize costs",
    "Improve conversions",
    "Leverage AI and intelligent agents to scale sales efforts",
  ],
  quote:
    "We don’t believe in outdated playbooks or strategies that look good only on paper. We focus on practical execution, measurable business impact, and delivering real ROI.",
  quoteBy: "Mintaera, Your Partner in Growth & Transformation.",
};

export const testimonials: { quote: string; name: string; role: string; tag: string }[] = [
  {
    quote:
      "Mintaera brought a more focused approach to our business development efforts. They took the time to understand our target market and helped us identify better opportunities. Communication was smooth, and the overall experience was very professional.",
    name: "Anupam Gupta",
    role: "Co-Founder, Technology Company",
    tag: "Business Development",
  },
  {
    quote:
      "What I appreciated most about working with Mintaera was their practical approach. They understood our business requirements, offered useful insights, and helped us bring more structure to our sales strategy. It felt like working with a team that genuinely understood our goals.",
    name: "Jonathon Looney",
    role: "CEO, SaaS Company",
    tag: "Sales Strategy",
  },
  {
    quote:
      "The team at Mintaera was easy to work with and understood what we were looking to achieve. Their structured approach to communication, follow-ups, and business development made the collaboration smooth and productive.",
    name: "Joey Carter",
    role: "VP of Sales, AI Company",
    tag: "Pipeline & Follow-up",
  },
];

export const process = {
  eyebrow: "Our approach",
  title: "How we",
  titleAccent: "work with you.",
  steps: [
    { title: "Discover", body: "Understand the business, challenges, and opportunities." },
    { title: "Strategize", body: "Develop a tailored growth and sales roadmap." },
    { title: "Implement", body: "Put the right strategies, processes, and systems into action." },
    { title: "Optimize", body: "Measure performance and continuously improve." },
    { title: "Scale", body: "Build repeatable processes for sustainable growth." },
  ],
};

export const engagement = {
  eyebrow: "Ways to work together",
  title: "Engagements that fit",
  titleAccent: "how you operate.",
  side: "Illustrative models. We shape the scope with you during discovery.",
  items: [
    { title: "Focused project", body: "A defined piece of work with a clear scope, such as a sales strategy, a go-to-market plan or a CRM setup." },
    { title: "Ongoing advisory", body: "Regular strategic guidance as you execute, with reviews of pipeline, performance and priorities." },
    { title: "Embedded support", body: "Hands-on help alongside your team, from outreach and pipeline management to coaching and reporting." },
  ],
};

export const why = {
  eyebrow: "Why Mintaera?",
  title: "More than advice.",
  titleAccent: "A strategic partner in growth.",
  body: "We combine strategic thinking, business development expertise, sales methodologies, and technology-driven solutions to help organizations move forward with clarity and confidence.",
  items: [
    { title: "Business-First Thinking", body: "Solutions aligned with actual business objectives." },
    { title: "Structured Methodologies", body: "Clear frameworks, measurable actions, and defined outcomes." },
    { title: "Data-Informed Decisions", body: "Better visibility into sales performance and opportunities." },
    { title: "Growth-Focused Partnerships", body: "Long-term thinking beyond individual transactions." },
  ],
};

export const industriesIntro = {
  eyebrow: "Industries we serve",
  title: "Built for any industry",
  titleAccent: "that sells.",
  body: "Mintaera is industry-agnostic. Finding, winning and keeping customers works the same way wherever you operate.",
};

export const faqs = [
  { q: "Do I need all four solutions?", a: "No. Each solution stands on its own, and many businesses start with one and add others as their needs change." },
  { q: "Which industries do you work with?", a: "Mintaera is industry-agnostic. We work wherever a business needs to find, win and keep customers." },
  { q: "How does an engagement begin?", a: "With a conversation. We discover your business, challenges and goals, then shape a roadmap that fits." },
  { q: "Can you work with our existing CRM and tools?", a: "Yes. REVPULSE™ can improve what you already use or help you implement a new system." },
];

export const contact = {
  eyebrow: "Let’s talk",
  title: "Ready to rethink",
  titleAccent: "your growth?",
  body: "Let’s identify what’s holding your business back and build a smarter path toward sustainable revenue growth.",
  steps: [
    { t: "You send a message", d: "Tell us where growth feels stuck." },
    { t: "We start a conversation", d: "We listen, ask questions and learn your business." },
    { t: "You get an honest view", d: "If we can help, we’ll outline how. If not, we’ll say so." },
  ],
};

export const footer = {
  blurb: "Mintaera Consulting LLP. Business Growth. Sales Strategy. Revenue Acceleration.",
  ctaTitle: "Start with a conversation, not a contract.",
};
