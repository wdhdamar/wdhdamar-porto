export const siteConfig = {
  name: "Widhi Damar Anandito",
  shortName: "Widhi Damar Anandito",
  initials: "WD",
  role: "Data & Analytics",
  tagline:
    "I work with data to uncover business insights, support decision-making, and improve operational visibility through SQL, Python, Excel, and BI tools.",
  location: "Indonesia",
  email: "wdhdamar@gmail.com",
  availability: "Open to data & analytics roles",
  socials: {
    github: "https://github.com/wdhdamar",
    linkedin: "https://www.linkedin.com/in/widhi-damar-anandito/",
    email: "mailto:wdhdamar@gmail.com",
  },
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "3.67", label: "GPA" },
  { value: "10K+", label: "Sales transactions analyzed" },
  { value: "30+", label: "Team members led" },
];

export const highlights = [
  "Data analyst at heart — turning raw numbers into decision-ready insight with SQL, Python, spreadsheets, and BI tools.",
  "End-to-end with data — cleaning, querying, modelling, and visualising, from a messy export to a clear dashboard.",
  "Technically versatile — a full-stack builder background that makes me just as comfortable with databases, APIs, and systems analysis.",
  "Proven leader — coordinated 30+ person teams and national events, delivering on time under pressure.",
];

export type ProjectType = "code" | "data" | "design";

/** Kinds of external links a project can expose. Each maps to an icon + label. */
export type ProjectLinkType =
  | "live"
  | "repo"
  | "dashboard"
  | "download"
  | "external";

export type ProjectLink = {
  type: ProjectLinkType;
  href: string;
  /** Optional label override; falls back to a sensible default per type. */
  label?: string;
};

export type ProjectOutcome = {
  value: string;
  label: string;
};

export type Project = {
  /** URL-safe id used for /projects/[slug]. */
  slug: string;
  title: string;
  /** Short one-liner shown on the card. */
  description: string;
  /** Longer intro shown at the top of the case study. */
  summary: string;
  tags: string[];
  year: string;
  category: string;
  type: ProjectType;
  featured?: boolean;
  /** External links (dashboard, repo, live demo, downloadable file, ...). */
  links?: ProjectLink[];
  /** Case-study meta. */
  role?: string;
  timeline?: string;
  client?: string;
  /** Case-study body. */
  problem?: string;
  approach?: string[];
  outcomes?: ProjectOutcome[];
  /**
   * Gallery items. Add `src` (a path under /public, e.g. "/projects/foo.png")
   * to show a real image; without `src` a captioned placeholder is rendered.
   */
  gallery?: {
    caption: string;
    aspect?: "wide" | "tall" | "square";
    src?: string;
  }[];
};

export const projects: Project[] = [
  {
    slug: "ai-laptop-service",
    title: "AI-Powered Laptop Service Management",
    description:
      "A full-stack Laravel platform that runs a laptop repair shop end to end, with an LLM assistant that turns plain-language complaints into structured diagnoses.",
    summary:
      "A web-based service management system for a laptop repair business, built with Laravel. It digitises the entire repair lifecycle, from intake and diagnosis through repair tracking and handover, then layers in a Groq-powered LLM that reads a customer's plain-language complaint and suggests a likely diagnosis and next steps.",
    tags: ["Laravel", "PHP", "MySQL", "Groq LLM", "REST API", "Blade"],
    year: "2026",
    category: "Web Application",
    type: "code",
    links: [
      {
        type: "repo",
        href: "https://github.com/wdhdamar/AI-Powered-Laptop-Service-Management-System",
      },
    ],
    role: "Full-stack Developer",
    timeline: "Jun 2026",
    problem:
      "Small repair shops usually track service tickets on paper or in a spreadsheet, so nothing is searchable, status updates get lost between the front desk and the technician, and every incoming complaint has to be manually interpreted before work can start. The goal was a single system that owns the whole workflow and takes some of the diagnostic guesswork off the technician's plate.",
    approach: [
      "Built the full service lifecycle in Laravel, covering customer intake, service tickets, status tracking, and role-based access for admin, technician, and front-desk staff.",
      "Integrated the Groq LLM API so a customer's free-text complaint is parsed into a structured, suggested diagnosis the technician can review and confirm.",
      "Modelled the database around customers, devices, and service records, and wired it to Blade views for a clean day-to-day operating interface.",
    ],
    outcomes: [
      { value: "AI-assisted", label: "Diagnosis from plain text" },
      { value: "Role-based", label: "Admin & Customer" },
      { value: "End-to-end", label: "Intake to handover" },
    ],
    gallery: [{ caption: "Service dashboard", aspect: "wide", src: "/projects/laptop-service.png" }],
  },
  {
    slug: "kms-karate-coaches",
    title: "Knowledge Management System for Karate Coaches",
    description:
      "My undergraduate thesis: a Laravel-based Knowledge Management System for the Goju Ass karate association in Banten, with video partitioning to capture coaches' practical knowledge.",
    summary:
      "A web-based Knowledge Management System (KMS) built as my undergraduate thesis, with Goju Ass Indonesia Wilayah Banten as the case study. It gives karate coaches one place to capture, validate, and share coaching knowledge, from techniques and curricula to hands-on experience, so expertise is retained across the association instead of living only with individual coaches. Its standout feature is video partitioning, which breaks training footage into focused segments to close the practical-knowledge gap in karate coaching.",
    tags: ["Laravel", "PHP", "MySQL", "JavaScript"],
    year: "2026",
    category: "Web Application",
    type: "code",
    links: [
      { type: "repo", href: "https://github.com/wdhdamar/KMS-GojuAssBanten" },
    ],
    role: "Developer & Researcher (thesis)",
    timeline: "Dec 2025 – Jul 2026",
    problem:
      "Much of a karate association's coaching knowledge is tacit, held by senior coaches and passed on informally, and the practical side, how a technique is actually taught and executed, is especially hard to document in text alone. When a coach steps away, that knowledge leaves with them, and newer coaches have no reliable, central reference. The thesis set out to make that knowledge explicit, structured, and reusable for Goju Ass Indonesia Wilayah Banten.",
    approach: [
      "Built the KMS in Laravel (PHP), MySQL, and JavaScript using the Rapid Application Development (RAD) methodology, with three user roles: Admin, Validator, and Coach.",
      "Structured the knowledge flow around the Meyer & Zack Knowledge Management Cycle for how knowledge is acquired, refined, and shared, and the SECI model for converting tacit coaching experience into explicit, reusable material.",
      "Added a video-partitioning feature that splits training footage into focused segments, directly addressing the practical-knowledge gap that plain text cannot capture.",
      "Validated the system with Black Box Testing and White Box Testing (Basis Path Testing): 29 use cases and 76 valid scenarios, plus 4 critical functions analysed at cyclomatic complexity 2–4 across 12 independent paths.",
    ],
    outcomes: [
      { value: "29", label: "Use cases tested" },
      { value: "76", label: "Valid test scenarios" },
      { value: "12", label: "Independent paths" },
    ],
    gallery: [{ caption: "Knowledge repository", aspect: "wide", src: "/projects/dasbor-kms-karate.png" }],
  },
  {
    slug: "data-analytics-dashboard",
    title: "Data & Analytics Dashboard",
    description:
      "An interactive Excel dashboard that turns 2,000 retail transactions across 20 cities into a filterable, decision-ready view of revenue and sales performance.",
    summary:
      "An interactive Excel dashboard built on 2,000 retail transactions across 20 cities in Indonesia (Jan–Dec 2025). It tracks monthly revenue trends, individual sales rep performance against target, and order and payment breakdowns across Rp 5.3 billion in total revenue.",
    tags: ["Excel", "Pivot Tables", "Pivot Charts"],
    year: "2026",
    category: "Data & Analytics",
    type: "data",
    role: "Data Analyst (self-initiated project)",
    timeline: "Aug 2026",
    client: "	Personal project (synthetic dataset)",
    problem:
      "Retail teams often rely on static monthly export sheets to track performance, which makes it slow to compare category trends, monitor whether each sales rep is hitting target, or catch spikes in cancelled orders. This project simulates that reporting gap using a synthetic dataset of 2,000 transactions spanning 20 cities and 15 sales reps.",
    approach: [
      "Built an interactive Excel dashboard of 6 PivotTables and PivotCharts, all connected through slicers and a timeline.",
      "Processed 2,000 retail transactions into a structured, readable, and analysis-ready view.",
      "Surfaced monthly revenue trends, sales performance, and top-selling products in a single dashboard that visualises Rp 5.3 billion in total revenue.",
    ],
    outcomes: [
      { value: "Rp 5.3B", label: "Revenue analyzed" },
      { value: "2000", label: "Transactions processed" },
      { value: "6", label: "Interactive Visuals" },
    ],
    gallery: [
      { caption: "Full dashboard — no filters applied", aspect: "wide", src: "/projects/dasbor-retail.jpg" },
      { caption: "Sliced by sales rep — Andi Pratama's numbers only", aspect: "wide", src: "/projects/sales-andi-pratama.png" },
      { caption: "Sliced by order status — cancelled orders only", aspect: "wide", src: "/projects/transaksi-dibatalkan.png" },
    ],
  },
  {
    slug: "ecommerce-sql-analysis",
    title: "E-Commerce Sales & Customer Analysis (SQL)",
    description:
      "A pure-SQL analysis of two years of Indonesian e-commerce data, turning 1,500 orders into revenue, product, and customer insights.",
    summary:
      "A SQL-based data analysis project on Indonesian e-commerce transactions spanning Jan 2023–Dec 2024. Using SQLite, it models customers, products, orders, and order items, then answers real business questions like sales performance, product rankings, customer segmentation, monthly trends, and geographic distribution, all with window functions and CTEs, then presented in a Looker Studio dashboard.",
    tags: ["SQL", "SQLite", "Window Functions", "CTEs", "Looker Studio"],
    year: "2026",
    category: "Data & Analytics",
    type: "data",
    links: [
      {
        type: "dashboard",
        href: "https://datastudio.google.com/reporting/bb5db391-d676-41ce-bc70-d91cce028abf",
      },
      { type: "repo", href: "https://github.com/wdhdamar/Ecommerce-SQL" },
    ],
    role: "Data Analyst (self-initiated project)",
    timeline: "Aug 2026",
    client: "Personal project (synthetic dataset)",
    problem:
      "E-commerce businesses generate thousands of transaction rows, but raw data alone doesn't answer the questions that matter: which products actually drive revenue, who the repeat customers are, how sales trend month to month, and where cancellations concentrate. Turning that data into decisions requires structured analysis, not just storage. This project simulates that process end-to-end: a synthetic two-year Indonesian e-commerce dataset (1,500 orders, ~2,700 line items across 200 customers and 46 products), analyzed using SQL alone.",
    approach: [
      "Modeled a normalised four-table schema (customers, products, orders, order_items) and worked with ~2,700 line items across 1,500 orders after cleaning duplicates, nulls, and inconsistent formatting.",
      "Wrote analytical queries for revenue and average order value, product and category rankings, customer segmentation and repeat-purchase detection, and geographic sales by city.",
      "Used window functions and CTEs to compute month-over-month revenue growth and rank products and customers, then visualised the results in a Looker Studio dashboard.",
    ],
    outcomes: [
      { value: "Rp 6.0B", label: "Revenue analyzed" },
      { value: "1,500", label: "Orders across 2 years" },
      { value: "SQL-only", label: "Window functions & CTEs" },
    ],
    gallery: [
      { caption: "Sales & customer analysis dashboard", aspect: "wide", src: "/projects/ecommerce_analysis_dashboard.jpg" },
    ],
  },
  {
    slug: "showroom-sales-analysis",
    title: "Car Showroom Sales Analysis",
    description:
      "An end-to-end data analysis of a car showroom, from cleaning 10,000 rows across 16 columns in Python to a Power BI dashboard with decision-ready business insights.",
    summary:
      "A full data-analysis case study on a car showroom dataset, built during the KarirNex Data Analyst bootcamp. It runs the complete pipeline, from cleaning 10,000 raw rows across 16 columns in Python/pandas to querying patterns in SQL and surfacing business insights in an interactive Power BI dashboard for management.",
    tags: ["Python", "pandas", "SQL", "Power BI", "matplotlib"],
    year: "2026",
    category: "Data & Analytics",
    type: "data",
    featured: true,
    role: "Data Analyst (bootcamp case study)",
    timeline: "Sep 2026",
    client: "KarirNex Data Analyst Bootcamp",
    problem:
      "A car showroom sits on 10,000 rows of raw sales data but no clear read on what's driving the business: which branches lean hardest on trade-ins, which products actually sell, or how a spike in cancellations one month relates to the next month's sales. The case study set out to turn that raw export into decisions management could act on.",
    approach: [
      "Cleaned a 10,000-row, 16-column dataset in Python/pandas, handling missing values, duplicates, and inconsistent data types, then charted sales trends with matplotlib.",
      "Used Excel PivotTables and SQL queries (aggregation, HAVING, subqueries, CTEs) to surface trade-in patterns, the branches most dependent on trade-ins, and the best-selling products.",
      "Built an interactive Power BI dashboard (KPI cards, slicers, monthly trends) and framed the business insights for management, such as a May spike in cancellations and refunds that coincided with a dip in June sales.",
    ],
    outcomes: [
      { value: "10,000", label: "Rows cleaned in Python" },
      { value: "16", label: "Columns analyzed" },
      { value: "End-to-end", label: "Excel · SQL · Python · BI" },
    ],
    gallery: [{ caption: "Power BI sales dashboard", aspect: "wide", src: "/projects/power-bi-dasbor.png" }],
  },
  {
    slug: "spk-smart-method",
    title: "Decision Support System — SMART Method",
    description:
      "A Next.js decision-support app that ranks alternatives against weighted criteria using the SMART method, in real time.",
    summary:
      "A web-based Decision Support System that implements the SMART (Simple Multi-Attribute Rating Technique) method. Users define criteria with benefit/cost types and weights, enter alternatives, and get a normalised, ranked recommendation that updates live as inputs change.",
    tags: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    year: "2025",
    category: "Web Application",
    type: "code",
    links: [
      { type: "repo", href: "https://github.com/wdhdamar/SPK---Smart-Method-App" },
    ],
    role: "Developer",
    timeline: "May 2025",
    problem:
      "Choosing between options against several competing criteria is hard to do by hand, because the weighting and normalisation math is fiddly and easy to get wrong. The goal was an app that makes the SMART decision method approachable: enter the criteria and options, and let the tool handle the calculation transparently.",
    approach: [
      "Implemented the full SMART pipeline in a dedicated TypeScript module, covering weight normalisation, min-max normalisation of benefit/cost criteria, and weighted scoring.",
      "Built focused React components for each step: criteria input, alternative input, and a results view that shows the computed ranking.",
      "Kept the calculation reactive, so the ranking recomputes instantly whenever weights or values change.",
    ],
    outcomes: [
      { value: "SMART", label: "Multi-criteria method" },
      { value: "Real-time", label: "Live ranking" },
      { value: "Benefit/Cost", label: "Criteria types" },
    ],
    gallery: [{ caption: "Criteria & ranking view", aspect: "wide", src: "/projects/hasil-ranking.png" }],
  },
  {
    slug: "gis-pondok-aren",
    title: "Web GIS — Pondok Aren",
    description:
      "An interactive web map of the Pondok Aren district, with layered spatial data, multiple basemaps, and search built on Leaflet.",
    summary:
      "A Web-based Geographic Information System for the Pondok Aren district (South Tangerang), built with CodeIgniter and Leaflet.js. It overlays administrative boundaries, roads, rivers, and points of interest on switchable basemaps, with tools to search, locate, and toggle layers.",
    tags: ["CodeIgniter", "Leaflet.js", "PHP", "MySQL", "AdminLTE"],
    year: "2025",
    category: "Web GIS",
    type: "code",
    links: [
      {
        type: "repo",
        href: "https://github.com/wdhdamar/GIS-Webapp-Pondok-Aren",
      },
    ],
    role: "Developer",
    timeline: "Dec 2025",
    problem:
      "Spatial information about a district, like where the boundaries, roads, rivers, and key points sit, is usually scattered across static maps and documents. The aim was a single interactive map that brings those layers together and lets anyone explore them in the browser.",
    approach: [
      "Built an interactive map with Leaflet.js, layering administrative boundaries, roads, rivers, and halal points of interest as toggleable, grouped overlays.",
      "Wired in multiple basemaps (Google Satellite/Roads, Esri, OpenStreetMap) plus map controls like geocoder search, geolocation, and a minimap.",
      "Served it through a CodeIgniter backend with an AdminLTE-based interface for managing the underlying spatial data.",
    ],
    outcomes: [
      { value: "4+", label: "Spatial layers" },
      { value: "Multi-basemap", label: "Satellite/Street" },
      { value: "Search + locate", label: "Map controls" },
    ],
    gallery: [{ caption: "Interactive district map", aspect: "wide", src: "/projects/web-gis-app.png" }],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const projectTypeLabels: Record<ProjectType, string> = {
  code: "Development",
  data: "Data & Analytics",
  design: "Design",
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Online Sales Admin",
    company: "IVARO Furniture, Nusantara Sakti Group",
    period: "Sep 2026 — Present",
    location: "Probation",
    description:
      "Manage online sales operations across multiple digital channels, handling customer data, sales inquiries, and order coordination while monitoring marketplace and social media performance.",
    achievements: [
      "Manage 20–30 daily customer records through spreadsheets and internal systems, while handling inquiries and transactions across WhatsApp, CRM, marketplace chats, and phone calls.",
      "Coordinate order processing with Production and Finance teams to support smooth transaction fulfilment.",
      "Monitor social media and marketplace account performance through platform dashboards, and analyse Meta Ads data using Excel PivotTables.",
    ],
  },
  {
    role: "Editorial & Publishing Intern",
    company: "PPID UIN Syarif Hidayatullah Jakarta",
    period: "Apr 2025 — Aug 2025",
    location: "Internship",
    description:
      "Built and published content on the institution's public-information website using HTML, CSS, and Bootstrap, supporting its public-transparency (monev) reporting.",
    achievements: [
      "Contributed to content management that helped UIN Jakarta earn an “Informative” rating in the public information disclosure assessment.",
      "Benchmarked the site against other universities and refined its content layout with HTML, CSS, and Bootstrap for a cleaner user experience.",
    ],
  },
  {
    role: "Editorial & Publishing Intern",
    company: "Public Information & PR Center, UIN Jakarta",
    period: "Dec 2024 — Apr 2025",
    location: "Internship",
    description:
      "Published the newsroom team's journalism, photography, and design work to the institution's website using HTML, CSS, and Bootstrap, keeping content timely and on-standard.",
    achievements: [
      "Rebuilt the site's photo galleries so event documentation displayed inline while scrolling instead of redirecting to Google Drive, making it far easier to browse.",
      "Coordinated with the editorial team to keep publishing and layout updates on schedule.",
    ],
  },
  {
    role: "Multimedia Intern",
    company: "Klinik Pratama Makmur Jaya",
    period: "Mar 2025 — Apr 2025",
    location: "Internship",
    description:
      "Planned and produced social media content for the clinic across Instagram and TikTok, from visuals to short-form video.",
    achievements: [
      "Grew the clinic's Instagram engagement by 300%+ through a focused content and visual strategy.",
      "Produced 20+ digital and print promotional materials (flyers, brochures, banners) using Canva, Figma, CapCut, and Adobe Premiere Pro.",
    ],
  },
  {
    role: "Karate Extracurricular Coach",
    company: "SDIT Asy-Syukriyyah Tangerang",
    period: "Aug 2022 — Jun 2026",
    location: "Part-time",
    description:
      "Designed and led the school's karate program, coaching 40+ students each year in technique, discipline, and competition readiness.",
    achievements: [
      "Designed each year's syllabus and training plan from scratch in Google Workspace (Docs & Sheets), tailored to grade levels 3–5.",
      "Scouted and mentored standout students, producing 3+ competition medalists every year.",
    ],
  },
  {
    role: "Event Crew",
    company: "Pandawa Kreasi Nusantara",
    period: "Feb & Aug 2026",
    location: "Freelance",
    description:
      "Supported on-site event operations, making sure equipment and logistics were ready and running smoothly throughout.",
    achievements: [
      "Coordinated equipment distribution and handled last-minute requests to keep events on track.",
      "Managed setup and teardown of event equipment end to end.",
    ],
  },
];

export const organizationalExperience: ExperienceItem[] = [
  {
    role: "Head of Education & Research Division",
    company: "Information Systems Student Association, UIN Jakarta",
    period: "Jun 2024 — Apr 2025",
    location: "Division Head",
    description:
      "Led the Education & Research division, setting program priorities, delegating responsibilities, and overseeing the execution of student development initiatives.",
    achievements: [
      "Designed and delivered 5 division work programs, achieving more than 100% of the overall targets.",
      "Guided staff through program execution with regular coordination, consultation, and problem-solving.",
    ],
  },
  {
    role: "Education & Research Staff",
    company: "Information Systems Student Association, UIN Jakarta",
    period: "Aug 2023 — Apr 2024",
    location: "Staff",
    description:
      "Acted as a key contact for students participating in academic and non-academic competitions, coordinating funding, mentorship, and administrative support.",
    achievements: [
      "Facilitated funding and participation for 13 student teams across 11 competitions.",
      "Coordinated competition support to help students access the resources and guidance needed throughout their participation.",
    ],
  },
  {
    role: "Public Relations & Documentation",
    company: "Goju-Ryu Karate-Do Association Indonesia — Banten",
    period: "Jul 2018 — Jun 2023",
    location: "Member",
    description:
      "Handled communications and documentation for the provincial karate association, keeping members informed and activities well-archived.",
    achievements: [
      "Delivered 14+ strategic updates on championships and belt exams to members, all on time.",
      "Documented 10 organizational events to support the association's archive and publications.",
    ],
  },
];

export const leadershipExperience: ExperienceItem[] = [
  {
    role: "Project Leader",
    company: "Texplorum National Webinar 2025",
    period: "Jan 2025 — Feb 2025",
    location: "Team of 26 · 508 attendees",
    description:
      "Led end-to-end delivery of a national webinar, from committee structure and cross-division coordination to execution and evaluation.",
    achievements: [
      "Drew 508 attendees across Zoom and YouTube Live, 2.4× the initial 210 target.",
      "Resolved a last-minute speaker issue to keep the event on schedule, and secured coverage on UIN Jakarta's official media.",
    ],
  },
  {
    role: "Project Leader",
    company: "Enterprise App Project — Coursework",
    period: "Mar 2024 — Jul 2024",
    location: "Team of 30",
    description:
      "Led a 30-person team in developing an enterprise system, defining project scope, managing timelines, and coordinating module ownership across the team.",
    achievements: [
      "Coordinated the development of multiple system modules, ensuring all deliverables were completed on schedule.",
      "Managed project documentation, progress tracking, and reporting to faculty throughout the project lifecycle.",
    ],
  },
];

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Databases & Data",
    skills: [
      "SQL (Joins, Window Functions, CTE)",
      "MySQL",
      "SQLite",
      "pandas",
      "Data Cleaning",
    ],
  },
  {
    category: "Data Viz & BI",
    skills: [
      "Excel (PivotTables, Power Query, XLOOKUP)",
      "Google Sheets",
      "Power BI",
      "Looker Studio",
      "Matplotlib",
      "KPI Dashboards",
    ],
  },
  {
    category: "Programming Languages",
    skills: [
      "Python",
      "JavaScript",
      "PHP",
      "TypeScript",
    ],
  },
  {
    category: "Web Development",
    skills: [
      "Laravel",
      "React",
      "Next.js",
      "HTML & CSS",
      "Tailwind CSS",
      "Bootstrap",
      "Blade",
      "Responsive Design",
    ],
  },
  {
    category: "AI & APIs",
    skills: ["LLM APIs (Groq)", "REST API", "API Integration"],
  },
  {
    category: "System Analysis & Testing",
    skills: [
      "Requirement Analysis",
      "UML",
      "Software Testing",
    ],
  },
  {
    category: "GIS & Tools",
    skills: ["Leaflet.js", "Web GIS", "Git & GitHub"],
  },
];

export type Education = {
  degree: string;
  school: string;
  period: string;
  gpa: string;
  english: string;
};

export const education: Education = {
  degree: "B.Sc. in Information Systems",
  school: "UIN Syarif Hidayatullah Jakarta",
  period: "2022 – 2026",
  gpa: "GPA 3.67 / 4.00",
  english: "TOEFL 537",
};

export type Certification = {
  name: string;
  issuer: string;
  period: string;
  note?: string;
};

export const certifications: Certification[] = [
  {
    name: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy · Python Institute",
    period: "Nov 2026",
  },
  {
    name: "Data Analyst Bootcamp",
    issuer: "KarirNex — PT Ebiz Karisma Internasional",
    period: "Sep 2026",
    note: "Completed with “Expert” distinction",
  },
  {
    name: "Python Essentials 2",
    issuer: "Cisco Networking Academy · Python Institute",
    period: "Dec 2025",
  },
  {
    name: "Python Essentials 1",
    issuer: "Cisco Networking Academy · Python Institute",
    period: "Nov 2025",
  },
];

export type Publication = {
  title: string;
  venue: string;
  year: string;
  doi: string;
};

export const publications: Publication[] = [
  {
    title:
      "Anticipating Knowledge Management Future Challenges in the Digital Age: A Systematic Literature Review",
    venue: "Jurnal Sistem Informasi dan Telematika",
    year: "2025",
    doi: "https://doi.org/10.36448/jsit.v15i2.4059",
  },
  {
    title:
      "Analisis Usability Pada Aplikasi Mobile Banking BCA Menggunakan System Usability Scale (SUS)",
    venue: "Jurnal Perangkat Lunak",
    year: "2024",
    doi: "https://doi.org/10.32520/jupel.v6i2.3285",
  },
];
