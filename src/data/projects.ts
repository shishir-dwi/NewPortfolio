import type { Project } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "PROJ-01",
    title: "HealPal Chatmate",
    description:
      "AI medical chatbot (Llama, Mistral, LangChain) supporting multilingual symptom-based diagnosis and treatment suggestions. Published at ICDT 2024.",
    tags: ["Llama", "Mistral", "LangChain", "RAG", "Prompt Engineering"],
    link: "https://github.com/shishir-dwi",
    kind: "personal",
  },
  {
    id: "SYS-01",
    title: "Ally — Multi-Agent Tutor",
    description:
      "Conversational agent refactored into a multi-agent architecture with LangGraph — improved response quality, stronger guardrails, and real-time student-profile updates from conversational signals.",
    tags: ["LangGraph", "Multi-Agent", "Guardrails"],
    kind: "work",
  },
  {
    id: "SYS-02",
    title: "Auto-Grading OCR Pipeline",
    description:
      "Re-architected exam-grading OCR: benchmarked self-hosted vision-language models (Aya-Vision, olmOCR, RolmOCR), then migrated to Gemini with context caching — better image understanding at lower cost.",
    tags: ["Gemini", "Context Caching", "VLM", "OCR"],
    kind: "work",
  },
  {
    id: "SYS-03",
    title: "CMS + Test Generation Platform",
    description:
      "Full CMS for curriculum, assessment, and content management, plus Automated Test Generation and Clone Creation tools (LangChain, monitored via LangSmith) that lifted content-team productivity by 53%.",
    tags: ["LangChain", "LangSmith", "CMS"],
    kind: "work",
  },
  {
    id: "PROJ-02",
    title: "IAB News Article Classification",
    description:
      "Classification system using LLaMA 2 and LangChain — high-precision categorization to IAB standards via zero-shot learning and NLP-based model tuning.",
    tags: ["LLaMA 2", "LangChain", "LangSmith", "NLP"],
    link: "https://github.com/shishir-dwi",
    kind: "personal",
  },
  {
    id: "PROJ-03",
    title: "Speech Emotion Recognition",
    description:
      "LSTM deep-learning model predicting emotional states from voice recordings, with Librosa-based MFCC feature extraction. Published at ICSEIET 2023.",
    tags: ["TensorFlow", "LSTM", "Librosa", "Python"],
    link: "https://github.com/shishir-dwi",
    kind: "personal",
  },
  {
    id: "PROJ-04",
    title: "Dog Breed Classification",
    description:
      "Computer-vision system using transfer learning to classify 120+ dog breeds with high accuracy, optimized for real-time inference.",
    tags: ["TensorFlow", "Transfer Learning", "Computer Vision"],
    link: "https://github.com/shishir-dwi",
    kind: "personal",
  },
];
