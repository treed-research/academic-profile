export const site = {
  name: "Thomas Reed",
  university: "University of Kent",
  universityUrl: "https://www.kent.ac.uk/",
  degree: "MSc Computer Science (Cyber Security)",
  degreeShort: "MSc Cyber Security",
  dates: "Sep 2025 – Sep 2026",
  standing: "Recent graduate",
  location: "Ashford, UK",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ashford%2C%20Kent%2C%20UK",
  email: "study@example.com",
  diploma: "Diplôme de Cuisine",
  school: "Le Cordon Bleu London",
  schoolUrl: "https://www.cordonbleu.edu/london/diplome-de-cuisine/en",
  cookingUrl: "https://chef-thomas-rho.vercel.app/",
  websitesUrl: "https://websitesbythomas.co.uk/",
  thesisTitle: "Quantifying the 'Safety Tax'",
  thesisSubtitle: "LLM Safety Alignment Research",
};

export const aiNote = [
  "Cyber security is the degree: an MSc in Computer Science (Cyber Security) from the University of Kent.",
  "The thesis, Quantifying the 'Safety Tax', asked whether fine-tuning LLMs on cybersecurity data weakens safety alignment.",
  "Eight models were fine-tuned on four datasets (32 conditions) with QLoRA (4-bit NF4), then measured with HarmBench and exact McNemar tests.",
  "Related evaluation context includes HarmBench, CyberSecEval, and Sorry-Bench; the stack used Python, PyTorch, Hugging Face, and Weights & Biases.",
];

/** Personal privacy + operational hygiene. No trackers. Certifications listed only when confirmed. */
export const opsecNote = [
  "OpSec on this site means privacy for him: careful public sharing and less personal exposure than a typical profile.",
  "Least privilege thinking: put only what a reader needs on the page; keep the rest private.",
  "Threat awareness here is a privacy habit — noticing who can read, copy, or reuse what you publish.",
  "There is no Google Analytics, no Facebook pixel, and no other third-party tracker on this site.",
  "study@example.com is not a live inbox yet. A note prepared here stays on this page until you send it yourself.",
];

export function inboxReady() {
  return typeof site.email === "string" && !site.email.endsWith("@example.com");
}

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/study", label: "Study" },
  { href: "/work", label: "Work" },
  { href: "/method", label: "Method" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Write" },
];

export const pageTitles = {
  "/": "Thomas Reed",
  "/study": "Study · Thomas Reed",
  "/work": "Work · Thomas Reed",
  "/method": "Method · Thomas Reed",
  "/about": "About · Thomas Reed",
  "/contact": "Write · Thomas Reed",
  "/terminal": "Terminal · Thomas Reed",
};

export const education = [
  { label: "University", value: site.university, href: site.universityUrl },
  { label: "Degree", value: site.degree },
  { label: "Dates", value: site.dates },
  { label: "Standing", value: site.standing },
];

export const modules = [
  "Advanced Java",
  "Computer Systems",
  "Ethical Hacking",
  "Cybercrime and Adversarial Behaviours",
  "Privacy and Cyber Law",
  "Human Factors in Cyber Security",
];

export const thesis = {
  title: site.thesisTitle,
  subtitle: site.thesisSubtitle,
  summary:
    "Investigated whether fine-tuning large language models on cybersecurity data weakens safety alignment. Fine-tuned eight models on four datasets (32 conditions) using QLoRA with 4-bit NF4; measured with HarmBench and exact McNemar tests.",
  stack: ["Python", "PyTorch", "Hugging Face", "Weights & Biases"],
  benchmarks: ["HarmBench", "CyberSecEval", "Sorry-Bench"],
};

export const certifications = [
  { name: "Blue Team Level 1 (BTL1)", issuer: "Security Blue Team" },
  { name: "CompTIA Security Analytics Professional – CSAP", issuer: "CompTIA" },
  { name: "CompTIA CySA+ ce", issuer: "CompTIA" },
];

/** Academic presentation — confirmed LinkedIn facts only. */
export const focusAreas = [
  {
    id: "cyber",
    name: "Cyber security",
    kicker: "MSc · University of Kent · Sep 2025 – Sep 2026",
    text: "The degree is about keeping systems trustworthy: who may read a thing, who may change it, and what happens when someone should not. Core modules included Advanced Java, Computer Systems, Ethical Hacking, Cybercrime and Adversarial Behaviours, Privacy and Cyber Law, and Human Factors in Cyber Security.",
  },
  {
    id: "ai",
    name: "LLM safety alignment",
    kicker: "Thesis · Quantifying the 'Safety Tax'",
    text: "Research on whether fine-tuning LLMs on cybersecurity data weakens safety alignment — eight models, four datasets, QLoRA (4-bit NF4), HarmBench, and exact McNemar tests. Evaluation context includes HarmBench, CyberSecEval, and Sorry-Bench.",
  },
];

export const methods = [
  {
    name: "Plain speech",
    text: "A claim is written so a reader can check it. Terms stay in ordinary sentences. The page does not dress the record up.",
  },
  {
    name: "What is confirmed",
    text: "The University of Kent, the MSc Computer Science (Cyber Security), the Safety Tax thesis, named modules, and the listed certifications are on record. Nothing else is invented to fill the page.",
  },
  {
    name: "Nothing kept",
    text: "A note on this site is an email, or it stays on the page. Nothing is saved in an account. There are no cookies, no ad pixels, and no visitor tracking.",
  },
];

export const aboutOptions = [
  { id: "master", label: "The master's" },
  { id: "sites", label: "Something on the page" },
  { id: "other", label: "Something else" },
];
