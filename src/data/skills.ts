import type { SkillGroup } from "./types";

/** Exact 12 technologies for the infinite marquee (per resume header skills). */
export const MARQUEE_SKILLS = [
  "Python",
  "JavaScript/TypeScript",
  "PyTorch",
  "TensorFlow",
  "LangChain",
  "LangGraph",
  "RAG",
  "Pinecone",
  "FAISS",
  "FastAPI",
  "Next.js",
  "AWS",
] as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Languages",
    skills: ["Python", "JavaScript/TypeScript"],
  },
  {
    label: "AI/ML",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "Hugging Face Transformers", "Keras"],
  },
  {
    label: "Generative AI & LLMOps",
    skills: [
      "LangChain",
      "LangGraph",
      "RAG",
      "Fine-tuning (LoRA/QLoRA)",
      "LLM Inferencing (quantization, KV-cache, paged attention)",
      "Prompt Engineering",
    ],
  },
  {
    label: "Data & Vector DBs",
    skills: ["Pinecone", "FAISS", "Cassandra", "MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    label: "Backend/Frontend & Infra",
    skills: ["FastAPI", "React.js", "Next.js", "AWS", "Docker", "Git", "CI/CD"],
  },
];
