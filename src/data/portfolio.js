export const PROFILE = {
  name: 'Janani Gowthaman',
  shortName: 'Janani G.',
  initials: 'JG',
  role: 'Full Stack Developer',
  location: 'Namakkal, Tamil Nadu',
  email: 'jananigowthaman025@gmail.com',
  phone: '+91 9790316016',
  phoneHref: 'tel:+919790316016',
  linkedin: 'https://www.linkedin.com/in/janani-gowthaman',
  github: 'https://github.com/jananigowthaman',
  experienceYears: '2+',
  summary:
    'Full Stack Developer with 2+ years of experience building clean, responsive, and user-friendly websites and web applications using Laravel, PHP, MySQL, and React.js. Strong in both frontend and backend development, with a track record of delivering client-ready solutions.',
  heroImage:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85',
  aboutImage:
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
};

export const HERO_CHIPS = [
  { name: 'HTML5' },
  { name: 'CSS3' },
  { name: 'Bootstrap' },
  { name: 'JavaScript' },
  { name: 'React.js' },
  { name: 'Laravel' },
  { name: 'PHP' },
  { name: 'REST API' },
  { name: 'MySQL' },
  { name: 'WordPress' },
  { name: 'Git' },
];

export const RIBBON_SHOTS = [
  {
    id: 'reachmail-shot',
    title: 'ReachMail Campaign Suite',
    category: 'Laravel & MySQL App',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    caption: 'Email outreach, contact management, and campaign history tracking in one dashboard.',
  },
  {
    id: 'ecommerce-shot',
    title: 'Shopping E-Commerce Platform',
    category: 'Full-Stack Storefront',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85',
    caption: 'Laravel-powered storefront with product listings, user auth, and admin panel.',
  },
  {
    id: 'portfolio-shot',
    title: 'Personal Portfolio Architecture',
    category: 'React.js Frontend',
    image:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=85',
    caption: 'Clean, modern responsive interface engineered for desktop and mobile devices.',
  },
  {
    id: 'analytics-shot',
    title: 'Power BI & Campaign Insights',
    category: 'Data & Marketing',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
    caption: 'Actionable metrics, SEO visibility, and Meta Ads performance reporting.',
  },
  {
    id: 'cms-shot',
    title: 'Client CMS & Business Web',
    category: 'WordPress & PHP',
    image:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=85',
    caption: 'Tailored CMS solutions built at WeGeni for seamless client content management.',
  },
  {
    id: 'ai-workflow-shot',
    title: 'AI-Accelerated Engineering',
    category: 'Modern Dev Workflow',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85',
    caption: 'Rapid prototyping and clean architecture with CursorAI, Claude, and Antigravity.',
  },
];

export const PROJECTS = [
  {
    id: 'reachmail',
    number: '01',
    title: 'ReachMail',
    subtitle: 'Email Outreach & Campaign Management',
    role: 'Full Stack Developer',
    category: 'Laravel & MySQL Web App',
    stack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    blurb:
      'Web-based application for managing email outreach and marketing campaigns in one place with intuitive contact and campaign history tracking.',
    overview:
      'ReachMail is a full-stack Laravel and PHP workspace built to streamline professional email outreach, contact organization, and campaign management in a single unified dashboard.',
    challenge:
      'Managing outreach lists, reusable email templates, attachments, and campaign records across spreadsheets and email clients is fragmented and error-prone.',
    solution:
      'Engineered a relational MySQL database and Laravel backend supporting contact imports, template personalization, resume/attachment management, and campaign history tracking.',
    highlights: [
      'Developed a unified web-based application for managing email outreach and marketing campaigns.',
      'Built intuitive interfaces for contact management, categorization, CSV import, and bulk actions.',
      'Implemented reusable email templates with dynamic personalization variables and attachment support.',
      'Structured relational MySQL schemas and Laravel controllers for reliable campaign delivery logs and outreach tracking.',
    ],
    deliverables: [
      'Contact & Category CRUD + CSV Import Wizard',
      'Email Template Personalization Engine',
      'Campaign Builder & History Logs',
      'Authentication & Workspace Settings',
    ],
    image: '/projects/reachmail.jpg',
    github: 'https://github.com/jananigowthaman/reachmail',
    year: '2025',
  },
  {
    id: 'ecommerce',
    number: '02',
    title: 'Shopping E-Commerce',
    subtitle: 'Full-Featured Laravel Storefront',
    role: 'Full Stack Developer',
    category: 'E-Commerce Platform',
    stack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    blurb:
      'Full-featured Laravel e-commerce website with product listings, user authentication, and an administrative panel for seamless shopping.',
    overview:
      'A complete Laravel-powered online shopping platform featuring a customer-facing storefront, secure authentication, cart and order workflows, and a dedicated admin management panel.',
    challenge:
      'Small and mid-sized retail businesses need a responsive storefront paired with a simple backend to manage products, categories, and customer orders without heavy overhead.',
    solution:
      'Built a clean MVC architecture in Laravel with MySQL-backed product catalogs, responsive Bootstrap UI layouts, and role-aware admin controls.',
    highlights: [
      'Developed a full-featured Laravel e-commerce website with product listings, user authentication, and an administrative panel.',
      'Designed responsive pages for seamless product browsing and shopping across desktop and mobile devices.',
      'Implemented secure backend validation, inventory management, and clean checkout flows.',
      'Built admin dashboards for adding, editing, and organizing products and tracking customer orders.',
    ],
    deliverables: [
      'Responsive Storefront & Product Catalog',
      'User Authentication & Account Management',
      'Shopping Cart & Checkout Flow',
      'Admin Panel for Products & Orders',
    ],
    image: '/projects/ecommerce.jpg',
    year: '2025',
  },
  {
    id: 'portfolio',
    number: '03',
    title: 'Personal Portfolio',
    subtitle: 'Interactive React.js Showcase',
    role: 'Frontend & UI Developer',
    category: 'React.js & GSAP Web App',
    stack: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
    blurb:
      'Responsive portfolio website showcasing technical skills, projects, and professional experience with a clean, modern interface.',
    overview:
      'An interactive developer portfolio built with React.js, Tailwind CSS, GSAP, and Lenis smooth scrolling to present experience, projects, tools, and AI workflows in an editorial layout.',
    challenge:
      'Presenting technical skills, work experience, and project case studies in a memorable, high-contrast interface without sacrificing readability or mobile responsiveness.',
    solution:
      'Crafted a modular React component architecture with scroll-driven GSAP animations, light/dark theme support, interactive detail modals, and a physics-based tech playground.',
    highlights: [
      'Designed and developed a responsive portfolio website showcasing technical skills, projects, and professional experience.',
      'Created a clean, modern interface with layouts optimized for desktop and mobile devices.',
      'Crafted smooth scroll-driven transitions, kinetic marquees, and interactive UI micro-animations.',
      'Built clickable project case-study and experience detail modals with keyboard navigation.',
    ],
    deliverables: [
      'Editorial Light/Dark Theme System',
      'GSAP ScrollTrigger & Kinetic Animations',
      'Interactive Experience & Project Detail Modals',
      'Responsive Mobile-First Layout',
    ],
    image: '/projects/portfolio.jpg',
    github: 'https://github.com/jananigowthaman/portfolio',
    year: '2025',
  },
];

export const SERVICES = [
  {
    number: '01',
    title: 'Full Stack Web Apps',
    description:
      'End-to-end web applications architected with Laravel, PHP, MySQL, and REST APIs—built for reliability, clean data modeling, and speed.',
    tags: ['Laravel', 'PHP', 'MySQL', 'REST API'],
  },
  {
    number: '02',
    title: 'Modern Frontend UI',
    description:
      'Responsive, accessible, and animated interfaces using React.js, JavaScript, HTML5, CSS3, and Bootstrap that feel effortless on every screen.',
    tags: ['React.js', 'JavaScript', 'Bootstrap', 'CSS3'],
  },
  {
    number: '03',
    title: 'E-Commerce & CMS',
    description:
      'Custom Laravel storefronts with admin panels alongside tailored WordPress CMS platforms designed for easy client content workflows.',
    tags: ['E-Commerce', 'Admin Panels', 'WordPress'],
  },
  {
    number: '04',
    title: 'Deployment & Growth',
    description:
      'Production deployment, ongoing maintenance, technical SEO, creative designs, social media marketing, and Meta Ads support.',
    tags: ['Deployment', 'SEO', 'Meta Ads', 'Canva'],
  },
];

export const TECH_STACK = [
  {
    category: 'Frontend',
    items: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'React.js'],
  },
  {
    category: 'Backend & APIs',
    items: ['Laravel', 'PHP', 'REST API Integration'],
  },
  {
    category: 'Database',
    items: ['MySQL'],
  },
  {
    category: 'Platforms & Tools',
    items: ['WordPress', 'Git', 'Power BI', 'Canva'],
  },
  {
    category: 'AI Tools',
    items: ['ChatGPT', 'Claude', 'Antigravity', 'CursorAI', 'Codex', 'Perplexity'],
  },
  {
    category: 'Additional',
    items: ['SEO', 'Deployment', 'Creative Designs', 'Social Media Marketing', 'Meta Ads'],
  },
];

export const AI_TOOLS_SHOWCASE = [
  {
    name: 'CursorAI',
    tag: 'AI Code Editor',
    description:
      'Multi-file refactoring, inline generation, and rapid full-stack prototyping across Laravel and React.',
  },
  {
    name: 'Claude',
    tag: 'Architecture & Logic',
    description:
      'Deep reasoning for system architecture, database schema design, and clean backend business logic.',
  },
  {
    name: 'Antigravity',
    tag: 'Agentic Engineering',
    description:
      'Autonomous end-to-end feature building, UI polish, and automated build verification.',
  },
  {
    name: 'ChatGPT',
    tag: 'Rapid Ideation',
    description:
      'Fast brainstorming, API debugging, SQL query optimization, and copywriting support.',
  },
  {
    name: 'Codex',
    tag: 'Code Synthesis',
    description:
      'Boilerplate generation, test scaffolding, and repetitive CRUD acceleration.',
  },
  {
    name: 'Perplexity',
    tag: 'Technical Research',
    description:
      'Cited documentation lookups, package comparisons, and up-to-date framework best practices.',
  },
];

export const EXPERIENCE = [
  {
    role: 'Technology Associate',
    company: 'WeGeni – IT Services & Consulting (OPC) Private Limited',
    location: 'Namakkal',
    period: 'January 2025 – Present',
    summary:
      'Building and maintaining production websites, e-commerce platforms, and CMS solutions for clients—handling everything from database-backed Laravel & PHP features to deployment and SEO.',
    points: [
      'Develop and maintain responsive websites, e-commerce platforms, and CMS solutions using Laravel, PHP, Bootstrap, and MySQL.',
      'Build frontend interfaces and backend functionality that meet client project requirements.',
      'Support website deployment and ongoing maintenance, along with SEO and digital marketing activities.',
      'Collaborate with clients and team members to deliver project requirements and improve website usability.',
    ],
    workstreams: [
      {
        id: 'web-ecommerce-cms',
        number: '01',
        category: 'Web & Storefronts',
        title: 'Responsive Websites, E-Commerce & CMS',
        summary:
          'Developed and maintained responsive client websites, custom e-commerce platforms, and CMS solutions.',
        stack: ['HTML5', 'CSS3', 'Bootstrap', 'React.js', 'WordPress'],
        details: [
          'Built responsive, mobile-first client websites and custom CMS solutions tailored to business workflows.',
          'Engineered e-commerce storefronts with product listings, user authentication, and admin management panels.',
          'Ensured cross-browser compatibility and consistent layout behavior across desktop and mobile devices.',
        ],
      },
      {
        id: 'backend-and-api',
        number: '02',
        category: 'Server & Data',
        title: 'Backend and API',
        summary:
          'Built scalable server-side logic, relational databases, and REST API integrations for client applications.',
        stack: ['Laravel', 'PHP', 'MySQL', 'REST API'],
        details: [
          'Architected structured MySQL schemas, migrations, and clean Laravel/PHP controllers.',
          'Implemented secure backend validation, authentication flows, and CRUD workflows.',
          'Built and integrated REST APIs to connect frontend interfaces with backend services.',
        ],
      },
      {
        id: 'deployment-and-maintenance',
        number: '03',
        category: 'Operations',
        title: 'Deployment and Maintenance',
        summary:
          'Managed production website launches, server configuration updates, and ongoing technical maintenance.',
        stack: ['Deployment', 'Git', 'PHP', 'MySQL'],
        details: [
          'Handled production deployments, environment setup, and live website launches.',
          'Performed routine maintenance, bug fixes, and performance updates across client sites.',
          'Maintained clean version-controlled codebases using Git for reliable rollouts.',
        ],
      },
      {
        id: 'analytics-and-seo',
        number: '04',
        category: 'Insights & Search',
        title: 'Analytics and SEO',
        summary:
          'Applied technical SEO best practices and analytics reporting to track and improve site visibility.',
        stack: ['SEO', 'Power BI', 'Analytics'],
        details: [
          'Implemented on-page SEO fundamentals, metadata structure, and page-speed improvements.',
          'Tracked website and campaign performance metrics using Power BI and analytics tools.',
          'Identified optimization opportunities to improve organic search visibility and engagement.',
        ],
      },
      {
        id: 'marketing-and-design-creatives',
        number: '05',
        category: 'Growth & Visuals',
        title: 'Marketing and Design Creatives',
        summary:
          'Supported digital marketing campaigns with Meta Ads execution, social media content, and design creatives.',
        stack: ['Meta Ads', 'Social Media Marketing', 'Canva', 'Creative Designs'],
        details: [
          'Designed engaging promotional graphics and brand creatives using Canva.',
          'Supported Meta Ads campaigns and social media marketing initiatives for client growth.',
          'Aligned visual creatives with campaign messaging to boost audience reach and clicks.',
        ],
      },
      {
        id: 'team-and-client-management',
        number: '06',
        category: 'Delivery & UX',
        title: 'Team and Client Management',
        summary:
          'Collaborated directly with clients and cross-functional team members to deliver requirements and refine usability.',
        stack: ['Client Delivery', 'Team Collaboration', 'UI/UX'],
        details: [
          'Worked closely with clients to gather project requirements, clarify scope, and provide progress updates.',
          'Coordinated with team members to deliver features on schedule and resolve blockers.',
          'Audited and improved website navigation, responsiveness, and overall user experience.',
        ],
      },
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'B.E. in Computer Science and Engineering',
    institution: 'Sri Shanmugha College of Engineering and Technology, Salem',
    period: 'June 2021 – June 2025',
    score: 'CGPA: 8.63 / 10',
  },
  {
    degree: 'Higher Secondary (Computer Science)',
    institution: 'Government Girls Higher Secondary School, Tiruchengode',
    period: 'June 2020 – May 2021',
    score: 'Score: 91.1%',
  },
];

export const PLAYGROUND_BOXES = [
  { id: 'laravel', label: 'Laravel', short: 'Lv', dark: true },
  { id: 'react', label: 'React.js', short: 'Re', dark: false },
  { id: 'php', label: 'PHP', short: 'PHP', dark: true },
  { id: 'mysql', label: 'MySQL', short: 'SQL', dark: false },
  { id: 'js', label: 'JavaScript', short: 'JS', dark: true },
  { id: 'bootstrap', label: 'Bootstrap', short: 'Bs', dark: false },
  { id: 'wordpress', label: 'WordPress', short: 'WP', dark: true },
  { id: 'git', label: 'Git', short: 'Git', dark: false },
  { id: 'rest', label: 'REST API', short: 'API', dark: true },
  { id: 'powerbi', label: 'Power BI', short: 'BI', dark: false },
  { id: 'seo', label: 'SEO', short: 'SEO', dark: true },
  { id: 'ai', label: 'AI Tools', short: 'AI', dark: false },
];
