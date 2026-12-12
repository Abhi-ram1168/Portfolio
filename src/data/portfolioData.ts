export interface SocialLink {
  id: "github" | "linkedin" | "email" | "phone";
  label: string;
  href: string;
  displayValue: string;
  isPlaceholder?: boolean;
  placeholderNote?: string;
}

export interface ProfileData {
  name: string;
  firstName: string;
  lastName: string;
  positioning: string[];
  heroHeadline: string;
  heroRoles: string[];
  heroDescription: string;
  aboutTitle: string;
  aboutIntro: string;
  aboutSummary: string;
  location: string;
  email: string;
  phone: string;
  photoUrl: string;
  resumeUrl: string;
  resumeFileName: string;
  interests: string[];
  socials: SocialLink[];
  /** Optional Formspree or EmailJS endpoint. Leave empty to use the built-in mailto: fallback. */
  contactFormEndpoint: string;
}

export type SkillCategoryId =
  | "all"
  | "data-analytics"
  | "programming"
  | "frontend"
  | "data-science"
  | "machine-learning"
  | "other";

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategoryId, "all">;
  categoryLabel: string;
  detail: string;
  levelTag: string;
  isPlaceholder?: boolean;
  accent: "blue" | "cyan" | "purple";
}

export type ProjectCategory =
  | "All"
  | "Data Science & ML"
  | "AI & Disaster Tech"
  | "Major Project";

export type ProjectStatus = "Completed" | "Proposed Concept" | "In Development";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  status: ProjectStatus;
  timeframe: string;
  image: string;
  technologies: string[];
  summary: string;
  implementedFeatures: string[];
  inDevelopmentFeatures?: string[];
  plannedFeatures?: string[];
  highlights: string[];
  githubUrl?: string;
  demoUrl?: string;
  linksArePlaceholder?: boolean;
}

export interface FrontendPlaceholderProject {
  id: string;
  slotLabel: string;
  title: string;
  description: string;
  plannedStack: string[];
  focusAreas: string[];
  isPlaceholder: true;
  githubUrl?: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  program: string;
  duration: string;
  projectFocus: string;
  description: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialNote: string;
  category: "Analytics" | "AI & ML" | "Programming" | "Workshop";
}

export interface EventItem {
  id: string;
  title: string;
  subtitle: string;
  projectOrTopic: string;
  organizer: string;
  year: string;
  badge: string;
  description: string;
}

export const PROFILE: ProfileData = {
  name: "Mahadasa Abhiram",
  firstName: "MAHADASA",
  lastName: "ABHIRAM",
  positioning: [
    "DATA SCIENCE STUDENT",
    "DATA ANALYST",
    "FRONTEND DEVELOPER",
    "ML ENTHUSIAST",
  ],
  heroHeadline: "Turning Data Into Meaningful Insights.",
  heroRoles: [
    "Data Science Student",
    "Data Analyst",
    "Frontend Developer",
    "Machine Learning Enthusiast",
  ],
  heroDescription:
    "I'm a Computer Science undergraduate specializing in Data Science, interested in data analytics, visualization, and building interactive web experiences. I enjoy exploring datasets, developing dashboards, and creating practical solutions using modern technologies.",
  aboutTitle: "Beyond The Code.",
  aboutIntro:
    "B.Tech CSE (Data Science) undergraduate at ANITS, Visakhapatnam (2024–2028) focused on turning raw datasets into clear, actionable insights and intuitive web interfaces.",
  aboutSummary:
    "Skilled in Power BI dashboards (DAX measures, slicers, KPIs), Microsoft Excel, and exploratory data analysis, with programming foundations in Python, Java, R, and HTML/CSS. Completed an AI & ML internship through the IBM ICE with Q2D PEARL program and actively building practical ML, analytics, and web projects.",
  location: "Visakhapatnam, Andhra Pradesh, India",
  email: "abhideepu1168@gmail.com",
  phone: "9492591168",
  photoUrl: "/images/Profile.png",
  resumeUrl: "/Mahadasa_Abhiram_Resume.pdf",
  resumeFileName: "Mahadasa_Abhiram_Resume.pdf",
  interests: [
    "Data Science",
    "Data Analytics",
    "Frontend Development",
    "Machine Learning",
    "Artificial Intelligence",
    "Business Intelligence",
    "Web Development",
  ],
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/Abhi-ram1168",
      displayValue: "github.com/Abhi-ram1168",
      isPlaceholder: false,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/abhiram-m-740a333b3/",
      displayValue: "linkedin.com/in/abhiram-m-740a333b3",
      isPlaceholder: false,
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:abhideepu1168@gmail.com",
      displayValue: "abhideepu1168@gmail.com",
    },
    {
      id: "phone",
      label: "Phone",
      href: "tel:+919492591168",
      displayValue: "+91 9492591168",
    },
  ],
  contactFormEndpoint: "https://formspree.io/f/xdezabdy",
};

export const SKILL_CATEGORIES: { id: SkillCategoryId; label: string }[] = [
  { id: "all", label: "All Skills" },
  { id: "data-analytics", label: "Data Analytics" },
  { id: "programming", label: "Programming" },
  { id: "frontend", label: "Frontend Development" },
  { id: "data-science", label: "Data Science" },
  { id: "machine-learning", label: "Machine Learning" },
  { id: "other", label: "Other" },
];

export const SKILLS: SkillItem[] = [
  // DATA ANALYTICS
  {
    id: "power-bi",
    name: "Power BI",
    category: "data-analytics",
    categoryLabel: "Data Analytics",
    detail:
      "Interactive business dashboards, slicers, KPI cards & visual storytelling",
    levelTag: "Core Tool",
    accent: "cyan",
  },
  {
    id: "excel",
    name: "Microsoft Excel",
    category: "data-analytics",
    categoryLabel: "Data Analytics",
    detail:
      "Spreadsheet modeling, pivot summaries, structured cleaning & reporting",
    levelTag: "Core Tool",
    accent: "blue",
  },
  {
    id: "dax",
    name: "DAX",
    category: "data-analytics",
    categoryLabel: "Data Analytics",
    detail: "Calculated measures and dynamic KPI aggregations inside Power BI",
    levelTag: "Applied",
    accent: "purple",
  },
  {
    id: "data-visualization",
    name: "Data Visualization",
    category: "data-analytics",
    categoryLabel: "Data Analytics",
    detail:
      "Translating distributions and trends into clear decision-ready visuals",
    levelTag: "Core Focus",
    accent: "cyan",
  },

  // PROGRAMMING
  {
    id: "python",
    name: "Python",
    category: "programming",
    categoryLabel: "Programming",
    detail:
      "Data manipulation, exploratory scripts & scikit-learn ML workflows",
    levelTag: "Foundational",
    accent: "blue",
  },
  {
    id: "java",
    name: "Java",
    category: "programming",
    categoryLabel: "Programming",
    detail: "Object-oriented programming fundamentals and problem solving",
    levelTag: "Foundational",
    accent: "purple",
  },
  {
    id: "r-lang",
    name: "R",
    category: "programming",
    categoryLabel: "Programming",
    detail:
      "Statistical exploration, cleaning, modeling & R Shiny applications",
    levelTag: "Applied",
    accent: "cyan",
  },

  // FRONTEND DEVELOPMENT
  {
    id: "html5",
    name: "HTML5",
    category: "frontend",
    categoryLabel: "Frontend Development",
    detail: "Semantic document structure and accessible web page layouts",
    levelTag: "Foundational",
    accent: "blue",
  },
  {
    id: "css3",
    name: "CSS3",
    category: "frontend",
    categoryLabel: "Frontend Development",
    detail:
      "Responsive styling, modern flexbox/grid layouts & visual hierarchy",
    levelTag: "Foundational",
    accent: "cyan",
  },
  {
    id: "js-placeholder",
    name: "JavaScript",
    category: "frontend",
    categoryLabel: "Frontend Development",
    detail:
      "Editable learning placeholder — ready to promote as projects are built",
    levelTag: "Future Learning Slot",
    isPlaceholder: true,
    accent: "purple",
  },
  {
    id: "react-placeholder",
    name: "React",
    category: "frontend",
    categoryLabel: "Frontend Development",
    detail: "Editable learning placeholder — component UI track in progress",
    levelTag: "Future Learning Slot",
    isPlaceholder: true,
    accent: "purple",
  },

  // DATA SCIENCE
  {
    id: "pandas",
    name: "Pandas",
    category: "data-science",
    categoryLabel: "Data Science",
    detail: "Tabular data wrangling, filtering, grouping & preprocessing",
    levelTag: "Applied",
    accent: "cyan",
  },
  {
    id: "numpy",
    name: "NumPy",
    category: "data-science",
    categoryLabel: "Data Science",
    detail: "Numerical arrays and vectorized computations for ML pipelines",
    levelTag: "Applied",
    accent: "blue",
  },
  {
    id: "matplotlib",
    name: "Matplotlib",
    category: "data-science",
    categoryLabel: "Data Science",
    detail: "Diagnostic plots, trend lines & exploratory data charts",
    levelTag: "Applied",
    accent: "purple",
  },
  {
    id: "seaborn",
    name: "Seaborn",
    category: "data-science",
    categoryLabel: "Data Science",
    detail:
      "Statistical distributions, correlation heatmaps & comparative plots",
    levelTag: "Applied",
    accent: "cyan",
  },
  {
    id: "scikit-learn",
    name: "Scikit-learn",
    category: "data-science",
    categoryLabel: "Data Science",
    detail: "Supervised classification models, train-test splits & evaluation",
    levelTag: "Applied",
    accent: "blue",
  },

  // MACHINE LEARNING
  {
    id: "random-forest",
    name: "Random Forest",
    category: "machine-learning",
    categoryLabel: "Machine Learning",
    detail:
      "Ensemble classification applied in gaming addiction-risk prediction",
    levelTag: "Project Applied",
    accent: "cyan",
  },
  {
    id: "classification",
    name: "Classification",
    category: "machine-learning",
    categoryLabel: "Machine Learning",
    detail: "Risk-tier categorization and behavioral outcome prediction",
    levelTag: "Applied",
    accent: "blue",
  },
  {
    id: "eda",
    name: "Exploratory Data Analysis",
    category: "machine-learning",
    categoryLabel: "Machine Learning",
    detail:
      "Feature profiling, pattern discovery & anomaly checks before modeling",
    levelTag: "Core Practice",
    accent: "purple",
  },
  {
    id: "model-evaluation",
    name: "Model Evaluation",
    category: "machine-learning",
    categoryLabel: "Machine Learning",
    detail:
      "Validating classifier reliability and interpreting risk predictions",
    levelTag: "Applied",
    accent: "cyan",
  },

  // OTHER
  {
    id: "r-shiny",
    name: "R Shiny",
    category: "other",
    categoryLabel: "Other",
    detail:
      "Interactive web dashboard framework built with R reactive components",
    levelTag: "Project Applied",
    accent: "blue",
  },
  {
    id: "data-cleaning",
    name: "Data Cleaning",
    category: "other",
    categoryLabel: "Other",
    detail:
      "Handling missing values, formatting inconsistencies & dataset readiness",
    levelTag: "Core Practice",
    accent: "purple",
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Data Science & ML",
  "AI & Disaster Tech",
  "Major Project",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "game-behavior-addiction",
    title: "Game Behavior Analysis and Addiction Risk Prediction",
    subtitle: "Interactive R Shiny Analytics & Random Forest Classifier",
    category: "Data Science & ML",
    status: "Completed",
    timeframe: "Completed Project",
    image: "/projects/game-behavior.svg",
    technologies: ["R", "R Shiny", "Random Forest", "Data Visualization"],
    summary:
      "Built an interactive R Shiny dashboard to analyze online gaming behavior and identify potential addiction-risk patterns using data cleaning, exploratory data analysis, and Random Forest classification.",
    implementedFeatures: [
      "Data cleaning and preprocessing of online gaming behavior attributes",
      "Exploratory data analysis (EDA) with interactive behavioral visualizations",
      "Random Forest classification model to assess addiction-risk patterns",
      "Personalized recommendations generated from weekly gaming time and session frequency",
    ],
    highlights: [
      "Interactive R Shiny dashboard UI",
      "Actionable behavioral risk categorization",
    ],
    githubUrl: "https://github.com/Abhi-ram1168/Gamer-behavoiur",
    linksArePlaceholder: true,
  },
  {
    id: "rain-shield-ai",
    title: "RAIN-SHIELD AI – Rainfall and Flood Prediction",
    subtitle: "AI-Powered Disaster-Management Concept (Smart India Hackathon)",
    category: "AI & Disaster Tech",
    status: "Proposed Concept",
    timeframe: "Smart India Hackathon Proposal",
    image: "/projects/rain-shield.svg",
    technologies: ["Python", "Machine Learning", "React", "FastAPI", "GIS"],
    summary:
      "Proposed an AI-powered disaster-management system concept for heavy rainfall forecasting and flood-risk prediction using multi-source data fusion.",
    implementedFeatures: [
      "System architecture and Smart India Hackathon proposal design",
      "Multi-source data fusion design connecting satellite, radar, weather, and terrain inputs",
    ],
    plannedFeatures: [
      "Localized heavy rainfall forecasting pipeline",
      "GIS-backed flood inundation-risk assessment layer",
      "Real-time early-warning alert distribution interface",
    ],
    highlights: [
      "Designed for Smart India Hackathon",
      "Multi-source satellite, radar, weather & terrain fusion concept",
    ],
    githubUrl: "https://github.com/Abhi-ram1168/rain-shield-ai",
    linksArePlaceholder: "https://rain-shield-ai.onrender.com/",
  },
  {
    id: "careeros",
    title: "CareerOS – An Adaptive AI Career Learning Platform",
    subtitle: "B.Tech Major Project — Currently in Development",
    category: "Major Project",
    status: "In Development",
    timeframe: "2026 • Active Development",
    image: "/projects/careeros.svg",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
    ],
    summary:
      "My B.Tech major project, currently in active development. A proposed AI-powered platform designed to help learners explore career paths and follow adaptive learning journeys.",
    implementedFeatures: [
      "Initial dataset exploration and preprocessing setup using Pandas and NumPy",
      "Baseline exploratory visualizations with Matplotlib and Seaborn",
    ],
    inDevelopmentFeatures: [
      "Scikit-learn modeling experiments for learner skill-to-career alignment",
      "Core module structuring and individual contribution documentation",
    ],
    plannedFeatures: [
      "Adaptive learning journey recommender engine",
      "Interactive career-path exploration and milestone dashboard",
      "Personalized skill-gap feedback loop",
    ],
    highlights: [
      "B.Tech CSE (Data Science) Major Project",
      "Transparently separates completed groundwork from in-progress and planned modules",
    ],
    githubUrl: "https://github.com/Abhi-ram1168/careerOS",
    linksArePlaceholder: true,
  },
];

export const FRONTEND_FOCUS_HIGHLIGHTS = [
  "HTML5 Semantic Structure",
  "CSS3 Modern Styling",
  "Responsive Layouts",
  "UI Design Interests",
  "Interactive Web Experiences",
];

export const FRONTEND_PLACEHOLDER_PROJECTS: FrontendPlaceholderProject[] = [
  {
    id: "frontend-slot-1",
    slotLabel: "Editable Slot 01 • Upcoming JavaScript Build",
    title: "Interactive JavaScript Web Application (Placeholder)",
    description:
      "Reserved slot for an upcoming vanilla JavaScript or DOM-driven interactive web project. Replace title, summary, and links in src/data/portfolioData.ts once built.",
    plannedStack: ["HTML5", "CSS3", "JavaScript (Upcoming)"],
    focusAreas: ["Responsive UI", "DOM Interactivity", "Clean Layout"],
    isPlaceholder: true,
  },
  {
    id: "frontend-slot-2",
    slotLabel: "Editable Slot 02 • Upcoming React Build",
    title: "React Analytics & UI Experiment (Placeholder)",
    description:
      "Reserved slot for a future React component-driven web application or interactive data dashboard. Easily configurable from centralized portfolio data.",
    plannedStack: ["React (Upcoming)", "TypeScript", "Responsive CSS"],
    focusAreas: ["Component Architecture", "State Management", "Data UI"],
    isPlaceholder: true,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "ibm-ice-q2d",
    role: "AI & ML Intern",
    organization: "IBM ICE with Q2D",
    program: "PEARL Internship Program",
    duration: "May – Jul 2026",
    projectFocus: "EdTech Academic Risk Early-Warning System",
    description:
      "Completed the PEARL internship program in Artificial Intelligence & Machine Learning and delivered an academic risk-prediction project.",
    highlights: [
      "Applied Python, exploratory data analysis, and supervised machine learning techniques",
      "Built and evaluated an academic risk early-warning prediction workflow",
      "Collaborated within structured EdTech problem-solving milestones",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "btech-anits",
    degree: "B.Tech, CSE (Data Science)",
    institution:
      "Anil Neerukonda Institute of Technology & Sciences (ANITS), Visakhapatnam",
    duration: "2024 – 2028",
    scoreLabel: "CGPA",
    scoreValue: "7.05 / 10 (after Semester IV)",
    details:
      "Undergraduate coursework focused on Data Science, Machine Learning, Object-Oriented Programming, and Analytics.",
  },
  {
    id: "intermediate-mpc",
    degree: "Intermediate (MPC)",
    institution: "Board of Intermediate Education, Andhra Pradesh",
    duration: "2024",
    scoreLabel: "Score",
    scoreValue: "925 / 1000 (92.5%)",
    details:
      "Mathematics, Physics, and Chemistry stream with strong quantitative foundations.",
  },
  {
    id: "ssc",
    degree: "SSC (Secondary School Certificate)",
    institution: "Board of Secondary Education, Andhra Pradesh",
    duration: "2022",
    scoreLabel: "Score",
    scoreValue: "514 / 600 (83.333%)",
    details:
      "Completed secondary education with consistent academic performance.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "deloitte-sim",
    title: "Data Analytics Simulation",
    issuer: "Deloitte",
    date: "Sep 2026",
    credentialNote: "Practical Data Analytics & Business Insights Simulation",
    category: "Analytics",
  },
  {
    id: "nptel-ai",
    title: "Artificial Intelligence: Concepts and Techniques",
    issuer: "NPTEL (IIT Kanpur)",
    date: "Jul – Oct 2026",
    credentialNote: "Elite Certificate • Score: 73%",
    category: "AI & ML",
  },
  {
    id: "oops-cpp",
    title: "Value Added Course – OOPs through C++",
    issuer: "Academic Value Added Program",
    date: "Apr 2026",
    credentialNote: "Passed with 95%",
    category: "Programming",
  },
  {
    id: "be10x-ai",
    title: "AI Tools Workshop",
    issuer: "Be10x",
    date: "Sep 2026",
    credentialNote: "Applied AI Productivity & Workflow Tools",
    category: "Workshop",
  },
  {
    id: "cloudzen",
    title: "CloudZen Workshop",
    issuer: "ANITS CSE (Data Science)",
    date: "Feb 2026",
    credentialNote: "Department Technical Workshop on Cloud Concepts",
    category: "Workshop",
  },
];

export const HACKATHONS_EVENTS: EventItem[] = [
  {
    id: "sih-rain-shield",
    title: "Smart India Hackathon",
    subtitle: "National Innovation Challenge",
    projectOrTopic: "RAIN-SHIELD AI – Rainfall and Flood Prediction",
    organizer: "Government of India / SIH",
    year: "2026",
    badge: "Disaster Tech Proposal",
    description:
      "Proposed an AI-powered disaster-management architecture fusing satellite, radar, weather, and terrain data for localized rainfall forecasting and flood early warnings.",
  },
  {
    id: "luminex-2k26",
    title: "Luminex 2K26",
    subtitle: "Data Science & ML Hackathon",
    projectOrTopic: "SPIRIT 2K26 National Tech Fest",
    organizer: "ANITS, Visakhapatnam",
    year: "2026",
    badge: "Data Science & ML",
    description:
      "Participated in the Data Science & Machine Learning hackathon track during SPIRIT 2K26 National Tech Fest at ANITS.",
  },
  {
    id: "talent-ap-maga",
    title: "Talent-Ap Maga Hackathon",
    subtitle: "Privacy & Data Security Challenge",
    projectOrTopic: "Smart Data Masking System for PII Protection",
    organizer: "Talent-Ap Maga Hackathon",
    year: "2026",
    badge: "Data Privacy & PII",
    description:
      "Presented a Smart Data Masking System concept focused on protecting Personally Identifiable Information (PII) in structured datasets.",
  },
];
