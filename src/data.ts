// Everything the site and the CV say lives here. Edit this file, then run `npm run cv`.

export type Project = {
  name: string;
  what: string; // one line, used on the site and the CV
  when: string;
  context: string;
  story: string; // shown when the card on the site is opened
  points: string[];
  stack: string[];
  shot: string;
  shotAlt: string;
  links: { label: string; href: string }[];
  video: string; // a file in public/video, starts with sound if the browser allows it
};

export const me = {
  name: "Kushagra Kulshrestha",
  role: "AI engineer and full-stack developer",
  email: "kulshrestha.kushagrak1512@gmail.com",
  site: "https://kushagrak.vercel.app",
  github: "https://github.com/kk161205",
  linkedin: "https://www.linkedin.com/in/kushagra-kulshrestha-b68630271/",
  intro:
    "Building AI products from the first rough sketch to something people can open and use. Agents that do the thinking, systems that keep them running, and screens that make it all feel simple.",
  summary:
    "B.Tech student in AI and machine learning who builds AI products end to end, from the agents and APIs to the React interface and the deployment. Led two teams of three as AI engineer. Microsoft certified in Azure, Azure AI and Azure Data Fundamentals.",
};

// Order matters: the first project is shown first.
export const projects: Project[] = [
  {
    name: "Dubash",
    what: "An AI agent that finds suppliers, bargains with them and brings back one decision",
    when: "Dec 2026",
    context: "Sarvam Year-End Hackathon",
    story:
      "Say what you need in any of 11 Indian languages. Dubash plans the order, searches the web for suppliers, talks to several at once in Hindi and English, and uses one offer to improve another. You make the final decision.",
    points: [
      "Built a multilingual procurement agent that takes a request by voice, text or a photo of a bill and holds up to four supplier conversations at once.",
      "Kept bargaining rules and approvals in tested code outside the model, which never learns the buyer's price limit.",
      "Chose the right supplier in 36 of 36 jobs in sealed tests against AI-played suppliers, winning about half of the possible savings. No real shops were phoned.",
    ],
    stack: ["Python", "FastAPI", "React", "Sarvam Voice Agents", "Tavily"],
    shot: "dubash.webp",
    video: "dubash.mp4",
    shotAlt: "Dubash home page with a replay of the agent asking four suppliers for 50 chairs",
    links: [
      { label: "Live demo", href: "https://dubash.onrender.com" },
      { label: "Video", href: "https://youtu.be/VeWMU_EpWx4" },
      { label: "Code", href: "https://github.com/kk161205/Dubash" },
    ],
  },
  {
    name: "Rosterly",
    what: "An HR and IT portal that keeps people, devices and access on one record",
    when: "Aug – Nov 2026",
    context: "Team lead",
    story:
      "When someone joins or leaves a company, HR, IT and their manager work from the same checklist, and nobody is signed off while they still hold a laptop. Requests go to the right approver by themselves.",
    points: [
      "Led a team of three, set up the project base and PostgreSQL database, and integrated everyone's work.",
      "Built an AI guide that answers from the user's own data and walks them through a task, stopping before the final button.",
      "Contributed to the FastAPI backend and React frontend, including two-step sign-in and request approvals, and handled deployment and CI.",
    ],
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Celery", "Redis", "Groq"],
    shot: "rosterly.webp",
    video: "rosterly.mp4",
    shotAlt: "Rosterly home page with requests waiting for approval, in an example company",
    links: [
      { label: "Live site", href: "https://rosterly-alpha.vercel.app" },
      { label: "Code", href: "https://github.com/kk161205/Rosterly" },
    ],
  },
  {
    name: "SpendOS",
    what: "A multi-agent research system that finds, scores and ranks vendors for a purchase",
    when: "Jan – Apr 2026",
    context: "Team lead",
    story:
      "Describe what a company needs to buy, and a chain of AI agents searches the web for vendors and rates each one for risk and reliability. You choose how much cost, reliability and risk count, and a simple formula ranks the vendors.",
    points: [
      "Led a team of three as AI engineer, and wrote most of a LangGraph pipeline that finds vendors on the web and rates their risk and reliability.",
      "Built most of the React frontend, where users weight cost, reliability and risk to rank vendors and follow progress live.",
      "Set up the project base, the PostgreSQL database, CI and deployment.",
    ],
    stack: ["Python", "LangGraph", "FastAPI", "React", "PostgreSQL", "Redis", "Groq"],
    shot: "spendos.webp",
    video: "spendos.mp4",
    shotAlt: "SpendOS results page ranking three example vendors by score",
    links: [
      { label: "Live demo", href: "https://spend-os.vercel.app" },
      { label: "Code", href: "https://github.com/kk161205/SpendOS" },
    ],
  },
  {
    name: "AsliGhar",
    what: "A checker that tells renters how likely a listing is to be a scam",
    when: "Sep 2026",
    context: "Solo project",
    story:
      "Scam listings reuse photos, give vague addresses and ask for too little rent. AsliGhar checks all three, gives a score out of 100 and shows the evidence behind it.",
    points: [
      "Built a rental scam checker that combines reverse image search, address checks and local rent comparison into one score out of 100.",
      "Made the score a fixed formula with cited evidence, using the language model for reading addresses and writing the summary, never for scoring.",
      "Covered the backend and frontend with about 275 automated tests.",
    ],
    stack: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "SerpApi", "Groq"],
    shot: "aslighar.webp",
    video: "aslighar.mp4",
    shotAlt: "AsliGhar home page with a house whose photos, price and address are flagged",
    links: [
      { label: "Live demo", href: "https://asli-ghar.vercel.app" },
      { label: "Code", href: "https://github.com/kk161205/AsliGhar" },
    ],
  },
];

export const skills: [string, string][] = [
  ["Languages", "Python, TypeScript, JavaScript, SQL, Java"],
  ["AI", "LLM agents, LangGraph, LangChain, RAG, prompt engineering, voice agents, semantic search"],
  ["Backend", "FastAPI, Node.js, Express, PostgreSQL, SQLAlchemy, Celery, Redis, REST APIs"],
  ["Frontend", "React, Vite, Tailwind CSS, TanStack Query"],
  ["Cloud and testing", "Microsoft Fabric, Entra ID, Graph API, Docker, Render, Vercel, GitHub Actions, pytest, Vitest"],
];

// A section stays hidden on the site and the CV until it has an entry.
export type Entry = { title: string; place: string; when?: string; points?: string[]; stack?: string[] };
export const experience: Entry[] = [
  {
    title: "Intern",
    place: "Veratas Technology Private Limited, Noida",
    when: "May – Jul 2026",
    points: [
      "Redesigned the React frontend of an ongoing full-stack web portal for managing employees, assets and licences.",
      "Added pages and features to the portal, which runs on Node.js and Express and connects to Microsoft Entra ID through the Graph API.",
      "Contributed to an ongoing machine learning project on Microsoft Fabric that predicts next-day invoice inflow and outflow.",
    ],
    stack: ["React", "Node.js", "Express", "Microsoft Graph", "Microsoft Entra ID", "Microsoft Fabric"],
  },
];
export const education: Entry[] = [
  { title: "B.Tech CSE (AI and ML)", place: "GLA University, Mathura", when: "expected 2028" },
  { title: "Class 12, Science: 91.6%", place: "St. Andrews Sr. Sec. School, Agra (CBSE)", when: "2024" },
  { title: "Class 10: 80.8%", place: "St. Andrews Sr. Sec. School, Agra (CBSE)", when: "2022" },
];
export const certifications: Entry[] = [
  { title: "Azure Data Fundamentals", place: "Microsoft DP-900", when: "Nov 2026" },
  { title: "Azure AI Fundamentals", place: "Microsoft AI-900", when: "Dec 2025" },
  { title: "Azure Fundamentals", place: "Microsoft AZ-900", when: "Jan 2025" },
];

// Site only.
export const facts: [string, string][] = [
  ["Intern, Veratas", "May – Jul 2026"],
  ["Led two teams of three", "Rosterly and SpendOS"],
  ["3 Microsoft certificates", "Azure, Azure AI and Azure Data"],
  ["B.Tech CSE (AI and ML)", "Graduating in 2028"],
];
export const earlier = [
  { name: "Lexora", what: "which answers questions about documents with RAG", href: "https://github.com/kk161205/Lexora" },
  { name: "PageGenie", what: "AI agents that build web pages", href: "https://github.com/kk161205/PAGEGENIE" },
  { name: "IMPACT-AI", what: "AI agents that write posts", href: "https://github.com/kk161205/IMPACT-AI" },
];
