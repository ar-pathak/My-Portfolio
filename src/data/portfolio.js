export const PROFILE = {
  name: 'Arsan Pathak',
  handle: 'arsan.dev',
  role: 'Full-Stack MERN Developer',
  availability: 'Available for Freelance & Full-Stack',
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
    value: '219',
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
      'Multi-tenant workspace platform unifying project management, analytics, social feeds, real-time messaging, and WebRTC audio-video calling.',
    liveUrl: 'https://mern-stack-cloud-based-task-manager.vercel.app',
    githubUrl: 'https://github.com/ar-pathak/MERN-Stack-Cloud-Based-Task-Manager-Application',
    previewImage: '/screenshots/aurora.png',
    year: '2026',
    role: 'Full-Stack Architect',
    stats: [
      { value: '219', label: 'REST Endpoints' },
      { value: '28', label: 'Mongoose Models' },
      { value: '19', label: 'Backend Modules' },
      { value: '4-Tier', label: 'RBAC' },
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
      'Multi-tenant architecture spanning 4 core areas: Workspaces, Task Management, Analytics, and Social Feed.',
      '4-tier RBAC (Owner, Admin, Member, Viewer) with JWT access/refresh token rotation, HTTP-only cookies, Google/GitHub OAuth, and layered rate limiting.',
      'Real-time chat, live notifications, typing indicators, read receipts, and 1:1/group audio-video calling via Socket.IO & WebRTC.',
      'Cloud media handling with Cloudinary and transactional emails via Nodemailer, backed by automated unit & integration testing.',
    ],
    caseStudy: [
      {
        stage: 'Challenge',
        detail:
          'Coordinate Workspaces, Task Management, Analytics, and a Social Feed inside a single multi-tenant platform with strict role boundaries and low-latency team communication.',
      },
      {
        stage: 'Architecture / Decision',
        detail:
          'Organized into a modular MVC backend with 19 domain modules, 219 REST endpoints, and 28 referenced Mongoose models. Enforced 4-tier RBAC via JWT access/refresh token rotation in HTTP-only cookies, Google/GitHub OAuth, and layered rate limiting. Paired Socket.IO event channels with WebRTC signaling for chat, presence, and 1:1/group calls.',
      },
      {
        stage: 'Verification',
        detail:
          'Validated across 264 automated unit and integration test files using Jest, Vitest, and Supertest to guard release reliability across auth, API, and UI flows.',
      },
    ],
  },
  {
    id: 'devynix-ai',
    index: '02',
    title: 'Devynix-AI',
    subtitle: 'Multi-LLM AI Code Review Workspace',
    tagline:
      'AI-powered code review environment featuring automated multi-provider rotation, inline Monaco annotations, and one-click code replacements.',
    liveUrl: 'https://devynix-ai.vercel.app',
    githubUrl: 'https://github.com/ar-pathak/Devynix-AI',
    previewImage: '/screenshots/devynix-ai.png',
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
      'Automated provider rotation and fallback pipeline across GitHub Models, Groq, and Gemini API to stay resilient under rate limits.',
      'Interactive Monaco Editor workspace with snippet-level highlighting, contextual hover insights, and one-click AI code replacements.',
      'Polyglot review workflow covering TypeScript, Go, Rust, and 5+ additional languages.',
    ],
    caseStudy: [
      {
        stage: 'Challenge',
        detail:
          'Single-provider AI review apps stall when rate limits or upstream errors strike, and plain text review responses force developers to copy-paste fixes manually.',
      },
      {
        stage: 'Architecture / Decision',
        detail:
          'Built a unified Express orchestration layer that rotates across GitHub Models, Groq, and Gemini API with automatic failover. Integrated custom Monaco Editor decorations for snippet-level issue highlights, hover insights, and direct one-click buffer replacements.',
      },
      {
        stage: 'Verification',
        detail:
          'Tuned structured review diagnostics across 8+ languages including TypeScript, JavaScript, Python, Go, and Rust inside an interactive live workspace.',
      },
    ],
  },
];

export const OPEN_SOURCE = [
  {
    id: 'kireitab',
    displayRepo: 'khdxsohee/KireiTab',
    title: 'KireiTab',
    category: 'Browser Extension',
    // TODO: replace with merged PR URL (e.g., https://github.com/khdxsohee/KireiTab/pull/<id>)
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
    displayRepo: 'sandgraal/Lets-Talk-CDC',
    title: 'Lets-Talk-CDC',
    category: 'Change Feed Playground',
    // TODO: replace with merged PR URL (e.g., https://github.com/sandgraal/Lets-Talk-CDC-Change-Feed-Playground/pull/<id>)
    url: 'https://github.com/sandgraal/Lets-Talk-CDC-Change-Feed-Playground',
    status: 'Merged',
    impact: 'A11y & GPU-accelerated UI',
    points: [
      'Implemented GPU-accelerated CSS animations for smoother interactive state transitions.',
      'Added accessibility (A11y) improvements with prefers-reduced-motion support and keyboard focus-visible states.',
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
    description: 'Document modeling, query tuning, and client-side storage.',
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
