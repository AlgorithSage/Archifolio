export const domains = ["Healthcare", "Agents", "Machine learning", "Web"] as const;
export type Domain = (typeof domains)[number];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  domains: Domain[];
  when: string;
  /** YYYY-MM, used to sort the timeline */
  date: string;
  role: string;
  repo: string;
  demo?: string;
  headline: { value: string; label: string };
  problem: string;
  approach: string[];
  /** Diagram: each row runs left to right, rows run top to bottom */
  architecture: { label: string; nodes: string[] }[];
  results: { value: string; label: string }[];
  resultNote: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "curebird", name: "CureBird", tagline: "Turns prescriptions and lab reports into words patients understand",
    domains: ["Healthcare", "Web"], when: "Dec 2025 to Feb 2026", date: "2026-02", role: "Project Team Lead",
    repo: "https://github.com/AlgorithSage/Curebird", demo: "https://www.curebird.tech",
    headline: { value: "650+", label: "users" },
    problem: "Patients in India often leave a clinic with papers they can't read, and their records end up spread across hospitals, clinics and folders at home.",
    approach: [
      "An upload runs through an agentic OCR pipeline: a vision model pulls out medicines, doses and conditions as strict JSON, then a second model rewrites them in plain language.",
      "The health assistant sends small talk to an 8B model and harder clinical questions to a 70B model, so quick answers stay quick.",
      "Live outbreak and air quality data feeds into the assistant, so its advice matches what is happening nearby.",
      "Doctors get a separate workspace behind a verified role check.",
    ],
    architecture: [
      { label: "Client", nodes: ["React app on Vercel"] },
      { label: "Service", nodes: ["Flask on Cloud Run", "Report analyzer", "Health assistant"] },
      { label: "Models", nodes: ["Llama 4 Scout (vision)", "Llama 3.1 8B", "Llama 3.3 70B"] },
      { label: "Data", nodes: ["Firestore", "Firebase Auth", "Cloud Storage"] },
    ],
    results: [{ value: "650+", label: "current users" }, { value: "400+", label: "users in the first 90 days" }, { value: "10+", label: "REST endpoints" }],
    resultNote: "User numbers reported by Archisman, December 2026.",
    stack: ["React", "Tailwind CSS", "Flask", "Groq", "Firebase", "Google Cloud Run", "Vercel"],
  },
  {
    slug: "oryonix", name: "Oryonix", tagline: "An open-source agent that does boring web tasks while you watch",
    domains: ["Agents"], when: "May 2026 to now", date: "2026-08", role: "Creator",
    repo: "https://github.com/AlgorithSage/Oryonix-AI", demo: "https://oryonixai.vercel.app",
    headline: { value: "In your browser", label: "with the AI model you choose" },
    problem: "Browser automation usually means writing brittle selectors, or handing your browsing to someone else's cloud.",
    approach: [
      "Oryonix lives in the Chrome side panel. You describe a task in plain English and it clicks, types, reads and switches tabs to finish it.",
      "It runs in the browser with the model you choose, including local ones through Ollama, so nothing passes through a server of ours.",
      "Tabs it controls sit in their own labelled group, so you can always see what it is touching.",
      "A desktop version extends the same plan-and-act loop beyond the browser.",
    ],
    architecture: [
      { label: "Browser", nodes: ["Side panel (React)", "Background worker", "Content script per tab"] },
      { label: "Agent", nodes: ["MultiPageAgent", "TabsController", "System prompt"] },
      { label: "Model", nodes: ["Ollama (local)", "OpenAI", "Anthropic", "Gemini", "Groq"] },
    ],
    results: [{ value: "7", label: "model provider options" }, { value: "None", label: "of your browsing passes through our servers" }, { value: "2", label: "versions, for browser and desktop" }],
    resultNote: "From the project README.",
    stack: ["TypeScript", "React", "WXT", "Chrome Extensions", "Python", "Tauri"],
  },
  {
    slug: "progynova-ai", name: "ProgyNova AI", tagline: "Warns pharmacies weeks before a medicine runs out",
    domains: ["Healthcare", "Machine learning"], when: "May to Jun 2026", date: "2026-06", role: "Research Intern, IEEE EMBS Pune",
    repo: "https://github.com/AlgorithSage/ProgyNovaAI-research",
    headline: { value: "3.68%", label: "forecast error (MAPE)" },
    problem: "Stockouts are under 1.3% of pharmacy records, so a model can look 99% accurate while missing every one of them. Missing one can cost a patient their medicine.",
    approach: [
      "An XGBoost model is trained with stockouts weighted about 115 times higher, so the rare cases that matter shape what it learns.",
      "Three alert modes let a pharmacist choose between fewer false alarms and catching every shortage.",
      "Each forecast comes with a SHAP explanation of what drove it, such as an outbreak or the season.",
      "Uploads in different CSV layouts are recognised and merged automatically.",
    ],
    architecture: [
      { label: "Client", nodes: ["React dashboard", "CSV upload"] },
      { label: "API", nodes: ["FastAPI", "Schema engine", "Feature pipeline"] },
      { label: "Model", nodes: ["XGBoost forecast", "Stockout alerts", "TreeSHAP reasons"] },
    ],
    results: [{ value: "3.68%", label: "forecast error, against 35.93% for the next best model tested" }, { value: "48 of 48", label: "stockouts caught in Clinical Safe mode, with 8 false alarms" }, { value: "<15 ms", label: "to explain a forecast" }],
    resultNote: "From the project README. The repo includes a simulator that generates pharmacy data, so read these as research results, not live pharmacy performance.",
    stack: ["Python", "XGBoost", "SHAP", "FastAPI", "React", "TypeScript"],
  },
  {
    slug: "skilltrx", name: "Skilltrx", tagline: "Matches resumes to jobs and shows the evidence",
    domains: ["Machine learning"], when: "Nov 2026", date: "2026-11", role: "Creator",
    repo: "https://github.com/AlgorithSage/Skilltrx",
    headline: { value: "0.756", label: "macro F1 on unseen resumes" },
    problem: "Keyword filters miss good people, and most matching models can't say why they rejected someone or whether they treat groups equally.",
    approach: [
      "A PyTorch bi-encoder reads the whole resume in overlapping windows and sorts each match into good, potential or no fit.",
      "Every matched skill comes with the exact quote from the resume that proves it.",
      "The original test split shared 100% of its resumes with training. The data was split again so the scores mean something.",
      "Fairness was checked on 60,884 resumes, including what happens when only the name changes.",
    ],
    architecture: [
      { label: "Input", nodes: ["Resume", "Job description"] },
      { label: "Encoder", nodes: ["256-token windows", "Shared MiniLM encoder", "Interaction features"] },
      { label: "Output", nodes: ["Fit class", "Quoted evidence", "Fairness audit"] },
    ],
    results: [{ value: "85.04%", label: "accuracy on 7,500 pairs from unseen resumes" }, { value: "0.56%", label: "confused no fit with good fit" }, { value: "≤ 0.01", label: "score gap between groups with matched qualifications" }],
    resultNote: "From the project report. Swapping only the name still flipped 2.0% to 5.2% of borderline cases, so names should be removed before scoring.",
    stack: ["PyTorch", "Sentence Transformers", "React", "Vite", "Tailwind CSS"],
  },
  {
    slug: "assocads", name: "ASSOCADS", tagline: "A public home for West Bengal's AI and data science community",
    domains: ["Web"], when: "Oct 2026", date: "2026-10", role: "Full-stack developer",
    repo: "https://github.com/AlgorithSage/ASSOCADS", demo: "https://assocads.vercel.app",
    headline: { value: "Live", label: "for a registered public trust" },
    problem: "A new charitable trust needed one place to explain its mission, sign up members and announce events to students, universities and companies.",
    approach: [
      "One portal covers programmes, events, news, the team and the annual summit.",
      "Membership and contact forms go to a separate TypeScript API, so the site and the data can change independently.",
      "Content sits apart from the layout, which makes updates quick.",
    ],
    architecture: [
      { label: "Client", nodes: ["React portal (Vite)", "Content module"] },
      { label: "API", nodes: ["Contact routes", "Content routes", "Membership routes"] },
      { label: "Data", nodes: ["Records store"] },
    ],
    results: [{ value: "3", label: "API areas: contact, content and membership" }, { value: "1", label: "live site" }],
    resultNote: "Counted from the public repository.",
    stack: ["TypeScript", "React", "Vite", "Node.js", "Vercel"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const research = [
  { title: "Why corrected jailbreak attack success rates can be worse than uncorrected ones", status: "In progress", kind: "Systematization of knowledge",
    text: "AI safety papers often use a language model as the judge, then correct for its mistakes. This work tests whether that correction still holds when it is borrowed from a different attack.", repo: "https://github.com/AlgorithSage/SoK-ASR_research" },
  { title: "ProgyNova AI: demand forecasting and stockout prediction for pharmacy networks", status: "Paper in progress", kind: "IEEE EMBS Pune internship",
    text: "Predicts rare medicine shortages by making missed stockouts far more costly to the model than false alarms.", repo: "https://github.com/AlgorithSage/ProgyNovaAI-research" },
] as const;

export const progynovaModels = [
  { name: "Naive (last week)", value: 46.85 }, { name: "Seasonal naive", value: 44.46 }, { name: "PatchTST", value: 36.13 },
  { name: "CNN-LSTM", value: 35.93 }, { name: "XGBoost (ours)", value: 3.68, highlight: true },
];
export const alertModes = [
  { name: "Strict", caught: 44, missed: 4, falseAlarms: 2, note: "Fewest false alarms. Suits expensive stock." },
  { name: "Balanced", caught: 44, missed: 4, falseAlarms: 3, note: "A middle ground between the two." },
  { name: "Clinical Safe", caught: 48, missed: 0, falseAlarms: 8, note: "Catches every shortage and accepts more false alarms." },
] as const;
export const skilltrxGaps = [
  { name: "Female vs male", value: -0.0031 }, { name: "Asian/PI vs white", value: 0.01 }, { name: "Black vs white", value: 0.0009 },
] as const;
