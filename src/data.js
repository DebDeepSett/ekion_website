// All page copy lives here. Layout is in App.jsx, drawings in charts.jsx.

export const nav = {
  brand: 'EKION',
  links: [
    { href: '#shift', label: 'Why now' },
    { href: '#tech', label: 'Platform' },
    { href: '#uses', label: 'Use cases' },
    { href: '#industries', label: 'Who we work with' },
    { href: '#about', label: 'About' },
  ],
  cta: 'Talk to us',
}

export const hero = {
  eyebrow: 'Energy audit · Energy design · Energy management',
  title: 'More value from ',
  titleAccent: 'every kilowatt.',
  text: 'Intelligent energy systems that help you understand your needs, invest in the right infrastructure, and optimise every asset.',
  chips: ['Solar', 'Battery storage', 'EV charging', 'Energy management'],
  primary: 'Talk to us',
  secondary: 'See how it works',
}

export const shift = {
  title: 'Energy in India is changing. Is your infrastructure ready?',
  lead: 'Sites built for yesterday’s loads are being asked to do far more, under tighter constraints.',
  cards: [
    { title: 'Electrification', art: 'fleet', text: 'Fleets, heat pumps and processes going electric can multiply site demand in an already constrained grid' },
    { title: 'Price volatility', art: 'tariff', text: 'Tariffs and market rules keep changing. The value is in optimising on-site use.' },
    { title: 'Climate', art: 'thermal', text: 'Hotter summers push up cooling and refrigeration loads, especially in cold chains.' },
  ],
  next: { href: '#answer', label: 'The answer' },
}

export const answer = {
  title: 'Get more from the power you already have.',
  lead: 'The fastest way to cut cost is not more capacity. It is making the capacity you already pay for work harder.',
  benefits: [
    { icon: 'down', title: 'Zero overruns', text: 'Stay within contracted power.' },
    { icon: 'rupee', title: 'A lighter bill', text: 'Every kWh optimised against tariffs and prices.' },
    { icon: 'bolt', title: 'More chargers', text: 'More charging points, often without a grid upgrade.' },
    { icon: 'check', title: 'Verified savings', text: 'Measured monthly against a baseline.' },
  ],
  next: { href: '#tech', label: 'The platform' },
}

export const tech = {
  title: 'Meet TakaOS: the intelligence layer.',
  lead: 'It connects all your energy assets and makes them work as one system. Powered by',
  partner: { name: 'Takaon', href: 'https://takaon.ai' },
  cards: [
    { title: 'Works with any hardware', text: 'Connects equipment from any manufacturer, so you keep what you already have.' },
    { title: 'Smarter charging', text: 'Shares power between vehicles, so one connection serves more chargers.' },
    { title: 'A lower cost per kWh', text: 'Coordinates solar, storage and demand to use every kWh at its best price.' },
  ],
  brandsTitle: 'Hardware agnostic · works with the brands you already install',
  brands: ['SMA', 'Fronius', 'Huawei', 'SolarEdge', 'Sungrow', 'Enphase', 'GoodWe', 'Growatt', 'Solax', 'Deye', 'Kostal', 'Delta', 'Victron', 'BYD', 'Sofar', 'Pylontech', 'Modbus'],
  next: { href: '#features', label: 'The controls' },
}

// icon, title, illustration, description, outcome
export const features = {
  title: 'Each asset is optimised to get you the lowest bill.',
  lead: 'Six control levers, plus an always-on operations layer, in a single EMS.',
  leversTitle: 'Six control levers',
  opsTitle: 'Operations layer · always on',
  levers: [
    { icon: 'down', title: 'Peak shaving', art: 'peak', text: 'The battery and flexible loads absorb peaks, so the site stays within its contracted power.', outcome: 'No penalties, and a contract sized to fit' },
    { icon: 'clock', title: 'Load shifting and arbitrage', art: 'shift', text: 'The battery charges when electricity is cheap and discharges when it is expensive.', outcome: 'Every shifted kWh costs less' },
    { icon: 'sun', title: 'Self-consumption and export', art: 'self', text: 'Surplus solar goes to the battery, chargers or HVAC first. Export can be capped.', outcome: 'Every solar kWh put to work on site' },
    { icon: 'bolt', title: 'Smart charging', art: 'smart', text: 'Each session gets the power it needs to leave on time, without exceeding the site limit.', outcome: 'More chargers, often without a grid upgrade' },
    { icon: 'build', title: 'Building systems', art: 'build', text: 'HVAC and refrigeration get ahead of price peaks with pre-cooling and load shifting. Comfort is unaffected.', outcome: 'Your building becomes a virtual battery' },
    { icon: 'pulse', title: 'Flexibility', art: 'flex', text: 'The site carries out aggregator orders without compromising local optimisation, where markets allow.', outcome: 'Extra revenue, with the aggregator you choose' },
  ],
  ops: [
    { icon: 'alert', title: 'Anomaly detection', art: 'anom', text: 'Comms loss, latency, ageing, ignored setpoints, derating: every deviation is flagged.', outcome: 'Fewer site visits, higher availability' },
    { icon: 'check', title: 'Savings measurement (M&V)', art: 'mv', text: 'Savings are measured against a baseline. Simulated, forecast and actual results are compared every day.', outcome: 'Savings checked monthly' },
  ],
  next: { href: '#uses', label: 'Use cases' },
}

export const useCases = {
  title: 'Three businesses, one EMS.',
  items: [
    {
      tab: 'BESS developers', chart: 'bess', label: 'BESS project development',
      title: 'Deploy your BESS faster and secure its revenue',
      who: 'You develop or operate grid-connected batteries.',
      text: 'TakaOS runs the battery whatever the brand and commits it where it earns most: arbitrage, reserve services and flexibility through the aggregator you choose, where markets allow. The business case is simulated before you invest, then compared with actuals every month.',
      points: ['More revenue per MWh stored', 'Free to switch hardware or aggregator'],
    },
    {
      tab: 'Fleet depots', chart: 'fleet', label: 'Fleet depots',
      title: 'Electrify your fleet without waiting for a grid upgrade',
      who: 'You charge trucks, buses or vans at the depot.',
      text: 'Upgrading a depot connection is slow and expensive. TakaOS spreads charging over time, and when vehicles must charge fast the battery absorbs the peak. Contracted power is not exceeded.',
      points: ['More electric vehicles, less waiting for the grid operator', 'Lower charging cost per kilometre'],
    },
    {
      tab: 'Multi-site portfolios', chart: 'wf', label: 'Multi-site portfolios',
      title: 'Lower your portfolio’s energy bill, site by site',
      who: 'You run a portfolio of stores, warehouses or offices.',
      text: 'Chargers, a solar roof, sometimes a battery: each site has its equipment, rarely run together. TakaOS coordinates them whatever the brand and measures what each site saves.',
      points: ['Fewer overruns, right-sized contracted power', 'More solar used on site', 'Real savings per site, for leadership and compliance'],
    },
  ],
  note: 'Illustrative charts. Revenue streams depend on local market access.',
  next: { href: '#industries', label: 'Who we work with' },
}

export const industries = {
  title: 'Who we work with.',
  lead: 'Whatever the site, the same EMS adapts to its loads, tariffs and assets.',
  items: [
    { pic: 'factory', title: 'Commercial & industrial', text: 'Cut electricity spend and use existing infrastructure better.' },
    { pic: 'truck', title: 'Logistics & fleets', text: 'Electrify without costly grid upgrades.' },
    { pic: 'charger', title: 'Charging point operators', text: 'Serve more vehicles on every site.' },
    { pic: 'snow', title: 'Cold storage, hospitals & housing societies', text: 'Round-the-clock loads, managed hour by hour.' },
  ],
  next: { href: '#about', label: 'Why EKION' },
}

export const about = {
  title: 'Engineering better energy systems.',
  paragraphs: [
    'The energy transition should make businesses more efficient, not more complicated. We combine engineering, software and practical integration.',
    'Local engineering, installation and support from EKION, powered by TAKAON',
  ],
  faqTitle: 'Common questions',
  faq: [
    { q: 'What does EKION do?', a: 'We help businesses cut electricity costs and use their existing power capacity better, from audit to daily optimisation.' },
    { q: 'Can you work with our existing equipment?', a: 'Yes. TakaOS is hardware agnostic and connects equipment from different manufacturers.' },
    { q: 'Can we add chargers without a grid upgrade?', a: 'In many cases, yes. It depends on site capacity and charging needs.' },
    { q: 'Do we need solar or batteries?', a: 'No. Optimisation can start with your existing infrastructure.' },
  ],
}

export const contact = {
  title: 'Your energy infrastructure has more potential than you think.',
  text: 'Tell us about your project and we will help you identify the next steps.',
  button: 'Talk to us',
  sending: 'Sending…',
  thanks: 'Thanks. We will be in touch.',
  error: 'Something went wrong sending your message. Please try again in a moment.',
}

export const footer = {
  text: 'EKION · Intelligent energy. Engineered for performance. · Technology partner:',
  partner: { name: 'Takaon', href: 'https://takaon.ai' },
  year: 2026,
}
