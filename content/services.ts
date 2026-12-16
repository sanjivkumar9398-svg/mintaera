/**
 * SOLUTION PAGES — one entry per solution (URL: /services/<id>).
 * All text taken from the previous mintaera.com site.
 */

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

type QA = { q: string; a: string };
type Metric = { value: string; label: string };
export type Solution = {
  id: string;
  name: string;
  cat: string;
  short: string;
  desc: string;
  explore: string;
  includes: string[];
  inside: string[];
  hook: string;
  sub: string;
  stats: string[];
  thoughts: string[];
  without: string[];
  withIt: string[];
  how: { t: string; d: string }[];
  outcomes: string[];
  metrics: Metric[];
  fitYes: string[];
  fitNo: string[];
  testimonial: number;
  faqs: QA[];
};

/** Published research quoted on solution pages. */
export const research: Record<string, { n: string; t: string; s: string }> = {
  g17: { n: "17%", t: "of a B2B buyer’s purchase journey is spent meeting suppliers. Split between three vendors, that is only about 5% each.", s: "Gartner, B2B buying journey research" },
  g77: { n: "77%", t: "of B2B buyers describe their latest purchase as complex or difficult.", s: "Gartner, B2B buying research" },
  sf3: { n: "1 in 3", t: "working hours is roughly all that sales reps say they spend actually selling. The rest goes to admin, data entry and research.", s: "Salesforce, State of Sales research" },
  sf67: { n: "2 in 3", t: "sales professionals worldwide say selling is harder now than it used to be.", s: "Salesforce, State of Sales research" },
  h7: { n: "7×", t: "more likely to qualify a lead when a company responds within an hour instead of an hour later. Waiting a day or more makes it over 60× less likely.", s: "Harvard Business Review, “The Short Life of Online Sales Leads”" },
  h37: { n: "37%", t: "of companies replied to a web enquiry within an hour. Around 1 in 4 took more than a day, and 23% never replied at all.", s: "Harvard Business Review, “The Short Life of Online Sales Leads”" },
};

export const solutions: Solution[] = [
  {
    id: "dealflow-360",
    name: "DEALFLOW 360™",
    cat: "Complete Sales & Business Development",
    short: "End-to-end sales support, from prospect identification to customer acquisition.",
    desc: "End-to-end sales support, from identifying potential customers to building pipelines and supporting deal closures.",
    explore: "Explore DealFlow 360",
    includes: ["Prospect Research & Targeting", "Lead Generation & Outreach", "Appointment Setting", "Sales Pipeline Management", "Deal Progression & Closing Support"],
    inside: [
      "Know exactly who to pursue, and why they fit, before a single message is sent.",
      "Consistent, personalised outreach across email, calls and social, so the pipeline never goes quiet.",
      "Conversations booked with real decision makers, not just anyone who replies.",
      "Every opportunity tracked by stage, owner and next step, so nothing slips.",
      "Follow-up, proposals and momentum from first meeting to signed deal.",
    ],
    hook: "Busy all week. Thin pipeline by Friday.",
    sub: "A product that works, good people, and still no steady flow of qualified conversations? DEALFLOW 360™ finds the right buyers, starts the conversations and carries deals to the finish line.",
    stats: ["g17", "h7", "h37"],
    thoughts: [
      "We’re great once we’re in the room. Getting in the room is the hard part.",
      "Our outreach gets ignored, or answered too late.",
      "Our pipeline depends on referrals and a good month.",
      "Nobody owns prospecting. It happens when there’s time.",
      "Deals go quiet right after the proposal.",
    ],
    without: ["The pipeline stays hostage to referrals and luck", "Good leads go cold while everyone is busy", "Your best people keep prospecting instead of selling", "Deals stall with nobody pushing them forward"],
    withIt: ["A defined target list and a steady rhythm of outreach", "Fast, consistent follow-up on every opportunity", "Your team’s time protected for the conversations that matter", "Every deal tracked and moved toward a decision"],
    how: [
      { t: "Define", d: "Agree who you sell to, what you offer and what success looks like." },
      { t: "Build", d: "Research prospects, shape outreach and set up a managed pipeline." },
      { t: "Engage", d: "Run outreach, book appointments and keep follow-up moving." },
      { t: "Close", d: "Support deals through to closure and leave a repeatable process." },
    ],
    outcomes: ["A clearly defined target customer list", "A managed, visible sales pipeline", "More qualified conversations in your calendar", "Support right through to deal closure"],
    metrics: [
      { value: "100+", label: "target accounts researched and prioritised" },
      { value: "10–15", label: "qualified meetings on the calendar each month" },
      { value: "< 1 hr", label: "first response to every new lead" },
      { value: "3×", label: "pipeline coverage against your target" },
    ],
    fitYes: ["You have an offer that works and want more of the right customers", "You want consistent follow-up, not one-off bursts", "You’d like a partner who works alongside your team"],
    fitNo: ["You want guaranteed deals with no input from your side", "You’re still deciding what you sell or who it’s for", "You only need a one-off contact list"],
    testimonial: 0,
    faqs: [
      { q: "Why does a thin pipeline keep happening?", a: "Because prospecting is the first thing to slip when everyone is busy. It needs an owner and a rhythm." },
      { q: "Do you replace our sales team?", a: "No. DEALFLOW 360™ extends your team by covering prospecting and pipeline work, so your people can focus on conversations and closing." },
      { q: "Can we start with just one stage?", a: "Yes. Many businesses begin with prospect research or outreach and add other stages as needed." },
      { q: "How will we see progress?", a: "Through shared pipeline tracking and regular reviews, agreed at the start." },
    ],
  },
  {
    id: "revenue-nexus",
    name: "REVENUE NEXUS™",
    cat: "Sales & Revenue Growth Consulting",
    short: "Strategic consulting to identify revenue gaps and accelerate business growth.",
    desc: "Strategic consulting to identify revenue gaps, uncover opportunities, and build structured growth strategies.",
    explore: "Explore Revenue Nexus",
    includes: ["Sales Strategy Development", "Go-to-Market Planning", "Revenue Growth Advisory", "Customer Acquisition Strategy", "Sales Process Optimization"],
    inside: [
      "A clear, written plan for who you sell to, what you say and how you win.",
      "A launch path for new markets, offers or segments, so you’re not guessing.",
      "Ongoing senior guidance as results come in and priorities shift.",
      "A repeatable way to find and win the right customers, channel by channel.",
      "Friction removed from every stage, from first touch to close.",
    ],
    hook: "You’re working harder. Revenue isn’t moving.",
    sub: "When growth stalls, the answer is rarely “more effort”. REVENUE NEXUS™ finds where revenue is leaking and builds the plan to fix it.",
    stats: ["g77", "sf67", "g17"],
    thoughts: [
      "We’re busy, but I can’t explain why growth stalled.",
      "We’ve tried tactics: ads, outreach, discounts. Nothing sticks.",
      "Our strategy lives in my head, not on paper.",
      "I’m not sure which customers to go after next.",
      "We’re entering a new market and mostly guessing.",
    ],
    without: ["Effort keeps rising while results stay flat", "Decisions are made on instinct and last month’s mood", "New markets are entered without a plan", "A competitor with a clearer strategy wins your best customers"],
    withIt: ["A clear diagnosis of where revenue is leaking", "A written plan your whole team can follow", "Priorities based on opportunity, not noise", "Confidence about where to invest time and budget"],
    how: [
      { t: "Diagnose", d: "Review your sales, customers and market to find where revenue is being lost." },
      { t: "Identify", d: "Pinpoint the gaps and the opportunities worth pursuing first." },
      { t: "Plan", d: "Build a tailored strategy, go-to-market plan and roadmap." },
      { t: "Guide", d: "Support the rollout and refine the process as results come in." },
    ],
    outcomes: ["A clear view of where revenue is leaking", "A tailored go-to-market plan", "A prioritised growth roadmap", "A documented, optimised sales process"],
    metrics: [
      { value: "Top 5", label: "revenue leaks found, sized and ranked" },
      { value: "3", label: "prioritised growth bets, chosen with data" },
      { value: "90 days", label: "roadmap with clear owners and milestones" },
      { value: "1", label: "written go-to-market plan the whole team follows" },
    ],
    fitYes: ["Growth has slowed and you want to know why", "You’re planning a new market, offer or segment", "You want a plan your team can follow"],
    fitNo: ["You only want a quick fix with no change in approach", "You’re not ready to act on recommendations", "You want a generic template, not a tailored plan"],
    testimonial: 1,
    faqs: [
      { q: "What if we’ve tried strategy work before?", a: "That’s common. Usually the idea was fine and the structure and follow-through were missing. We start by learning what happened last time." },
      { q: "Is this a one-off report?", a: "No. The aim is a working strategy and roadmap, with guidance as you put it into practice." },
      { q: "Do you need our sales data?", a: "It helps. We work with whatever you have and show you what to start tracking." },
      { q: "Can this lead into execution support?", a: "Yes. Many clients continue with DEALFLOW 360™ or SALESFORGE™ once the strategy is set." },
    ],
  },
  {
    id: "salesforge",
    name: "SALESFORGE™",
    cat: "Sales Enablement & Performance",
    short: "Strengthen sales teams through training, coaching, and performance optimization.",
    desc: "Develop stronger sales teams through structured training, coaching, and performance improvement.",
    explore: "Explore SalesForge",
    includes: ["Sales Training & Coaching", "Sales Playbooks & Scripts", "Pitch Development", "Objection Handling", "Sales Performance Assessment"],
    inside: [
      "Practical sessions and ongoing coaching built around your real deals.",
      "Shared playbooks so every rep starts from what already works.",
      "A pitch that speaks to buyer problems, not product features.",
      "Confident, prepared answers to the pushback that stalls deals.",
      "A clear picture of where each rep and the team can improve.",
    ],
    hook: "Same product. Same leads. Very different results.",
    sub: "When one rep closes and everyone else struggles, the difference is learnable. SALESFORGE™ turns it into playbooks, training and coaching your whole team can use.",
    stats: ["sf3", "g17", "sf67"],
    thoughts: [
      "One rep brings in most of our deals.",
      "New hires take months to find their feet.",
      "Every pitch sounds a little different.",
      "Objections stop deals that should have closed.",
      "We train once and it fades within weeks.",
    ],
    without: ["Results depend on one or two star performers", "New hires take longer to become productive", "Deals are lost to objections nobody prepared for", "Training fades because nothing reinforces it"],
    withIt: ["A shared playbook and a consistent pitch", "Faster ramp-up for new team members", "Prepared answers to the objections that stall deals", "Coaching that keeps skills growing"],
    how: [
      { t: "Assess", d: "Evaluate current skills, habits and performance." },
      { t: "Design", d: "Create playbooks, scripts and a training plan around your offer." },
      { t: "Train", d: "Run coaching and practice on real scenarios your team faces." },
      { t: "Reinforce", d: "Track performance and keep improving over time." },
    ],
    outcomes: ["A sales playbook your team can actually use", "Sharper pitches and stronger objection handling", "Clearer visibility of individual and team performance", "A coaching rhythm that keeps skills growing"],
    metrics: [
      { value: "1", label: "shared playbook every rep works from" },
      { value: "10", label: "common objections with prepared answers" },
      { value: "30 days", label: "to a consistent pitch across the team" },
      { value: "Weekly", label: "coaching rhythm that keeps skills growing" },
    ],
    fitYes: ["You want every rep to perform closer to your best", "You’re ready to invest in coaching, not just a workshop", "You want a playbook that fits your business"],
    fitNo: ["You want a one-time seminar with no follow-up", "You’d like training without involving managers", "You don’t have a sales team and don’t plan to build one"],
    testimonial: 2,
    faqs: [
      { q: "Why does training so often fade?", a: "Because a single session isn’t reinforced. Lasting change comes from playbooks, practice and coaching on real deals." },
      { q: "Is it classroom training only?", a: "No. Training is paired with coaching and practice on your real deals and scenarios." },
      { q: "Can it work for a small team?", a: "Yes. The programme is scoped to your team size and goals." },
      { q: "Do you build the playbooks for us?", a: "Yes. We create playbooks, scripts and pitch material with your team so they reflect how you really sell." },
    ],
  },
  {
    id: "revpulse",
    name: "REVPULSE™",
    cat: "Revenue Operations & Automation",
    short: "Build smarter sales operations through CRM, automation, and revenue intelligence.",
    desc: "Build structured and technology-enabled sales operations through CRM, automation, and performance intelligence.",
    explore: "Explore RevPulse",
    includes: ["CRM Implementation & Optimization", "Sales Workflow Automation", "Pipeline Tracking", "Reporting & Dashboards", "Revenue Forecasting"],
    inside: [
      "A CRM set up around how you actually sell, so your team uses it.",
      "Repetitive follow-ups, reminders and handoffs handled automatically.",
      "One live view of every deal, stage and next step.",
      "Dashboards that answer the questions you ask every Monday.",
      "Forecasts grounded in pipeline data, not gut feel.",
    ],
    hook: "Your pipeline lives in spreadsheets, inboxes and people’s heads.",
    sub: "If forecasts feel like guesswork and follow-ups slip through the cracks, REVPULSE™ puts your sales on one clear, automated system.",
    stats: ["sf3", "h37", "h7"],
    thoughts: [
      "I have to ask three people to know what’s in the pipeline.",
      "Our CRM is full of gaps nobody fills in.",
      "Forecasts are a guess with a spreadsheet around it.",
      "Follow-ups slip through the cracks.",
      "My team spends more time logging than selling.",
    ],
    without: ["Forecasts you can’t trust", "Follow-ups lost between inboxes and spreadsheets", "Reps buried in admin instead of selling", "No reliable answer to “what’s in the pipeline?”"],
    withIt: ["One clear, live view of the pipeline", "Automation that handles the repetitive work", "A CRM your team actually keeps up to date", "Forecasts grounded in real data"],
    how: [
      { t: "Map", d: "Document how deals move through your business today." },
      { t: "Configure", d: "Set up or improve your CRM around that process." },
      { t: "Automate", d: "Automate repetitive workflows, reminders and handoffs." },
      { t: "Measure", d: "Build dashboards and forecasts the team trusts." },
    ],
    outcomes: ["One reliable view of your pipeline", "A CRM configured around how you sell", "Fewer manual tasks through automation", "Dashboards and forecasting for better decisions"],
    metrics: [
      { value: "1", label: "live pipeline view for the whole team" },
      { value: "5+ hrs", label: "of weekly admin automated per rep" },
      { value: "100%", label: "of open deals with an owner and next step" },
      { value: "30 days", label: "to a forecast you can trust" },
    ],
    fitYes: ["You want one reliable view of your pipeline", "You’re open to changing how your team works day to day", "You want automation that saves time, not more tools"],
    fitNo: ["You’re looking for software alone, with no process change", "You want reports without fixing the data behind them", "You can’t commit someone to own the system"],
    testimonial: 1,
    faqs: [
      { q: "Our team hates CRMs. Will this be different?", a: "Teams resist systems that add work. We design around your real workflow and automate the data entry, so the system helps instead of nags." },
      { q: "Do we need to change our CRM?", a: "Not necessarily. We can improve the one you have or help you choose and implement a new one." },
      { q: "Will my team adopt it?", a: "We design around your team’s workflow and support adoption, so the system gets used." },
      { q: "Can you build custom reports?", a: "Yes. Reporting and dashboards are part of the engagement and are shaped around the questions you need answered." },
    ],
  },
];

export const findSolution = (id: string) => solutions.find((s) => s.id === id);

/** Individual service pages under each solution: /services/<solution>/<item>. */
export const itemSlug = (t: string) => slugify(t);
export const findItem = (solutionId: string, item: string) => {
  const s = findSolution(solutionId);
  if (!s) return undefined;
  const i = s.includes.findIndex((t) => itemSlug(t) === item);
  return i < 0 ? undefined : { solution: s, index: i, title: s.includes[i], desc: s.inside[i] };
};
