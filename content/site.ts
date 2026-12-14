/**
 * Every string on the site lives here.
 *
 * Nothing in `components/` hardcodes copy: each section receives its content as
 * props from `app/page.tsx`, which imports this file. Swapping this module for a
 * CMS fetch later means changing one import and keeping the same shapes.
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
    headline: { lead: string; line: string };
    lead: string;
    primaryCta: Cta;
    /** Set `href` to a hosted CV to show the "Download CV" button. */
    resume: { label: string; href: string | null };
    /** Set to an image path (e.g. "/portrait.jpg") to replace the initials disc. */
    portrait: string | null;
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
      lead: "Hi, I'm",
      line: "I build RAG systems and agents.",
    },
    lead: "AI & Automation Engineer in Cairo. I work on generative AI, advanced retrieval and multi-agent workflows, mostly in Python, and the FastAPI backends that serve them.",
    primaryCta: { label: "View my work", href: "#work" },
    resume: { label: "Download CV", href: null },
    portrait: null,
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
      { name: "Streamlit", src: "/logos/streamlit.svg" },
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
    { value: "05", label: "Featured projects", icon: "folder" },
    { value: "2024", label: "BSc, Helwan University", icon: "graduation" },
    { value: "Cairo", label: "Based in Egypt", icon: "pin" },
  ],

  stack: {
    eyebrow: "My stack",
    heading: "Tools I work with",
    groups: [
      {
        title: "Core & machine learning",
        icon: "cpu",
        items: ["Python", "SQL", "PostgreSQL", "Scikit-learn", "TensorFlow", "PyTorch", "NLP", "Computer vision"],
      },
      {
        title: "Agentic AI",
        icon: "sparkles",
        items: ["LangChain", "LangGraph", "CrewAI", "MCP", "n8n", "Pydantic"],
      },
      {
        title: "Retrieval",
        icon: "network",
        items: ["RAG", "Hybrid search", "Qdrant", "Chroma", "RAGAS", "Fine-tuning", "OCR"],
      },
      {
        title: "Backend",
        icon: "server",
        items: ["FastAPI", "REST APIs", "Streamlit", "Git & GitHub"],
      },
      {
        title: "Cloud & deployment",
        icon: "cloud",
        items: ["Docker", "Microsoft Azure", "VPS", "CI/CD"],
      },
      {
        title: "Data",
        icon: "database",
        items: ["Vector databases", "EDA", "Data preprocessing", "Model evaluation"],
      },
    ],
  },

  work: {
    eyebrow: "Featured projects",
    heading: "Some of my recent work",
    items: [
      {
        slug: "advanced-arabic-rag",
        index: "01",
        title: "Advanced Arabic RAG",
        summary:
          "Arabic-first retrieval over complex documents with tables and structured data: hybrid search, several retrieval strategies, and LangGraph routing that picks one per query. Evaluated with RAGAS and served through Streamlit.",
        tech: ["Python", "LangChain", "LangGraph", "Qdrant", "RAGAS"],
        motif: "rings",
        href: "https://github.com/AbdelTawwab-Ahmed/Advanced-Arabic-RAG",
      },
      {
        slug: "pr-review-assistant",
        index: "02",
        title: "PR Review Assistant",
        summary:
          "Multi-agent review for GitHub pull requests: four specialised agents under a LangGraph supervisor, MCP and the GitHub API for repository access, and a human-in-the-loop gate before any GitHub action runs.",
        tech: ["Python", "LangGraph", "MCP", "GitHub API", "Docker"],
        motif: "nodes",
        href: "https://github.com/AbdelTawwab-Ahmed/PR-Assistant-Multi-Agents",
      },
      {
        slug: "multi-source-rag",
        index: "03",
        title: "Multi-Source RAG",
        summary:
          "Ingests documents from several sources into one vector store, with conversational memory, metadata-based source filtering and citations.",
        tech: ["Python", "LangChain", "ChromaDB"],
        motif: "layers",
        href: "https://github.com/AbdelTawwab-Ahmed/Multi-Source-RAG-System",
      },
      {
        slug: "smart-search-assistant",
        index: "04",
        title: "Smart Search Assistant",
        summary:
          "An autonomous research agent that orchestrates web search, calculations and persistent notes as tools through LangGraph.",
        tech: ["Python", "LangChain", "LangGraph", "Gemini", "Pydantic"],
        motif: "compass",
        href: "https://github.com/AbdelTawwab-Ahmed/Smart-Search-Assistant-Agent",
      },
      {
        slug: "abs-ai",
        index: "05",
        title: "AI Storytelling SaaS — ABS.AI",
        summary:
          "Contributed to an AI storytelling platform that generates and narrates stories with expressive voice synthesis. Built NLP pipelines and FastAPI endpoints with Gemini, and worked on integration and deployment preparation.",
        tech: ["Python", "Gemini", "FastAPI", "NLP", "Whisper"],
        motif: "wave",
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
        { label: "Email", value: "mohamedahmed17122000@gmail.com", href: "mailto:mohamedahmed17122000@gmail.com", icon: "mail" },
      ],
    },
  },

  footer: {
    copyright: "© 2026 Abdeltawwab Ahmed. All rights reserved.",
    note: "Built with Next.js, Tailwind CSS and Framer Motion.",
  },
};
