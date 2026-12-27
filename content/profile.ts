export const profile = {
  name: "Archisman Chakraborty",
  firstName: "Archisman",
  lastName: "Chakraborty",
  role: "Full-stack and machine learning engineer",
  intro:
    "I build AI products from the model to the interface: browser agents, healthcare software and forecasting systems. Right now I'm a founding engineer at Adorini.",
  statement: "I turn chaos into code. Then I ship it, measure it and fix what breaks.",
  location: "Kolkata, India",
  email: "carchisman1@gmail.com",
  links: {
    github: "https://github.com/AlgorithSage",
    linkedin: "https://www.linkedin.com/in/archisman-chakraborty-722a38317",
    leetcode: "https://leetcode.com/u/archi_tutu/",
  },
  githubUser: "AlgorithSage",
} as const;

export const proof = [
  { value: "650+", label: "people use CureBird" },
  { value: "Top 106", label: "nationally in Google Solution Challenge 2026, from 85,000+ registrations" },
  { value: "1st", label: "place at GenSpark 2.0, run by the IEM Generative AI Centre of Excellence" },
  { value: "9.05", label: "CGPA, B.Tech in Computer Science at IEM Kolkata" },
] as const;

export type Role = { org: string; title: string; from: string; to: string; text: string; kind: "work" | "research" | "community" };

export const experience: Role[] = [
  { org: "Adorini", title: "Founding Engineer, Full-Stack Android Developer", from: "Sep 2026", to: "Now", kind: "work",
    text: "Building a Flutter shopping app for women's ethnic wear from end to end: frontend, backend and the core commerce features." },
  { org: "IEEE EMBS Pune Chapter", title: "Research Intern", from: "May 2026", to: "Jun 2026", kind: "research",
    text: "Built ProgyNova AI, which forecasts the medicines a pharmacy will run out of 4 to 12 weeks ahead. A paper is in progress." },
  { org: "IEM and IEM Research Foundation", title: "SDE Intern, then Project Team Lead", from: "Dec 2025", to: "Feb 2026", kind: "work",
    text: "Led the team behind CureBird. Built the three-stage OCR pipeline, 10+ REST endpoints and role-based access, and brought in 400+ users in 90 days." },
  { org: "Centre of Excellence for Advanced Communication & Intelligent Computing", title: "Project Intern", from: "Aug 2025", to: "Mar 2026", kind: "work",
    text: "Worked on an early-stage startup project." },
];

export const community: Role[] = [
  { org: "AlgoZenith Studio", title: "Lead", from: "", to: "", kind: "community",
    text: "Lead a student research and development team, formerly known as The AlgoZeniths." },
  { org: "IEEE Computer Society, IEM", title: "Graphic Designer, previously Member", from: "Jun 2024", to: "May 2026", kind: "community",
    text: "Designed for the student chapter and took part in its workshops and projects." },
  { org: "GDG on Campus, IEM", title: "Member", from: "2024", to: "2024", kind: "community", text: "Learned and built with Google developer tools." },
];

export const awards = [
  { title: "Google Solution Challenge 2026: Build with AI", detail: "Top 106 teams nationally, from 85,000+ registrations and 6,700+ prototypes" },
  { title: "GenSpark 2.0", detail: "First prize, IEM Generative AI Centre of Excellence" },
  { title: "Google Cloud Arcade", detail: "Legend tier, 2025" },
] as const;

export const certifications = ["Google Solution Challenge: Build with AI 2026", "Introduction to AI", "Use AI Responsibly", "Maximize Productivity With AI Tools", "Discover the Art of Prompting"] as const;

export const education = [
  { school: "Institute of Engineering & Management, Kolkata", detail: "B.Tech, Computer Science and Engineering", when: "2024 to 2028", note: "CGPA 9.05" },
  { school: "Aditya Academy", detail: "High school, PCMB", when: "", note: "" },
] as const;

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "C", "C++", "Dart"] },
  { group: "AI and ML", items: ["PyTorch", "TensorFlow", "XGBoost", "scikit-learn", "LangGraph", "RAG", "OpenCV"] },
  { group: "Frontend and mobile", items: ["React", "Next.js", "Flutter", "Tailwind CSS", "Three.js", "Tauri", "Electron"] },
  { group: "Backend and data", items: ["FastAPI", "Flask", "Node.js", "Express", "PostgreSQL", "MongoDB", "Redis", "Firebase"] },
  { group: "Infrastructure", items: ["Docker", "Kubernetes", "Terraform", "GitHub Actions", "Google Cloud", "AWS", "Vercel"] },
  { group: "Testing", items: ["Playwright", "Puppeteer", "Selenium"] },
] as const;
