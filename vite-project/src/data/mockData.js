// FieldDay Solutions Data Store (Adapted for SolarDepot Mobile UI Structure)
export const COMPANY_INFO = {
  name: "FieldDay Solutions",
  tagline: "Accelerate Projects. Empower People.",
  foundedYear: 2004,
  location: "California, USA",
  primaryEmail: "howard@fielddaysolutions.com",
  infoEmail: "Info@fielddaysolutions.com",
  linkedin: "https://www.linkedin.com/company/fieldday-solutions",
  logoUrl: "/Fieldday-Logo-1.jpg",
  stats: [
    { label: "PMW Members", value: "2,000+", subtext: "Global Professional Community" },
    { label: "Founded", value: "Since 2014", subtext: "Decades of PM Excellence" },
    { label: "Consultants", value: "10 Experts", subtext: "Multidisciplinary Leadership" },
    { label: "Support Coverage", value: "24x7x365", subtext: "Centralized Web Platform" }
  ]
};

export const INITIATIVES = [
  {
    id: "pmw",
    code: "PMW",
    name: "Project Management World",
    tagline: "Global Professional Community",
    subLabel: "PROFESSIONAL ASSOCIATION",
    description: "A worldwide association supporting more than 2,000 project and program management professionals since 2014 with curated publications, mentorship, and webinars.",
    highlight: "2,000+ Active Members",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80",
    badge: "PMW Community",
    actionLabel: "Explore Community",
    targetScreen: "resources",
    targetTab: "community"
  },
  {
    id: "pmwc",
    code: "PMWC",
    name: "PMW Consultancy",
    tagline: "Expert-Led Project Solutions",
    subLabel: "STRATEGIC EXECUTION ARM",
    description: "Our dedicated consultancy arm providing elite, credentialed small teams to help organizations save time, money, and resources while driving mission-critical delivery.",
    highlight: "Up to 4-Month Rapid Engagements",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80",
    badge: "PMWC Consultancy",
    actionLabel: "Explore Engagements",
    targetScreen: "services",
    targetTab: "companies"
  },
  {
    id: "wsc",
    code: "WSC",
    name: "Web Support Center",
    tagline: "Centralized Support Platform",
    subLabel: "24X7X365 CLIENT SUCCESS",
    description: "A customer support platform designed to provide 24x7x365 self-service resolution, reducing telephone burdens and boosting customer satisfaction for growing companies.",
    highlight: "Cuts Phone Calls by ~68%",
    image: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=800&auto=format&fit=crop&q=80",
    badge: "Web Support Platform",
    actionLabel: "Explore WSC Platform",
    targetScreen: "resources",
    targetTab: "wsc"
  }
];

export const SERVICES_COMPANIES = [
  {
    id: "comp-1",
    code: "FDS-PM-101",
    metric: "1 to 4 Mo",
    title: "Full & Part-Time PMs with Backup",
    shortDesc: "Dedicated project managers with seamless backup coverage for endeavors lasting one to four months.",
    category: "Staff Augmentation",
    duration: "1 to 4 Months",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80",
    icon: "UserCheck",
    badge: "Most Popular",
    saved: true,
    fullDescription: "Ensure uninterrupted momentum for your key initiatives. FieldDay Solutions provides seasoned project managers for full-time or part-time assignments, complete with a designated secondary backup consultant so illness, vacations, or unforeseen events never halt your schedule.",
    deliverables: [
      "Vetted, credentialed PMP/Agile project manager",
      "Designated co-pilot/backup consultant briefing",
      "Weekly milestone & risk reporting",
      "Seamless knowledge transfer and off-boarding"
    ],
    idealFor: "Fast-moving tech firms, product launches, interim leadership, and seasonal peak workloads."
  },
  {
    id: "comp-2",
    code: "FDS-KO-102",
    metric: "2 to 3 Wks",
    title: "Comprehensive Project Kickoffs",
    shortDesc: "End-to-end launch structuring including purpose, scope, methodology, budget, schedule, and quality baselines.",
    category: "Planning & Strategy",
    duration: "2 to 3 Weeks",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&auto=format&fit=crop&q=80",
    icon: "Rocket",
    badge: "High Impact",
    saved: false,
    fullDescription: "Over 60% of projects falter in the first 30 days due to fuzzy objectives. Our Kickoff Framework locks in scope, stakeholder alignment, governance models, realistic timelines, and quality gates before heavy capital is committed.",
    deliverables: [
      "Project Charter & Stakeholder Matrix",
      "Work Breakdown Structure (WBS) & Critical Path",
      "Budget allocation & cost tracking template",
      "Risk mitigation registry and communication cadence"
    ],
    idealFor: "Enterprises starting high-stakes software, infrastructure, or reorganization projects."
  },
  {
    id: "comp-3",
    code: "FDS-TA-103",
    metric: "72-Hr SLA",
    title: "Turnaround of Struggling Projects",
    shortDesc: "Rapid diagnostic triage and hands-on intervention to rescue stalled, over-budget, or delayed deliverables.",
    category: "Rescue & Remediation",
    duration: "3 to 6 Weeks",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80",
    icon: "ShieldAlert",
    badge: "Urgent Care",
    saved: true,
    fullDescription: "When deadlines slip and costs balloon, PMWC delivers an objective, calm, and rigorous turnaround team. We identify root-cause bottlenecks, reset stakeholder expectations, prune dead weight, and chart a realistic flight path to completion.",
    deliverables: [
      "72-Hour Rapid Diagnostic Assessment",
      "Scope descope & priority matrix",
      "Revised milestone timeline with buffer management",
      "Daily standup triage facilitation and vendor realignment"
    ],
    idealFor: "Projects red-flagged by executive sponsors, slipping release dates, or contentious vendor relationships."
  },
  {
    id: "comp-4",
    code: "FDS-CO-104",
    metric: "4 to 8 Wks",
    title: "PM Coaching for Teams",
    shortDesc: "Hands-on coaching for internal teams to boost execution velocity, accountability, and project hygiene.",
    category: "Team Enablement",
    duration: "4 to 8 Weeks",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80",
    icon: "GraduationCap",
    badge: "Culture & Skills",
    saved: false,
    fullDescription: "Upskill your internal team without disrupting daily operations. Our senior leaders mentor junior and mid-level managers on practical estimation, stakeholder diplomacy, hybrid Agile/Waterfall delivery, and conflict resolution.",
    deliverables: [
      "Skills gap analysis and customized coaching plan",
      "Bi-weekly 1:1 mentoring sessions for key leaders",
      "Practical project artifact templates library",
      "Live sprint simulation and retrospective coaching"
    ],
    idealFor: "Growing engineering, operations, and marketing teams taking on complex cross-functional work."
  },
  {
    id: "comp-5",
    code: "FDS-SME-105",
    metric: "Flexible",
    title: "Work with Subject Matter Experts (SMEs)",
    shortDesc: "Bridge technical brilliance and project discipline to translate complex domain knowledge into structured delivery.",
    category: "Specialized Delivery",
    duration: "Flexible SOW",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&auto=format&fit=crop&q=80",
    icon: "Cpu",
    badge: "Domain Integration",
    saved: false,
    fullDescription: "SMEs like scientists, data engineers, and patent attorneys possess critical knowledge but often lack project management bandwidth. We partner side-by-side with your experts to handle schedules, documentation, and coordination so they focus purely on innovation.",
    deliverables: [
      "SME time-shielding and requirement synthesis",
      "Cross-department translation documentation",
      "Task breakdown tailored to research/engineering workflows",
      "Milestone validation against domain standards"
    ],
    idealFor: "Biotech, avionics, telecommunications, legal, and deep-tech initiatives."
  },
  {
    id: "comp-6",
    code: "FDS-PMO-106",
    metric: "3 to 4 Wks",
    title: "PMO Value & Readiness Evaluation",
    shortDesc: "Objective analysis to determine whether and how a Project Management Office will generate positive ROI.",
    category: "Governance & PMO",
    duration: "3 to 4 Weeks",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80",
    icon: "Building2",
    badge: "Strategic Advisory",
    saved: false,
    fullDescription: "Many companies establish PMOs that turn into bureaucratic paper-pushers. We evaluate your organizational maturity, portfolio complexity, and resource bottlenecks to design a lean, value-producing PMO tailored to your culture.",
    deliverables: [
      "Organizational PM Maturity Scorecard",
      "Cost-benefit analysis for PMO establishment",
      "Lightweight governance model recommendation",
      "Tooling selection roadmap (Jira, Asana, Monday, etc.)"
    ],
    idealFor: "Scale-ups expanding past 100 employees and companies navigating rapid mergers or acquisitions."
  },
  {
    id: "comp-7",
    code: "FDS-SOP-107",
    metric: "4 to 6 Wks",
    title: "Process Setup for Scalable Growth",
    shortDesc: "Establish enduring operational processes that eliminate chaos, standardize success, and scale as revenues climb.",
    category: "Process Optimization",
    duration: "4 to 6 Weeks",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80",
    icon: "GitFork",
    badge: "Scale Foundation",
    saved: false,
    fullDescription: "Replace ad-hoc heroics with repeatable institutional processes. We design clear hand-offs, intake criteria, approval workflows, and performance metrics that ensure your team can scale 5x without falling apart.",
    deliverables: [
      "Standard Operating Procedures (SOPs) handbook",
      "Automated intake and approval workflows",
      "KPI dashboard setup for portfolio visibility",
      "Change management training for department leads"
    ],
    idealFor: "Mid-sized businesses preparing for Series B/C funding, IPO, or nationwide operational rollouts."
  }
];

export const SERVICES_COLLEGES = [
  {
    id: "col-1",
    code: "FDS-INT-201",
    metric: "Year-Round",
    title: "Vetted Interns for Job-Share Admin Roles",
    shortDesc: "Provide vetted, capable student interns to fill half-time or job-share full-time year-round administrative roles.",
    category: "Talent & Operations",
    duration: "Semester / Year-Round",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&auto=format&fit=crop&q=80",
    icon: "Users",
    badge: "Cost-Effective",
    saved: true,
    fullDescription: "Colleges often face severe staffing crunches in admissions, student services, and financial aid. FieldDay connects institutions with screened student interns who work half-time or job-share roles, reducing overhead while delivering real-world career training.",
    deliverables: [
      "Pre-screened, academically verified student pool",
      "Job-share role structure and scheduling framework",
      "Onboarding and administrative skills bootcamps",
      "Continuous performance oversight and mentoring"
    ],
    idealFor: "Community colleges, university administration, registrar offices, and student affairs."
  },
  {
    id: "col-2",
    code: "FDS-HED-202",
    metric: "3 to 6 Mo",
    title: "Consulting for US & Canada Colleges",
    shortDesc: "Strategic advisory services for higher education institutions navigating enrollment, digital delivery, and financial strain.",
    category: "Higher Ed Advisory",
    duration: "3 to 6 Months",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&auto=format&fit=crop&q=80",
    icon: "Compass",
    badge: "Cross-Border",
    saved: false,
    fullDescription: "Higher education in North America faces historic headwinds. Our team draws upon decades of university-level leadership to help deans and chancellors modernize operational models, increase retention, and optimize resource allocation.",
    deliverables: [
      "Institutional workflow & cost diagnostic",
      "Retention and student engagement roadmap",
      "Cross-border best practice benchmarking",
      "Executive presentations for Board of Trustees"
    ],
    idealFor: "Colleges and universities in California, across the United States, and Canadian provinces."
  },
  {
    id: "col-3",
    code: "FDS-LSQ-203",
    metric: "LeadSquared",
    title: "Part-Time Internship Programs",
    shortDesc: "Build and scale structured part-time internship programs utilizing the proven LeadSquared platform.",
    category: "Platform Integration",
    duration: "4 to 8 Weeks Setup",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&auto=format&fit=crop&q=80",
    icon: "Workflow",
    badge: "LeadSquared Certified",
    saved: false,
    fullDescription: "Attract more applicants by offering meaningful paid internships directly tied to your academic tracks. We configure LeadSquared to streamline student application intake, employer matching, automated notifications, and compliance reporting.",
    deliverables: [
      "Turnkey LeadSquared CRM internship pipeline configuration",
      "Automated student-to-employer matching algorithms",
      "Self-service portal for participating companies",
      "Real-time analytics on placements, retention, and wages"
    ],
    idealFor: "Career centers, workforce development boards, and vocational training institutes."
  },
  {
    id: "col-4",
    code: "FDS-ACA-204",
    metric: "Custom Pod",
    title: "PMWC Team Matching for Academic Teams",
    shortDesc: "Match specialized PMWC consultants to projects ensuring the ideal blend of academic, industry, and technology expertise.",
    category: "Specialized Teaming",
    duration: "Project-Based",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=80",
    icon: "Shuffle",
    badge: "Custom Blend",
    saved: false,
    fullDescription: "Academic projects have unique political and pedagogical nuances. We handpick senior consultants—such as former university educators, engineers, and financial treasurers—who understand institutional governance and faculty collaboration.",
    deliverables: [
      "Project requirements & cultural fit assessment",
      "Dedicated multi-disciplinary consultant pod",
      "Joint faculty-administration steering committee facilitation",
      "Accreditation-ready project documentation"
    ],
    idealFor: "Curriculum revisions, campus technology rollouts, and multi-campus consortiums."
  },
  {
    id: "col-5",
    code: "FDS-ALL-205",
    metric: "Alliance",
    title: "Alliance Building: Industry & Colleges",
    shortDesc: "Bridge the gap between Silicon Valley/corporate employers and regional colleges to unlock hiring pipelines.",
    category: "Partnerships",
    duration: "Ongoing Alliance",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80",
    icon: "Handshake",
    badge: "Ecosystem Builder",
    saved: false,
    fullDescription: "Employers need skilled talent; colleges need high-placement metrics. FieldDay leverages its deep Silicon Valley connections to build sustainable advisory councils, corporate co-op sponsorships, and guest lecturer series.",
    deliverables: [
      "Corporate partner recruitment & MOUs",
      "Employer advisory board formation and charter",
      "Industry-sponsored capstone and hackathon frameworks",
      "Long-term sponsorship and scholarship commitments"
    ],
    idealFor: "Institutions looking to attract corporate funding and boost graduate employment percentages."
  },
  {
    id: "col-6",
    code: "FDS-GRN-206",
    metric: "Grants & ROI",
    title: "Sustainable Business Models & Grants",
    shortDesc: "Alleviate financial pressures with diverse revenue streams, cost-recovery models, and actionable grant opportunities.",
    category: "Financial Sustainability",
    duration: "4 to 8 Weeks",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80",
    icon: "PiggyBank",
    badge: "Grant Ready",
    saved: false,
    fullDescription: "Public funding fluctuations threaten campus stability. Our certified financial leaders analyze auxiliary programs, identify federal/state/foundation grant opportunities, and develop self-funding revenue channels.",
    deliverables: [
      "Auxiliary revenue opportunity audit",
      "Targeted federal (NSF, DOL) and private foundation grant list",
      "Grant narrative frameworks and budgetary justification",
      "Long-term cost-recovery model for campus services"
    ],
    idealFor: "Community college districts, vocational colleges, and continuing education divisions."
  },
  {
    id: "col-7",
    code: "FDS-WRK-207",
    metric: "Fixed-Fee",
    title: "Fixed-Price Workshops for Internship Programs",
    shortDesc: "Practical, cost-effective workshops and training to facilitate the creation or turnaround of campus internship offices.",
    category: "Workshops & Training",
    duration: "1 to 3 Day Sessions",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&auto=format&fit=crop&q=80",
    icon: "Award",
    badge: "Fixed Price",
    saved: false,
    fullDescription: "Budget-conscious colleges benefit from our fixed-fee intensive workshops. We equip staff, faculty champions, and student mentors with practical toolkits, legal liability checklists, and student coaching rubrics.",
    deliverables: [
      "Complete Internship Office Operations Manual",
      "Employer onboarding kits and legal waiver templates",
      "Interactive training for faculty internship advisors",
      "Follow-up quarterly check-in and progress evaluation"
    ],
    idealFor: "Deans, internship coordinators, and career development directors seeking fast results without open-ended hourly fees."
  }
];

export const TEAM_MEMBERS = [
  {
    id: "jacky-hood",
    name: "Jacky Hood",
    role: "CEO and Board Chair",
    shortBio: "Rich experience in project/program management in automation, avionics, life-long education, electronics, and telecommunications circuit & packet switching.",
    fullBio: "Jacky Hood, CEO and Board Chair, brings to her leadership role at FieldDay Solutions rich experience in project/program management in automation, avionics, life-long education, electronics, telecommunications including circuit-switching and packet-switching for both private and public systems. BSEE Fields & Waves, M.Eng. Computer Architecture.",
    degrees: "BSEE Fields & Waves, M.Eng. Computer Architecture",
    tags: ["Leadership", "Avionics & Automation", "Telecom", "System Architecture", "Executive Strategy"],
    image: "/images/Image-fieldday-team-2.jpg",
    email: "jacky@fielddaysolutions.com"
  },
  {
    id: "pablo-chu",
    name: "Pablo Chu",
    role: "Corporate Treasurer, Board Member & Senior VP Product Management",
    shortBio: "Deep expertise in product and project management, marketing, sales, and finance spanning telecommunications, consulting, and humanitarian sectors.",
    fullBio: "Pablo Chu brings FieldDay insights drawn from his expertise in product and project management, marketing, sales, and finance. His experience spans telecommunications, consulting, and humanitarian sectors. B.S. in Mechanical Engineering, MBA in International Business Management.",
    degrees: "B.S. in Mechanical Engineering, MBA in International Business Management",
    tags: ["Product Management", "Financial Strategy", "International Business", "Telecom"],
    image: "/images/Image-fieldday-team-2.jpg",
    email: "pablo@fielddaysolutions.com"
  },
  {
    id: "c-carley",
    name: "C. Carley",
    role: "Corporate Secretary, Board Member & Director of R&D",
    shortBio: "Highly practical knowledge of product design, technical development, psychology, and global manufacturing systems.",
    fullBio: "C. Carley challenges FieldDay with her highly practical knowledge of product design, technical development, and manufacturing in the apparel industry. Certificates in Fashion Design and Project Management, AS in Psychology.",
    degrees: "Certificates in Fashion Design & Project Management, AS in Psychology",
    tags: ["R&D", "Product Design", "Technical Development", "Manufacturing", "Psychology"],
    image: "/images/Image-fieldday-team-2.jpg",
    email: "carley@fielddaysolutions.com"
  },
  {
    id: "sumati-natarajan",
    name: "Sumati Natarajan",
    role: "Director of Strategic Partnerships and Engineering",
    shortBio: "Strategic leadership and operational excellence in IT, SaaS platforms, and global technical support engineering.",
    fullBio: "Sumati Natarajan enhances FieldDay Solutions with strategic leadership and operational excellence in IT, including SaaS and technical support engineering. BS Physics, BS Computer Science, MS in Computer Engineering.",
    degrees: "BS Physics, BS Computer Science, MS in Computer Engineering",
    tags: ["SaaS Architecture", "Technical Support", "Strategic Partnerships", "Global Teams"],
    image: "/images/Image-fieldday-team-2.jpg",
    email: "sumati@fielddaysolutions.com"
  },
  {
    id: "cathy-smithwick",
    name: "Cathy Smithwick",
    role: "Board Member & Corporate Treasurer Emeritus",
    shortBio: "Seasoned leadership and strategic financial oversight as a Certified Financial Accountant guiding organizational decisions.",
    fullBio: "Cathy Smithwick gives the organization guidance. She brings seasoned leadership and strategic financial oversight to the organization as a Certified Financial Accountant. BS Biological Science, MBA in Finance and International Business.",
    degrees: "BS Biological Science, MBA in Finance and International Business",
    tags: ["Financial Oversight", "CFA Leadership", "Fiscal Governance", "International Finance"],
    image: "/images/Image-fieldday-team-2.jpg",
    email: "cathy@fielddaysolutions.com"
  },
  {
    id: "phil-maresca",
    name: "Phil Maresca",
    role: "Board Member & Co-Founder (2004)",
    shortBio: "Retired service/support executive with senior-level perspective in voice/data telecommunications and high-effective team creation.",
    fullBio: "Phil Maresca guides FieldDay from an senior-level perspective gained in data and voice telecommunications and in the creation of highly-effective teams. He co-founded FieldDay Solutions with others in 2004 to automate field service and customer support. BSEE, MBA.",
    degrees: "BSEE, MBA",
    tags: ["Co-Founder", "Field Service", "Telecommunications", "High-Performance Teams"],
    image: "/images/Image-fieldday-team-2.jpg",
    email: "phil@fielddaysolutions.com"
  },
  {
    id: "marie-highby",
    name: "Marie Highby",
    role: "Board Member & Senior Advisor",
    shortBio: "Cross-disciplinary perspective as university-level engineering educator, career coach, semiconductor editor, and trade finance portfolio manager.",
    fullBio: "Marie Highby supplies FieldDay Solutions with a unique cross-disciplinary perspective based on her work as a university-level engineering educator, career coach, editor in the semiconductor capital equipment industry, and portfolio manager in trade finance/international banking. BA and MA in English, MBA in Marketing and Finance.",
    degrees: "BA and MA in English, MBA in Marketing and Finance",
    tags: ["Higher Ed Coaching", "Semiconductor Industry", "Trade Finance", "Career Pathways"],
    image: "/images/Image-fieldday-team-2.jpg",
    email: "marie@fielddaysolutions.com"
  },
  {
    id: "judith-bragg",
    name: "Judith Bragg",
    role: "Director of Publications",
    shortBio: "Strong editorial leadership informed by telecommunications management, marketing, and medical technology; Managing Director of PMW.",
    fullBio: "Judith Bragg provides strong editorial leadership informed by her experience in telecommunications management, marketing, and medical technology. She is currently managing Project Management World, a professional association sponsored by FieldDay Solutions. BS Biological Science.",
    degrees: "BS Biological Science",
    tags: ["Publications", "PMW Association", "Medical Technology", "Knowledge Management"],
    image: "/images/Image-fieldday-team-2.jpg",
    email: "judith@fielddaysolutions.com"
  },
  {
    id: "adekunle-babasola",
    name: "Adekunle Babasola",
    role: "Director of Strategy & Digital Transformation",
    shortBio: "Multi-domain expertise across SaaS startups, banking, supply chain, and digital innovation for scalable organizational growth.",
    fullBio: "Adekunle Babasola brings deep multi-domain expertise across SaaS startups, banking, supply chain, and digital innovation. BSc Entrepreneurial and Business Management, MBA-level course-work in Business Foundations.",
    degrees: "BSc Entrepreneurial and Business Management, MBA-level Business Foundations",
    tags: ["Digital Transformation", "SaaS Strategy", "Banking & Fintech", "Supply Chain"],
    image: "/images/Image-fieldday-team-2.jpg",
    email: "adekunle@fielddaysolutions.com"
  },
  {
    id: "andrea-conti",
    name: "Andrea Conti",
    role: "Senior Consultant",
    shortBio: "Leadership in business development, revenue enhancement, operations management, and HR generalist functions in non-profits and government.",
    fullBio: "Andrea Conti provides FieldDay with leadership in business development and revenue enhancement. BS Political Science, PMP.",
    degrees: "BS Political Science, PMP Certified",
    tags: ["Revenue Growth", "Operations", "HR Systems", "Non-Profit & Gov", "PMP"],
    image: "/images/Image-fieldday-team-2.jpg",
    email: "andrea@fielddaysolutions.com"
  }
];

export const TESTIMONIALS = [
  {
    id: "anurag-khemka",
    name: "Anurag Khemka",
    title: "CEO",
    company: "RightWave Inc.",
    image: "/images/Anurag-Khemka.png",
    quote: "FieldDay PMW consultants provide Account Management, Marketing, project management, and Process Improvement services for RightWave.",
    rating: 5,
    highlight: "Account Management & Process Improvement",
    domain: "Marketing Automation SaaS",
    verified: true
  },
  {
    id: "mitchell-levy",
    name: "Mitchell Levy",
    title: "CEO & Founder",
    company: "THiNKaha; Founder, Credibility Nation",
    image: "/images/Mitchell-Levy.jpeg",
    quote: "Jacky Hood and Marie Highby of Project Management World Consultancy have worked with me in a variety of roles for decades. These include authoring, marketing, project/program management, training, and more.",
    rating: 5,
    highlight: "Decades of Collaborative Excellence",
    domain: "Executive Thought Leadership & Media",
    verified: true
  },
  {
    id: "daniel-dishno",
    name: "Daniel Dishno",
    title: "Director (Ret.)",
    company: "Occupational Training Institute, Foothill-DeAnza Community College District",
    image: "/images/Daniel-Dishno.jpeg",
    quote: "Jacky Hood, Marie Highby, Pablo Chu, and several other PMW consultants developed and implemented strategies and tactics to improve Occupational Training Institute's program to train, place, and assist community college students in internships at local companies. I introduced this team to OTI just before my retirement. I have known Jacky Hood for a number of years, as we worked together on other projects, prior to the one mentioned above.",
    rating: 5,
    highlight: "Community College Student Internship Placements",
    domain: "Higher Education & Workforce Development",
    verified: true
  },
  {
    id: "ravishankar-gundlapalli",
    name: "Ravishankar Gundlapalli",
    title: "CEO & Founder",
    company: "MentorCloud",
    image: "/images/Ravishankar-Gundlapalli.jpeg",
    quote: "PMW consultants Dolores Priegnitz, Jacky Hood, Judith Bragg, and Marie Highby worked on a project with me to provide a mentoring platform for community college instructors and staff.",
    rating: 5,
    highlight: "Faculty & Staff Mentoring Platform",
    domain: "Enterprise Mentoring & EdTech",
    verified: true
  }
];

export const FUTURE_PRODUCTS = [
  {
    id: "eday",
    name: "eDay",
    headline: "Pay-Per-Transaction Branded Web Support",
    stage: "In Development",
    badge: "Beta Access Q3",
    description: "While FieldDay WSC showcases the customer's direct branding, eDay is an agile pay-per-transaction system in which clients build their support directly on the FieldDay engine. Fast-growing companies with limited resources will proudly state: 'Our customer support is handled by eDay.'",
    keyBenefits: [
      "Zero monthly fixed retainer: pay strictly per resolved customer ticket",
      "Enterprise SLA with rapid escalation channels directly to your engineers",
      "High-availability cloud hosting with custom subdomains",
      "Instant setup in under 48 hours without engineering overhead"
    ],
    targetAudience: "Early-stage startups, boutique e-commerce, and fast-scaling digital services."
  },
  {
    id: "fieldday-worker",
    name: "FieldDay Worker",
    headline: "Field Service & Dispatch Automation with Salesforce CRM",
    stage: "Architecture & Patent Pending",
    badge: "Salesforce AppExchange",
    description: "A unified on-demand platform for mobile field forces. Provides intelligent dispatching, task assignment, and instant access to customer, location, equipment, and parts data. Adapts in days to over 20 industries (deliveries, home health, pest control, security, utilities, and more) with native Salesforce integration.",
    keyBenefits: [
      "Modular transaction core adaptable to 20+ industries within 72 hours",
      "Deep two-way synchronization with Salesforce.com AppExchange",
      "Offline-first mobile client for technicians in remote or low-signal zones",
      "Real-time GPS dispatching and equipment inventory checks"
    ],
    targetAudience: "Technical support, home health aides, delivery fleets, security patrols, and utilities."
  },
  {
    id: "fieldday-need-to-know",
    name: "FieldDay Need-To-Know",
    headline: "Bilateral Problem-Solving & Knowledge Marketplace",
    stage: "Concept Prototype",
    badge: "Early Access",
    description: "An online marketplace bringing together seekers and providers of verified solutions. Seekers post complex service, product, or organizational issues; vetted providers bid to resolve them. Both parties are rated on payment reliability, speed, demeanor, and technical accuracy.",
    keyBenefits: [
      "Community trust scoring algorithm based on verified past outcomes",
      "Escrow-protected milestone payments released upon seeker satisfaction",
      "Rapid RFP bidding mechanism for niche operational challenges",
      "Dispute-free resolution guided by FieldDay senior arbitrator consultants"
    ],
    targetAudience: "Independent domain experts, enterprise problem seekers, and specialized contractors."
  }
];

export const MOCK_PROJECTS = [
  {
    id: "proj-101",
    name: "Marketing Ops & Automation PMO",
    client: "RightWave Inc.",
    badge: "Enterprise",
    year: "2026",
    location: "San Jose, CA, USA",
    scopeMetric: "$45k Scope",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80",
    status: "On Track",
    statusColor: "emerald",
    progress: 78,
    leadConsultant: "Jacky Hood",
    consultantRole: "Lead Program Director",
    consultantImage: "/images/Image-fieldday-team-2.jpg",
    budget: 45000,
    spent: 34200,
    startDate: "Oct 12, 2026",
    targetDate: "Dec 18, 2026",
    description: "Streamlining client onboarding pipelines, multi-client SLA tracking, and marketing automation delivery workflows across international hubs.",
    milestones: [
      { name: "Discovery & Process Mapping", done: true, date: "Oct 24" },
      { name: "SOP Standardization & KPI Dashboard", done: true, date: "Nov 10" },
      { name: "Backup PM Training & Transition", done: true, date: "Nov 22" },
      { name: "Final Client Review & Hand-off", done: false, date: "Dec 18" }
    ],
    documents: [
      { name: "RightWave_Process_Improvement_SOW.pdf", size: "1.4 MB", date: "Oct 12" },
      { name: "Weekly_Status_Report_W06.pdf", size: "640 KB", date: "Nov 20" },
      { name: "PMO_Governance_Matrix_Final.xlsx", size: "820 KB", date: "Nov 24" }
    ]
  },
  {
    id: "proj-102",
    name: "OTI Regional Internship Pipeline & Matching",
    client: "Foothill-DeAnza Community College District",
    badge: "Higher Ed",
    year: "2026",
    location: "Los Altos Hills, CA",
    scopeMetric: "142 Interns",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=80",
    status: "On Track",
    statusColor: "emerald",
    progress: 92,
    leadConsultant: "Pablo Chu",
    consultantRole: "Senior Product & Ops Advisor",
    consultantImage: "/images/Image-fieldday-team-2.jpg",
    budget: 38000,
    spent: 35100,
    startDate: "Aug 15, 2026",
    targetDate: "Dec 05, 2026",
    description: "Developing scalable strategy and LeadSquared-powered matching for student administrative internships at local Silicon Valley firms.",
    milestones: [
      { name: "Student Skill Taxonomy Architecture", done: true, date: "Sep 02" },
      { name: "LeadSquared CRM Pipeline Integration", done: true, date: "Sep 28" },
      { name: "Employer Alliance Recruitment (35 firms)", done: true, date: "Oct 30" },
      { name: "Fall Cohort Final Placements Audit", done: false, date: "Dec 05" }
    ],
    documents: [
      { name: "OTI_Internship_Operating_Playbook.pdf", size: "2.8 MB", date: "Aug 20" },
      { name: "LeadSquared_Integration_Specs.pdf", size: "1.1 MB", date: "Oct 15" }
    ]
  },
  {
    id: "proj-103",
    name: "Enterprise Faculty Mentoring Platform",
    client: "MentorCloud & Higher Ed Consortium",
    badge: "EdTech",
    year: "2025",
    location: "Palo Alto, CA",
    scopeMetric: "Completed",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80",
    status: "Completed",
    statusColor: "blue",
    progress: 100,
    leadConsultant: "Marie Highby",
    consultantRole: "Academic Alliance Chair",
    consultantImage: "/images/Image-fieldday-team-2.jpg",
    budget: 52000,
    spent: 51200,
    startDate: "May 01, 2026",
    targetDate: "Oct 30, 2026",
    description: "Deployed specialized cross-campus mentoring platform linking community college instructors with senior industry leaders.",
    milestones: [
      { name: "Stakeholder Alignment & Charter", done: true, date: "May 20" },
      { name: "Curriculum & Mentor Matching Engine", done: true, date: "Jul 15" },
      { name: "Multi-Campus Pilot Launch (4 Districts)", done: true, date: "Sep 10" },
      { name: "Project Completion & Grant Reporting", done: true, date: "Oct 30" }
    ],
    documents: [
      { name: "MentorCloud_Project_Closeout_Report.pdf", size: "3.2 MB", date: "Oct 30" }
    ]
  },
  {
    id: "proj-104",
    name: "At-Risk ERP Data Migration Rescue",
    client: "Pacific Logistics Group",
    badge: "Rescue",
    year: "2026",
    location: "Oakland, CA",
    scopeMetric: "72-Hr Triage",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=80",
    status: "At Risk",
    statusColor: "amber",
    progress: 42,
    leadConsultant: "Andrea Conti",
    consultantRole: "Turnaround Specialist",
    consultantImage: "/images/Image-fieldday-team-2.jpg",
    budget: 65000,
    spent: 49800,
    startDate: "Nov 02, 2026",
    targetDate: "Jan 15, 2027",
    description: "Emergency intervention to re-scope lagging supply-chain data schema, descope legacy tables, and reset executive launch timeline.",
    milestones: [
      { name: "72-Hour Rapid Diagnostic Audit", done: true, date: "Nov 06" },
      { name: "Scope Reset & Executive Alignment", done: true, date: "Nov 18" },
      { name: "Critical Path Migration Sprint", done: false, date: "Dec 15" },
      { name: "Cutover Dry Run & Go-Live", done: false, date: "Jan 15" }
    ],
    documents: [
      { name: "ERP_Turnaround_Diagnostic_Brief.pdf", size: "950 KB", date: "Nov 08" },
      { name: "Remediated_Critical_Path_Gantt.pdf", size: "1.7 MB", date: "Nov 20" }
    ]
  }
];

// Mock Enquiries & Quotes (Rich structured data)
export const MOCK_ENQUIRIES = [
  {
    id: "FDS-2026-9041",
    ref: "FDS-2026-9041",
    title: "Full & Part-Time PM with Designated Backup",
    service: "Full & Part-Time PM with Designated Backup",
    category: "Corporate PMO Support (3 Months)",
    assignedConsultant: "Jacky Hood",
    consultantRole: "CEO & Board Chair",
    consultantAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
    date: "Nov 20, 2026",
    status: "Proposal Ready",
    statusColor: "emerald",
    amount: "$18,500 / mo",
    timeframe: "3 Months"
  },
  {
    id: "FDS-2026-8812",
    ref: "FDS-2026-8812",
    title: "Turnaround Rapid Diagnostic (72-Hr Triage)",
    service: "Turnaround Rapid Diagnostic (72-Hr Triage)",
    category: "ERP At-Risk Intervention",
    assignedConsultant: "Pablo Chu",
    consultantRole: "Corporate Treasurer, VP Product",
    consultantAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=120&auto=format&fit=crop&q=80",
    date: "Oct 28, 2026",
    status: "Executive Review",
    statusColor: "amber",
    amount: "Fixed Scope",
    timeframe: "6 Weeks"
  },
  {
    id: "FDS-2026-7920",
    ref: "FDS-2026-7920",
    title: "LeadSquared College Internship Matching",
    service: "LeadSquared College Internship Matching",
    category: "Bay Area Community College Alliance",
    assignedConsultant: "Adekunle Babasola",
    consultantRole: "Director of Strategy & Digital Transformation",
    consultantAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    date: "Oct 12, 2026",
    status: "Active Engagement",
    statusColor: "blue",
    amount: "Grant Supported",
    timeframe: "Academic Year"
  }
];

// Mock Technical Downloads (Matching SolarDepot image 12)
export const MOCK_DOWNLOADS = [
  {
    id: "doc-1",
    title: "FieldDay PMWC Methodology & Governance Playbook",
    desc: "Complete project management governance framework, kickoff agreements, RACI matrix, and risk mitigation registries.",
    size: "2.4 MB",
    version: "Rev 4.2",
    verified: true
  },
  {
    id: "doc-2",
    title: "LeadSquared Higher-Ed Internship Setup Guide",
    desc: "Step-by-step technical architecture for configuring student intake pipelines, employer MOUs, and automated job-share tracking.",
    size: "3.1 MB",
    version: "Rev 3.0",
    verified: true
  },
  {
    id: "doc-3",
    title: "Web Support Center (WSC) SLA & Architecture Specs",
    desc: "Self-service knowledge base deployment specs, ticket routing logic, CRM webhooks, and telephone call reduction analytics.",
    size: "1.8 MB",
    version: "Rev 2.8",
    verified: true
  }
];

export const WSC_CONTENT = {
  problem: {
    headline: "Companies Waste 40%+ of Support Hours on Repetitive Phone Calls",
    body: "SBA and industry research reveal that customer support agents in fast-growing companies spend the majority of their days trapped on phone calls answering the same basic questions. Effective, low-cost self-service tools have traditionally been complex and expensive to configure, leaving most businesses with websites designed solely for sales—not for support."
  },
  benefits: [
    {
      title: "Reduce Calls by ~68%",
      desc: "Instant search and categorized self-service answer 7 out of 10 customer inquiries without agent intervention.",
      icon: "PhoneCall"
    },
    {
      title: "24x7x365 Continuous",
      desc: "Provide accurate answers, troubleshooting guides, and status checks every minute of the year.",
      icon: "Clock"
    },
    {
      title: "Increase Loyalty",
      desc: "Customers strongly prefer fast digital answers over waiting on hold with background elevator music.",
      icon: "HeartHandshake"
    },
    {
      title: "Deploy in Days",
      desc: "FieldDay configures, populates, and launches your company's branded WSC with zero technical strain.",
      icon: "Zap"
    }
  ],
  faqs: [
    {
      q: "How quickly can FieldDay deploy WSC for our organization?",
      a: "Our typical deployment takes between 5 to 10 business days. We audit your existing documentation, structure high-frequency FAQs, configure search indexing, and test responsive layouts before going live.",
      category: "Onboarding"
    },
    {
      q: "Can WSC integrate with our existing CRM and helpdesk tools?",
      a: "Yes. WSC features ready-to-use hooks for Salesforce, Zendesk, HubSpot, and email ticketing so escalated questions route seamlessly to your team.",
      category: "Technical"
    },
    {
      q: "What makes FieldDay WSC different from a generic FAQ plugin?",
      a: "WSC is not just a widget; it is a proven support methodology. We provide content structuring guidelines, analytics on what customers search for, and continuous optimization by PMW support experts.",
      category: "Features"
    },
    {
      q: "Is WSC suitable for small community organizations and colleges?",
      a: "Absolutely. WSC was deliberately engineered to be affordable and maintenance-light for colleges, training institutes, non-profits, and growing SMBs.",
      category: "Pricing"
    }
  ]
};

export const HEALTH_CHECK_QUIZ = [
  {
    id: "q1",
    question: "How clearly defined are your project's scope, acceptance criteria, and budget baselines?",
    options: [
      { text: "Fully documented, approved by all stakeholders, and strictly baselined.", score: 0 },
      { text: "Mostly defined, but requirements shift frequently without change orders.", score: 20 },
      { text: "Vaguely defined or currently under dispute among key sponsors.", score: 35 }
    ]
  },
  {
    id: "q2",
    question: "What happens if your primary project lead is out sick or takes unexpected leave for 2 weeks?",
    options: [
      { text: "We have an experienced designated co-pilot with identical context who steps in seamlessly.", score: 0 },
      { text: "Progress slows down, but other team members can keep basic tasks moving.", score: 15 },
      { text: "The project stalls completely; critical knowledge lives solely in their head.", score: 30 }
    ]
  },
  {
    id: "q3",
    question: "How are project milestones and risks currently tracked and communicated to executive sponsors?",
    options: [
      { text: "Weekly dashboards with objective metric tracking, burn-down, and proactive risk registers.", score: 0 },
      { text: "Ad-hoc spreadsheets and sporadic status meetings when issues arise.", score: 20 },
      { text: "Sponsors are usually surprised when deadlines slip or budgets are exceeded.", score: 35 }
    ]
  },
  {
    id: "q4",
    question: "Is your team experiencing project fatigue, deadline slippage, or strained stakeholder trust?",
    options: [
      { text: "No, team velocity and morale are high; stakeholders are satisfied.", score: 0 },
      { text: "Moderate friction; some milestones have slipped by 2 to 4 weeks.", score: 20 },
      { text: "High stress; stakeholders are losing confidence and release dates are in jeopardy.", score: 35 }
    ]
  }
];


export const PROJECT_ENGAGEMENTS = MOCK_PROJECTS;

export const PMW_PUBLICATIONS = [
  {
    id: "pub-1",
    title: "The 72-Hour Turnaround: Diagnostic Playbook for At-Risk Projects",
    category: "Methodology",
    readTime: "7 min read",
    summary: "A battle-tested framework for triaging stalled software releases, resetting stakeholder baselines, and isolating critical path blockers before failure.",
    author: "Judith Bragg, Director of Publications",
    date: "Nov 18, 2026"
  },
  {
    id: "pub-2",
    title: "Co-Pilot Project Leadership: Why Single-PM Dependency Fails Fast-Growing Teams",
    category: "Governance",
    readTime: "5 min read",
    summary: "How enterprise risk drops by 84% when implementing dual-consultant coverage for pivotal 1-to-4 month strategic initiatives.",
    author: "Jacky Hood, CEO & Board Chair",
    date: "Oct 24, 2026"
  },
  {
    id: "pub-3",
    title: "Bridging the Higher-Ed to Enterprise Gap via LeadSquared Automation",
    category: "Case Study",
    readTime: "9 min read",
    summary: "Architecting sustainable collegiate workforce partnerships that equip college students with real Agile sprint experience.",
    author: "Adekunle Babasola, Director of Strategy",
    date: "Sep 30, 2026"
  }
];

export const MOCK_INTERNSHIPS = [
  {
    id: "int-1",
    title: "Agile Project Coordinator (Job-Share)",
    type: "Part-Time • Job-Share",
    stipend: "$24 - $28 / hr",
    company: "RightWave Partner Cohort",
    location: "San Jose, CA (Hybrid)",
    description: "Support sprint planning, milestone documentation, and Jira ticket hygiene alongside an assigned senior PM mentor from PMWC.",
    requirements: [
      "Currently enrolled in Bay Area Community College or University",
      "Completed foundational Project Management or Business coursework",
      "Available 15 to 20 hours weekly with flexible scheduling"
    ]
  },
  {
    id: "int-2",
    title: "Customer Support Systems Specialist (WSC)",
    type: "Year-Round Internship",
    stipend: "$22 - $26 / hr",
    company: "FieldDay WSC Operations",
    location: "California (Remote)",
    description: "Audit customer FAQ query patterns, curate knowledge base articles, and configure support routing rules across client installations.",
    requirements: [
      "Enrolled in Information Systems, Communications, or Business Administration",
      "Strong analytical writing skills and attention to detail",
      "Familiarity with CRM or helpdesk platforms (LeadSquared, Zendesk)"
    ]
  },
  {
    id: "int-3",
    title: "Collegiate Alliance Program Assistant",
    type: "Summer Fellowship",
    stipend: "$25 / hr",
    company: "Foothill-DeAnza OTI Alliance",
    location: "Los Altos Hills, CA",
    description: "Assist with student intake workflows, employer feedback interviews, and grant reporting for collegiate workforce initiatives.",
    requirements: [
      "Demonstrated campus leadership or vocational education enrollment",
      "Proficiency with Google Workspace and spreadsheet reporting",
      "Available 20 hours weekly"
    ]
  }
];
