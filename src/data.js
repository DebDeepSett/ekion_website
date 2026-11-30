// All site copy lives here. Edit this file to change text without touching layout.

export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Our approach', href: '#proof' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  eyebrow: 'Energy optimisation · All India',
  title: 'More value from every kilowatt.',
  body:
    'Whether you’re running a factory, managing a commercial building, or electrifying a fleet, EKION helps you understand your energy needs, invest in the right infrastructure, and get more from every asset.',
  note: 'Talk to an expert, rather than talk to an engineer',
  primary: { label: 'Book a sizing study', href: '#contact' },
  secondary: { label: 'Book a demo', href: '#contact' },
  stats: [
    { value: '15', unit: 'minutes', text: 'Sizing results, once we have your location, tariff and load curve.' },
    { value: '200', unit: 'simulations', text: 'Simulated for every option: one full year, hour by hour.' },
    { value: 'Any', unit: 'brand', text: 'We work with the equipment you choose. One integration, every vendor' },
  ],
}

export const tariff = {
  title: 'In India, when you use power now matters as much as how much.',
  body:
    'Business electricity in India is moving to time-of-day billing. Peak-hour power for commercial and industrial users must cost at least 1.2 times the normal rate, and solar-hour power at least 20% less. Your demand charge is also set by your single highest spike each month. The same load, run at the wrong time, costs more.',
  caption: 'Illustrative. Hours and rates vary by state.',
  stat: {
    label: 'Time-of-day tariffs',
    value: '≥ 1.2×',
    text: 'Peak-hour power costs at least 1.2× normal; solar hours at least 20% less.',
    source: 'Source: Electricity (Rights of Consumers) Amendment Rules, 2023',
  },
  bill: {
    title: 'Anatomy of an HT bill · Illustrative',
    legend: 'What timing changes',
    rows: [
      { label: 'Energy charges', pct: 100 },
      { label: 'ToD peak-hour charge', pct: 34, timing: true },
      { label: 'Maximum demand charge (kVA)', pct: 52, timing: true },
      { label: 'Fixed charges', pct: 16 },
      { label: 'Duty and taxes', pct: 22 },
    ],
  },
}

export const approach = {
  title: 'Size it right. Then run it smarter.',
  body:
    'ekion works in two steps. First, TakaSim simulates your site for a full year, hour by hour, and finds the solar, battery and charger sizes that pay back best. Then TakaOS, through an Edge box on your site, runs that setup every day so flexible loads use cheaper hours and your peak stays low.',
  design: {
    label: '01 Design · TakaSim',
    title: 'Build the right energy setup.',
    body:
      'TakaSim models your load, tariff and site for a full year, hour by hour, and tests hundreds of solar, battery and charger sizes. You get the size where adding more stops paying back.',
  },
  optimise: {
    label: '02 Optimise · TakaOS',
    title: 'Make every kilowatt work smarter.',
    body:
      'The Edge box on site connects your meters, battery and chargers to TakaOS, which uses AI to shift flexible loads into cheaper hours and hold your peak down, every day.',
  },
  dashboard: {
    nowKw: 412,
    limitKw: 450,
    rows: [
      { label: 'Peak limit', value: '450 kW' },
      { label: 'Next cheaper window', value: '11:00–15:00' },
      { label: 'Battery', value: 'charging', dot: true },
      { label: 'Edge box', value: 'online', dot: true },
    ],
  },
}

export const services = {
  title: 'Five services. Start with the one that matches your problem.',
  body:
    'ekion offers five services for Indian businesses: energy audit and sizing, energy management with TakaOS, solar and battery sizing, EV fleet charging, and energy economics. Each one starts from your real data and a TakaSim simulation, and each has its own page with the scope, the deliverables and what we need from you.',
  items: [
    { title: 'Energy audit & sizing', text: 'Know what to install, and how big, before you spend.', cta: 'Book a sizing study', img: 'images/service-audit.jpg' },
    { title: 'Energy management', text: 'TakaOS and the Edge box keep your loads in cheaper hours.', cta: 'Request a monitoring pilot', img: 'images/service-management.jpg' },
    { title: 'Solar & battery', text: 'The right mix of panels and storage for your load and tariff.', cta: 'Get a solar + battery sizing report', img: 'images/service-solar.jpg' },
    { title: 'EV fleet charging', text: 'Charge every vehicle on time, without a costly spike.', cta: 'Book a depot charging assessment', img: 'images/service-ev.jpg' },
    { title: 'Energy economics', text: 'Payback, NPV and IRR on your real tariff, before you sign.', cta: 'Send bills and quotes', img: 'images/service-economics.jpg' },
  ],
}

export const steps = {
  title: 'From your bill to a lower bill.',
  body:
    'Working with ekion takes five steps. You share your location, electricity contract and load curve. TakaSim simulates every option for a full year and returns results in 15 minutes for a single simulation. You choose the setup and the hardware brands. We connect the Edge box, and TakaOS optimises your site every day.',
  items: [
    { title: 'Share your data', text: 'Location, electricity contract and load curve. We tell you exactly what to send.' },
    { title: 'Simulate every option', text: 'TakaSim runs a full year, hour by hour, against your tariff' },
    { title: 'Choose your setup', text: 'A clear specification that works with the hardware brands you prefer.' },
    { title: 'Connect the Edge box', text: 'Your meters, battery and chargers report to TakaOS.' },
    { title: 'Optimise every day', text: 'TakaOS keeps loads in cheaper hours and peaks low; you see the saving against an agreed baseline.' },
  ],
}

// Load shapes are 24 hourly-ish points on a 0–100 scale.
export const segments = {
  title: 'Built for sites with big bills and real constraints.',
  body:
    'ekion works with sites where electricity is a large, hard-to-control cost: factories and commercial buildings, logistics depots and EV fleets, cold storage, hospitals and housing societies. Each has its own load shape, and the right setup depends on when that load happens, not only on how big it is.',
  items: [
    {
      label: 'Factory · Illustrative',
      caption: 'Daytime plateau',
      title: 'Factories & commercial buildings',
      text: 'Lower bills, right-sized assets, clear payback.',
      shape: [[0, 25], [5, 26], [7.5, 32], [9.5, 60], [11, 68], [15, 68], [16.5, 60], [18, 30], [20, 24], [24, 24]],
    },
    {
      label: 'EV depot · Illustrative',
      caption: 'Night charging, spike shaved',
      title: 'Logistics & EV fleets',
      text: 'Charging that fits routes, tariffs and the power you have.',
      shape: [[0, 60], [3, 60], [5.5, 50], [8, 36], [11, 32], [14, 33], [16.5, 40], [19, 55], [20.5, 58], [24, 58]],
    },
    {
      label: '24-hour sites · Illustrative',
      caption: 'Flat 24 h, evening rise',
      title: 'Cold storage, hospitals & housing societies',
      text: 'Round-the-clock loads, managed hour by hour.',
      shape: [[0, 45], [8, 45], [15, 45], [17, 47], [19, 55], [21, 52], [24, 45]],
    },
  ],
}

export const proof = {
  title: 'How we keep our numbers honest.',
  body:
    'ekion’s numbers come from TakaSim, simulation software from our technology partner Takaon. Every sizing report lists its assumptions, including tariff, equipment degradation, price rise and discount rate. Results from simulation are labelled “Simulated” and results from your meters are labelled “Measured”, so you always know which is which.',
  points: [
    'Technology partner: Takaon, energy software used across countries.',
    'Every sizing report lists its assumptions: tariff, degradation, price rise, discount rate.',
    'Simulated results are labelled “Simulated”. Measured results are labelled “Measured”.',
  ],
}

export const faq = {
  title: 'Common questions.',
  items: [
    {
      q: 'What does ekion do?',
      a: 'We help businesses in India cut their electricity bills. We size the right solar, battery and EV-charging setup with TakaSim, then run it with TakaOS, an AI-based energy management system, so loads stay in cheaper hours and peaks stay low.',
    },
    {
      q: 'What is TakaSim?',
      a: 'TakaSim is simulation software from our technology partner Takaon. It models your load, tariff and site hour by hour for a full year and compares hundreds of solar, battery and charger sizes before you buy anything, so you can see which size pays back best.',
    },
    {
      q: 'What are TakaOS and the Edge box?',
      a: 'TakaOS is AI-based energy management software. The Edge box is a small device on your site that sends data from your meters, battery and chargers to TakaOS and carries its commands back, so flexible loads move to cheaper hours and your peak stays low.',
    },
    {
      q: 'Which equipment brands do you work with?',
      a: 'Any. ekion’s approach is hardware-agnostic: TakaSim sizes the setup for your site, and TakaOS works with the meters, batteries and chargers you choose, whether you keep the brands you already use or pick new ones.',
    },
    {
      q: 'What do you need from me to start?',
      a: 'Your site location, your electricity contract and your load curve. With those, TakaSim sizing results come back in 15 minutes. If you are not sure what to send, ask us and we will tell you exactly what we need.',
    },
    {
      q: 'Do you work outside my city?',
      a: 'Yes. ekion works with sites anywhere in India. Sizing runs on your location, electricity contract and load curve, so we can start remotely and send results in 15 minutes. The Edge box goes on your site when you move to energy management with TakaOS.',
    },
  ],
}

export const contact = {
  title: 'Get your sizing in 15 minutes.',
  body: 'Tell us about your site. We’ll come back with what we need and the next step.',
  privacy: 'We only use your details to reply to you.',
}

export const footer = {
  tagline: 'Energy optimisation · Working across India',
  partner: 'Technology partner: Takaon',
  services: services.items.map((s) => s.title),
  company: nav.filter((n) => n.label !== 'Services'),
}
