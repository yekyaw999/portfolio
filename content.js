// ─────────────────────────────────────────────────────────────────────────────
//  content.js  —  ALL editable content for yekyaw.dev
//
//  HOW TO UPDATE YOUR WEBSITE:
//  1. Edit values in this file only — never touch index.html for content
//  2. Open index.html in your browser to preview the changes
//  3. When satisfied, push to GitHub (triggers Netlify deploy)
//
//  SAFE TO EDIT: any text inside quotes " " or inside [ ] arrays
//  DO NOT change: variable names, colons, commas, or the overall structure
// ─────────────────────────────────────────────────────────────────────────────

const CONTENT = {

  // ── Identity ──────────────────────────────────────────────────────────────
  name:        "Ye Kyaw Htoo Sein",
  credential:  "PMP®",
  title:       "IT Project Manager",
  tagline:     "15+ years delivering enterprise healthcare & insurance systems across Singapore and New Zealand. Certified PMP®, PSM I, and ITIL®.",
  badge:       "Open to part-time employment",   // pill shown in hero section
  email:       "hello@yekyaw.dev",
  linkedin:    "https://www.linkedin.com/in/ye-kyaw-htoo-sein/",
  location:    "Auckland, New Zealand",
  postcode:    "0620",
  resumeFile:  "resume.pdf",
  resumeName:  "Ye_Kyaw_Htoo_Sein_Resume.pdf",

  // ── About ─────────────────────────────────────────────────────────────────
  about: {
    // HTML allowed in bio — use <strong class="text-white"> for white bold,
    // <strong class="text-amber-400"> for gold bold
    bio: 'IT Project Manager with <strong class="text-white">15 years of enterprise IT experience</strong>. Certified <strong class="text-amber-400">PMP®</strong>, <strong class="text-amber-400">PSM I</strong>, and <strong class="text-amber-400">ITIL®</strong>. Passionate about delivering complex systems and genuinely curious about how AI is reshaping project delivery.',
    hobbies: "Outside of work, I enjoy jogging around the neighbourhood, hitting the gym, and cooking.",

    // Four stat boxes
    stats: [
      { value: "15+",   label: "Years of experience" },
      { value: "$1.5M", label: "Projects managed"    },
      { value: "8",     label: "Team members led"    },
      { value: "4",     label: "Certifications held" },
    ],

    // Singapore card (amber)
    singapore: {
      period:      "Singapore · 2011 – 2026",
      heading:     "15 years in enterprise healthcare & insurance IT",
      description: "Delivered mission-critical systems across SGH, IMH, Parkway Health, and Income Insurance. Led teams of up to 8, managing projects up to $1.5M across complex integrations and multi-year programmes.",
      tags:        ["Healthcare IT", "Insurance IT", "SGH · IMH · Parkway"],
    },

    // New Zealand card (teal)
    newZealand: {
      period:      "Auckland, New Zealand · 2026 – Now",
      heading:     "MBA at Massey University · Open to part-time employment",
      description: "Relocated to Auckland and pursuing an MBA (2026–2027). Bringing Singapore enterprise IT experience to NZ organisations. Available for part-time employment.",
      tags:        ["MBA Candidate", "Massey University", "Available Part-time"],
    },
  },

  // ── Experience (most recent first) ────────────────────────────────────────
  // accentColor : hex colour for the timeline dot
  // accentClass : Tailwind colour class for bullet arrows (e.g. "text-sky-400")
  // award       : set to "" to hide; put award text to show a badge
  experience: [
    {
      role:        "Assistant Manager (SE) / Software Consultant",
      company:     "Income Insurance Ltd. · Singapore",
      period:      "Aug 2022 – Mar 2026",
      accentColor: "#06b6d4",
      accentClass: "text-brand-light",
      bullets: [
        "Acted as Delivery Manager for Java and .NET systems, overseeing bi-weekly enhancement and support releases",
        "Led team of 8 (BAs, developers, vendors) across DMS system delivery lifecycle — spanning enhancements, L1/L2 support, and release management",
        "Reduced DMS backlog from 100+ overdue tickets to under 50 and improved SLA compliance to ~96% within 6 months",
        "Collaborated with IT (RPA, Infra, Systems) for solution planning, impact analysis, and cross-team execution",
        "Presented new IT initiatives to senior stakeholders, securing approval for system enhancements and process improvements",
      ],
      tags:  ["Java", ".NET", "Delivery Management", "Stakeholder Mgmt"],
      award: "",
    },
    {
      role:        "Software Engineer / Software Consultant",
      company:     "Ridik Pte. Ltd. (Deployed to Income Insurance) · Singapore",
      period:      "Nov 2021 – Jul 2022",
      accentColor: "#2dd4bf",
      accentClass: "text-teal-400",
      bullets: [
        "Developed CRs and supported LMS (Leads Management System) and WBISAgent portal — an agent-facing reporting system for policy and commission data",
        "Guided development team in implementing system changes and enhancements, supporting full QA cycle including SIT and UAT",
        "Provided L1/L2 production support, troubleshooting incidents and resolving issues within SLA",
      ],
      tags:  [],
      award: "",
    },
    {
      role:        "Assistant Lead Analyst / Associate Project Manager",
      company:     "IHIS – Integrated Health Information Systems · Singapore",
      period:      "Jul 2019 – Nov 2021",
      accentColor: "#38bdf8",
      accentClass: "text-sky-400",
      bullets: [
        "Delivered multiple healthcare IT projects worth $1.5M annually, primarily for SGH and IMH, with oversight across TTSH, NHC, Ng Teng Fong, KKH, and CGH",
        "Directed management of 3 vendors (software, cabling, time attendance) covering contract negotiation, SLA compliance, and performance oversight",
        "Led functional and technical troubleshooting for hospital systems, reducing vendor support turnaround time from ~5 days to 2–3 days",
        "Managed associate project management responsibilities including project planning, stakeholder coordination, and delivery tracking",
      ],
      tags:  ["Healthcare IT", "Vendor Management", "SLA Compliance"],
      award: "",
    },
    {
      role:        "Senior System Analyst / Senior Software Engineer",
      company:     "Meteorite Informatics (Deployed to Parkway Pantai Group) · Singapore",
      period:      "Sep 2018 – Jun 2019",
      accentColor: "#818cf8",
      accentClass: "text-indigo-400",
      bullets: [
        "Led integration of Parkway Pantai's SCM clinical system data into Singapore's National Electronic Health Record (NEHR), ensuring full compliance with MOH data contribution requirements",
        "Collaborated with Parkway clinical team, management, and NEHR team to develop SQL stored procedures and provide XML reporting support for accurate and compliant data submission",
      ],
      tags:  [],
      award: "",
    },
    {
      role:        "Senior Software Engineer / Team Lead",
      company:     "R Systems Pte. Ltd. (Deployed to Income Insurance) · Singapore",
      period:      "Oct 2014 – Aug 2018",
      accentColor: "#f472b6",
      accentClass: "text-pink-400",
      bullets: [
        "Led a team of 3 engineers delivering 10–12 releases per year for Lead Management System (LMS) and WBISAgent commission platform at Income Insurance",
        "Enhanced LMS features including lead distribution, follow-up workflows, and reporting modules to improve agent productivity and sales tracking",
        "Conducted feasibility analysis, QA/UAT support, and managed end-to-end production rollouts for each release cycle",
      ],
      tags:  [],
      award: "",
    },
    {
      role:        "Application Consultant",
      company:     "NCS Pte. Ltd. · Singapore",
      period:      "Feb 2011 – Oct 2014",
      accentColor: "#34d399",
      accentClass: "text-emerald-400",
      bullets: [
        "Developed Automated Pharmacy Dispensing System for SGH and NHC — recognised with the CIO Asia Award 2014",
        "Designed and delivered Electronic Meal Ordering System (eMOS) rolled out across 5 public hospitals: SGH, NUH, CGH, TTSH, and FPH",
        "Integrated SAP with C-IVOC (Computerised Integrated View of Customer) at Khoo Teck Puat Hospital (KTPH) — a patient management dashboard giving staff a centralised view from admission to discharge",
      ],
      tags:  [],
      award: "🏆 CIO Asia Award 2014",
    },
  ],

  // ── Projects ──────────────────────────────────────────────────────────────
  // badgeColor: "amber" | "cyan" | "violet"
  // links: [{ type: "case-study" | "video" | "external", url: "..." }]
  // HTML allowed inside bullet strings (for <strong> etc.)
  projects: [
    {
      emoji:       "🏆",
      title:       "Automated Pharmacy Dispensing System",
      badge:       "CIO Asia Award 2014",
      badgeColor:  "amber",
      description: "Designed and delivered an automated pharmacy dispensing solution for Singapore's public hospitals. Recognised with the CIO Asia Award 2014 for innovation in healthcare IT.",
      bullets: [
        "Won CIO Asia Award 2014",
        "Delivered under NCS for public healthcare sector",
        "Full project lifecycle — design, build, deploy",
      ],
      tags:  ["C#/.NET", "SQL Server", "Healthcare IT", "NCS"],
      links: [
        { type: "case-study", url: "https://cdn.aws.singtel.com/annualreport/2015/business-review/group-enterprise/singapore-general-hospital.html" },
        { type: "video",      url: "https://www.youtube.com/watch?v=yE1gqH7_1q8" },
      ],
    },
    {
      emoji:       "🏥",
      title:       "Workforce Optimizer — IMH & SGH",
      badge:       "$1.5M / year",
      badgeColor:  "cyan",
      description: "Delivered the Workforce Optimizer project for the Institute of Mental Health (IMH) and Singapore General Hospital (SGH) under IHIS. Managed vendor relationships, contract negotiation, SLA compliance, and end-to-end project delivery.",
      bullets: [
        "Delivered to IMH & SGH — two major public hospitals",
        "Directed vendor management & contract negotiation",
        "Managed projects worth $1.5M annually",
      ],
      tags:  ["Project Management", "Vendor Management", "IHIS", "Healthcare IT"],
      links: [{ type: "external", url: "https://workforceoptimizer.com/" }],
    },
    {
      emoji:       "📊",
      title:       "Insurance Distribution Platforms — Income Insurance",
      badge:       "8+ years",
      badgeColor:  "violet",
      description: "Held multiple technical and leadership roles across Income Insurance's core distribution systems over 8+ years — spanning in-house .NET systems, the Leads Management System (LMS), and the Distribution Management System (DMS).",
      bullets: [
        '<strong class="text-slate-400">LMS</strong> — full lead lifecycle: creation, agent distribution, follow-up, sales closure',
        '<strong class="text-slate-400">DMS</strong> — agent onboarding/offboarding, sales authority, commission calculation & compensation',
        "Led team of 8 across L1/L2 support, maintenance, enhancements & releases",
      ],
      tags:  [".NET / Java", "SQL Server", "Agile / ITIL®", "Jenkins / TFS"],
      links: [{ type: "external", url: "https://c2lbiz.com/" }],
    },
  ],

  // ── Skills ────────────────────────────────────────────────────────────────
  skills: {
    // Skill bars — pct is a number 0–100
    bars: [
      { name: "Project & Delivery Management",     pct: 95 },
      { name: "Agile / Scrum / Waterfall",         pct: 92 },
      { name: "Stakeholder & Vendor Management",   pct: 90 },
      { name: "C# / .NET / Java",                 pct: 85 },
      { name: "SQL / Oracle / SQL Server",         pct: 88 },
      { name: "ITIL® / IT Service Management",    pct: 85 },
      { name: "Data & BI (Looker, Sisense, SSRS)", pct: 78 },
    ],
    // Technology grid
    tech: [
      { label: "Languages",      items: "C#, VB.Net, Java, JavaScript, SQL, PL/SQL" },
      { label: "Frameworks",     items: "ASP.NET, WCF, ADO.NET, J2EE"              },
      { label: "Databases",      items: "SQL Server, Oracle, MySQL"                 },
      { label: "DevOps / Cloud", items: "AWS, Git, Jenkins, TFS, SVN"              },
      { label: "BI & Reporting", items: "SSRS, Crystal Reports, Looker, Sisense"   },
      { label: "Methodologies",  items: "Agile, Scrum, Waterfall, SDLC, BA"        },
    ],
    // AI tools card
    ai: {
      tools:       "Claude, ChatGPT, Perplexity, GitHub Copilot",
      description: "AI-assisted delivery — documentation, planning & workflow automation",
    },
  },

  // ── Certifications ────────────────────────────────────────────────────────
  // dateColor: any Tailwind text colour class
  certifications: [
    { name: "PMP® — Project Management Professional",      issuer: "Project Management Institute",     date: "Certified Aug 2025", badge: "pmp-badge.png",  dateColor: "text-amber-400" },
    { name: "Professional Scrum Master I",                 issuer: "Scrum.org",                        date: "Certified Feb 2024", badge: "psm-badge.png",  dateColor: "text-cyan-400"  },
    { name: "ITIL® Foundation in IT Service Management",  issuer: "AXELOS",                           date: "Certified Mar 2020", badge: "itil-badge.png", dateColor: "text-teal-400"  },
    { name: "MCSA & MCSD — Microsoft Certified",          issuer: "Microsoft · MCSA 2016 · MCSD 2014", date: "2014 – 2016",       badge: "mcsa-badge.png", dateColor: "text-blue-400"  },
  ],

  // ── Education ─────────────────────────────────────────────────────────────
  // Set inProgress: true to show the green "In Progress" badge
  education: [
    { period: "2026–2027", degree: "MBA Candidate",                         school: "Massey University Auckland, New Zealand", inProgress: true  },
    { period: "2010–2011", degree: "Grad. Diploma in System Analysis",      school: "NUS-ISS, Singapore"                                        },
    { period: "2007–2008", degree: "B.Sc. (Hons) Business Computing & IT", school: "University of Wales"                                        },
    { period: "2001–2004", degree: "B.A. English",                          school: "University of Distance Education, Myanmar"                  },
  ],

  // ── AI Experiments ────────────────────────────────────────────────────────
  // Add more objects to this array to add more experiment cards
  aiExperiments: [
    {
      label:       "Built with Claude",
      title:       "Project Risk Assessment Tool",
      description: "An interactive risk profiler for IT projects. Select five parameters — project type, team size, timeline, stakeholder complexity, and tech stack — to generate a structured risk profile with category scores, top risks, mitigations, and a 2×2 risk matrix.",
      iframeSrc:   "risk-assessment.html",
      iframeTitle: "Project Risk Assessment Tool",
    },
    {
      label:       "Built with Claude",
      title:       "Leadership Framework",
      description: "An interactive learning framework inspired by two personal leadership heroes — a guide to developing leadership skills through the lens of people who shaped my thinking.",
      iframeSrc:   "https://claude.site/public/artifacts/86fa51ef-8741-479e-8429-ca500786adcb/embed",
      iframeTitle: "Personal Heroes Learning Framework",
    },
  ],

};
