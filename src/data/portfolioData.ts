import niteshHeroCutout from '../assets/nitesh-hero-cutout.png';
import niteshAboutPortrait from '../assets/nitesh-about-portrait.webp';

export type ServiceId =
  | 'academic'
  | 'web'
  | 'graphic'
  | 'animation'
  | 'automation';

export type ProjectCategory =
  | 'All'
  | 'Web Dev'
  | 'Content Writing'
  | 'Graphic Design'
  | 'Animation'
  | 'Automation';

export type WireframeVariant =
  | 'web-dashboard'
  | 'web-editorial'
  | 'automation-nodes'
  | 'academic-monograph'
  | 'graphic-identity'
  | 'animation-kinetic';

export type IconKey =
  | 'graduation'
  | 'book'
  | 'feather'
  | 'code'
  | 'terminal'
  | 'palette'
  | 'pen'
  | 'film'
  | 'sparkles'
  | 'clapperboard'
  | 'workflow'
  | 'cpu'
  | 'award'
  | 'layers'
  | 'users'
  | 'compass'
  | 'target'
  | 'rocket'
  | 'figma'
  | 'brush'
  | 'globe'
  | 'layout'
  | 'zap'
  | 'shopping'
  | 'scale'
  | 'landmark'
  | 'trending'
  | 'file-text'
  | 'check-circle';

export interface StatItem {
  id: string;
  value: string;
  label: string;
  icon: IconKey;
}

export interface SubServiceItem {
  id: string;
  title: string;
  description: string;
  icon: IconKey;
}

export interface ServiceItem {
  id: ServiceId;
  title: string;
  shortTitle: string;
  orbitLabel: string;
  summary: string;
  icon: IconKey;
  orbitIcon: IconKey;
  ctaLabel?: string;
  drawerTitle: string;
  drawerSubtitle: string;
  subServices: SubServiceItem[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: IconKey;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  wireframe: WireframeVariant;
  year: string;
  client: string;
  featured: boolean;
  summary: string;
  overview: string;
  deliverables: string[];
  tools: string[];
  externalUrl: string;
}

export interface CredentialBadgeItem {
  id: string;
  title: string;
  subtitle: string;
  icon: IconKey;
}

export interface ToolItem {
  id: string;
  name: string;
  stackLabel: string;
  icon: IconKey;
}

export const portfolioData = {
  meta: {
    topLeftLabel: 'CREATIVE PORTFOLIO',
    availabilityLabel: 'AVAILABLE FOR FREELANCE',
    mastheadWord: 'PORTFOLIO',
    stampText: 'WEB • DESIGN • ANIMATION • AUTOMATION • ',
  },

  personal: {
    firstName: 'NITESH',
    lastName: 'CHETTRI',
    fullName: 'Nitesh Chettri',
    heroPortrait: niteshHeroCutout,
    aboutPortrait: niteshAboutPortrait,
    credentialsLine:
      'CS Professional • Former Research Intern, Ministry of External Affairs • BBA (Finance) • NISM (VIII) • Navodayan',
    credentialChips: [
      'CS Professional',
      'Former Research Intern — MEA',
      'BBA (Finance)',
      'NISM (VIII)',
      'Navodayan',
    ],
    pillarHeadline: ['WEB', 'DESIGN', 'AI'],
    pillars: [
      'WEB DEVELOPMENT',
      'CONTENT WRITING',
      'GRAPHIC DESIGN',
      'ANIMATION',
      'AUTOMATION WORKFLOWS',
    ],
    heroQuote:
      'Combining analytical rigor from policy, finance, and governance with crisp design and intelligent web execution.',
    heroBio:
      'Bridging structured academic research, corporate governance precision, and modern full-stack digital & AI automation solutions for founders, institutions, and global clients.',
    location: 'Kolkata, West Bengal, India',
    email: 'niteshch27@gmail.com',
    emailHref: 'mailto:niteshch27@gmail.com',
    linkedinDisplay: 'LinkedIn',
    linkedinUrl: 'https://www.linkedin.com/in/nitesh-chettri-461854227/',
    directInquiryUrl:
      'mailto:niteshch27@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Nitesh%20Chettri',
    formEndpoint: 'https://formsubmit.co/ajax/niteshch27@gmail.com',
    footerCta:
      'Available for web builds, academic research, visual identity, motion graphics, and AI automation systems. Let’s build something lasting.',
    footerMotto: 'STRATEGY IN RESEARCH. PRECISION IN EXECUTION.',
  },

  heroStats: [
    {
      id: 'services',
      value: '5',
      label: 'CORE SERVICES',
      icon: 'layers',
    },
    {
      id: 'delivery',
      value: 'E2E',
      label: 'END-TO-END DELIVERY',
      icon: 'rocket',
    },
    {
      id: 'clients',
      value: 'GLOBAL',
      label: 'GLOBAL CLIENTS',
      icon: 'globe',
    },
  ] as StatItem[],

  services: [
    {
      id: 'academic',
      title: 'CONTENT WRITING',
      shortTitle: 'Content Writing',
      orbitLabel: 'Content Writing',
      summary:
        'Research papers, dissertations, policy briefings, literature reviews, and distinction-grade APA/Harvard formatting.',
      icon: 'book',
      orbitIcon: 'feather',
      drawerTitle: 'UNDER CONTENT WRITING — CAPABILITIES',
      drawerSubtitle:
        'Methodologically rigorous scholarship shaped by public-policy research, corporate governance, and finance training.',
      subServices: [
        {
          id: 'acad-1',
          title: 'Peer-Reviewed Research Papers',
          description:
            'Structured thesis arguments, empirical synthesis, and publication-ready academic prose.',
          icon: 'file-text',
        },
        {
          id: 'acad-2',
          title: 'Dissertations & Capstone Theses',
          description:
            'Full chapter architecture, literature grounding, methodology design, and cohesive editing.',
          icon: 'book',
        },
        {
          id: 'acad-3',
          title: 'Policy Briefings & Whitepapers',
          description:
            'Executive policy analysis grounded in geopolitical, regulatory, and economic frameworks.',
          icon: 'landmark',
        },
        {
          id: 'acad-4',
          title: 'Literature Reviews & APA/Harvard Suite',
          description:
            'Systematic screening matrices and exact bibliographic formatting via Zotero.',
          icon: 'feather',
        },
      ],
    },
    {
      id: 'web',
      title: 'WEB DEVELOPMENT',
      shortTitle: 'Web Dev',
      orbitLabel: 'Web Development',
      summary:
        'High-performance websites, custom web apps, and responsive digital platforms.',
      icon: 'code',
      orbitIcon: 'code',
      ctaLabel: 'Explore Sub-Services',
      drawerTitle: 'UNDER WEB DEVELOPMENT — CAPABILITIES',
      drawerSubtitle:
        'Full-spectrum frontend engineering, web applications, and conversion-focused architectures built for speed and authority.',
      subServices: [
        {
          id: 'web-1',
          title: 'Custom Portfolio & Business Websites',
          description:
            'Editorial, responsive websites engineered for brand authority and speed.',
          icon: 'globe',
        },
        {
          id: 'web-2',
          title: 'Full-Stack Web Applications',
          description:
            'Interactive dashboards, client portals, and scalable modern web apps.',
          icon: 'layers',
        },
        {
          id: 'web-3',
          title: 'High-Converting Landing Pages',
          description:
            'Precision-built launch and service pages designed for lead generation.',
          icon: 'rocket',
        },
        {
          id: 'web-4',
          title: 'E-Commerce & CMS Architectures',
          description:
            'Custom storefronts and easy-to-manage headless content platforms.',
          icon: 'shopping',
        },
        {
          id: 'web-5',
          title: 'UI/UX Frontend Engineering',
          description:
            'Responsive design-to-code implementation with smooth motion polish.',
          icon: 'layout',
        },
        {
          id: 'web-6',
          title: 'API Integrations, Speed & Technical SEO',
          description:
            'Automated webhooks, Core Web Vitals optimization, and clean SEO structure.',
          icon: 'zap',
        },
      ],
    },
    {
      id: 'graphic',
      title: 'GRAPHIC DESIGN',
      shortTitle: 'Graphic Design',
      orbitLabel: 'Graphic Design',
      summary:
        'Minimalist brand identities, visual systems, pitch decks, and marketing collateral.',
      icon: 'palette',
      orbitIcon: 'pen',
      drawerTitle: 'UNDER GRAPHIC DESIGN — CAPABILITIES',
      drawerSubtitle:
        'Editorial restraint, clean visual hierarchy, and cohesive brand systems that hold attention without clutter.',
      subServices: [
        {
          id: 'gfx-1',
          title: 'Brand Identities & Logo Systems',
          description:
            'Distinctive wordmarks, monograms, color systems, and scalable identity guidelines.',
          icon: 'palette',
        },
        {
          id: 'gfx-2',
          title: 'Pitch Decks & Investor Materials',
          description:
            'Executive finance and startup narratives translated into sharp presentation systems.',
          icon: 'layout',
        },
        {
          id: 'gfx-3',
          title: 'Marketing & Social Collateral',
          description:
            'Modular editorial templates engineered for cohesive cross-channel presence.',
          icon: 'layers',
        },
        {
          id: 'gfx-4',
          title: 'Reports & Publication Layouts',
          description:
            'High-contrast annual reports, policy briefs, and print-ready editorial typography.',
          icon: 'pen',
        },
      ],
    },
    {
      id: 'animation',
      title: 'ANIMATION',
      shortTitle: 'Animation',
      orbitLabel: 'Animation',
      summary:
        'Motion graphics, 2D explainers, UI micro-interactions, and logo animations.',
      icon: 'sparkles',
      orbitIcon: 'sparkles',
      drawerTitle: 'UNDER ANIMATION — CAPABILITIES',
      drawerSubtitle:
        'GPU-accelerated motion graphics and UI choreography designed to clarify ideas and elevate digital craft.',
      subServices: [
        {
          id: 'ani-1',
          title: 'UI Micro-Interactions & Web Motion',
          description:
            'Fluid hover feedback, scroll reveals, and Framer Motion transitions built at 60fps.',
          icon: 'sparkles',
        },
        {
          id: 'ani-2',
          title: 'Brand & Logo Animations',
          description:
            'Clean kinetic reveals and intro sequences tailored for web and video.',
          icon: 'clapperboard',
        },
        {
          id: 'ani-3',
          title: '2D Explainer Motion Graphics',
          description:
            'Concise animated storytelling distilling complex workflows and research.',
          icon: 'film',
        },
        {
          id: 'ani-4',
          title: 'Social & Campaign Motion Cuts',
          description:
            'Typographic reels and animated product highlights built for crisp legibility.',
          icon: 'layers',
        },
      ],
    },
    {
      id: 'automation',
      title: 'AUTOMATION WORKFLOWS',
      shortTitle: 'Automation',
      orbitLabel: 'Automation',
      summary:
        'AI and low-code business workflows (n8n, webhooks, APIs, CRM & operational automation).',
      icon: 'workflow',
      orbitIcon: 'cpu',
      drawerTitle: 'UNDER AUTOMATION WORKFLOWS — CAPABILITIES',
      drawerSubtitle:
        'Systems-driven operational pipelines that eliminate repetitive manual tasks and connect your digital stack.',
      subServices: [
        {
          id: 'auto-1',
          title: 'n8n & AI Agent Orchestrations',
          description:
            'Multi-step automated pipelines linking LLMs, webhooks, and business logic cleanly.',
          icon: 'cpu',
        },
        {
          id: 'auto-2',
          title: 'CRM & Lead Qualification Flows',
          description:
            'Instant capture, enrichment, routing, and follow-up sequences for inbound leads.',
          icon: 'workflow',
        },
        {
          id: 'auto-3',
          title: 'REST API & Webhook Middleware',
          description:
            'Reliable synchronization between forms, Slack, sheets, billing, and databases.',
          icon: 'terminal',
        },
        {
          id: 'auto-4',
          title: 'Automated Reporting & Ops Digests',
          description:
            'Scheduled KPI briefings, document generation, and compliance checklist triggers.',
          icon: 'zap',
        },
      ],
    },
  ] as ServiceItem[],

  processSteps: [
    {
      number: '01',
      title: 'DISCOVER',
      description:
        'Audit objectives, audience, institutional context, and technical requirements.',
      icon: 'compass',
    },
    {
      number: '02',
      title: 'DEFINE',
      description:
        'Structure information hierarchy, milestones, messaging tone, and measurable scope.',
      icon: 'target',
    },
    {
      number: '03',
      title: 'DESIGN',
      description:
        'Craft editorial visual systems, vector interfaces, and interactive prototypes.',
      icon: 'pen',
    },
    {
      number: '04',
      title: 'DEVELOP',
      description:
        'Engineer responsive TypeScript code, motion systems, APIs, and automation nodes.',
      icon: 'terminal',
    },
    {
      number: '05',
      title: 'DELIVER',
      description:
        'Validate across PC, tablet, and mobile viewports with clean handoff and support.',
      icon: 'rocket',
    },
  ] as ProcessStep[],

  projectCategories: [
    'All',
    'Web Dev',
    'Content Writing',
    'Graphic Design',
    'Animation',
    'Automation',
  ] as ProjectCategory[],

  projects: [
    {
      id: 'finpulse-analytics',
      title: 'Editorial Advisory Web App',
      category: 'Web Dev',
      wireframe: 'web-dashboard',
      year: '2026',
      client: 'Private Advisory Practice',
      featured: true,
      summary:
        'High-contrast React & TypeScript client dashboard engineered for speed and clarity.',
      overview:
        'Designed and developed a responsive dark-mode financial intelligence portal featuring modular KPI cards, clean tabular hierarchies, real-time filtering, and fast client-side routing aligned with Core Web Vitals.',
      deliverables: [
        'Full-Stack React & TypeScript Architecture',
        'Custom Tokenized Design System',
        'Responsive Desktop / Tablet / Mobile UI',
        'REST API Integration & SEO Setup',
      ],
      tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      externalUrl: 'https://www.linkedin.com/in/nitesh-chettri-461854227/',
    },
    {
      id: 'n8n-client-engine',
      title: 'Autonomous Lead & Ops Flow',
      category: 'Automation',
      wireframe: 'automation-nodes',
      year: '2026',
      client: 'Service Agency Operations',
      featured: true,
      summary:
        'Multi-step n8n workflow automating lead triage, AI enrichment, and CRM routing.',
      overview:
        'Built an end-to-end automation blueprint uniting inbound web forms, structured AI classification nodes, instant stakeholder notifications, and CRM synchronization—eliminating manual triage delays.',
      deliverables: [
        'n8n Orchestration Blueprint',
        'AI Classification & Prompt Pipeline',
        'Webhook Retry & Error Handling',
        'Operations Documentation',
      ],
      tools: ['n8n', 'AI APIs', 'Webhooks', 'REST APIs', 'CRM Automation'],
      externalUrl: 'https://www.linkedin.com/in/nitesh-chettri-461854227/',
    },
    {
      id: 'policy-research-dossier',
      title: 'Geopolitical Policy Monograph',
      category: 'Content Writing',
      wireframe: 'academic-monograph',
      year: '2025',
      client: 'Policy & Governance Research',
      featured: true,
      summary:
        'Distinction-grade literature review, quantitative tables, and APA/Harvard typesetting.',
      overview:
        'Structured a comprehensive policy and regulatory research dossier combining systematic literature synthesis, comparative regulatory matrices, crisp data exhibits, and exact citation management.',
      deliverables: [
        'Systematic Literature Review Matrix',
        'Policy Brief & Executive Summary',
        'Structured Tables & Analytical Figures',
        'APA / Harvard Bibliography Verification',
      ],
      tools: ['Zotero', 'APA Suite', 'Research Synthesis', 'Editorial Layout'],
      externalUrl: 'https://www.linkedin.com/in/nitesh-chettri-461854227/',
    },
    {
      id: 'kinetic-brand-system',
      title: 'Kinetic Motion Identity',
      category: 'Animation',
      wireframe: 'animation-kinetic',
      year: '2025',
      client: 'Digital Launch Campaign',
      featured: true,
      summary:
        'Vector-based 60fps logo reveals, bezier UI motion curves, and kinetic typography.',
      overview:
        'Choreographed a lightweight motion language centered on SVG stroke draws, GPU-accelerated transitions, and rhythmic easing curves—ready for both web interfaces and campaign explainers.',
      deliverables: [
        'Animated Vector Logo System',
        'Framer Motion Component Library',
        '2D Explainer Storyboard & Cut',
        'Performance-Audited 60fps Assets',
      ],
      tools: ['After Effects', 'Framer Motion', 'SVG Animation', 'Figma'],
      externalUrl: 'https://www.linkedin.com/in/nitesh-chettri-461854227/',
    },
    {
      id: 'monolith-brand-kit',
      title: 'Minimalist Brand & Deck System',
      category: 'Graphic Design',
      wireframe: 'graphic-identity',
      year: '2025',
      client: 'Boutique Consulting Studio',
      featured: false,
      summary:
        'Swiss-grid visual identity, typography hierarchy, and investor pitch deck templates.',
      overview:
        'Created a restrained editorial brand architecture spanning geometric monogram marks, modular presentation slides, and executive print collateral tailored for high-trust corporate audiences.',
      deliverables: [
        'Wordmark & Geometric Monogram',
        'Investor Pitch Deck System',
        'Typography & Color Guidelines',
        'Social & Digital Asset Templates',
      ],
      tools: ['Figma', 'Illustrator', 'Editorial Grids', 'Brand Strategy'],
      externalUrl: 'https://www.linkedin.com/in/nitesh-chettri-461854227/',
    },
    {
      id: 'editorial-studio-platform',
      title: 'Conversion Launch Platform',
      category: 'Web Dev',
      wireframe: 'web-editorial',
      year: '2026',
      client: 'Independent Founder',
      featured: false,
      summary:
        'Editorial service platform with interactive drawers, smooth scrolling, and SEO polish.',
      overview:
        'Engineered a high-converting single-page launch site structured with razor-sharp hairline grids, mobile-first touch ergonomics, animated service drawers, and integrated inquiry automation.',
      deliverables: [
        'Responsive Frontend Engineering',
        'Interactive Service & Modal Flows',
        'Technical SEO & Metadata Suite',
        'Analytics & Webhook Capture',
      ],
      tools: ['React', 'Vite', 'Tailwind CSS', 'TypeScript', 'Lucide Icons'],
      externalUrl: 'https://www.linkedin.com/in/nitesh-chettri-461854227/',
    },
  ] as ProjectItem[],

  aboutInfo: {
    heading: 'ABOUT ME',
    credentials: [
      {
        id: 'cs',
        title: 'CS Professional',
        subtitle: 'Corporate Governance & Compliance',
        icon: 'scale',
      },
      {
        id: 'mea',
        title: 'Former Research Intern',
        subtitle: 'Ministry of External Affairs',
        icon: 'landmark',
      },
      {
        id: 'finance',
        title: 'BBA (Finance) & NISM VIII',
        subtitle: 'Financial Analysis & Derivatives',
        icon: 'trending',
      },
      {
        id: 'navodayan',
        title: 'Navodayan',
        subtitle: 'Discipline, Rigor & Curiosity',
        icon: 'graduation',
      },
    ] as CredentialBadgeItem[],
    paragraphs: [
      'I bring together a rare multidisciplinary foundation: corporate governance and compliance training as a CS Professional, public-policy research experience as a Former Research Intern at the Ministry of External Affairs, and analytical grounding in finance (BBA Finance & NISM Series VIII) — all shaped by my roots as a Navodayan.',
      'Today, I channel that research discipline into high-craft digital execution: responsive web platforms, content writing, minimalist graphic systems, motion design, and AI-powered automation workflows built for founders, scholars, and global teams.',
    ],
    strengths: [
      'Research-backed rigor',
      'Clean minimal design',
      'Automation-first mindset',
      'Detail-oriented delivery',
    ],
  },

  tools: [
    {
      id: 'nextjs-react',
      name: 'Next.js / React',
      stackLabel: 'Web Engineering',
      icon: 'code',
    },
    {
      id: 'tailwind-motion',
      name: 'Tailwind & Motion',
      stackLabel: 'UI & Choreography',
      icon: 'sparkles',
    },
    {
      id: 'figma',
      name: 'Figma',
      stackLabel: 'Design Systems',
      icon: 'figma',
    },
    {
      id: 'adobe-motion',
      name: 'Illustrator / After Effects',
      stackLabel: 'Brand & Motion',
      icon: 'brush',
    },
    {
      id: 'n8n-ai',
      name: 'n8n / AI APIs',
      stackLabel: 'Workflow Automation',
      icon: 'workflow',
    },
    {
      id: 'zotero-apa',
      name: 'Zotero / APA Suite',
      stackLabel: 'Academic Research',
      icon: 'book',
    },
  ] as ToolItem[],

  testimonial: {
    quote:
      'Nitesh combines the analytical discipline of a seasoned researcher with sharp modern web and design execution. Every deliverable arrives structured, minimalist, and ready to perform.',
    author: 'COLLABORATOR NOTE',
    role: 'Strategy, Research & Digital Delivery',
  },
};
