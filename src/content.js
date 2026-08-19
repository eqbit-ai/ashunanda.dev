/* ------------------------------------------------------------------
   ALL SITE COPY & DATA LIVES HERE.
   Edit this file to change anything — no component edits needed.
------------------------------------------------------------------ */

export const profile = {
  name: 'Ashutosh Nanda',
  mark: 'ASHU',
  role: 'Full Stack Web & Mobile App Developer',
  role2: 'AI Solutions Developer',
  email: 'ashuken266@gmail.com',
  whatsapp: '+971 56 145 7066',
  whatsappHref: 'https://wa.me/971561457066',
  github: 'https://github.com/eqbit-ai',
  githubLabel: 'github.com/eqbit-ai',
  linkedin: '',
  location: 'Dubai, UAE — available worldwide',
  // Change this to your Cal.com / Calendly link
  callHref: 'mailto:ashuken266@gmail.com?subject=Project%20enquiry',
  blurb:
    'Working closely with your team to deliver web, mobile and AI builds that merge creativity, technical depth and long-term value.',
}

/* The big hero line. Keep it short — it is set at ~5rem and wraps to 3 lines. */
export const heroHeadline = 'Full Stack Products, Powered by AI.'

export const stats = [
  { value: '10+', label: 'Projects\nshipped' },
  { value: '7+', label: 'Years of\nexperience' },
]

export const heroChips = [
  { icon: 'sparkles', label: 'Creative' },
  { icon: 'shield', label: 'Reliable' },
  { icon: 'layers', label: 'Full Stack' },
  { icon: 'bot', label: 'AI-Native' },
  { icon: 'zap', label: 'Fast' },
]

export const nav = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'about', label: 'About Me', icon: 'user' },
  { id: 'projects', label: 'Projects', icon: 'folder' },
  { id: 'value', label: 'What You Get', icon: 'layers' },
  { id: 'services', label: 'Services', icon: 'zap' },
  { id: 'stack', label: 'Stack', icon: 'cpu' },
  { id: 'faq', label: 'FAQ', icon: 'help' },
]

export const timeline = [
  {
    year: "'19",
    title: 'Where it started',
    body: 'Teleperformance, on the GoDaddy process. Hosting, domains, SSL, DNS, Microsoft 365 — I learned how the web actually runs before I ever built on it.',
    handle: '@godaddy',
    ago: '7 years ago',
    tag: 'Support',
  },
  {
    year: "'21",
    title: 'Into the infrastructure',
    body: 'Sun Infosys, Dubai. Servers, routers, firewalls and networks by day — and my first internal web apps in HTML, CSS, JavaScript and Python by night.',
    handle: '@suninfosys',
    ago: '5 years ago',
    tag: 'Dubai',
  },
  {
    year: "'22",
    title: 'Going independent',
    body: 'Went freelance full time. React, Next.js, React Native, Node.js. REST APIs, payment gateways, auth systems — end-to-end delivery from planning to deployment.',
    handle: '@freelance',
    ago: '4 years ago',
    tag: 'Full Stack',
  },
  {
    year: "'24",
    title: 'The AI shift',
    body: 'Chatbots, AI agents, RAG pipelines, vector search and voice agents. OpenAI and Claude APIs became as routine to me as a database call.',
    handle: '@AI',
    ago: '2 years ago',
    tag: 'AI',
  },
  {
    year: "'26",
    title: 'Building products',
    body: 'TiffinHub, Eqbit AI and a stack of SaaS platforms. Not just sites — products with subscriptions, dashboards, automation and real users behind them.',
    handle: '@eqbit-ai',
    ago: 'Now',
    tag: 'SaaS',
  },
]

/* Project card art: `image` is optional. Drop a screenshot in
   /public/img/projects/ and point to it, e.g. '/img/projects/tiffinhub.jpg'.
   Until then a generated gradient scene is rendered. */
export const projects = [
  {
    n: '01',
    name: 'TiffinHub',
    href: 'https://tiffinhub.me',
    desc: 'A SaaS platform for tiffin businesses — subscriptions, orders, menus, delivery routing and payments in one dashboard.',
    tags: ['Next.js', 'Supabase', 'Payments'],
    theme: 'orange',
    image: '/img/projects/tiffinhub.jpg',
    device: 'laptop',
  },
  {
    n: '02',
    name: 'Eqbit AI',
    href: 'https://eqbit.ai/',
    desc: 'An AI automation platform delivering agents, chatbots and business workflow automation to teams that want to move faster.',
    tags: ['AI Agents', 'OpenAI', 'RAG'],
    theme: 'violet',
    image: '/img/projects/eqbit.jpg',
    device: 'laptop',
  },
  {
    n: '03',
    name: 'Aurelia Estates',
    href: 'https://realestate-three-indol.vercel.app/',
    desc: 'A Dubai real-estate storefront — property listings, rich media galleries and enquiry capture built for high-value leads.',
    tags: ['React', 'Listings', 'Motion'],
    theme: 'amber',
    image: '/img/projects/aurelia.jpg',
    device: 'laptop',
  },
  {
    n: '04',
    name: 'Events Content',
    href: 'https://events-content.vercel.app/',
    desc: 'AI-powered event content and website platform — generate a full event presence from a brief in minutes.',
    tags: ['Next.js', 'OpenAI', 'CMS'],
    theme: 'teal',
    image: '/img/projects/events-content.jpg',
    device: 'laptop',
  },
  {
    n: '05',
    name: 'AI Website Generator',
    href: 'https://meydan-website-generator.vercel.app/',
    desc: 'Built for Meydan Free Zone — turns a plain-text brief into a complete, responsive website in about sixty seconds.',
    tags: ['LLM', 'Codegen', 'React'],
    theme: 'blue',
    image: '/img/projects/website-generator.jpg',
    device: 'laptop',
  },
  {
    n: '06',
    name: 'JMD Shaadi',
    href: 'https://jmdshaadi.com',
    desc: 'A matrimony platform with profile matching, search filters and verified-member flows, live at jmdshaadi.com.',
    tags: ['Next.js', 'Matching', 'Auth'],
    theme: 'pink',
    image: '/img/projects/vivah.jpg',
    device: 'laptop',
  },
  {
    n: '07',
    name: 'Rasveda',
    href: 'https://rasveda-beverages.vercel.app/',
    desc: 'Corporate website for a food and beverage manufacturing brand, with an embedded knowledge-base chatbot.',
    tags: ['React', 'Chatbot', 'SEO'],
    theme: 'green',
    image: '/img/projects/rasveda.jpg',
    device: 'laptop',
  },
  {
    n: '08',
    name: 'Video Repurposer',
    href: 'https://frontend-rose-phi-77.vercel.app/',
    desc: 'Drop in a video, podcast or webinar and get back clips, posts, blogs and newsletters — AI repurposing in seconds.',
    tags: ['AI Video', 'React', 'API'],
    theme: 'pink',
    image: '/img/projects/video-generator.jpg',
    device: 'laptop',
  },
  {
    n: '09',
    name: 'AI Voice Agent',
    href: 'https://vapi.ai?demo=true&shareKey=29467ea3-228e-4594-bb04-bd8ec4d01733&assistantId=ef7417f3-3af8-4a5c-ba5c-8dd5da9d103e',
    desc: 'A live conversational voice agent — real-time speech, function calling and CRM handoff. Click to talk to it.',
    tags: ['Vapi AI', 'Realtime', 'Voice'],
    theme: 'amber',
    image: '/img/projects/voice-agent.jpg',
    device: 'phone',
  },
  {
    n: '10',
    name: 'Rubber Basic',
    href: '',
    desc: 'A custom Shopify storefront for a German latex label — configurable products, motion-led sections and a rebuilt checkout path.',
    tags: ['Shopify', 'Liquid', 'GSAP'],
    theme: 'slate',
    image: '/img/projects/rubber-basic.jpg',
    device: 'laptop',
    note: 'Client build — store opens to the public soon.',
  },
  {
    n: '11',
    name: 'Billing — Field Sales',
    href: '',
    desc: 'An Android app for reps on the road: add a shop from the camera, book the order, issue a GST invoice and keep van stock honest.',
    tags: ['Flutter', 'Offline-first', 'GST'],
    theme: 'teal',
    image: '/img/projects/billing-app.jpg',
    device: 'phone',
    note: 'Internal Android app — not on a public store.',
  },
]

export const valueLine = {
  lead: 'I handle the whole build —',
  parts: [
    { text: 'turning your idea into' },
    { icon: 'gauge' },
    { text: 'a product that is fast,' },
    { icon: 'boxes' },
    { text: 'scalable and feels' },
    { icon: 'sparkles' },
    { text: 'effortless to use.' },
  ],
}

export const valueCards = [
  {
    icon: 'layout',
    title: 'Design that converts',
    body: 'Modern, responsive UI/UX built around what the user is actually trying to do — not around a template.',
  },
  {
    icon: 'code',
    title: 'Clean, scalable code',
    body: 'React, Next.js, Node and TypeScript, structured so the next feature takes days instead of weeks.',
  },
  {
    icon: 'bot',
    title: 'AI where it earns its place',
    body: 'Agents, chatbots, RAG and automation wired into your real workflows — not a demo bolted on the side.',
  },
  {
    icon: 'rocket',
    title: 'Shipped and supported',
    body: 'Hosting, DNS, SSL, CI and monitoring handled. From concept to production to the week after launch.',
  },
]

/* NOTE: set your real prices here before publishing. */
export const services = [
  {
    price: '$1,200',
    unit: '/ month',
    title: 'Dedicated Developer',
    body: 'Your on-call full stack developer, 30 hours a month. New features, fixes and improvements handled continuously. Minimum 3 months.',
    points: [
      'New pages, features and integrations',
      'Maintenance, bug fixes and content updates',
      'Performance and technical SEO work',
      'API, CRM and payment integrations',
      'Unused hours roll over (up to 3 months)',
    ],
    footnote: 'For teams that need continuous growth and long-term collaboration.',
    cta: 'Start a retainer',
  },
  {
    price: '$2,500',
    unit: '',
    title: 'Website or Web App',
    body: 'A complete, production-ready build launched in two to four weeks. Perfect for brands that need a serious online presence without the drag.',
    points: [
      'Up to 8 pages or screens',
      'CMS or dashboard setup',
      'Motion and interaction design',
      'Technical SEO and analytics',
      'Deploy, domain, SSL and handover training',
    ],
    footnote: 'For new sites or migrations that need a fast, clean start.',
    cta: 'Book this build',
    featured: true,
  },
  {
    price: "Let's talk",
    unit: '',
    title: 'AI & Custom Platforms',
    body: 'SaaS products, AI agents, voice bots and automation systems. Every scope is different, so every project starts with a conversation.',
    points: [
      'AI agents, chatbots and RAG pipelines',
      'Multi-tenant SaaS with subscriptions',
      'React Native mobile apps',
      'Workflow and CRM automation',
      '30 days post-launch support included',
    ],
    footnote: 'For complex products that go beyond the basics.',
    cta: 'Book a call',
  },
]

export const stackGroups = [
  {
    title: 'Frontend',
    items: ['React.js', 'Next.js', 'React Native', 'TypeScript', 'Tailwind CSS', 'GSAP', 'HTML5 / CSS3', 'Bootstrap'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'NestJS', 'Python', 'REST APIs', 'JWT Auth', 'Webhooks', 'Stripe'],
  },
  {
    title: 'Data',
    items: ['PostgreSQL', 'Supabase', 'Prisma ORM', 'Firebase', 'Vector DBs', 'Redis'],
  },
  {
    title: 'AI & Automation',
    items: [
      'OpenAI API',
      'Claude API',
      'AI Agents',
      'RAG',
      'Vector Embeddings',
      'Semantic Search',
      'Function Calling',
      'Vapi AI',
      'Prompt Engineering',
    ],
  },
  {
    title: 'Cloud & Tools',
    items: ['Vercel', 'Netlify', 'Railway', 'Cloudflare', 'Git / GitHub', 'cPanel', 'HubSpot CRM', 'Microsoft 365'],
  },
]

export const marquee = [
  'React',
  'Next.js',
  'React Native',
  'Node.js',
  'TypeScript',
  'Python',
  'PostgreSQL',
  'Supabase',
  'Prisma',
  'OpenAI',
  'Claude',
  'RAG',
  'Vapi AI',
  'Tailwind',
  'GSAP',
  'Vercel',
  'Cloudflare',
  'Stripe',
]

export const faqs = [
  {
    q: 'What exactly do you build?',
    a: 'Web applications, marketing sites, mobile apps and AI systems. In practice that means SaaS platforms with dashboards and subscriptions, React Native apps, AI agents and chatbots, and the automation that connects them to your existing tools.',
  },
  {
    q: 'Do you handle design, or only development?',
    a: 'Both. I design the interface and build it. If you already have a designer or a Figma file, I will build to it precisely — that usually makes the project faster and cheaper.',
  },
  {
    q: 'How long does a project take?',
    a: 'A focused marketing site is one to two weeks. A full web app or SaaS platform is typically four to eight weeks depending on scope. I give you a milestone schedule before we start and you see progress on a live staging URL throughout.',
  },
  {
    q: 'Can you take over an existing codebase?',
    a: 'Yes. I regularly inherit half-finished projects. I start with an audit — what is solid, what needs replacing, what it will cost — and give you an honest recommendation before touching anything.',
  },
  {
    q: 'What does "AI-powered" actually mean here?',
    a: 'Real, working systems: agents that take actions through function calling, chatbots grounded in your own documents through RAG and vector search, voice agents that answer the phone, and workflow automation that removes manual steps. Not a chat widget for the sake of it.',
  },
  {
    q: 'Do you deploy and maintain it too?',
    a: 'Yes. Hosting, domains, DNS, SSL, email, CI and monitoring are part of my background — seven years of it. I hand over a running production system, not a zip file.',
  },
  {
    q: 'How do we communicate during the project?',
    a: 'WhatsApp or email for day-to-day, plus a weekly call if you want one. You get a staging link from week one, so you are never waiting until the end to see progress.',
  },
  {
    q: 'Do you work under NDA?',
    a: 'Always happy to. Send yours over, or I can provide a standard mutual NDA before we get into specifics.',
  },
]
