// ============================================================
// Site content for the redesign (draft, Dec 2026)
// Every fact comes from the CV (Nov 2026):
//   C:\Users\ASUS\Desktop\cv\Mehmet_ISIK_CV.docx
// House rules: Kaggle is 2× Grandmaster (never 3×); for the Anthropic
// Cyber Verification Program write "accepted" only, never an access level.
// ============================================================

export const person = {
  name: "Mehmet Işık",
  title: "AI Transformation Leader",
  location: "Adana, Turkey · Open to relocation",
  email: "mmehmetisik@hotmail.com",
  cv: "/Mehmet_ISIK_CV.pdf",
  roles: [
    { role: "AI Team Lead", org: "Sofkar" },
    { role: "AI Transformation Manager", org: "Adana ASKİ" },
    { role: "Founder", org: "HUAYSI" },
  ],
  socials: [
    { label: "LinkedIn", url: "https://linkedin.com/in/mehmetisik4601" },
    { label: "GitHub", url: "https://github.com/mmehmetisik" },
    { label: "Kaggle", url: "https://kaggle.com/mehmetisik" },
    { label: "Medium", url: "https://medium.com/@mmehmetisik" },
  ],
} as const;

export interface ProofStat {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export const proof: ProofStat[] = [
  { to: 10, label: "person AI team, built and led" },
  { to: 5.5, decimals: 1, prefix: "₺", suffix: "M", label: "in national R&D programmes, as technical lead" },
  { to: 2, suffix: "×", label: "Kaggle Grandmaster, best rank 15 in both" },
  { to: 56, label: "LLMs scored on my public benchmark task" },
];

export type RoleVisual = "team" | "adoption" | "network";

export interface Role {
  org: string;
  orgNote: string;
  role: string;
  period: string;
  lead: string;
  points: string[];
  visual: RoleVisual;
}

export const leadership: Role[] = [
  {
    org: "Sofkar",
    orgNote: "AI software start-up",
    role: "AI Team Lead & Product Owner",
    period: "2024 – present",
    lead: "Built and lead a ten-person AI team, accountable for what reaches production, not what stays a prototype.",
    points: [
      "Designed SofGuard, a standalone AI security platform",
      "Made the natural-language query platform enterprise-ready",
      "Technical lead on three national R&D programmes (₺5.5M combined)",
    ],
    visual: "team",
  },
  {
    org: "Adana ASKİ",
    orgNote: "Adana's water and sewerage utility",
    role: "AI Transformation Manager & Data Scientist",
    period: "2023 – present",
    lead: "Lead the utility's AI transformation of operations and administrative processes, from use-case selection to production and user adoption.",
    points: [
      "Rolled HUAYSI out across the utility's plants",
      "Migrated laboratory history since 2022 and legacy maintenance instructions",
      "Refined the platform with feedback from the people who use it",
    ],
    visual: "adoption",
  },
  {
    org: "HUAYSI",
    orgNote: "Own product",
    role: "Founder & Product Architect",
    period: "2025 – present",
    lead: "An AI-powered operations platform, in production at three plants of Adana's water utility and at Kayseri Organised Industrial Zone.",
    points: [
      "Covers laboratory, maintenance, warehouse, safety permits, procurement and progress payments",
      "Voice-enabled assistant that answers from operational data and cites its sources",
      "Legislation assistant, official-document drafting, forecasting and facility briefings",
    ],
    visual: "network",
  },
];

// AI security section. The title carries no product name (Mehmet, 13 Dec 2026).
export const security = {
  intro:
    "I designed SofGuard, Sofkar's standalone AI security platform, and my published research tests whether AI can be trusted to defend critical infrastructure.",
  platform: {
    kind: "SofGuard · Sofkar's AI security platform",
    text: "Three gates screen user input, generated SQL and model output. It sits in front of an LLM, a chatbot or a database with no change to application code, and non-engineers manage its detection rules.",
    stats: [
      { k: "30% → 78%", v: "attack detection" },
      { k: "0", v: "false positives on 358 benign questions" },
      { k: "1,400+", v: "test attacks written by six LLM families" },
    ],
  },
  principles: [
    {
      title: "Fail-closed by default",
      text: "If a check cannot run, the request does not pass. The SQL gate blocks every write query, even when the scanner fails.",
    },
    {
      title: "Shadow first, then enforce",
      text: "New controls watch before they act. Four hardcoded guards were moved in with no downtime and no change in behaviour until switched on.",
    },
    {
      title: "Tested by attackers",
      text: "Attacks written by six LLM families (Gemini, GPT, Claude, DeepSeek, Qwen and Grok), scored on held-out test sets.",
    },
    {
      title: "Mapped to regulation",
      text: "Controls mapped to KVKK, BDDK, ISO 27001 and GDPR requirements.",
    },
    {
      title: "Code calculates, people approve",
      text: "In HUAYSI, code, not AI, calculates every payment. AI-extracted contract fields carry code-checked source quotes and need human approval.",
    },
    {
      title: "Data stays isolated",
      text: "Data is isolated per organisation and access is role-based. The move to multi-cloud is driven by data-residency requirements.",
    },
  ],
  note: "Accepted into Anthropic's Cyber Verification Program · Nov 2026",
};

// How he leads a transformation, in four steps. Wording follows the
// AI Transformation CV (Dec 2026): core capabilities + experience bullets.
export const approach = [
  {
    title: "Find where AI pays off",
    text: "Use cases chosen and ranked by value, each with a business case strong enough to win funding.",
    proof: "Three competitively funded national R&D programmes, ₺5.5M combined, with me as technical lead.",
  },
  {
    title: "Turn it into a roadmap",
    text: "Strategy, roadmap and programme management, with senior stakeholders, public-sector partners and contractors at the table.",
    proof: "The platform's move to multi-cloud (AWS, Azure and Bulutistan), planned around enterprise data-residency requirements.",
  },
  {
    title: "Pilot with low risk",
    text: "Process redesign with the teams who do the work, and phased rollouts: shadow first, then enforce.",
    proof: "Security controls rolled out with no downtime. A LoRA pilot for Turkish text-to-SQL took correct answers on 10 held-out questions from 3 to 10.",
  },
  {
    title: "Into daily use, measured",
    text: "Adoption by the people who use it, and results measured against what was there before.",
    proof: "HUAYSI is in production at three plants and an industrial zone. A 12,000-table schema now reads in 13 seconds instead of ~70 minutes.",
  },
];

export interface WorkItem {
  name: string;
  kind: string;
  text: string;
  stats: { k: string; v: string }[];
  visual: "approve" | "speed" | "sources";
  wide?: boolean;
}

export const work: WorkItem[] = [
  {
    name: "SAP HANA Finance Series",
    kind: "Business operations · Nov 2026",
    text: "Five working applications on SAP HANA (S/4HANA tables, demo data) for treasury, tax, accounting, controlling and sales. In all five, code calculates the money, AI proposes and a person approves.",
    stats: [
      { k: "151 / 151", v: "hidden VAT errors found before filing" },
      { k: "5,715 / 5,715", v: "bank auto-matches correct" },
      { k: "3.6M vs 40.2M", v: "cash-forecast error (TRY) vs Excel" },
    ],
    visual: "approve",
    wide: true,
  },
  {
    name: "Natural-language query platform",
    kind: "Enterprise NLQ · Sofkar",
    text: "Turns plain-language business questions into SQL over the customer's own database. Made enterprise-ready for very large schemas.",
    stats: [
      { k: "~70 min → 13 s", v: "to read a 12,000-table schema" },
      { k: "0% → 92%", v: "table-selection accuracy" },
    ],
    visual: "speed",
  },
  {
    name: "CrossDB",
    kind: "TÜBİTAK 1507 R&D · Sofkar",
    text: "Answers a single business question across PostgreSQL, SQL Server, Excel and cloud sources, without moving data. Passed independent TÜBİTAK evaluation on innovation and commercialisation.",
    stats: [{ k: "₺3.5M", v: "project budget" }],
    visual: "sources",
  },
];

export interface ResearchItem {
  name: string;
  period: string;
  question: string;
  text: string;
  figures: { k: string; v: string }[];
  tags: string[];
  link?: { label: string; url: string };
}

export const research: ResearchItem[] = [
  {
    name: "WWTP AI Benchmark Series",
    period: "Dec 2025 – present",
    question: "Can AI be trusted to defend critical infrastructure?",
    text: "32 LLMs from six families tested as autonomous controllers under a 36-hour attack simulation: 36,754 responses, 30 runs per model.",
    figures: [
      { k: "r = 0.12", v: "detection vs. score, not significant" },
      { k: "ρ = −0.48", v: "calibration vs. score, p = 0.009" },
    ],
    tags: ["Google DeepMind + Kaggle AGI Hackathon", "56 LLMs scored to date", "29 public benchmarks"],
    link: {
      label: "Kaggle",
      url: "https://www.kaggle.com/benchmarks/tasks/mehmetisik/wwtp-llm-defense-can-ai-protect-critical-infrastructure",
    },
  },
  {
    name: "Calibration Under Fire: The Overconfidence Tax",
    period: "Jul 2026 – present",
    question: "Is an AI system's stated confidence worth anything?",
    text: "Every model pays for its stated confidence, and none is refunded. Pre-registered; my own first scorecard was retired and published as a failure mode once measurement showed it rewarded boldness over accuracy.",
    figures: [
      { k: "27", v: "frontier LLMs" },
      { k: "89,000+", v: "stated probabilities" },
    ],
    tags: ["Kaggle Benchmarks", "8 independent markets", "Pre-registered"],
  },
];

export const thesis = {
  degree: "M.Sc. thesis · Karabük University · expected 2027",
  title: "Reliability of decision-support models in the AI transformation of industrial facilities",
  note: "Draft complete: 54 LLMs, 1,620 runs and 58,320 hourly decisions.",
};

// Anthropic's program sits in the hero and the security section, so it is
// not repeated here.
export const recognition = [
  "Kaggle 2× Grandmaster · best rank 15 in both",
  "Invited to the Bench Summit · San Francisco, Oct 2026",
  "Technical lead on TÜBİTAK BİGG, TÜBİTAK 1507 and KOSGEB programmes",
  "Kaggle Benchmarks Grant",
  "Google DeepMind + Kaggle AGI Hackathon · Metacognition Track",
];

export interface JourneyItem {
  years: string;
  title: string;
  org: string;
  note?: string;
}

export const experience: JourneyItem[] = [
  { years: "2025 – now", title: "Founder & Product Architect", org: "HUAYSI" },
  { years: "2024 – now", title: "AI Team Lead & Product Owner", org: "Sofkar" },
  { years: "2024 – now", title: "Data Science Mentor", org: "Freelance" },
  { years: "2023 – now", title: "AI Transformation Manager & Data Scientist", org: "Adana ASKİ" },
  {
    years: "2016 – 2023",
    title: "Plant Manager",
    org: "Adana ASKİ",
    note: "30-person team, three plants commissioned",
  },
  { years: "2015 – 2016", title: "Maintenance Specialist", org: "Adana ASKİ" },
];

export const education: JourneyItem[] = [
  {
    years: "2026 – 2027",
    title: "M.Sc. Mechanical Engineering",
    org: "Karabük University",
    note: "Thesis on the reliability of AI decision-support models",
  },
  { years: "2021 – 2022", title: "Micro MBA", org: "İstanbul Technical University" },
  {
    years: "2009 – 2014",
    title: "B.Sc. Mechanical Engineering",
    org: "Karabük University",
    note: "Erasmus: Koszalin University of Technology, Poland",
  },
];
