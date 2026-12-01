export const AGENCY_INFO = {
  name: 'Grit Digital',
  shortName: 'Grit Digital',
  tagline: 'AI Automation, Autonomous Agents & Digital Growth Systems',
  email: 'hello@gritdigitalagancy.com',
  secondaryEmail: 'gritgrowthbymuntazir@gmail.com',
  phone: '+92 330 3947050',
  phoneRaw: '+923303947050',
  whatsappRaw: '923303947050',
  location: 'Multan, Pakistan · Serving Clients Worldwide',
  responseTime: 'Under 2 Hours',
  website: 'https://www.gritdigitalagancy.com/',
};

export const NAV_LINKS = [
  { label: 'AI Solutions', href: '#ai-solutions' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Process', href: '#process' },
  { label: 'Why Us', href: '#why-us' },
  {
    label: 'Our Digital Team',
    href: '#digital-team',
    to: '/digital-team',
  },
  {
    label: 'SPDO',
    href: '#spdo',
    to: '/spdo',
    badge: 'Soon',
    mobileBadge: 'Coming Soon',
  },
];

export const HERO_TRUST_STATS = [
  { value: '50+', label: 'AI Systems & Workflows Deployed' },
  { value: '24/7', label: 'AI Call & Lead Coverage' },
  { value: '3.5x', label: 'Faster Lead Response' },
];

export const FORM_PRIMARY_SERVICES = [
  'AI Agents & Workflow Automation',
  'AI Voice Agents',
  'AI Chatbots & Messaging',
  'Custom Knowledge Assistant',
  'AI Sales & CRM Automation',
  'AI Consulting & Training',
];

// SECTION 3: 6 Core AI Services (Tier 1 — Pure AI Systems on Home Page)
export const CORE_SERVICES_BENTO = [
  {
    id: 'ai-agents-workflow-automation',
    title: 'AI Agents & Workflow Automation',
    description:
      'Task-focused agents that handle multi-step operational work, connected directly to the tools your team already uses.',
    bullets: [
      'Onboarding, reporting, data entry & approval workflows',
      'Built with n8n, Make, Zapier & custom code where needed',
      'Human oversight & clear hand-off rules built in',
    ],
    icon: 'cpu',
    badge: 'AGENTS',
    tag: 'n8n · Make · Zapier',
    category: 'Agents & Voice',
    targetServiceId: 'ai-agents-business-assistants',
    formService: 'AI Agents & Workflow Automation',
  },
  {
    id: 'ai-voice-agents',
    title: 'AI Voice Agents',
    description:
      'AI receptionists and calling assistants that pick up every call, day or night — syncing directly with your calendar and CRM.',
    bullets: [
      'Inbound call answering, booking & after-hours coverage',
      'Outbound lead qualification & appointment reminders',
      'Built for clinics, home services, real estate & local businesses',
    ],
    icon: 'headset',
    badge: 'VOICE AI',
    tag: '24/7 AI Receptionist',
    category: 'Agents & Voice',
    targetServiceId: 'ai-agents-business-assistants',
    formService: 'AI Voice Agents',
  },
  {
    id: 'ai-chatbots-messaging-assistants',
    title: 'AI Chatbots & Messaging Assistants',
    description:
      'Chat experiences that answer common questions, qualify inquiries, and book appointments across the channels customers use daily.',
    bullets: [
      'Website, WhatsApp, Instagram & Messenger assistants',
      'Automated appointment booking & instant lead capture',
      'Smooth hand-off to your team when a human is needed',
    ],
    icon: 'bot',
    badge: 'CHAT AI',
    tag: 'Web · WhatsApp · IG',
    category: 'Chat & Knowledge',
    targetServiceId: 'ai-chatbot-development-integration',
    formService: 'AI Chatbots & Messaging',
  },
  {
    id: 'custom-knowledge-assistants',
    title: 'Custom Knowledge Assistants',
    description:
      'Private AI trained on your own documents so staff and customers get accurate, source-backed answers in seconds.',
    bullets: [
      'Trained on SOPs, product catalogs, policies & help centers',
      'Internal team assistants & customer-facing support',
      'Source-backed answers with strict access controls',
    ],
    icon: 'sparkles',
    badge: 'RAG AI',
    tag: 'Private Company RAG',
    category: 'Chat & Knowledge',
    targetServiceId: 'ai-tools-api-integrations',
    formService: 'Custom Knowledge Assistant',
  },
  {
    id: 'ai-sales-lead-automation',
    title: 'AI Sales & Lead Automation',
    description:
      'Respond to every lead instantly, qualify prospects, and run consistent follow-up sequences directly inside your CRM.',
    bullets: [
      'Instant lead response, qualification & appointment setting',
      'Automated follow-up sequences & pipeline management',
      'CRM & GoHighLevel (GHL) setup, integrations & support',
    ],
    icon: 'target',
    badge: 'SALES AI',
    tag: 'CRM & GoHighLevel',
    category: 'Sales & Strategy',
    targetServiceId: 'ai-lead-management-crm',
    formService: 'AI Sales & CRM Automation',
  },
  {
    id: 'ai-consulting-training-implementation',
    title: 'AI Consulting, Training & Implementation',
    description:
      'Clear, practical guidance for businesses that want to adopt AI safely and profitably without the guesswork.',
    bullets: [
      'AI readiness audits & high-ROI use-case prioritization',
      'Tool selection, API & third-party system integrations',
      'Team training, data privacy & governance guidance',
    ],
    icon: 'shield',
    badge: 'ADVISORY',
    tag: 'Audits & Governance',
    category: 'Sales & Strategy',
    targetServiceId: 'ai-automation-workflow-integration',
    formService: 'AI Consulting & Training',
  },
];

// SECTION 4: 6 AI Industry Solutions & Applied AI Capabilities (Home = 100% AI)
export const DETAILED_CAPABILITIES = [
  {
    id: 'clinics-healthcare-ai',
    mockupId: 'ai-marketing-automation',
    icon: 'headset',
    category: 'Industry AI · Healthcare',
    title: 'Clinics & Healthcare AI Receptionist',
    description:
      '24/7 AI voice and chat receptionists that handle after-hours patient calls, book appointments, send reminders, and route urgent enquiries.',
    tags: ['AI Receptionist', 'Appointment Booking', 'Enquiry Routing'],
    formService: 'AI Voice Agents',
  },
  {
    id: 'real-estate-ai-leads',
    mockupId: 'crm-whatsapp-automation',
    icon: 'target',
    category: 'Industry AI · Real Estate',
    title: 'Real Estate Instant Lead & Viewing AI',
    description:
      'Respond to property inquiries within minutes, answer listing Q&A, qualify serious buyers, book viewings, and automate CRM follow-ups.',
    tags: ['Instant Response', 'Property Q&A', 'CRM & Viewing Sync'],
    formService: 'AI Sales & CRM Automation',
  },
  {
    id: 'home-services-ai-dispatch',
    mockupId: 'ai-marketing-automation',
    icon: 'zap',
    category: 'Industry AI · Home Services',
    title: 'Home Services Call & Job Scheduling AI',
    description:
      'Capture every after-hours call, collect structured quote requests, schedule technician jobs, and dispatch calendar reminders automatically.',
    tags: ['After-Hours Calls', 'Quote Requests', 'Job Scheduling'],
    formService: 'AI Voice Agents',
  },
  {
    id: 'ecommerce-ai-support',
    mockupId: 'crm-whatsapp-automation',
    icon: 'bot',
    category: 'Industry AI · E-Commerce',
    title: 'E-Commerce AI Support & Cart Recovery',
    description:
      'Resolve order and policy questions instantly via web and WhatsApp, run AI abandoned-cart flows, and escalate edge cases cleanly to staff.',
    tags: ['Order Support Bot', 'Abandoned-Cart Flows', 'Human Escalation'],
    formService: 'AI Chatbots & Messaging',
  },
  {
    id: 'private-rag-knowledge-systems',
    mockupId: 'business-growth-strategy',
    icon: 'sparkles',
    category: 'Private Company AI',
    title: 'Source-Backed Knowledge & SOP Assistants',
    description:
      'Turn internal SOPs, PDFs, product catalogs, and help centers into fast, accurate private assistants with role-based access controls.',
    tags: ['SOP & Policy RAG', 'Source Citations', 'Access Controls'],
    formService: 'Custom Knowledge Assistant',
  },
  {
    id: 'ghl-n8n-workflow-orchestration',
    mockupId: 'crm-whatsapp-automation',
    icon: 'cpu',
    category: 'Workflow & CRM Integration',
    title: 'n8n, GoHighLevel & Custom API Automation',
    description:
      'Connect your existing CRM, calendars, notifications, and approval pipelines with human-in-the-loop governance and zero manual data entry.',
    tags: ['n8n / Make / Zapier', 'GoHighLevel (GHL)', 'Human Oversight'],
    formService: 'AI Agents & Workflow Automation',
  },
];

// Exported for compatibility with Footer & other pages
export const SERVICES_LIST = CORE_SERVICES_BENTO.map((s) => ({
  id: s.id,
  title: s.title,
  icon: s.icon,
  description: s.description,
}));

// SECTION 5: Example AI Use Cases (100% AI Scenarios on Home)
export const CASE_STUDY_CATEGORIES = ['All', 'AI Voice', 'AI Sales & CRM', 'AI Support'];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'dental-clinic-ai-receptionist',
    mockupId: 'saas-landing-page',
    title: 'AI Receptionist for a Dental Clinic',
    client: 'Healthcare & Clinics · Example Scenario',
    category: 'AI Voice',
    tags: ['AI Voice Agent', 'Calendar Sync', 'SMS Reminders'],
    metric: '24/7 Missed-Call Coverage',
    summary:
      'Answers inbound calls after hours, books patient appointments directly into the clinic calendar, and sends automated reminders.',
    challenge:
      'After-hours patient enquiries and busy front-desk periods caused missed calls and lost appointment bookings every week.',
    solution:
      'Configured an AI voice receptionist connected to the clinic calendar and CRM with clear escalation rules for urgent cases.',
    results: [
      'Answers inbound calls immediately, day or night',
      'Books and confirms appointments directly into the clinic schedule',
      'Sends automated reminders to reduce no-shows and front-desk load',
    ],
  },
  {
    id: 'real-estate-ai-lead-followup',
    mockupId: 'real-estate-lead-gen',
    title: 'AI Lead Follow-Up for a Real Estate Team',
    client: 'Real Estate & Brokerage · Example Scenario',
    category: 'AI Sales & CRM',
    tags: ['AI Lead Qualification', 'WhatsApp & CRM', 'Viewing Booking'],
    metric: 'Sub-Minute Lead Response',
    summary:
      'Responds to new buyer enquiries within minutes, answers property questions, qualifies intent, and books viewings into the CRM.',
    challenge:
      'High-intent property leads arrived outside office hours and cooled off before agents could manually follow up.',
    solution:
      'Deployed an AI sales assistant integrated with WhatsApp, website chat, and GoHighLevel CRM to qualify leads and schedule tours.',
    results: [
      'Instant response and buyer qualification across channels 24/7',
      'Automated viewing booking synced straight to agent calendars',
      'Consistent CRM follow-up sequences with human hand-off when ready',
    ],
  },
  {
    id: 'ecommerce-ai-support-assistant',
    mockupId: 'ecommerce-website',
    title: 'AI Support Assistant for an Online Store',
    client: 'E-Commerce Retail · Example Scenario',
    category: 'AI Support',
    tags: ['RAG Support Bot', 'Order Tracking', 'Human Hand-Off'],
    metric: 'Instant Order & Policy Answers',
    summary:
      'Handles routine order, shipping, and policy questions across web and messaging while escalating complex cases cleanly to staff.',
    challenge:
      'Repetitive order-status and return-policy tickets overwhelmed the support team during peak campaign periods.',
    solution:
      'Trained a custom knowledge assistant on store policies, FAQs, and order lookup workflows with seamless human escalation.',
    results: [
      'Resolves routine order and policy queries automatically 24/7',
      'Accurate, source-backed responses aligned to store policies',
      'Escalates complex tickets with full conversation context to staff',
    ],
  },
];

// SECTION 6: 4-Step How We Work Process (Matches User's Exact 4 Steps)
export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description:
      'We map your workflows, existing tools, and business goals to pinpoint the highest-value AI opportunities.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'We recommend the right AI solution, integrations, human hand-off rules, and a clear, itemized scope.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'We configure, integrate, and test your AI agents, voice systems, and automations using your real data.',
  },
  {
    step: '04',
    title: 'Launch & Improve',
    description:
      'We go live smoothly, monitor real-world performance, and refine your AI systems over time as you grow.',
  },
];

// SECTION 7: Team Section (8-Member Interactive Studio Roster — Spotlight Deck + 4x2 Grid)
export const TEAM_MEMBERS = [
  {
    id: 'member-01',
    name: 'Muntazir Mehdi',
    shortName: 'Muntazir',
    role: 'Founder & Lead AI Architect',
    department: 'Leadership & AI',
    initials: 'MM',
    image: '/team/muntazir.jpg',
    objectPosition: '50% 18%',
    bio: 'Specializes in LLM systems, RAG pipelines, and full-stack software architecture.',
    skills: ['LLM & RAG', 'System Architecture', 'AI Strategy'],
    highlights: ['LLM & RAG', 'System Architecture', 'AI Strategy'],
  },
  {
    id: 'member-02',
    name: 'Mudasir',
    shortName: 'Mudasir',
    role: 'Senior Full-Stack Engineer',
    department: 'Engineering',
    initials: 'MD',
    image: '/team/mudasir.jpg',
    objectPosition: '50% 16%',
    bio: 'Builds high-performance React, Next.js, Node.js, and cloud-native web platforms.',
    skills: ['React & Next.js', 'Node.js', 'Cloud Infrastructure'],
    highlights: ['React & Next.js', 'Node.js', 'Cloud Infrastructure'],
  },
  {
    id: 'member-03',
    name: 'Muhammad Ahmad',
    shortName: 'M. Ahmad',
    role: 'Project Manager',
    department: 'Project Delivery',
    initials: 'MA',
    image: '/team/member-03.jpg',
    objectPosition: '50% 18%',
    bio: 'Leads sprint planning, client alignment, and on-time delivery across custom AI, software, and growth projects.',
    skills: ['Project Delivery', 'Agile Sprints', 'Client Strategy'],
    highlights: ['Project Delivery', 'Agile Sprints', 'Client Strategy'],
  },
  {
    id: 'member-04',
    name: 'Muhammad Jawad',
    shortName: 'M. Jawad',
    role: 'AI Automation Engineer',
    department: 'AI & Automation',
    initials: 'MJ',
    image: '/team/member-04.jpg',
    objectPosition: '50% 15%',
    bio: 'Designs and deploys autonomous AI agents, WhatsApp chatbots, and seamless CRM & API workflow automations.',
    skills: ['AI Automation', 'AI Agents & Bots', 'CRM & APIs'],
    highlights: ['AI Automation', 'AI Agents & Bots', 'CRM & APIs'],
  },
  {
    id: 'member-05',
    name: 'Muhammad Khuzima Nadeem',
    shortName: 'Khuzima',
    role: 'Full Stack Developer',
    department: 'Engineering',
    initials: 'MK',
    image: '/team/member-05.png',
    objectPosition: '50% 18%',
    bio: 'Engineers scalable full-stack web applications, backend APIs, and responsive user interfaces built for production speed.',
    skills: ['Full-Stack Web', 'React & Node.js', 'API Architecture'],
    highlights: ['Full-Stack Web', 'React & Node.js', 'API Architecture'],
  },
  {
    id: 'member-06',
    name: 'Syed Ahmad Muhayyudin',
    shortName: 'Syed Ahmad',
    role: 'Full Stack Developer',
    department: 'Engineering',
    initials: 'SA',
    image: '/team/member-06.png',
    objectPosition: '50% 16%',
    bio: 'Builds robust end-to-end software systems, high-converting frontend architectures, and cloud-ready deployments.',
    skills: ['Full-Stack Dev', 'Modern Frontend', 'Cloud Systems'],
    highlights: ['Full-Stack Dev', 'Modern Frontend', 'Cloud Systems'],
  },
  {
    id: 'member-07',
    name: 'Muhammad Sohail',
    shortName: 'M. Sohail',
    role: 'AI Automation Engineer',
    department: 'AI & Automation',
    initials: 'MS',
    image: '/team/member-07.jpg',
    objectPosition: '50% 18%',
    bio: 'Builds intelligent AI workflows, multi-step autonomous agents, and automated CRM & WhatsApp pipelines that eliminate manual overhead.',
    skills: ['AI Automation', 'Autonomous Agents', 'Workflow APIs'],
    highlights: ['AI Automation', 'Autonomous Agents', 'Workflow APIs'],
  },
  {
    id: 'member-08',
    name: 'Team Member 08',
    shortName: 'Slot 08',
    role: 'Slot Ready · Add Photo & Name',
    department: 'Core Studio',
    initials: '08',
    image: '',
    objectPosition: '50% 18%',
    bio: 'Dedicated specialist slot ready for your 8th team member portrait, name, and role.',
    skills: ['Slot 08 Ready', 'Core Team', 'Grit Digital'],
    highlights: ['Slot 08 Ready', 'Core Team', 'Grit Digital'],
  },
];

// SECTION 8: Why Choose Us (3 Stat Boxes + 4 Stacked Animated Feature Cards — AI-Focused)
export const WHY_US_STATS = [
  { value: '24/7', label: 'AI Coverage' },
  { value: '2–4 Wks', label: 'Fast Go-Live' },
  { value: '100%', label: 'Human Oversight' },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Goal-First AI Engineering',
    description:
      'AI systems shaped around your real operational goals and revenue outcomes — never tool-first sales pitches.',
    icon: 'target',
  },
  {
    title: 'Human Oversight Built In',
    description:
      'We remove repetitive work without replacing your staff — with clear escalation and hand-off rules wherever accuracy matters.',
    icon: 'shield',
  },
  {
    title: 'Connected to Your Existing Tools',
    description:
      'Our voice agents, chatbots, and workflows plug straight into WhatsApp, GoHighLevel, calendars, n8n, and your CRM.',
    icon: 'cpu',
  },
  {
    title: 'Privacy, Governance & Ongoing Tuning',
    description:
      'Data-minimization practices, access controls, clear communication, and continuous post-launch AI refinement.',
    icon: 'headset',
  },
];
