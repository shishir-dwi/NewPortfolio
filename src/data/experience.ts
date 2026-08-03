import type { ExperienceRole } from "./types";

export const EXPERIENCE: ExperienceRole[] = [
  {
    id: "acadally-senior",
    role: "Senior AI Engineer",
    company: "Acadally",
    period: "Apr 2026 – Present",
    current: true,
    highlights: [
      "Reduced chatbot inference cost by 35% through history compression and output-verbosity reduction techniques, without degrading response quality.",
      "Refactored Ally, the company's conversational agent, into a multi-agent architecture (LangGraph), improving response quality, strengthening guardrails, and enabling real-time profile updates from conversational signals.",
      "Re-architected the Auto-Grading OCR pipeline: evaluated self-hosted open-source vision-language models (Aya-Vision, olmOCR, RolmOCR), found them memory- and cost-prohibitive at inference scale, and migrated to Gemini with context caching — improving image-understanding accuracy while cutting OCR cost.",
      "Shipped AI-driven educational features to production — lesson plan generation, quiz creation, misconception detection.",
      "Built dynamic student-profiling pipelines aggregating quiz performance and interaction data to power personalized learning recommendations.",
    ],
    stack: ["LangGraph", "Gemini", "Context Caching", "Multi-Agent", "OCR"],
  },
  {
    id: "acadally-ai",
    role: "AI Engineer",
    company: "Acadally",
    period: "Jun 2024 – Apr 2026",
    current: false,
    highlights: [
      "Fine-tuned Llama 3 and Mistral via unsupervised and instruction-based methods for domain adaptation, improving model accuracy by 37%.",
      "Engineered question tagging/generation tools that lifted content team productivity by 53%; delivered a full CMS platform for curriculum, assessment, and content management.",
      "Architected Ally, an agentic conversational interface (LangGraph) supporting personalized \"Guided Practice\" for students.",
      "Built Automated Test Generation and Clone Creation features for \"Acadally\" using LangChain, monitored via LangSmith.",
    ],
    stack: ["Llama 3", "Mistral", "LangChain", "LangGraph", "LangSmith"],
  },
  {
    id: "avis",
    role: "Software Developer Trainee",
    company: "Avis E Solutions",
    period: "Mar 2024 – Jun 2024",
    current: false,
    highlights: [
      "Optimized Cassandra queries for high-volume datasets, reducing latency by ~40%; engineered a custom server-side pagination workaround to overcome Cassandra's lack of native offset-based pagination.",
      "Built a drag-and-drop chatbot builder, enabling users to create custom conversational flows without writing code.",
    ],
    stack: ["Cassandra", "Chatbots"],
  },
  {
    id: "times-internet",
    role: "Machine Learning Intern",
    company: "Times Internet Ltd.",
    period: "Jul 2023 – Oct 2023",
    current: false,
    highlights: [
      "Fine-tuned open-source LLMs (Meta LLaMA family, Llama2) for domain-specific classification, improving accuracy by 24% over baseline pretrained models.",
      "Led a team of 4 to build a production-ready NLP pipeline — Intent Classification, NER, and Keyword Extraction — for high-precision ad personalization.",
    ],
    stack: ["Llama2", "NLP", "NER"],
  },
];
