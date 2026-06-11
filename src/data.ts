import { Skill, Project, CaseStudy, Experience, EducationCertification, Testimonial } from "./types";
// @ts-ignore
import profileAvatar from "./assets/images/whatsapp_profile.jpeg";
// @ts-ignore
import immanuelAvatar from "./assets/images/immanuel_avatar.png";

export interface Profile {
  name: string;
  role: string;
  experienceYears: number;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  portfolio: string;
  avatar: string;
  summary: string;
  location: string;
  skillsTyping: string[];
}

export const profileData: Profile = {
  name: "Anantha Rajesh",
  role: "Software Developer",
  experienceYears: 3,
  email: "anantharajesh07@gmail.com",
  phone: "+91 75988 43135",
  linkedin: "https://www.linkedin.com/in/anantha-rajesh-s-1062a5202/",
  github: "https://github.com/Rajesh-1708",
  portfolio: "https://anantha-rajesh-portfolio-436247311353.asia-southeast1.run.app",
  avatar: profileAvatar,
  location: "Thoothukudi, Tamil Nadu, India",
  summary: "Full Stack Developer with 3+ years of experience designing, developing, and maintaining scalable web applications using Node.js, Angular, MongoDB, and PostgreSQL. Skilled in building secure RESTful APIs, real-time applications with WebSocket, responsive user interfaces, and performance-optimized backend services. Experienced in integrating third-party services, database design, authentication systems, and end-to-end application development. Passionate about writing clean, maintainable code, solving complex technical challenges, and continuously learning emerging technologies.",
  skillsTyping: [
    "JavaScript (ES6+) & TypeScript",
    "Angular & RxJS Applications",
    "Node.js & Express.js Backends",
    "MongoDB & PostgreSQL Databases",
    "Redis Cache Management & Performance",
    "Real-Time WebSocket Architectures",
    "Stripe Payments & Third-Party APIs",
    "AI-Assisted Engineering (Cursor, Cline, Augment)"
  ]
};

export const statsData = [
  { label: "Years of Experience", value: "3+", detail: "Full Stack Development" },
  { label: "Industrial Projects", value: "20+", detail: "SaaS, IoT, and Automation" },
  { label: "Core Tech Stack", value: "15+", detail: "Production-grade libraries" },
  { label: "System Performance", value: "93%", detail: "Optimized queries and responses" }
];

export const skillsData: Skill[] = [
  // Programming Languages
  { name: "JavaScript (ES6+)", category: "Programming Languages", level: 95, description: "Declarative variables, closures, prototypical inheritance, advanced asynchronous patterns, event loop execution." },
  { name: "TypeScript", category: "Programming Languages", level: 93, description: "Strict type safety, compiler settings, generics, utility types, abstract classes, structural interfaces." },
  { name: "HTML5", category: "Programming Languages", level: 95, description: "Semantic markup, DOM hierarchy structures, storage APIs, media integrations, accessibility standards." },
  { name: "CSS3", category: "Programming Languages", level: 91, description: "Flexbox, Grid distributions, logical responsive variables, keyframe animations, typography rules." },
  { name: "SCSS", category: "Programming Languages", level: 88, description: "Modular nesting rules, component-specific variables, abstract mixins, mathematical color operations." },

  // Frontend Technologies
  { name: "Angular", category: "Frontend Technologies", level: 92, description: "Stand-alone components, responsive signals, dynamic dependency injection, reactive forms validation, routing pipelines." },
  { name: "Angular Material", category: "Frontend Technologies", level: 89, description: "Component-driven layout elements, dynamic table datasources, modular alerts, styling custom wrappers." },
  { name: "Bootstrap", category: "Frontend Technologies", level: 86, description: "Column-based responsive grid alignments, navigation elements, rapid utility styling configurations." },
  { name: "RxJS", category: "Frontend Technologies", level: 91, description: "Asynchronous stream combinations, state buffering operators, subjects management, throttle control." },
  { name: "Responsive Web Design", category: "Frontend Technologies", level: 94, description: "Flexible layout styling, fluid padding rules, custom mobile break targets, retina screen adaptations." },

  // Backend Technologies
  { name: "Node.js", category: "Backend Technologies", level: 94, description: "Non-blocking single-threaded event processing, cluster scaling, thread orchestration, error lifecycles." },
  { name: "Express.js", category: "Backend Technologies", level: 93, description: "Surgical API routing logic, hierarchical controller setups, payload parsers, centralized error handlers." },
  { name: "RESTful APIs", category: "Backend Technologies", level: 95, description: "Hypermedia designs, standardized HTTP responses, advanced filtering query models, detailed Swagger docs." },
  { name: "WebSocket", category: "Backend Technologies", level: 90, description: "Bi-directional socket connections, client namespaces, broadcast grouping, server heartbeats." },
  { name: "JWT Authentication", category: "Backend Technologies", level: 93, description: "Cryptographic token signing, payload extraction, stateless authorization pipelines, sliding refresh scopes." },
  { name: "Role-Based Access Control (RBAC)", category: "Backend Technologies", level: 88, description: "Endpoint authorization filters, granular user privilege sets, data permission checks." },

  // Databases
  { name: "MongoDB", category: "Databases", level: 91, description: "NoSQL document representations, dynamic search queries, compound indexing, real-time replica change streams." },
  { name: "PostgreSQL", category: "Databases", level: 89, description: "Relational foreign constraints, optimized JOIN operations, advanced JSONB indexing, execution plan monitoring." },
  { name: "Mongoose", category: "Databases", level: 91, description: "Object-document schema validation, complex DB population streams, virtual property mappings." },
  { name: "Redis Cache Management", category: "Databases", level: 88, description: "High-performance memory key-value operations, TTL-based data invalidation, Pub/Sub channel coordination, session persistence layers, and API response caching." },
  { name: "Database Design & Optimization", category: "Databases", level: 90, description: "Data model normalizations, compound indices, redundant query elimination, connection pooling." },

  // Cloud & DevOps
  { name: "AWS (Basics)", category: "Cloud & DevOps", level: 80, description: "EC2 micro-computes, secure S3 asset buckets, foundational IAM credential restrictions." },
  { name: "Docker", category: "Cloud & DevOps", level: 85, description: "Multi-stage Dockerfile packaging, persistent volume binds, rapid network link bridges." },
  { name: "CI/CD Pipelines", category: "Cloud & DevOps", level: 82, description: "Automated test integration runners, build validation setups, zero-downtime deployment triggers." },
  { name: "Nginx", category: "Cloud & DevOps", level: 81, description: "Reverse proxy configurations, SSL handshake offloading, static server file routing rules." },

  // Version Control & Tools
  { name: "Git", category: "Version Control & Tools", level: 92, description: "Commit branching models, fast-forward merges, surgical cherry-picking, interactive rebase flows." },
  { name: "GitHub", category: "Version Control & Tools", level: 93, description: "Source repositories preservation, automated build actions, secure pull requests validation, team access controls." },
  { name: "Postman", category: "Version Control & Tools", level: 94, description: "Dynamic request parameter scripts, automated environment selections, collection assertions." },
  { name: "Trello", category: "Version Control & Tools", level: 88, description: "Visual task boards, project mapping, Kanban card workflows, and team collaboration pipelines." },
  { name: "VS Code", category: "Version Control & Tools", level: 95, description: "Surgical shortcuts customizations, local debugging connections, workspace profiling extensions." },
  { name: "Cursor, Cline & Augment", category: "Version Control & Tools", level: 96, description: "Advanced AI-assisted development utilizing custom system-instruction architectures, multi-agent systems, and cognitive model prompting to accelerate feature delivery loops." },

  // Payment & Third-Party Integrations
  { name: "Stripe Integration", category: "Payment & Integrations", level: 92, description: "Secure customer card ledgers, pricing subscription loops, dynamic invoice routing, webhooks validation." },
  { name: "Third-Party APIs", category: "Payment & Integrations", level: 91, description: "OAuth handshake connections, external data sync schedules, secure payload mappings." },
  { name: "n8n", category: "Payment & Integrations", level: 75, description: "Workflow automation, node-based event routing, webhook triggers, API integrations, and custom visual logic flows." },
  { name: "Mail Service (Nodemailer/SMTP)", category: "Payment & Integrations", level: 80, description: "Email templates design, SMTP server configurations, automated dunning notifications, and secure delivery protocols." },

  // Software Development
  { name: "Object-Oriented Programming (OOP)", category: "Software Development", level: 90, description: "SOLID principles implementation, class inheritance, abstract base interfaces, strict encapsulation patterns." },
  { name: "Design Patterns", category: "Software Development", level: 88, description: "Creative Singleton layouts, Observer state patterns, Factory builders, Strategy query patterns." },
  { name: "Agile/Scrum Methodologies", category: "Software Development", level: 89, description: "Active standup reviews, backlog tracking, user story estimations, velocity charts analysis." },
  { name: "Performance Optimization", category: "Software Development", level: 91, description: "Dynamic memory limit profiling, query cache distributions, network request bundling." },
  { name: "System Design", category: "Software Development", level: 88, description: "Horizontal compute scaling structures, state caching networks, relational and document boundary models." },
  { name: "Microservices Architecture", category: "Software Development", level: 85, description: "Decoupled specialized services, API gateway routing blocks, event messaging bridges." },
  { name: "Error Handling & Logging", category: "Software Development", level: 92, description: "Centralized server error middleware, standard log files persistence, granular error stacks tracking." },
  { name: "Unit Testing & Debugging", category: "Software Development", level: 89, description: "Strict unit testing assertions, local node runtime debugging breakpoints, stack inspections." }
];

export const projectsData: Project[] = [
  {
    id: "foodzippy",
    title: "Foodzippy: Multi-Tenant Whitelabel Restaurant Platform",
    description: "An enterprise-grade, multi-tenant whitelabel restaurant management and delivery platform. Features custom, independent portals for Super-admin global settings, individual Restaurant Admin configurations, customer frontends, and dynamic Delivery Partner tracking streams.",
    techStack: ["Node.js", "Express.js", "MongoDB", "Angular", "RxJS", "WebSockets", "JWT-RBAC", "Tailwind CSS"],
    architecture: "Multi-tenant logical database sharing with secure Role-Based Access Control (RBAC). Integrated event-driven Socket.io links to broadcast active user checkout statuses directly to both restaurant managers and matching delivery partner clients concurrently.",
    businessImpact: "Enabled standard scaling for multiple whitelabel partners instantaneously, boosting daily throughput capacity by 200% while cutting order dispatch turnarounds to under 90 seconds.",
    github: "https://github.com/anantharajesh07/foodzippy-whitelabel-platform",
    demo: "https://github.com/anantharajesh07/foodzippy-whitelabel-platform",
    highlightMetrics: "Orchestrates 4 distinct portals // Dual-channel WebSockets",
    displayColor: "from-rose-500 to-orange-500"
  },
  {
    id: "suvai-app",
    title: "Suvai: End-to-End Restaurant Delivery Ecosystem",
    description: "A fully customized unified food delivery and restaurant management ecosystem. Built with localized geo-queries and separate specialized sub-systems tracking Superadmin margins, restaurant owner catalog controls, customer listings, and delivery dispatcher tasks.",
    techStack: ["Node.js", "Express.js", "PostgreSQL", "Angular", "Angular Material", "Socket.io", "JSONB", "Bootstrap"],
    architecture: "Optimized relational schema using PostgreSQL custom indices to run efficient real-time coordinate matching. Decoupled microservice notifications alert delivery boys based on active order proximities.",
    businessImpact: "Successfully streamlined live dispatch tracking loops for over 15 local franchises, driving a 30% reduction in average customer delivery ETA.",
    github: "https://github.com/anantharajesh07/suvai-restaurant-app",
    demo: "https://github.com/anantharajesh07/suvai-restaurant-app",
    highlightMetrics: "Served 15+ local franchises // 30% reduction in live ETAs",
    displayColor: "from-teal-500 to-emerald-600"
  },
  {
    id: "parseeasy",
    title: "ParseEasy: AI Resume & Bill Information Extractor",
    description: "An advanced automated document intelligence service designed to ingest raw uploaded resumes and transactional bills, parsing, structuring, and mapping critical metadata schemas automatically with deep learning models.",
    techStack: ["Node.js", "Express.js", "OpenAI/Gemini API Proxy", "Tesseract OCR", "MongoDB", "Angular Client", "Tailwind CSS"],
    architecture: "Hierarchical file uploads processing queue utilizing cluster streams. Raw document pages are parsed with high-accuracy optical characters extraction, structured with zero-shot prompting queries, and validated securely before database writes.",
    businessImpact: "Replaced manual recruiter and accountant inputs, cutting average file read-and-register operations from 5 minutes per document to 4.2 seconds under high-accuracy ratings.",
    github: "https://github.com/anantharajesh07/parseeasy-extractor",
    demo: "https://github.com/anantharajesh07/parseeasy-extractor",
    highlightMetrics: "Sub-4.5s processing time // Automated metadata schemas",
    displayColor: "from-indigo-500 to-purple-600"
  },
  {
    id: "websocket-analytics",
    title: "Real-Time WebSocket Analytics Dashboard",
    description: "An intense, high-throughput monitoring platform that ingests live operation feeds and visualizes system status metrics with microsecond delays. Built to keep operational engineering systems and analytics fully synchronized.",
    techStack: ["Node.js", "Socket.io", "Redis Pub/Sub", "Angular", "RxJS", "Tailwind CSS", "Bootstrap"],
    architecture: "Event-driven architecture with vertical clusters behind an Nginx reverse proxy. Utilizes a Redis backplane to distribute active WebSocket sessions across concurrent server nodes seamlessly.",
    businessImpact: "Enabled support engineers to identify load anomalies immediately. Decreased Mean Time to Resolution (MTTR) by 45% and reduced raw system event loss from 2.8% to 0%.",
    github: "https://github.com/anantharajesh07/websocket-live-analytics",
    demo: "https://github.com/anantharajesh07/websocket-live-analytics",
    highlightMetrics: "Ingests 12,000+ message updates/sec with <= 30ms latency",
    displayColor: "from-sky-500 to-indigo-600"
  },
  {
    id: "stripe-analytics",
    title: "Stripe Subscription Analytics Platform",
    description: "Multi-tenant SaaS workspace tracking core business metrics including MRR, Churn rates, and subscription dunning streams. Built to synchronize localized data stores with global payment events directly and securely.",
    techStack: ["Node.js", "Express.js", "Stripe SDK", "PostgreSQL", "Mongoose", "Angular", "Angular Material"],
    architecture: "Event-driven database caching with precise idempotency pipelines. Leverages PostgreSQL transactional guarantees to guard against duplicate payment webhooks.",
    businessImpact: "Highlighted and patched leaking revenues totaling over $12,000/month by identifying failed charges that skipped legacy automated Stripe e-mails.",
    github: "https://github.com/anantharajesh07/stripe-analytics-engine",
    demo: "https://github.com/anantharajesh07/stripe-analytics-engine",
    highlightMetrics: "Identified $12k/month revenue leak; verified webhook queues",
    displayColor: "from-emerald-500 to-teal-600"
  },
  {
    id: "jwt-auth",
    title: "Distributed JWT Authentication System",
    description: "Enterprise-grade stateless credentials service validating token structures securely across distributed microservices. Features built-in refresh cycle structures and server-active token revocation rules.",
    techStack: ["TypeScript", "Node.js", "PostgreSQL", "Express.js", "Docker", "Angular Client"],
    architecture: "Stateless security framework backed by memory token revocation tables. Access tokens use high-entropy cryptography, while automatic refresh tokens are secured using secure HTTPS-only client cookies.",
    businessImpact: "Restructured cross-app authentication patterns, completely neutralizing token replay risks and cutting session check-ups to under 2ms.",
    github: "https://github.com/anantharajesh07/secure-microservice-jwt",
    demo: "https://github.com/anantharajesh07/secure-microservice-jwt",
    highlightMetrics: "Sub-2ms check times using secure Redis caching",
    displayColor: "from-amber-500 to-red-600"
  },
  {
    id: "iot-controlling-gsm",
    title: "IOT-Based Controlling of Hybrid Energy System using GSM",
    description: "A hardware-software coordination project to monitor and load-balance energy generation across hybrid solar and wind models. Uses GSM cellular protocols to communicate status alerts and control commands.",
    techStack: ["IoT Hardware", "C/C++", "GSM Modems", "Embedded Systems", "System Design"],
    architecture: "Microcontroller sensors track physical generation factors. The system issues SMS notification updates to central databases via GSM networks when threshold limits are breached, allowing remote power grid switches.",
    businessImpact: "Enabled robust off-grid cellular tracking of clean generation inputs, cutting diagnostic manual technician dispatches by 60%.",
    highlightMetrics: "Achieved 100% cellular signal reporting in low-bandwidth contexts",
    displayColor: "from-purple-500 to-pink-600"
  },
  {
    id: "soft-starting-induction",
    title: "Soft Starting of Induction Motor",
    description: "Academically engineered prototype reducing initial inrush currents during high-capacity motor ignitions, protecting industrial distribution grids.",
    techStack: ["Electrical Engineering", "Control Systems", "Analog Circuitry", "Power Electronics"],
    architecture: "Engineered solid-state voltage regulation curves starting the motor with low, smooth initial phases instead of massive instant grid-loading spikes.",
    businessImpact: "Safely restricted transient grid voltages to nominal guidelines, preventing surrounding commercial instrumentation failures.",
    highlightMetrics: "Slashed starter surge voltage loads by over 80%",
    displayColor: "from-violet-500 to-fuchsia-600"
  }
];

export const caseStudiesData: CaseStudy[] = [
  {
    id: "stripe-latency-fix",
    title: "Optimizing Stripe Analytics API response from 15s to under 1s",
    problem: "The client's dashboard fetched subscription analytics by direct on-the-fly requests to Stripe API endpoints. As customer sizes grew to thousands of subscriptions, the direct requests caused API timeouts, Stripe rate-limiting errors, and slow 15-second load times.",
    solution: "Re-engineered the platform's data engine. Shifted from live data fetching to standard local caching. Set up an express webhook ingress pipeline which captures any payment/subscription change, updates a relational PostgreSQL database constructed with customized compound indexes, and serves all client dashboards from this optimized local store.",
    architecture: "Stripe Webhook -> Secure Queue Ingress Node -> PostgreSQL DB (Compound index on customer_id + status + period_end) -> Express REST caching lookup -> Angular Client view with responsive polling.",
    results: [
      "Reduced dashboard response times from a frustrating 15 seconds to an instantaneous 250 milliseconds.",
      "Completely removed occurrences of Stripe API Rate Limiting (429 errors), creating uninterrupted uptime.",
      "Enabled custom historical business aggregate reports that were impossible using standard outer Stripe API limits."
    ],
    metrics: [
      { label: "Dashboard Load Lag (Average)", before: "15.2 seconds", after: "0.24 seconds", improvement: "98.4% faster" },
      { label: "Stripe API Load Calls / Min", before: "1,200 requests", after: "0 requests", improvement: "100% saved" },
      { label: "Dashboard User Bounce Rate", before: "44.2%", after: "4.8%", improvement: "89.1% lower" }
    ]
  },
  {
    id: "websocket-telemetry-loss",
    title: "Achieving Zero-Loss Real-time Logging in IoT Socket Microservices",
    problem: "High traffic spike periods overloaded the Express server thread, causing WebSocket connections to stutter and drop. This resulted in up to 3% telemetry packet loss, leading to severe analytics gaps.",
    solution: "Isolated the real-time logging pipeline into a separate socket microservice. Added a rapid Redis streaming ringbuffer before PostgreSQL writes, and decoupled socket reads from database writes using an asynchronous worker pattern.",
    architecture: "Clustered PM2 Socket.io Microservice -> Redis Stream Ingest (High Throttle) -> Node.js Async DB worker -> Managed Batch INSERT postgres queue.",
    results: [
      "Eliminated 100% of event-loop stalls, maintaining continuous socket stability under high load spikes.",
      "Achieved a 0% drop rate, capturing over 5 million telemetry logs per hour with complete confidence.",
      "Reduced microservice CPU usage on the main server cluster by 35%."
    ],
    metrics: [
      { label: "Data Packet Loss Rate", before: "3.2%", after: "0.0%", improvement: "Perfect Capture" },
      { label: "Server Event-Loop Lag", before: "245ms", after: "8.5ms", improvement: "96.5% reduction" },
      { label: "CPU Utilization at 10k/s", before: "92.4%", after: "42.1%", improvement: "54.4% more overhead" }
    ]
  }
];

export const experienceData: Experience[] = [
  {
    id: "exp-1",
    company: "Taramsys Pvt Ltd",
    role: "Software Developer",
    duration: "2023 - Current",
    location: "Thoothukudi, Tamil Nadu, India",
    responsibilities: [
      "Developed and optimized full-stack applications using Angular, Node.js, Express.js, MongoDB, and PostgreSQL.",
      "Improved application performance by optimizing database queries, API responses, and middleware architecture.",
      "Implemented secure JWT authentication, real-time WebSocket features, and scalable application solutions.",
      "Participated in system design discussions and implemented best practices for scalable development."
    ],
    achievements: [
      "Successfully integrated Stripe secure subscriptions recovering crucial operational retention revenues.",
      "Dramatically reduced backend server loads by restructuring heavy search queries into optimized composite database indices."
    ]
  },
  {
    id: "exp-2",
    company: "Sri Comforts Industries",
    role: "Project Engineer",
    duration: "2022 - 2023",
    location: "Banjara Hills, Hyderabad, India",
    responsibilities: [
      "Installed and commissioned HVAC and high-ventilation air cooling systems for large-scale industrial and commercial projects.",
      "Performed system inspections, performance testing, and ensured proper air flow and energy efficiency.",
      "Integrated IoT-based monitoring systems for remote tracking of temperature, humidity, and equipment status.",
      "Supported the development of automation controls to optimize cooling system operation and reduce energy consumption.",
      "Coordinated with electrical, mechanical, and software teams to ensure seamless system installation and integration."
    ],
    achievements: [
      "Coordinated successfully across multidisciplinary divisions to drive system builds with high energy efficiency ratings."
    ]
  },
  {
    id: "exp-3",
    company: "DCW Industries",
    role: "Site Engineer",
    duration: "2021 - 2022",
    location: "Sahupuram, Thoothukudi, India",
    responsibilities: [
      "Supervised HVAC and electrical installation projects ensuring on-site work met design and safety standards.",
      "Coordinated with contractors and technicians to manage schedules, materials, and progress milestones.",
      "Conducted testing and validation of installed systems to ensure performance and compliance.",
      "Collaborated with project managers to prepare daily reports, documentation, and quality assurance logs.",
      "Introduced early-stage digital reporting methods for better tracking and communication."
    ],
    achievements: [
      "Established strict electrical and layout testing logs to certify compliant, safe industrial start operations."
    ]
  },
  {
    id: "exp-4",
    company: "MM Hi Tech Industries",
    role: "Site Engineer",
    duration: "2020 - 2021",
    location: "Tirunelveli, Tamil Nadu, India",
    responsibilities: [
      "Assisted in layout planning, installation, and commissioning of industrial electrical and HVAC systems.",
      "Oversaw wiring, motor control, and power distribution works ensuring safety and adherence to standards.",
      "Maintained daily progress reports, site measurements, and client communication.",
      "Supported implementation of automation systems in electrical panels for improved control.",
      "Ensured smooth handover of completed projects with proper testing and documentation."
    ],
    achievements: [
      "Managed safe wiring blueprints distribution and oversaw large scale power loops with zero incidents."
    ]
  },
  {
    id: "exp-5",
    company: "Rane TRW Steering Systems Pvt Ltd",
    role: "Electrical Maintenance",
    duration: "2019 - 2020",
    location: "Guduvancheri, Chennai, India",
    responsibilities: [
      "Performed preventive and corrective maintenance of electrical systems and machinery in the steering component manufacturing unit.",
      "Diagnosed and resolved electrical faults, motor issues, and control panel malfunctions to minimize downtime.",
      "Conducted routine inspections, ensuring compliance with safety and operational standards.",
      "Assisted in installation, calibration, and testing of new electrical equipment.",
      "Supported the integration of automation and control systems, contributing to improved production reliability."
    ],
    achievements: [
      "Secured zero downtime goals over high production periods via highly active preventive checking schedules."
    ]
  }
];

export const educationCertificationsData: EducationCertification[] = [
  {
    id: "edu-1",
    type: "education",
    title: "BE EEE (Anna University)",
    institution: "Holycross Engineering College",
    year: "2016 - 2019"
  },
  {
    id: "edu-2",
    type: "education",
    title: "D.EEE (Technical Education State Board)",
    institution: "Jacsi Polytechnic College",
    year: "2014 - 2016"
  },
  {
    id: "edu-3",
    type: "education",
    title: "State Board Secondary Education",
    institution: "Hindu Hr Sec School",
    year: "2012 - 2014"
  },
  {
    id: "edu-4",
    type: "education",
    title: "State Board Primary Education",
    institution: "Ka Hr Sec School",
    year: "2010 - 2012"
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "test4",
    name: "Immanuel John",
    role: "Founder",
    company: "Teckas Technologies",
    relationship: "External Project Referral",
    avatar: immanuelAvatar,
    content: "Anantha Rajesh has demonstrated exceptional technical skill, agility, and commitment throughout our collaboration. His ability to deliver production-ready code, optimize complex backend databases, and establish high-efficiency automated integrations with systems like n8n and mail services makes him a highly dependable and brilliant full-stack developer.",
    linkedin: "https://www.linkedin.com/in/immanueljohnprofile/?utm_source=chatgpt%2Ecom&originalSubdomain=in"
  }
];
