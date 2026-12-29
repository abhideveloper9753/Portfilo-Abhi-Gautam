
export const bio = {
  name: "Abhi Gautam",

  role: "Full-Stack Developer | MERN & Next.js",

  headline:
    "Building scalable web applications, intelligent digital solutions, and seamless user experiences.",

  description:
    "I am an MCA student at Jaypee Institute of Information Technology, Noida, and a passionate Full-Stack Developer with hands-on experience in React.js, Next.js, MERN Stack, REST APIs, database management, and AI-assisted software development. I enjoy solving real-world problems through clean architecture, modern interfaces, and scalable software solutions.",

  availability:
    "Open to Full-Time Roles & Internships · January 2027",

  proof:
    "Software Development Internship · 250+ DSA Problems Solved · Full-Stack Projects · Technical Leadership · Hackathon Experience",

  location: "Noida, Uttar Pradesh, India",

  email: "abhigautam1357@gmail.com",

  phone: "+91 7455072376",

  github: "https://github.com/abhideveloper9753",

  linkedin: "https://www.linkedin.com/in/abhi-gautam-246260257/",

  resume: "/resume/Abhi_Gautam_Resume.pdf",

  interests: [
    "Full-Stack Development",
    "Frontend Engineering",
    "Software Engineering",
    "Artificial Intelligence",
    "Generative AI",
    "System Design",
    "Problem Solving",
  ],
};

export const history = [
  [
    "CodeWithHarry",
    "Software Development Intern · 2026",
    "Contributed to the development of a Student Management CRM Dashboard using Next.js, React.js, TypeScript, Tailwind CSS, and shadcn/ui. Developed reusable UI components, implemented role-based access control (RBAC), integrated REST APIs, and worked on student management, lead management, payment tracking, permission management, and data import modules. Collaborated with the development team to deliver responsive and maintainable software solutions.",
  ],
  [
    "ZenCoder",
    "Technical Head · Technical Leadership",
    "Led technical initiatives, coordinated coding events, organized technical activities, managed volunteers, and collaborated with team members to ensure successful event execution. Strengthened leadership, communication, team management, decision-making, and problem-solving skills.",
  ],
  [
    "Jaypee Institute of Information Technology (JIIT)",
    "Master of Computer Applications (MCA) · 2025–2027",
    "Currently pursuing an MCA at JIIT, Sector 128, Noida. Academic focus includes Software Engineering, Artificial Intelligence, Machine Learning, Big Data Analytics, Information Retrieval, Web Technologies, Database Management, and Data Structures & Algorithms. Actively developing real-world software applications and strengthening engineering fundamentals.",
  ],
  [
    "IP (PG) College, Campus 2",
    "Bachelor of Computer Applications (BCA) · Information Technology",
    "Completed undergraduate education in Bulandshahr, Uttar Pradesh, with a strong foundation in programming, object-oriented programming, database management, web development, computer fundamentals, and software development.",
  ],
];

export const skills = {
  Frontend:
    "HTML5, CSS3, JavaScript (ES6+), TypeScript, React.js, Next.js, Tailwind CSS, Bootstrap, shadcn/ui, Redux, Zustand, TanStack Query, Responsive Web Design",

  "Backend and APIs":
    "Node.js, Express.js, REST APIs, JWT Authentication, Role-Based Access Control, PHP, Django (Basics)",

  "Databases and ORM":
    "MongoDB, MySQL, PostgreSQL, Prisma ORM, Neon Database, Firebase, SQL",

  "Artificial Intelligence":
    "Generative AI, Prompt Engineering, AI-Assisted Development, Machine Learning Fundamentals, PyTorch (Foundational), AI Integration Concepts",

  "Programming Languages":
    "C++, JavaScript, TypeScript, Java (OOP), PHP, SQL",

  "Computer Science Fundamentals":
    "Data Structures & Algorithms, Object-Oriented Programming, DBMS, Software Engineering, Operating Systems Fundamentals, Information Retrieval",

  "Big Data and Analytics":
    "Apache Spark, PySpark, Hadoop Fundamentals, HDFS, MapReduce, Random Forest, Data Processing",

  "Developer Tools":
    "Git, GitHub, VS Code, Postman, npm, Vite, Vercel, Render, XAMPP",

  "Software Engineering":
    "SDLC, Modular Architecture, API Integration, Software Testing Fundamentals, Debugging, Component-Based Development",

  "Professional Skills":
    "Technical Leadership, Team Collaboration, Communication, Problem Solving, Adaptability, Event Coordination",
};

export const achievements = [
  {
    id: "dsa",
    title: "250+ DSA Problems",
    description:
      "Solved approximately 250+ programming and algorithmic problems across LeetCode, GeeksforGeeks, and CodeChef.",
    category: "Problem Solving",
  },
  {
    id: "internship",
    title: "Software Development Internship",
    description:
      "Gained practical software development experience at CodeWithHarry while contributing to a Student Management CRM Dashboard.",
    category: "Experience",
  },
  {
    id: "leadership",
    title: "Technical Head at ZenCoder",
    description:
      "Coordinated technical events, managed volunteers, and contributed to technical community activities.",
    category: "Leadership",
  },
  {
    id: "hackathon",
    title: "StateSync Hackathon Project",
    description:
      "Developed a cross-device workflow continuity prototype focused on application state capture and restoration.",
    category: "Innovation",
  },
];

export type Project = {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  type?: string;
  summary: string;
  stack?: string;
  problem?: string;
  solution?: string;
  role?: string;
  flow?: string[];
  decisions?: string;
  challenges?: string;
  screenshot?: string;
  repo?: string;
  live?: string;
  features?: string[];
  featured?: boolean;
  status?: string;
  deployment?: {
    frontend?: string;
    backend?: string;
    database?: string;
    platform?: string;
  };
};

export const projects: Project[] = [
  {
    id: "crm",

    title: "LeadFlow CRM",

    subtitle: "Customer Relationship & Sales Management Platform",

    category: "Web",

    type: "Full-Stack Application",

    featured: true,

    repo: "https://github.com/abhideveloper9753/leadflow-crm",

    live: "https://leadflow-crm-seven-tau.vercel.app/",

    summary:
      "A centralized CRM platform designed to manage customer relationships, sales pipelines, lead assignments, follow-ups, and business performance.",

    problem:
      "Sales teams struggle with fragmented customer information, unclear lead ownership, missed follow-ups, and limited visibility into sales progress.",

    solution:
      "A unified CRM workspace with visual sales pipelines, centralized lead management, role-based permissions, and analytical dashboards.",

    role: "Full-Stack Developer",

    stack:
      "React.js, Vite, Node.js, Express.js, MongoDB, Tailwind CSS, Zustand, TanStack Query, JWT",

    features: [
      "Lead creation and management",
      "Drag-and-drop sales pipeline",
      "Lead assignment",
      "Role-based access control",
      "Customer interaction management",
      "Follow-up scheduling",
      "Sales analytics dashboard",
      "Team collaboration",
      "JWT authentication",
      "Responsive user interface",
    ],

    flow: [
      "React Frontend",
      "Zustand & TanStack Query",
      "Express REST API",
      "Authentication Middleware",
      "Business Logic",
      "MongoDB Database",
    ],

    decisions:
      "Used a component-based frontend, centralized API communication, client-side state management, server-state caching, and permission-based access to maintain a modular architecture.",

    challenges:
      "Managing synchronized pipeline state, lead ownership, API communication, and role-specific workflows across the application.",

    deployment: {
      frontend: "Vercel",
    },

    status: "Deployed",
  },

  {
    id: "forge",

    title: "TaskForge",

    subtitle: "Project & Team Management System",

    category: "Web",

    type: "Full-Stack Application",

    featured: true,

    repo: "https://github.com/abhideveloper9753/TaskForge-Project-Management-System",

    live: "https://project-management-gs.vercel.app/",

    summary:
      "A collaborative project management platform that simplifies project planning, task tracking, team coordination, deadline management, and workflow monitoring.",

    problem:
      "Teams using disconnected tools often face unclear responsibilities, missed deadlines, inefficient collaboration, and difficulty tracking project progress.",

    solution:
      "A centralized workspace where users can organize projects, assign tasks, manage teams, and monitor progress through interactive dashboards.",

    role: "Full-Stack Developer",

    stack:
      "Next.js, React.js, TypeScript, Tailwind CSS, Node.js, Express.js, MongoDB, Firebase, REST APIs",

    features: [
      "Project management dashboard",
      "Task creation and assignment",
      "Team management",
      "Role-based access control",
      "Authentication and authorization",
      "Task priority management",
      "Deadline tracking",
      "Project progress monitoring",
      "Search and filtering",
      "Responsive dashboard",
      "Reusable UI components",
    ],

    flow: [
      "Next.js Frontend",
      "Authentication Layer",
      "Protected Routes",
      "REST API Services",
      "Backend Business Logic",
      "Database",
    ],

    decisions:
      "Separated frontend and backend responsibilities, implemented reusable components, and designed role-specific workflows for project and team management.",

    challenges:
      "Handling relationships between users, projects, tasks, permissions, and workflow states while maintaining a consistent interface.",

    deployment: {
      frontend: "Vercel",
    },

    status: "Deployed",
  },

  {
    id: "sync",

    title: "StateSync",

    subtitle: "Cross-Device Workflow Continuity Platform",

    category: "Hackathon",

    type: "Progressive Web Application",

    featured: true,

    repo: "https://github.com/abhideveloper9753/StateSync",

    live: "https://statesync-y3v3.onrender.com/",

    summary:
      "An innovative hackathon prototype designed to capture active application context and enable users to resume unfinished workflows across different devices.",

    problem:
      "Traditional synchronization systems focus on files rather than application context, resulting in lost unsaved inputs, navigation progress, selections, and incomplete actions when switching devices.",

    solution:
      "A structured state synchronization workflow that captures workspace context and enables cross-device restoration through QR-based handoff.",

    role: "Hackathon Developer",

    stack:
      "HTML5, CSS3, JavaScript, Node.js, Progressive Web Apps, REST APIs",

    features: [
      "Cross-device state synchronization",
      "QR-based device handoff",
      "Workspace capture",
      "Workspace restoration",
      "Desktop-to-mobile continuity",
      "Unsaved input preservation",
      "Navigation state restoration",
      "Workspace selection",
      "Progressive Web App architecture",
      "Responsive multi-device interface",
    ],

    flow: [
      "Source Device",
      "Capture Application State",
      "Serialize Workspace Context",
      "StateSync Backend",
      "QR-Based Handoff",
      "Target Device",
      "Restore Workspace",
      "Resume Workflow",
    ],

    decisions:
      "Focused on application-context synchronization instead of conventional file synchronization. Designed a structured approach to preserve workflow state, selections, navigation, and partially completed actions.",

    challenges:
      "Capturing complex application states and designing a reliable restoration workflow across devices with different screen sizes and environments.",

    deployment: {
      platform: "Render",
    },

    status: "Hackathon Prototype",
  },

  {
    id: "expense",

    title: "CoinTrace",

    subtitle: "Expense & Personal Finance Tracker",

    category: "Web",

    type: "Full-Stack Application",

    featured: true,

    repo: "https://github.com/abhideveloper9753/Expense-Tracker",

    live: "https://front-end-expence-tracker.vercel.app/",

    summary:
      "A personal finance management application that helps users track income, record expenses, categorize transactions, and visualize spending patterns.",

    problem:
      "Users often lack visibility into their financial habits because income and expenses are not consistently recorded or organized.",

    solution:
      "An intuitive dashboard that consolidates financial transactions and presents meaningful income, expense, and balance summaries.",

    role: "Full-Stack Developer",

    stack:
      "React.js, Vite, Node.js, Express.js, MongoDB, Tailwind CSS, Recharts, JWT",

    features: [
      "Income management",
      "Expense management",
      "Transaction categorization",
      "Financial summary dashboard",
      "Interactive financial charts",
      "Transaction history",
      "Balance calculations",
      "Responsive user interface",
    ],

    flow: [
      "React Dashboard",
      "Transaction Management",
      "Income & Expense APIs",
      "Database",
      "Financial Calculations",
      "Analytics & Visualization",
    ],

    decisions:
      "Separated transaction management from financial visualization to simplify calculations and maintain reusable dashboard components.",

    challenges:
      "Maintaining consistent financial calculations and synchronizing transaction data with dashboard visualizations.",

    deployment: {
      frontend: "Vercel",
    },

    status: "Deployed",
  },

  {
    id: "student-crm",

    title: "Student Management CRM",

    subtitle: "Internship Capstone Project",

    category: "Internship",

    type: "Enterprise Dashboard",

    featured: true,

    summary:
      "A student management CRM dashboard developed during my software development internship at CodeWithHarry, focused on managing student records, leads, payments, permissions, and data imports.",

    problem:
      "Educational organizations need a centralized platform to manage student information, administrative workflows, and access permissions.",

    solution:
      "Contributed to a modular administrative dashboard with reusable UI components, API integrations, permission management, and data management workflows.",

    role: "Software Development Intern",

    stack:
      "Next.js, React.js, TypeScript, Tailwind CSS, shadcn/ui, Axios, Recharts, XLSX, jsPDF, Flask APIs",

    features: [
      "Student management dashboard",
      "Student records management",
      "Lead management",
      "Payment tracking",
      "Permission management",
      "Role-based access control",
      "Excel data import",
      "API integration",
      "Reusable dashboard components",
      "Data visualization",
    ],

    flow: [
      "Next.js Dashboard",
      "Authentication & Permissions",
      "Administrative Modules",
      "Axios API Integration",
      "Flask REST APIs",
      "Data Management",
    ],

    decisions:
      "Focused on reusable frontend components, modular dashboard pages, consistent API communication, and permission-based access to administrative features.",

    challenges:
      "Integrating evolving backend APIs, handling imported data, and maintaining consistent user permissions across dashboard modules.",

    status: "Internship Project",
  },

  {
    id: "hotel",

    title: "Hotel Booking Website",

    subtitle: "Hotel Reservation & Management System",

    category: "Web",

    type: "Full-Stack Application",

    featured: false,

    summary:
      "A database-driven hotel reservation website that allows users to explore hotel information and supports administrative management of hotel records.",

    problem:
      "Manual hotel reservation processes can make booking and record management inefficient.",

    solution:
      "A web-based reservation system with a user-facing interface and administrative CRUD functionality.",

    role: "Full-Stack Developer",

    stack:
      "HTML5, CSS3, JavaScript, PHP, MySQL, Bootstrap, XAMPP",

    features: [
      "Hotel information interface",
      "Reservation workflow",
      "Administrative dashboard",
      "Database connectivity",
      "CRUD operations",
      "Responsive web pages",
    ],

    flow: [
      "HTML & Bootstrap Frontend",
      "PHP Server",
      "Application Logic",
      "MySQL Database",
    ],

    decisions:
      "Used a traditional server-side architecture with PHP and MySQL to manage persistent application records.",

    status: "Academic Project",
  },

  {
    id: "blogify",

    title: "Blogify",

    subtitle: "Content Publishing Platform",

    category: "Web",

    type: "Full-Stack Application",

    featured: false,

    summary:
      "A blogging application designed to create, organize, and publish digital content through a database-driven web interface.",

    problem:
      "Content creators need a structured platform to manage and publish articles.",

    solution:
      "Developed a blogging platform using Django and a relational database.",

    role: "Developer",

    stack:
      "Django, Python, MySQL, HTML5, CSS3, JavaScript",

    features: [
      "Blog management",
      "Content publishing",
      "Database-driven pages",
      "Content organization",
    ],

    flow: [
      "Web Interface",
      "Django Views",
      "Application Models",
      "MySQL Database",
    ],

    decisions:
      "Used Django's structured architecture to separate application logic, data models, and presentation.",

    status: "Personal Project",
  },

  {
    id: "restaurant",

    title: "Restaurant React App",

    subtitle: "Food Discovery & Restaurant Interface",

    category: "Web",

    type: "Frontend Application",

    featured: false,

    summary:
      "A restaurant discovery interface inspired by modern food delivery platforms, developed using React.js and reusable UI components.",

    problem:
      "Users need an intuitive interface to explore restaurant and food information.",

    role: "Frontend Developer",

    stack:
      "React.js, JavaScript, HTML5, CSS3",

    features: [
      "Restaurant listing interface",
      "Food discovery interface",
      "Reusable React components",
      "Dynamic content rendering",
      "Responsive layout",
    ],

    flow: [
      "React Application",
      "Component Architecture",
      "Restaurant Data",
      "Dynamic UI Rendering",
    ],

    decisions:
      "Used reusable React components to maintain consistent layouts and simplify interface development.",

    status: "Personal Project",
  },

  {
    id: "notes",

    title: "Notes App",

    subtitle: "Lightweight Digital Note Manager",

    category: "Web",

    type: "Frontend Application",

    featured: false,

    summary:
      "A lightweight note-taking application that allows users to create and manage notes through a simple React interface.",

    problem:
      "Users need a quick and accessible way to organize temporary notes and ideas.",

    role: "Frontend Developer",

    stack:
      "React.js, JavaScript, CSS3, Session Storage",

    features: [
      "Create notes",
      "Manage notes",
      "Delete notes",
      "Session-based data storage",
      "Simple user interface",
    ],

    flow: [
      "React Interface",
      "Component State",
      "Session Storage",
      "Notes Rendering",
    ],

    decisions:
      "Used browser-based session storage to maintain a lightweight application without requiring a dedicated backend.",

    status: "Personal Project",
  },

  {
    id: "weather",

    title: "Android Weather App",

    subtitle: "Mobile Weather Information Application",

    category: "Mobile",

    type: "Android Application",

    featured: false,

    summary:
      "An Android application designed to display weather information through a mobile-friendly interface.",

    problem:
      "Users need accessible weather information while using mobile devices.",

    role: "Android Developer",

    stack:
      "Android, Kotlin, Java, Android Studio",

    features: [
      "Weather information interface",
      "Mobile application layout",
      "Weather data presentation",
      "Android UI components",
    ],

    flow: [
      "Android Interface",
      "Application Logic",
      "Weather Data",
      "Mobile UI Rendering",
    ],

    decisions:
      "Focused on mobile usability and structured presentation of weather information.",

    status: "Academic Project",
  },

  {
    id: "java-commerce",

    title: "Java E-Commerce Console App",

    subtitle: "Object-Oriented Shopping Application",

    category: "Console",

    type: "Java Application",

    featured: false,

    summary:
      "A console-based shopping application developed to demonstrate Java programming, object-oriented design, and application business logic.",

    problem:
      "Understanding how product and shopping workflows can be represented through object-oriented programming.",

    role: "Java Developer",

    stack:
      "Java, Object-Oriented Programming, Collections",

    features: [
      "Console-based shopping interface",
      "Product management logic",
      "Object-oriented architecture",
      "Shopping workflow",
    ],

    flow: [
      "Console Interface",
      "Java Classes",
      "Business Logic",
      "Application Output",
    ],

    decisions:
      "Used object-oriented programming principles to organize responsibilities and model application entities.",

    status: "Academic Project",
  },

  {
    id: "ai-readiness",

    title: "AI Readiness Audit",

    subtitle: "AI Adoption Assessment Platform",

    category: "AI",

    type: "Assessment Application",

    featured: false,

    summary:
      "A web-based assessment project focused on evaluating readiness for artificial intelligence adoption through structured evaluation criteria.",

    problem:
      "Organizations need a structured approach to understand their readiness for adopting AI technologies.",

    solution:
      "Designed an assessment-oriented interface to organize readiness inputs and present evaluation results.",

    role: "Developer",

    stack:
      "Next.js, React.js, TypeScript, Tailwind CSS",

    features: [
      "Structured assessment interface",
      "AI readiness evaluation",
      "Assessment input management",
      "Results presentation",
    ],

    flow: [
      "Assessment Interface",
      "User Inputs",
      "Evaluation Logic",
      "Readiness Results",
    ],

    decisions:
      "Focused on structured assessment workflows and understandable presentation of evaluation results.",

    status: "Personal Project",
  },

  {
    id: "big-data",

    title: "Big Data Analytics",

    subtitle: "Distributed Machine Learning with Random Forest",

    category: "Data",

    type: "Machine Learning Project",

    featured: false,

    summary:
      "An academic big data project exploring distributed data processing and Random Forest machine learning using Apache Spark and PySpark.",

    problem:
      "Traditional data processing approaches can become inefficient when working with larger datasets.",

    solution:
      "Used PySpark-based data processing and machine learning workflows to explore scalable predictive analytics.",

    role: "Data & ML Developer",

    stack:
      "Python, Apache Spark, PySpark, Spark MLlib, Random Forest",

    features: [
      "Distributed data processing",
      "Data preprocessing",
      "Feature preparation",
      "Random Forest model",
      "Model training",
      "Prediction and evaluation",
    ],

    flow: [
      "Input Dataset",
      "PySpark DataFrame",
      "Data Preprocessing",
      "Feature Engineering",
      "Random Forest Model",
      "Prediction",
      "Model Evaluation",
    ],

    decisions:
      "Used Apache Spark's distributed processing capabilities and machine learning libraries to explore scalable data analytics.",

    status: "Academic Project",
  },
];

export const stats = [
  {
    label: "Projects Built",
    value: `${projects.length}+`,
  },
  {
    label: "DSA Problems Solved",
    value: "250+",
  },
  {
    label: "Software Development Internship",
    value: "1",
  },
  {
    label: "Technical Leadership",
    value: "Technical Head",
  },
];

export const categories = [
  "All",
  ...Array.from(
    new Set(projects.map((project) => project.category))
  ),
];

export const featuredProjects = projects.filter(
  (project) => project.featured
);

export const liveProjects = projects.filter(
  (project) => Boolean(project.live)
);

export const githubProjects = projects.filter(
  (project) => Boolean(project.repo)
);

export function match(p: Project, q: string): boolean {
  const query = q.trim().toLowerCase();

  if (!query) return true;

  const searchableText = [
    p.title,
    p.subtitle,
    p.category,
    p.type,
    p.summary,
    p.stack,
    p.problem,
    p.solution,
    p.role,
    p.decisions,
    p.challenges,
    p.status,
    p.repo,
    p.live,
    ...(p.features ?? []),
    ...(p.flow ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return query
    .split(/\s+/)
    .every((word) => searchableText.includes(word));
}

export function filterProjects(
  query: string = "",
  category: string = "All"
): Project[] {
  return projects.filter((project) => {
    const matchesCategory =
      category === "All" ||
      project.category.toLowerCase() === category.toLowerCase();

    return matchesCategory && match(project, query);
  });
}

export function getProjectById(
  id: string
): Project | undefined {
  return projects.find((project) => project.id === id);
}

export function getRelatedProjects(
  projectId: string,
  limit: number = 3
): Project[] {
  const currentProject = getProjectById(projectId);

  if (!currentProject) return [];

  return projects
    .filter(
      (project) =>
        project.id !== projectId &&
        project.category === currentProject.category
    )
    .slice(0, limit);
}
