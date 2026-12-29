import jiitLogo from "../assets/education/jiit.png";
import ddpsLogo from "../assets/education/ddps.png";
import bpsLogo from "../assets/education/bps.png";

// All portfolio content lives here so it can be updated without touching layout code.
// Text wrapped in **double asterisks** is rendered as emphasis (see components/RichText.jsx).

export const profile = {
  name: "Anvesha Srivastava",
  shortName: "Anvesha",
  role: "Software Engineer",
  company: "Agoda",
  location: "Gurugram, Haryana",
  email: "sanvesha28@gmail.com",
  phone: "+91-9509699033",
  website: "https://anveshas.vercel.app/",
  resume:
    "https://drive.google.com/file/d/1nD6UP3js2YaDXSPkcOHLGQV_OHQDJrKh/view",
  intro:
    "Software engineer at Agoda, building backend and full-stack systems and working with agentic AI, RAG and generative AI. Previously a Software Engineering Intern at Microsoft.",
};

export const socials = {
  github: "https://github.com/anveshas",
  linkedin: "https://www.linkedin.com/in/anvesha-srivastava-41babb25a/",
  leetcode: "https://leetcode.com/diya9/",
  codechef: "https://www.codechef.com/users/sanvesha28",
  codeforces: "https://codeforces.com/profile/sanvesha28",
  x: "https://x.com/Anvesha91091051",
};

export const navLinks = [
  { id: "about", title: "About" },
  { id: "projects", title: "Projects" },
  { id: "experience", title: "Experience" },
  { id: "skills", title: "Skills" },
  { id: "education", title: "Education" },
  { id: "contact", title: "Contact" },
];

export const glance = [
  { label: "Currently", value: "Software Engineer, Agoda", sub: "Gurugram · Jan 2026 – Present" },
  { label: "Previously", value: "Software Engineering Intern, Microsoft", sub: "Hyderabad · May 2025 – Jul 2025" },
  { label: "Education", value: "B.Tech CSE, JIIT Noida", sub: "2022 – 2026" }
];

export const about =
  "I work across backend and full-stack engineering, and on applications built with agentic AI, retrieval-augmented generation (RAG) and generative AI. Outside work, I enjoy problem-solving and building personal projects across backend services, machine learning and distributed systems, and have solved 800+ coding problems.";

// Kept deliberately general: no internal projects, business logic or metrics.
export const experiences = [
  {
    company: "Agoda",
    monogram: "A",
    location: "Gurugram, Haryana",
    period: "Jan 2026 – Present",
    roles: [
      {
        title: "Software Engineer",
        period: "Jul 2026 – Present",
        tech: ["Java", "Scala", "Docker", "React.js", "TypeScript"],
        points: ["Backend and full-stack engineering, building and improving software systems.", "Work with agentic AI, RAG and generative AI."],
      },
      {
        title: "Software Engineering Intern",
        period: "Jan 2026 – Jun 2026",
        tech: ["Scala"],
        points: ["Backend development in Scala, with a focus on software testing."],
      },
    ],
  },
  {
    company: "Microsoft",
    monogram: "M",
    location: "Hyderabad, Telangana",
    period: "May 2025 – Jul 2025",
    roles: [
      {
        title: "Software Engineering Intern",
        period: "May 2025 – Jul 2025",
        tech: ["Python", "C#", ".NET Web APIs", "Azure Functions", "LLMs"],
        points: ["Backend development on Microsoft Azure, including AI/LLM-based applications."],
      },
    ],
  },
];

export const projects = [
  {
    name: "Portage",
    tagline: "Multi-city travel planning engine",
    summary:
      "Builds itineraries that fit a group's budget, validates every leg of the trip and explains the plan with Amazon Bedrock Nova.",
    status: { kind: "live", label: "Live demo" },
    flow: [
      { name: "Web UI / API", detail: "Trip request" },
      { name: "Django", detail: "API · PostgreSQL" },
      { name: "Go planner", detail: "Itinerary · cost" },
      { name: "Amazon Bedrock", detail: "Nova explanation" },
    ],
    flowNote: "Amadeus API supplies flight quotes to the Go planner",
    features: [
      "Budget-aware itinerary optimization",
      "Travel-time and connection validation",
      "Hotel-date and cost validation",
      "AI-powered explanations, with a template fallback",
    ],
    tech: ["Go", "Python", "Django", "PostgreSQL", "Docker Compose", "Amadeus API", "Amazon Bedrock", "AWS"],
    links: {
      github: "https://github.com/anveshas/Portage-Trip-Planner",
      demo: "https://portage-trip-planner.onrender.com/",
    },
    note: "Prototype: sample fares and Amadeus test data, not live bookings.",
  },
  {
    name: "Event Dazzle",
    tagline: "Event discovery and ticket booking",
    summary:
      "Shows concerts, movie premieres, seminars and webinars happening nearby, and lets users book tickets with Stripe payments.",
    status: { kind: "live", label: "Live demo" },
    features: [
      "Location-based search for nearby events",
      "Event listings across concerts, premieres, seminars and webinars",
      "Secure sign-up and login with Clerk",
      "Ticket booking through a Stripe payment gateway",
    ],
    tech: ["Next.js", "TypeScript", "MongoDB", "Clerk", "Stripe"],
    links: {
      github: "https://github.com/anveshas/Event-Dazzle",
      demo: "https://event-finder-dusky.vercel.app/",
    },
  },
  {
    name: "EstateApp",
    tagline: "Full-stack property marketplace",
    summary:
      "MERN marketplace for renting, buying and selling property, extended with event-driven matching of new listings to saved searches.",
    status: { kind: "local", label: "Tested locally · not publicly hosted" },
    flow: [
      { name: "React client", detail: "Search · chat" },
      { name: "Express API", detail: "Prisma · Redis" },
      { name: "MongoDB", detail: "Transactional outbox" },
      { name: "Kafka", detail: "Listing events" },
      { name: "Spring Boot", detail: "Matching service" },
    ],
    flowNote: "A separate Socket.io server handles real-time chat",
    features: [
      "Advanced search with filters, pagination and Redis caching",
      "JWT auth, image uploads and isolated Socket.io chat rooms",
      "Transactional outbox to Kafka, consumed by a Spring Boot matcher",
      "Kubernetes with NetworkPolicies and encrypted backups, on a local cluster",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Prisma", "Redis", "Kafka", "Spring Boot", "Socket.io", "JWT", "Docker", "Kubernetes"],
    links: { github: "https://github.com/anveshas/estateapp" },
  },
  {
    name: "Sakhi",
    tagline: "Speech emotion detection for personal safety",
    summary:
      "Records audio in the browser, classifies the speaker's emotion and raises a location-tagged alert when it detects distress.",
    status: { kind: "code", label: "Source on GitHub" },
    features: [
      "MFCC, Chroma and Mel-spectrogram features with Librosa",
      "Random Forest classifier trained on RAVDESS",
      "Browser-based recording served by FastAPI",
      "Geolocation-based distress alerts",
    ],
    tech: ["Python", "Librosa", "scikit-learn", "FastAPI", "JavaScript"],
    links: { github: "https://github.com/anveshas/Sakhi" },
  },
  {
    name: "Startify",
    tagline: "Pitch platform for founders and investors",
    summary:
      "Lets startup founders upload pitches and investors explore, save and discuss them, with an analytics view of investment trends.",
    status: { kind: "live", label: "Live demo" },
    features: [
      "Founders upload pitch videos and details",
      "Investors browse, save and like pitches",
      "In-app messaging between founders and investors",
      "Role-based sign-up with Appwrite backend",
    ],
    tech: ["React", "TypeScript", "Appwrite"],
    links: {
      github: "https://github.com/anveshas/Startify",
      demo: "https://anveshas.github.io/Startify/",
    },
  },
];

export const otherProjects = [
  {
    name: "Stock Market Prediction",
    description: "LSTM model that predicts stock prices from historical data, with visualized results.",
    tech: ["Python", "Keras", "Streamlit"],
    github: "https://github.com/anveshas/StockMarketPrediction",
  },
  {
    name: "Tradable",
    description: "Advisory and analytics tool that analyses company financials and live stock data.",
    tech: ["C++", "Algorithms"],
    github: "https://github.com/anveshas/Tradable",
  },
  {
    name: "TrustMed",
    description: "Authenticates medical prescriptions before medicines are bought online, using a database of 150+ prescriptions.",
    tech: ["JavaScript", "PHP", "MySQL"],
    github: "https://github.com/anveshas/TrustMed",
  },
];

export const skillGroups = [
  { title: "Languages", items: ["Java", "Python", "C++", "Go", "C#", "JavaScript", "TypeScript", "Scala"] },
  { title: "Backend", items: ["Node.js", "Express.js", "Django", "FastAPI", ".NET Web APIs", "REST APIs"] },
  { title: "Frontend", items: ["React.js", "Next.js"] },
  {
    title: "Cloud & Tools",
    items: ["Microsoft Azure", "Azure Functions", "Docker", "Docker Compose", "Git", "GitHub Actions", "Kafka", "Grafana"],
  },
  { title: "Databases", items: ["MongoDB", "PostgreSQL", "MySQL"] },
  {
    title: "Concepts",
    items: ["Data Structures and Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks", "System Design"],
  },
];

export const achievements = [
  {
    metric: "800+",
    title: "Coding problems solved",
    links: [
      { label: "LeetCode", href: socials.leetcode },
      { label: "CodeChef", href: socials.codechef },
      { label: "Codeforces", href: socials.codeforces },
    ],
  },
  { metric: "Top 8%", title: "LeetCode Biweekly Contest 131" },
  {
    metric: "Specialist",
    title: "First Year's Specialist, Hackstreet Hackathon",
    description: "IEEE Student Branch JIIT · educational web solution · 300+ teams",
  },
];

export const community = [
  "Mentored 200+ students in web development at TechBlocks 9.1, IEEE Student Branch JIIT",
  "Social Media and Content Head, Parola (JIIT's literary hub)",
];

export const education = [
  {
    degree: "B.Tech, Computer Science and Engineering",
    institution: "Jaypee Institute of Information Technology (JIIT), Noida",
    period: "2022 – 2026",
    score: "CGPA 7.1",
    logo: jiitLogo,
  },
  {
    degree: "Class IX – XII, CBSE",
    institution: "Disha Delphi Public School, Kota",
    period: "2018 – 2022",
    score: "XII: 90% · X: 91%",
    logo: ddpsLogo,
  },
  {
    degree: "Class I – VIII, CBSE",
    institution: "Bansal Public School, Kota",
    period: "2010 – 2018",
    logo: bpsLogo,
  },
];
