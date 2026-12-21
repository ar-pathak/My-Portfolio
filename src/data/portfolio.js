export const PROFILE = {
  name: 'Arsan Pathak',
  handle: 'arsan.dev',
  role: 'Full-Stack MERN Developer',
  availability: 'Available for Freelance & Full-Stack Roles',
  headline: 'Arsan Pathak — Full-Stack MERN Developer building scalable, real-time web systems.',
  subheadline:
    'Architecting production-grade web apps, real-time collaboration tools, and multi-LLM AI workspaces with clean code and automated testing.',
  location: 'Azamgarh, Uttar Pradesh, India',
  locationNote: 'Open to Remote & Relocation',
  email: 'pathakarsan@gmail.com',
  phone: '+91 90054 10388',
  phoneHref: '+919005410388',
  resumeUrl: '/Arsan_Pathak_Resume.pdf',
  github: 'https://github.com/ar-pathak',
  linkedin: 'https://linkedin.com/in/pathakarsan',
  copyright: '© 2026 Arsan Pathak',
};

export const NAV_LINKS = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'open-source', label: 'Open Source', href: '#open-source' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const METRICS = [
  {
    value: '219+',
    label: 'REST Endpoints Architected',
    meta: '19 backend modules',
  },
  {
    value: '264',
    label: 'Automated Test Files',
    meta: 'Jest, Vitest, Supertest',
  },
  {
    value: '8+',
    label: 'Languages Supported',
    meta: 'AI Code Review Workspace',
  },
  {
    value: '2',
    label: 'Merged Open-Source PRs',
    meta: 'Production repositories',
  },
];

export const PROJECTS = [
  {
    id: 'aurora',
    index: '01',
    title: 'Aurora',
    subtitle: 'Full-Stack MERN Collaboration Platform',
    tagline:
      'Multi-tenant workspace platform combining project orchestration, analytics, social feeds, real-time messaging, and WebRTC audio-video calling.',
    liveUrl: 'https://mern-stack-cloud-based-task-manager.vercel.app',
    githubUrl: 'https://github.com/ar-pathak/MERN-Stack-Cloud-Based-Task-Manager-Application',
    featured: true,
    year: '2026',
    role: 'Full-Stack Architect',
    stats: [
      { value: '219', label: 'REST Endpoints' },
      { value: '28', label: 'MongoDB Models' },
      { value: '19', label: 'Backend Modules' },
      { value: '264', label: 'Test Files' },
    ],
    stack: [
      'React',
      'Redux Toolkit',
      'Node.js',
      'Express',
      'MongoDB',
      'Socket.IO',
      'WebRTC',
      'Jest',
      'Vitest',
      'Cloudinary',
      'Nodemailer',
    ],
    highlights: [
      'Multi-tenant platform spanning 4 core areas (Workspaces, Task Management, Analytics, Social Feed) across 19 backend modules, 219 REST endpoints, and 28 MongoDB models.',
      '4-tier RBAC (Owner, Admin, Member, Viewer) with JWT access/refresh token rotation, HTTP-only cookies, Google/GitHub OAuth, and layered rate limiting.',
      'Real-time chat, live notifications, typing indicators, read receipts, and 1:1/group audio-video calling via Socket.IO & WebRTC.',
      '264 automated unit & integration test files ensuring release reliability.',
    ],
    architecture: [
      {
        layer: 'Access & Security',
        detail:
          '4-tier RBAC (Owner, Admin, Member, Viewer) enforced at route and resource level with JWT access/refresh token rotation, HTTP-only cookies, Google/GitHub OAuth, and layered rate limiting.',
      },
      {
        layer: 'Domain Architecture',
        detail:
          'Modular MVC structure separating 19 domain backend modules across Workspaces, Task Management, Analytics, and Social Feed backed by 28 relational Mongoose schemas.',
      },
      {
        layer: 'Real-Time Transport',
        detail:
          'Event-driven Socket.IO channels power instant chat, typing indicators, read receipts, and live notifications, paired with WebRTC signaling for 1:1 and group audio-video calls.',
      },
      {
        layer: 'Media & Verification',
        detail:
          'Cloud asset pipelines with Cloudinary, transactional workflows via Nodemailer, and 264 automated test files spanning Jest, Vitest, and Supertest.',
      },
    ],
  },
  {
    id: 'devynix-ai',
    index: '02',
    title: 'Devynix-AI',
    subtitle: 'Multi-LLM AI Code Review Workspace',
    tagline:
      'Resilient AI-powered code review environment featuring automated multi-provider rotation, inline Monaco annotations, and one-click code fixes.',
    liveUrl: 'https://devynix-ai.vercel.app',
    githubUrl: 'https://github.com/ar-pathak/Devynix-AI',
    featured: false,
    year: '2026',
    role: 'Creator & Full-Stack Developer',
    stats: [
      { value: '3', label: 'LLM Providers' },
      { value: '8+', label: 'Languages' },
      { value: '1-Click', label: 'Code Fixes' },
    ],
    stack: [
      'React',
      'Monaco Editor',
      'Node.js',
      'Express',
      'GitHub Models',
      'Groq',
      'Gemini API',
    ],
    highlights: [
      'Automated multi-LLM provider rotation and fallback pipeline across GitHub Models, Groq, and Gemini.',
      'Interactive Monaco Editor workspace with snippet-level highlighting, hover insights, and one-click AI code replacements.',
      'Polyglot code analysis supporting 8+ languages including TypeScript, Go, and Rust.',
    ],
    architecture: [
      {
        layer: 'LLM Failover Pipeline',
        detail:
          'Unified Express orchestration layer rotating across GitHub Models, Groq, and Gemini API with automatic fallback when rate limits or upstream errors occur.',
      },
      {
        layer: 'Monaco Editor Integration',
        detail:
          'Custom Monaco decorations render snippet-level issue highlighting, contextual hover insights, and direct one-click AI replacement edits inside the editor buffer.',
      },
      {
        layer: 'Polyglot Analysis',
        detail:
          'Structured review prompts tuned across 8+ programming languages including TypeScript, JavaScript, Python, Go, and Rust with clean diagnostic output.',
      },
    ],
  },
];

export const OPEN_SOURCE = [
  {
    id: 'kireitab',
    repo: 'khdxsohee/KireiTab',
    title: 'KireiTab',
    category: 'Browser Extension',
    url: 'https://github.com/khdxsohee/KireiTab',
    status: 'Merged',
    impact: '50+ HD Wallpapers',
    points: [
      'Refactored image storage from chrome.storage.local to IndexedDB, bypassing the 5MB browser quota to support 50+ HD wallpapers.',
      'Eliminated memory leaks and improved load speeds via Blob-based storage and on-demand fetching.',
    ],
    tags: ['IndexedDB', 'Blob API', 'Chrome Storage', 'Performance'],
  },
  {
    id: 'lets-talk-cdc',
    repo: 'sandgraal/Lets-Talk-CDC-Change-Feed-Playground',
    title: 'Lets-Talk-CDC',
    category: 'Change Feed Playground',
    url: 'https://github.com/sandgraal/Lets-Talk-CDC-Change-Feed-Playground',
    status: 'Merged',
    impact: 'A11y & 60fps UI',
    points: [
      'Implemented GPU-accelerated CSS animations and accessibility (A11y) compliance for interactive components.',
    ],
    tags: ['CSS Animations', 'GPU Compositing', 'A11y', 'UI Polish'],
  },
];

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    code: '01',
    title: 'Frontend',
    description: 'Accessible, responsive interfaces and predictable state management.',
    span: 'lg:col-span-4',
    items: [
      'React.js',
      'Redux Toolkit',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Vite',
    ],
  },
  {
    id: 'backend',
    code: '02',
    title: 'Backend',
    description: 'Modular API design, authentication flows, and clean server architecture.',
    span: 'lg:col-span-4',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Authentication',
      'OAuth 2.0',
      'MVC Architecture',
    ],
  },
  {
    id: 'database',
    code: '03',
    title: 'Database',
    description: 'Relational document modeling, query tuning, and client-side storage.',
    span: 'lg:col-span-4',
    items: [
      'MongoDB',
      'Mongoose',
      'Schema Design',
      'Query Optimization',
      'IndexedDB',
    ],
  },
  {
    id: 'realtime-cloud',
    code: '04',
    title: 'Real-Time & Cloud',
    description: 'Low-latency bi-directional transport, media pipelines, and messaging.',
    span: 'lg:col-span-6',
    items: ['Socket.IO', 'WebRTC', 'Cloudinary', 'Nodemailer'],
  },
  {
    id: 'testing-devops',
    code: '05',
    title: 'Testing & DevOps',
    description: 'Automated test suites, version control, API validation, and deployments.',
    span: 'lg:col-span-6',
    items: [
      'Jest',
      'Vitest',
      'Supertest',
      'Git',
      'GitHub',
      'Postman',
      'Vercel',
      'Render',
    ],
  },
];

export const EDUCATION = [
  {
    id: 'mca',
    period: '2026 – 2028',
    status: 'Pursuing',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    detail: 'Deepening systems engineering, distributed computing, and software architecture fundamentals.',
  },
  {
    id: 'bsc',
    period: 'Undergraduate',
    status: 'Completed',
    degree: 'Bachelor of Science (BSc)',
    institution: 'Maharaja Suhel Dev State University, Azamgarh',
    detail: 'Built strong analytical and quantitative foundations transitioning into full-stack engineering.',
  },
];
