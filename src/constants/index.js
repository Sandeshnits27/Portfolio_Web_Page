import {
  codingChallenge2024,
  leetcode2024,
  leetcode2550,
  leetcode50Days,
} from "../assets";

export const profile = {
  name: "Sandipan Biswas",
  handle: "Sandesh27",
  institution: "NIT Silchar",
  role: "Software Engineer",
  email: "biswassandipan058@gmail.com",
  phone: "+91-9907198976",
  github: "https://github.com/Sandeshnits27",
  linkedin: "https://www.linkedin.com/in/sandipan-biswas-a436982a1/",
};

export const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "skills", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

export const engineeringPillars = [
  {
    title: "Full-Stack Web Developer",
    subtitle: "React.js, Vite, Tailwind CSS, Node.js & Express.js",
    accent: "from-[#00cea8] to-[#3b82f6]",
    iconKey: "fullstack",
  },
  {
    title: "Backend & Systems Engineer",
    subtitle: "REST APIs, PostgreSQL, MySQL, MongoDB & Java / Spring Boot",
    accent: "from-[#915EFF] to-[#6366f1]",
    iconKey: "backend",
  },
  {
    title: "AI & LLM Engineer",
    subtitle: "LangGraph, LangChain, RAG & Cross-Session Agent Memory",
    accent: "from-[#ec4899] to-[#8b5cf6]",
    iconKey: "ai",
  },
  {
    title: "ML & Data Pipelines",
    subtitle: "XGBoost, Scikit-learn, Pandas & Leakage-Safe Pipelines",
    accent: "from-[#f59e0b] to-[#ef4444]",
    iconKey: "ml",
  },
];

export const skillCategories = [
  {
    category: "Programming Languages",
    accent: "border-violet-500/40",
    items: [
      { name: "Java", iconKey: "java" },
      { name: "Python", iconKey: "python" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "SQL", iconKey: "sql" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "C / C++", iconKey: "c" },
    ],
  },
  {
    category: "Frontend Development",
    accent: "border-cyan-500/40",
    items: [
      { name: "React.js", iconKey: "react" },
      { name: "HTML5", iconKey: "html" },
      { name: "CSS3", iconKey: "css" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Vite", iconKey: "vite" },
    ],
  },
  {
    category: "Backend & Databases",
    accent: "border-emerald-500/40",
    items: [
      { name: "Node.js", iconKey: "node" },
      { name: "Express.js", iconKey: "express" },
      { name: "FastAPI", iconKey: "fastapi" },
      { name: "REST APIs", iconKey: "api" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "SQLite", iconKey: "sqlite" },
      { name: "SQLAlchemy", iconKey: "sqlalchemy" },
    ],
  },
  {
    category: "AI, LLMs & Machine Learning",
    accent: "border-pink-500/40",
    items: [
      { name: "LangGraph", iconKey: "langgraph" },
      { name: "LangChain", iconKey: "langchain" },
      { name: "LLMs & RAG", iconKey: "llm" },
      { name: "Prompt Engineering", iconKey: "prompt" },
      { name: "XGBoost", iconKey: "xgboost" },
      { name: "Scikit-learn", iconKey: "scikitlearn" },
      { name: "Pandas & NumPy", iconKey: "pandas" },
    ],
  },
  {
    category: "Software Engineering & Tools",
    accent: "border-amber-500/40",
    items: [
      { name: "DSA (300+ LeetCode)", iconKey: "dsa" },
      { name: "OOP & DBMS", iconKey: "dbms" },
      { name: "Computer Networks", iconKey: "network" },
      { name: "Debugging", iconKey: "debug" },
      { name: "Git & GitHub", iconKey: "git" },
      { name: "Linux", iconKey: "linux" },
      { name: "Postman", iconKey: "postman" },
    ],
  },
];

export const experiences = [
  {
    title: "Executive",
    organization: "Computer Science Society, NIT Silchar",
    location: "Silchar, India",
    date: "Aug 2025 – Present",
    badge: "Leadership",
    iconKey: "society",
    points: [
      "Spearheading technical workshops, peer coding sessions, and departmental engineering events for the CSE community at NIT Silchar.",
      "Mentoring peers in Data Structures & Algorithms, software design, and full-stack development practices.",
    ],
  },
  {
    title: "Full-Stack Developer",
    organization: "Google Developer Student Club (GDSC), NIT Silchar",
    location: "Silchar, India",
    date: "Aug 2024 – Mar 2025",
    badge: "Engineering",
    iconKey: "gdsc",
    points: [
      "Developed and maintained full-stack web applications using MERN technologies, ensuring scalability and clean maintainability.",
      "Implemented responsive UI components and cross-browser compatibility for reliable user experiences across devices.",
      "Participated in code reviews, providing constructive feedback and upholding engineering best practices.",
    ],
  },
  {
    title: "B.Tech in Computer Science & Engineering",
    organization: "National Institute of Technology, Silchar",
    location: "Assam, India",
    date: "Aug 2023 – Jun 2027",
    badge: "Education · CGPA 7.00",
    iconKey: "education",
    points: [
      "Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Computer Networks.",
      "Qualified for Smart India Hackathon (SIH) 2nd Round (Top 10%) and solved 300+ DSA problems on LeetCode with a 50-Day Streak Badge.",
    ],
  },
  {
    title: "Senior Secondary (HSC) & Secondary (SSC)",
    organization: "J N Academy, West Bengal",
    location: "West Bengal, India",
    date: "2020 – Jun 2023",
    badge: "HSC 87.6% · SSC 90.1%",
    iconKey: "school",
    points: [
      "Completed Higher Secondary Certificate (HSC, Jul 2022 – Jun 2023) with 87.6% aggregate.",
      "Completed Secondary School Certificate (SSC, 2020 – 2021) with 90.1% aggregate.",
    ],
  },
];

export const credentials = [
  {
    title: "Smart India Hackathon (SIH) — 2nd Round Qualified",
    issuer: "Top 10% Nationwide · Aug 2025",
    type: "Honor",
  },
  {
    title: "LeetCode 50-Day Streak Badge",
    issuer: "300+ DSA Problems Solved · 2025",
    type: "Honor",
  },
  {
    title: "Advanced Full Stack Web Development",
    issuer: "iHUB DivyaSampark, IIT Roorkee",
    type: "Certification",
  },
  {
    title: "MS SQL Server Course",
    issuer: "Certificate of Completion",
    type: "Certification",
  },
];

export const achievementBadges = [
  {
    title: "LeetCode 50-Day Badge",
    image: leetcode50Days,
  },
  {
    title: "LeetCode 2550 Achievement",
    image: leetcode2550,
  },
  {
    title: "2024 Coding Achievement",
    image: leetcode2024,
  },
  {
    title: "Daily Coding Challenge - September 2024",
    image: codingChallenge2024,
  },
];

export const projects = [
  {
    name: "Full-Stack AI Chatbot Backend",
    category: "AI & ML",
    highlight: "LangGraph · Cross-Session Memory",
    gradient: "from-violet-600/30 via-fuchsia-600/20 to-indigo-900/40",
    description:
      "Modular AI backend built with Python, FastAPI, LangGraph, and LangChain orchestrating real-time multi-step agent workflows across Customer, Order, and Inventory domains with SQLAlchemy + SQLite cross-session persistence.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "langgraph", color: "pink-text-gradient" },
      { name: "langchain", color: "green-text-gradient" },
      { name: "fastapi", color: "blue-text-gradient" },
      { name: "sqlite", color: "orange-text-gradient" },
    ],
    source_code_link: "https://github.com/Sandeshnits27/Full_-Stack_Chatbot",
  },
  {
    name: "Heart Disease Prediction Pipeline",
    category: "AI & ML",
    highlight: "86.96% Accuracy · 0.9226 ROC-AUC",
    gradient: "from-rose-600/30 via-amber-500/20 to-slate-900/40",
    description:
      "End-to-end ML classification pipeline on 918 clinical records achieving 0.8824 F1-score with tuned XGBoost. Features physiological anomaly imputation, custom Scikit-learn domain transformers, Stratified 5-Fold CV, and Joblib serialization.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "xgboost", color: "orange-text-gradient" },
      { name: "scikit-learn", color: "green-text-gradient" },
      { name: "pandas", color: "pink-text-gradient" },
      { name: "joblib", color: "blue-text-gradient" },
    ],
    source_code_link:
      "https://github.com/Sandeshnits27/heart-disease-data-analysis",
  },
  {
    name: "UPI Offline Mesh Network",
    category: "Systems & Backend",
    highlight: "RSA + AES-GCM · Atomic Idempotency",
    gradient: "from-emerald-600/30 via-teal-500/20 to-slate-900/40",
    description:
      "Java Spring Boot backend demonstrating deferred offline UPI settlement over a simulated Bluetooth mesh. Secures packets with hybrid RSA + AES-GCM encryption and guarantees exactly-once settlement via atomic idempotency checks.",
    tags: [
      { name: "java", color: "orange-text-gradient" },
      { name: "spring-boot", color: "green-text-gradient" },
      { name: "cryptography", color: "blue-text-gradient" },
      { name: "concurrency", color: "pink-text-gradient" },
    ],
    source_code_link: "https://github.com/Sandeshnits27/Offilne_UPI_Network-",
  },
  {
    name: "Zero Trust Behavioral Auth",
    category: "AI & ML",
    highlight: "Isolation Forest · Real-Time Telemetry",
    gradient: "from-cyan-600/30 via-blue-600/20 to-indigo-900/40",
    description:
      "Continuous behavioral biometric authentication engine analyzing keystroke dynamics, mouse movement patterns, and scroll telemetry in real time using FastAPI, PostgreSQL connection pooling, JWT, and Isolation Forest anomaly detection.",
    tags: [
      { name: "fastapi", color: "green-text-gradient" },
      { name: "postgresql", color: "blue-text-gradient" },
      { name: "isolation-forest", color: "pink-text-gradient" },
      { name: "docker", color: "orange-text-gradient" },
    ],
    source_code_link:
      "https://github.com/Sandeshnits27/Zero_Trust_Authentication-",
  },
  {
    name: "Tripare AI — Hotel Rate Comparator",
    category: "Full-Stack",
    highlight: "Temporal Workflows · TypeScript",
    gradient: "from-indigo-600/30 via-violet-500/20 to-slate-900/40",
    description:
      "Full-stack hotel rate comparison engine built with React, Vite, Express, Node.js, TypeScript, and Temporal durable workflows. Orchestrates parallel supplier API comparisons with Jest unit and workflow verification tests.",
    tags: [
      { name: "typescript", color: "blue-text-gradient" },
      { name: "react", color: "green-text-gradient" },
      { name: "express", color: "pink-text-gradient" },
      { name: "temporal", color: "orange-text-gradient" },
    ],
    source_code_link: "https://github.com/Sandeshnits27/Tripare_AI_Project",
  },
  {
    name: "Backend Ledger Engine",
    category: "Systems & Backend",
    highlight: "Express 5 · Transactional Ledger",
    gradient: "from-amber-600/30 via-orange-500/20 to-slate-900/40",
    description:
      "Production-structured financial ledger service engineered with Express 5, MongoDB/Mongoose, JWT session auth, bcrypt password hashing, and layered controller-service-model separation for reliable account operations.",
    tags: [
      { name: "nodejs", color: "green-text-gradient" },
      { name: "express-5", color: "blue-text-gradient" },
      { name: "mongodb", color: "pink-text-gradient" },
      { name: "jwt", color: "orange-text-gradient" },
    ],
    source_code_link: "https://github.com/Sandeshnits27/Backed_ledger_project-",
  },
];

export const notableRepos = [
  {
    name: "Bootloader Master (STM32 A/B)",
    tag: "C · Cortex-M · ~800B",
    url: "https://github.com/Sandeshnits27/Bootloader_Master",
  },
  {
    name: "Fridge-to-Recipe AI",
    tag: "React · Node.js · LLM",
    url: "https://github.com/Sandeshnits27/Fridge-to-recipe",
  },
  {
    name: "Income Tax Rules Engine",
    tag: "Python · Gemini · 220 Cases",
    url: "https://github.com/Sandeshnits27/Project-A-Income-tax-engine",
  },
  {
    name: "Movie Recommendation System",
    tag: "Python · ML · Streamlit",
    url: "https://github.com/Sandeshnits27/Movie_Recommendation_System",
  },
];
