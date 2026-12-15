/**
 * Every string on the site lives here.
 *
 * Nothing in `components/` hardcodes copy: each section receives its content as
 * props from `app/page.tsx`, which imports this file. Swapping this module for a
 * CMS fetch later means changing one import and keeping the same shapes.
 *
 * Sources: personal data, projects 01-04 and the skills groups come from
 * Abdeltawwab's CV. Projects 05-06 are from his GitHub profile README.
 */

export type NavItem = { label: string; href: string };

export type Cta = { label: string; href: string };

export type TechItem = { name: string; src: string };

export type StatIcon = "briefcase" | "folder" | "graduation" | "pin";

export type Stat = { value: string; label: string; icon: StatIcon };

export type StackIcon = "cpu" | "sparkles" | "network" | "database" | "server" | "cloud";

export type StackGroup = {
  title: string;
  icon: StackIcon;
  items: string[];
};

export type ProjectMotif = "rings" | "nodes" | "layers" | "compass" | "wave";

export type Project = {
  slug: string;
  index: string;
  title: string;
  /** Where the work was done, when the CV attributes it to a company. */
  company?: string;
  summary: string;
  tech: string[];
  motif: ProjectMotif;
  /** Omit when there is no public repository to point at. */
  href?: string;
};

export type CurrentlyRow = { label: string; detail: string; period?: string };

export type SocialIcon = "github" | "linkedin" | "mail";

export type SocialLink = { label: string; value: string; href: string; icon: SocialIcon };

export type SiteContent = {
  meta: { title: string; description: string };
  profile: {
    name: string;
    firstName: string;
    initials: string;
    role: string;
    location: string;
    eyebrow: string;
    headline: { greeting: string; lead: string; statement: string };
    lead: string;
    primaryCta: Cta;
    /** Set `href` to a hosted CV to show the "Download CV" button. */
    resume: { label: string; href: string | null };
    /** Portrait shown in the hero. Null falls back to the initials disc. */
    portrait: string | null;
    portraitAlt: string;
    /** True for a transparent-background cutout (frameless). False frames it as a 4:5 photo card. */
    portraitCutout: boolean;
  };
  nav: NavItem[];
  navCta: Cta;
  techRow: { label: string; items: TechItem[] };
  codeCard: { title: string; rows: { key: string; value: string }[] };
  about: { eyebrow: string; heading: string; body: string[]; cta: Cta };
  stats: Stat[];
  stack: { eyebrow: string; heading: string; groups: StackGroup[] };
  work: { eyebrow: string; heading: string; items: Project[] };
  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: Cta;
    currently: { title: string; rows: CurrentlyRow[] };
    follow: { title: string; links: SocialLink[] };
  };
  footer: { copyright: string; note: string };
};

export const site: SiteContent = {
  meta: {
    title: "Abdeltawwab Ahmed — AI & Automation Engineer",
    description:
      "AI & Automation Engineer in Cairo, working on generative AI, advanced RAG systems, autonomous multi-agent applications and automation workflows.",
  },

  profile: {
    name: "Abdeltawwab Ahmed",
    firstName: "Abdeltawwab",
    initials: "AA",
    role: "AI & Automation Engineer",
    location: "Cairo, Egypt",
    eyebrow: "AI & Automation Engineer",
    headline: {
      greeting: "Hi,",
      lead: "I'm",
      statement: "I build RAG systems, agents, and automation workflows.",
    },
    lead: "AI & Automation Engineer in Cairo. I work on generative AI, advanced retrieval and multi-agent workflows, mostly in Python, and the FastAPI backends that serve them.",
    primaryCta: { label: "View my work", href: "#work" },
    resume: { label: "Download CV", href: null },
    portrait: "/portrait-headshot.png",
    portraitAlt: "Abdeltawwab Ahmed",
    portraitCutout: true,
  },

  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Stack", href: "#stack" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ],

  navCta: { label: "Get in touch", href: "mailto:mohamedahmed17122000@gmail.com" },

  techRow: {
    label: "Technologies I work with",
    items: [
      { name: "Python", src: "/logos/python.svg" },
      { name: "LangChain", src: "/logos/langchain.svg" },
      { name: "FastAPI", src: "/logos/fastapi.svg" },
      { name: "Docker", src: "/logos/docker.svg" },
      { name: "PostgreSQL", src: "/logos/postgresql.svg" },
      { name: "Qdrant", src: "/logos/qdrant.svg" },
      { name: "TensorFlow", src: "/logos/tensorflow.svg" },
      { name: "PyTorch", src: "/logos/pytorch.svg" },
    ],
  },

  codeCard: {
    title: "profile.ts",
    rows: [
      { key: "name", value: '"Abdeltawwab Ahmed"' },
      { key: "role", value: '"AI & Automation Engineer"' },
      { key: "based", value: '"Cairo, Egypt"' },
      { key: "stack", value: '["LangChain", "LangGraph"]' },
      { key: "focus", value: '"RAG · agents · automation"' },
    ],
  },

  about: {
    eyebrow: "About me",
    heading: "Generative AI, retrieval and agents, built in Python.",
    body: [
      "I build generative AI solutions, advanced RAG systems, autonomous multi-agent applications and automation workflows, focused on scalable, business-oriented systems.",
      "Most of my work is LangChain, LangGraph, CrewAI and FastAPI, containerised with Docker and deployed on Azure. Earlier, at GlitchFix, I built responsive React admin dashboards and the REST APIs behind them.",
    ],
    cta: { label: "Email me", href: "mailto:mohamedahmed17122000@gmail.com" },
  },

  stats: [
    { value: "02", label: "Roles right now", icon: "briefcase" },
    { value: "06", label: "Featured projects", icon: "folder" },
    { value: "2024", label: "BSc, Helwan University", icon: "graduation" },
    { value: "Cairo", label: "Based in Egypt", icon: "pin" },
  ],

  stack: {
    eyebrow: "My stack",
    heading: "Tools I work with",
    groups: [
      {
        title: "Core & ML skills",
        icon: "cpu",
        items: [
          "Python",
          "SQL",
          "Postgres",
          "EDA",
          "Data preprocessing",
          "Machine learning",
          "Deep learning",
          "NLP",
          "Scikit-learn",
          "TensorFlow",
          "PyTorch",
        ],
      },
      {
        title: "Agentic AI & LLMs",
        icon: "sparkles",
        items: [
          "RAG",
          "OCR",
          "LangChain",
          "LangGraph",
          "CrewAI",
          "MCP",
          "n8n",
          "Fine-tuning",
          "Vector DBs (Qdrant, Chroma)",
          "Model evaluation (RAGAS)",
          "Pydantic",
        ],
      },
      {
        title: "Cloud & MLOps",
        icon: "cloud",
        items: ["FastAPI", "REST APIs", "Git & GitHub", "Docker", "VPS", "Microsoft Azure", "CI/CD"],
      },
    ],
  },

  work: {
    eyebrow: "Featured projects",
    heading: "Some of my recent work",
    items: [
      {
        slug: "business-intelligence-assistant",
        index: "01",
        title: "Business Intelligence Assistant (Multi-Agents)",
        summary:
          "A multi-agent BI platform built on LangGraph that turns natural-language questions in Arabic and English into SQL-driven analysis, interactive visualisations, business insights and recommendations, with specialised agents coordinated through MCP.",
        tech: ["Python", "LangGraph", "LangChain", "PostgreSQL", "MCP", "Pydantic"],
        motif: "layers",
        href: "https://github.com/AbdelTawwab-Ahmed/Business-Intelligence-Assistant",
      },
      {
        slug: "pr-review-assistant",
        index: "02",
        title: "PR Review Assistant (Multi-Agents)",
        company: "Global Brands Group",
        summary:
          "An autonomous multi-agent system that reviews GitHub pull requests: it analyses code, runs tests and generates actionable review comments through the GitHub API and MCP, on an orchestrator-worker design with a human-in-the-loop approval step.",
        tech: ["Python", "LangGraph", "LangChain", "MCP", "GitHub API", "Docker"],
        motif: "nodes",
        href: "https://github.com/AbdelTawwab-Ahmed/PR-Assistant-Multi-Agents",
      },
      {
        slug: "advanced-arabic-rag",
        index: "03",
        title: "Advanced Arabic RAG System",
        company: "Global Brands Group",
        summary:
          "A multilingual RAG system for English and diverse Arabic dialects: LlamaParse for complex nested documents, structure- and table-aware chunking, and an adaptive LangGraph retrieval pipeline with hybrid search, query rewriting, multi-query retrieval, HyDE, query decomposition and Cohere reranking, evaluated with RAGAS.",
        tech: ["Python", "LangGraph", "LlamaIndex", "Qdrant", "Cohere", "BM25", "Gemini", "RAGAS", "Docker"],
        motif: "rings",
        href: "https://github.com/AbdelTawwab-Ahmed/Advanced-Arabic-RAG",
      },
      {
        slug: "abs-ai",
        index: "04",
        title: "AI Storytelling SaaS Product",
        company: "ABS.AI",
        summary:
          "Contributed to an AI-powered emotional storytelling SaaS platform using LLMs and expressive voice synthesis, building NLP pipelines and RESTful APIs with FastAPI and Gemini for real-time story generation and narration.",
        tech: ["Python", "NLP", "LLMs", "FastAPI", "Gemini", "Whisper"],
        motif: "wave",
      },
      {
        slug: "multi-source-rag",
        index: "05",
        title: "Multi-Source RAG System",
        summary:
          "Ingests documents from several sources into one vector store, with conversational memory, metadata-based source filtering and citations.",
        tech: ["Python", "LangChain", "ChromaDB"],
        motif: "layers",
        href: "https://github.com/AbdelTawwab-Ahmed/Multi-Source-RAG-System",
      },
      {
        slug: "smart-search-assistant",
        index: "06",
        title: "Smart Search Assistant Agent",
        summary:
          "An autonomous research agent that orchestrates web search, calculations and persistent notes as tools through LangGraph.",
        tech: ["Python", "LangChain", "LangGraph", "Gemini", "Pydantic"],
        motif: "compass",
        href: "https://github.com/AbdelTawwab-Ahmed/Smart-Search-Assistant-Agent",
      },
    ],
  },

  contact: {
    eyebrow: "Let's work together",
    heading: "Have a project in mind?",
    body: "I'm open to AI engineering work: retrieval systems, agent workflows, and the backends that serve them. Email is the fastest way to reach me.",
    cta: { label: "Get in touch", href: "mailto:mohamedahmed17122000@gmail.com" },
    currently: {
      title: "Currently",
      rows: [
        { label: "AI Instructor", detail: "AMIT", period: "Sep 2026 – Present" },
        { label: "AI Engineer, part-time", detail: "Global Brands Group", period: "Jul 2026 – Present" },
        { label: "BSc Computer Science & AI", detail: "Helwan University", period: "2020 – 2024" },
        { label: "Languages", detail: "Arabic native · English proficient" },
      ],
    },
    follow: {
      title: "Find me",
      links: [
        { label: "GitHub", value: "AbdelTawwab-Ahmed", href: "https://github.com/AbdelTawwab-Ahmed", icon: "github" },
        {
          label: "LinkedIn",
          value: "abdel-tawwab-ahmed",
          href: "https://www.linkedin.com/in/abdel-tawwab-ahmed",
          icon: "linkedin",
        },
        {
          label: "Email",
          value: "mohamedahmed17122000@gmail.com",
          href: "mailto:mohamedahmed17122000@gmail.com",
          icon: "mail",
        },
      ],
    },
  },

  footer: {
    copyright: "© 2026 Abdeltawwab Ahmed. All rights reserved.",
    note: "Built with Next.js, Tailwind CSS and Framer Motion.",
  },
};
