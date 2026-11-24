/**
 * Single source of truth for all portfolio content.
 * Update this file to change text, projects, skills or links —
 * no component code needs to change.
 */

export const profile = {
  name: 'Dhirajkumar Patil',
  role: 'Senior Payments Platform Engineer',
  tagline: '.NET Core & C# · Fintech · Microservices · Full-Stack Product Engineering',
  designation: 'Senior Consultant III (Payments Engineer)',
  company: 'Ernst & Young (EY)',
  client: 'Mastercard',
  location: 'Pune, India',
  email: 'dpdhirajpatil@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/dhirajpatil-in',
  github: 'https://github.com/dpdhirajpatil',
  resume: './Dhirajkumar_Patil_Resume.pdf',
  relocation: ['Canada', 'UAE / Gulf', 'Finland / Europe'],
  openToRemote: true,
};

export const hero = {
  heading: 'Building Scalable Financial Systems & Digital Products.',
  intro:
    "I'm Dhirajkumar Patil, a Senior Payments Platform Engineer with 6 years of experience building enterprise-grade financial systems, cross-border payment platforms, scalable APIs and full-stack digital products.",
  specializations: [
    '.NET & C# Engineering',
    'Cross-Border Payments',
    'Microservices Architecture',
    'Full-Stack Product Development',
  ],
  stats: [
    { value: '6+', label: 'Years experience' },
    { value: 'Mastercard', label: 'Payments platform' },
    { value: 'Banking', label: 'Enterprise experience' },
    { value: '4 platforms', label: 'API · Web · Android · iOS' },
  ],
};

export const about = {
  headline: 'From Enterprise Payment Infrastructure to Building Products End-to-End.',
  paragraphs: [
    'For six years I have built software where correctness has a cost: payment flows, banking integrations and transaction systems that move real money. Today I work as a Senior Consultant III at EY on Mastercard’s Direct Exchange cross-border remittance platform, designing the integration APIs behind cash pick-up, bank deposit, third-party bank deposit and mobile wallet payouts.',
    'Most of that work is backend engineering in .NET and C#: microservices, partner-facing REST APIs, legacy modernisation and careful data design in SQL Server. I have also led Angular front-end delivery, mentored engineers and helped teams adopt AI-assisted development with GitHub Copilot, Cursor and Claude Code.',
    'Outside enterprise work I build complete products on my own. Poshan for Life is a health and nutrition platform I designed and built end to end — a Java and Spring Boot API, an Angular web portal, a Kotlin Android app and a SwiftUI iOS app.',
  ],
  identities: [
    {
      title: 'The Payments Engineer',
      body: 'Cross-border remittance, banking APIs, partner onboarding and transaction lifecycles at enterprise scale.',
    },
    {
      title: 'The Software Architect',
      body: 'Legacy modernisation, microservices and backend systems designed to be reliable and easy to reason about.',
    },
    {
      title: 'The Product Builder',
      body: 'Complete products shipped alone across backend, web, Android and iOS.',
    },
  ],
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  client?: string;
  location: string;
  promotions?: { title: string; date: string }[];
  points: string[];
  stack: string[];
  featured?: boolean;
};

export const experience: Experience[] = [
  {
    company: 'EY — Ernst & Young',
    role: 'Senior Consultant III · Payments Engineer',
    period: 'June 2024 – Present',
    client: 'Mastercard — Cross-Border Services, Direct Exchange (DX) Remittance Platform',
    location: 'Pune, India',
    featured: true,
    promotions: [
      { title: 'Senior Consultant II', date: '2025' },
      { title: 'Senior Consultant III', date: 'October 2026' },
    ],
    points: [
      'Designed and maintained integration APIs for Cash Pick-Up, Bank Deposit, Third-Party Bank Deposit and Mobile Wallet payouts.',
      'Worked on Mastercard’s Direct Exchange remittance platform supporting international money movement.',
      'Executed the DX1 → DX1.5 → DX2 platform migration.',
      'Modernised legacy applications from .NET Framework 4.8 to .NET 6+.',
      'Integrated multiple banking APIs into the Onboard Payer application.',
      'Managed the Remittance Service Provider (RSP) lifecycle: credentials, transaction routing, partner onboarding and compliance alignment.',
      'Used GitHub Copilot and Claude Code for AI-assisted development, contributing to roughly 30% faster feature delivery.',
      'Worked on ISO-aligned API contracts and zero-downtime deployments with payments compliance, QA and product teams.',
    ],
    stack: ['.NET 6+', '.NET 5', '.NET Framework 4.8', 'C#', 'ASP.NET Web API', 'SQL Server', 'PostgreSQL', 'MongoDB', 'Azure', 'AWS', 'Git', 'CI/CD'],
  },
  {
    company: 'Fino Payments Bank',
    role: 'Senior Software Engineer (Assistant Manager)',
    period: 'February 2022 – June 2024',
    location: 'Pune, India',
    points: [
      'Sole architect and lead engineer of the Partner API Portal — a microservices platform for Fino-to-other-bank interbank transactions.',
      'Implemented real-time and historical reporting APIs and partner onboarding workflows.',
      'Led migration of the Payment Bank Core from .NET 4.0 WCF to .NET Core 5 Web API.',
      'Built transaction history functionality handling millions of records.',
      'Built a standalone bulk user-data insertion application.',
      'Led Angular development across two concurrent projects; mentored junior engineers and set coding standards.',
      'Took part in sprint planning, estimation, code reviews, UAT and deployments.',
    ],
    stack: ['.NET Core 5', '.NET 8', 'WCF', 'Microservices', 'Angular 13+', 'TypeScript', 'SQL Server', 'Git', 'IIS'],
  },
  {
    company: 'Talent Sketchers',
    role: 'Software Engineer',
    period: 'January 2021 – February 2022',
    client: 'Fino Payments Bank',
    location: 'Pune, India',
    points: [
      'Built the Short-Link Application for SMS notifications in CashIn workflows.',
      'Initiated and delivered the CMS Portal with Angular 13 and .NET 5 Web API.',
      'Developed transaction history, bulk uploads and CashIn/CashOut functionality.',
      'Worked with the client’s CMS team through Agile delivery.',
    ],
    stack: ['.NET WCF', '.NET 5 Web API', 'Angular 10/13', 'SQL Server', 'Git', 'IIS'],
  },
];

export type ProjectId = 'poshan' | 'mastercard' | 'partner' | 'migration' | 'cms';

export type Project = {
  id: ProjectId;
  badge: string;
  title: string;
  subtitle: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  link?: { label: string; href: string };
  groups?: { title: string; items: string[] }[];
  note?: string;
};

export const projects: Project[] = [
  {
    id: 'poshan',
    badge: 'Featured independent project',
    title: 'Poshan for Life',
    subtitle: 'Multi-platform health & nutrition platform',
    period: 'July 2026 – Present',
    summary:
      'A complete platform I designed and built as the sole developer: one Spring Boot API serving an Angular portal for admins and doctors, an Android app and an iOS app for patients.',
    highlights: ['22 REST controllers', '20 Flyway migrations', 'JWT + role-based access', '95+ commits'],
    stack: ['Java 25', 'Spring Boot 3.4', 'PostgreSQL', 'Angular 18', 'Kotlin', 'Jetpack Compose', 'SwiftUI'],
    link: { label: 'View on GitHub', href: 'https://github.com/dpdhirajpatil/PoshanForLife' },
    groups: [
      {
        title: 'Backend API',
        items: [
          'Java 25 and Spring Boot 3.4, 22 REST controllers',
          'Spring Security with JWT access and refresh tokens',
          'Role-based access control for Admin, Doctor and Patient',
          'Bucket4j rate limiting',
          'PostgreSQL on Supabase with 20 versioned Flyway migrations',
          'OpenAPI / Swagger documentation',
          'Apache PDFBox health report generation',
          'JUnit and Mockito tests',
        ],
      },
      {
        title: 'Angular web portal',
        items: ['Angular 18 standalone components', 'Angular Material', 'Chart.js dashboards', 'Admin and doctor portals'],
      },
      {
        title: 'Android app',
        items: [
          'Kotlin and Jetpack Compose',
          'Hilt dependency injection',
          'Retrofit / OkHttp networking',
          'Room offline storage',
          'WorkManager reminders',
          'Health Connect activity sync',
          'CameraX',
          'Multiple UI themes',
        ],
      },
      {
        title: 'iOS app',
        items: ['SwiftUI with MVVM', 'async/await networking', 'Keychain token storage', 'Concurrency-safe token refresh', 'Swift Charts'],
      },
      {
        title: 'Integrations & workflow',
        items: ['Firebase Cloud Messaging', 'PDF health reports', 'Claude Code and prompt-driven development', '95+ Git commits'],
      },
    ],
  },
  {
    id: 'mastercard',
    badge: 'Enterprise · EY for Mastercard',
    title: 'Cross-Border Services',
    subtitle: 'Cross-border remittance API platform',
    period: '2024 – Present',
    summary:
      'Integration APIs for Mastercard’s Direct Exchange platform, which moves money internationally through four payout methods. I work on bank API integrations, RSP onboarding, transaction routing and the multi-phase platform migration.',
    highlights: ['4 payout methods', 'DX1 → DX1.5 → DX2', '.NET 4.8 → .NET 6+', 'Zero-downtime releases'],
    stack: ['C#', '.NET 6+', 'ASP.NET Web API', 'SQL Server', 'PostgreSQL', 'MongoDB', 'Azure', 'AWS'],
    note: 'Diagrams are simplified conceptual illustrations, not Mastercard’s internal architecture.',
    groups: [
      {
        title: 'What I work on',
        items: [
          'Integration APIs for each payout method',
          'Bank API integrations, including the Onboard Payer application',
          'Remittance Service Provider (RSP) onboarding and credentials',
          'Transaction routing across payout networks',
          'DX1 → DX1.5 → DX2 migration',
          '.NET Framework 4.8 to .NET 6+ modernisation',
          'ISO-aligned API contracts',
        ],
      },
    ],
  },
  {
    id: 'partner',
    badge: 'Fino Payments Bank',
    title: 'Partner API Portal',
    subtitle: 'Microservices-based interbank API platform',
    period: '2022 – 2024',
    summary:
      'A platform for Fino-to-other-bank transactions with real-time and historical reporting APIs and partner onboarding workflows. I was the sole architect and lead engineer.',
    highlights: ['Sole architect', 'Real-time reporting APIs', 'Historical transaction APIs', 'Partner onboarding'],
    stack: ['.NET Core', 'C#', 'Microservices', 'SQL Server', 'REST APIs'],
    note: 'Architecture shown is a conceptual illustration.',
  },
  {
    id: 'migration',
    badge: 'Fino Payments Bank',
    title: 'Core Banking Migration',
    subtitle: 'Legacy WCF to modern .NET Web API',
    period: '2022 – 2024',
    summary:
      'Led the migration of the Payment Bank Core from .NET 4.0 WCF services to .NET Core 5 Web API, improving maintainability and scalability and making the platform cloud-ready.',
    highlights: ['.NET 4.0 WCF', '→ .NET Core 5 Web API', 'Improved maintainability', 'Cloud-ready'],
    stack: ['.NET 4.0 WCF', '.NET Core 5', 'ASP.NET Web API', 'SQL Server'],
  },
  {
    id: 'cms',
    badge: 'Talent Sketchers · client Fino',
    title: 'CMS Portal & Short-Link App',
    subtitle: 'Banking operations & CashIn/CashOut platform',
    period: '2021 – 2022',
    summary:
      'A full-stack portal for CMS clients to manage transaction histories, bulk-upload user data and run CashIn/CashOut operations, plus a Short-Link Application for SMS notifications in CashIn workflows.',
    highlights: ['Transaction history', 'Bulk user uploads', 'CashIn / CashOut', 'SMS short links'],
    stack: ['Angular 13', '.NET 5 Web API', 'SQL Server'],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['C#', 'Java', 'TypeScript', 'JavaScript', 'Kotlin', 'Swift', 'SQL'] },
  {
    group: 'Backend',
    items: ['.NET Core 5/6+/8', 'ASP.NET Web API', '.NET Framework 4.x', '.NET WCF', 'Spring Boot', 'Spring Security', 'RESTful APIs', 'JWT', 'Microservices'],
  },
  { group: 'Frontend', items: ['Angular 7/10/13/18', 'AngularJS', 'Angular Material', 'Chart.js', 'Bootstrap'] },
  { group: 'Mobile', items: ['Android', 'Kotlin', 'Jetpack Compose', 'Hilt', 'Room', 'iOS', 'SwiftUI', 'MVVM', 'Firebase Cloud Messaging'] },
  { group: 'Data', items: ['SQL Server', 'PostgreSQL', 'Supabase', 'MongoDB', 'Flyway', 'Stored Procedures', 'Query Optimisation', 'Indexing'] },
  { group: 'Cloud', items: ['Microsoft Azure', 'Azure App Services', 'Azure SQL', 'Azure Blob Storage', 'AWS S3', 'AWS EC2'] },
  {
    group: 'Architecture',
    items: ['Microservices', 'REST API Design', 'MVC', 'MVVM', 'SOA', 'Event-Driven Design', 'API Gateway Patterns', 'Role-Based Access Control'],
  },
  {
    group: 'DevOps & Tools',
    items: ['Git', 'GitHub', 'Azure DevOps', 'VSTS/TFS', 'CI/CD Pipelines', 'IIS', 'Postman', 'Swagger/OpenAPI', 'JUnit', 'Mockito'],
  },
];

export const aiTools = [
  { name: 'GitHub Copilot', use: 'Inline generation and refactoring in daily API work' },
  { name: 'Cursor', use: 'AI-native editing across larger code changes' },
  { name: 'Claude Code', use: 'Agentic, prompt-driven development; used to build Poshan for Life' },
];

export const highlights = [
  { value: '6', unit: 'years', label: 'Professional software engineering experience' },
  { value: '2', unit: 'promotions', label: 'At EY — Senior Consultant II (2025) and III (Oct 2026)' },
  { value: '~30%', unit: 'faster', label: 'Feature delivery with AI-assisted development at EY' },
  { value: 'Millions', unit: 'of records', label: 'Handled by the Fino transaction history module' },
  { value: '22', unit: 'controllers', label: 'Spring Boot REST controllers in Poshan for Life' },
  { value: '20', unit: 'migrations', label: 'Versioned Flyway database migrations in Poshan for Life' },
  { value: '95+', unit: 'commits', label: 'On Poshan for Life' },
];

export const certifications = [
  { title: 'Client Extraordinaire Award', issuer: 'EY', date: 'June 2026', kind: 'award' as const },
  { title: 'Microsoft Certified: Azure Fundamentals (AZ-900)', issuer: 'Microsoft', date: 'November 2022', kind: 'cert' as const },
  { title: 'AI Engineering — Bronze Learning Badge', issuer: 'EY', date: '2024', kind: 'badge' as const },
];

export const education = [
  { degree: 'Bachelor of Engineering — Computer Engineering', school: 'University of Mumbai', year: '2018' },
  { degree: 'Diploma in Computer Engineering', school: 'V.P.M.’s Polytechnic (MSBTE)', year: '2015' },
];

export const philosophy = [
  { title: 'Build for scale, not just function', body: 'A feature that works for ten partners should keep working for a hundred. I design data models and APIs with growth in mind from the first version.' },
  { title: 'Maintainable, testable code', body: 'Code is read far more than it is written. Clear boundaries and tests make change safe, especially in payment systems.' },
  { title: 'APIs shaped by the business', body: 'Good contracts mirror how the business actually works, so partners and product teams can integrate without learning the internals.' },
  { title: 'Modernise legacy systems thoughtfully', body: 'Migrations succeed in phases: run old and new side by side, verify each step and keep production stable throughout.' },
  { title: 'Own the whole lifecycle', body: 'From requirements to deployment and support, understanding every stage leads to better decisions at each one.' },
  { title: 'Use AI as a force multiplier', body: 'AI tools speed up delivery, but every generated change is reviewed, tested and understood before it ships.' },
  { title: 'Balance speed with quality', body: 'Ship incrementally and often, without cutting the corners that become expensive later.' },
];

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
