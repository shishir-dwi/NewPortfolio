const EXPERIENCE = [
  {
    status: "PRESENT",
    role: "AI Engineer",
    company: "Avalon EdTech Pvt Ltd",
    period: "June 2024 – Present",
    highlights: [
      "Developed production LLM features for 'Acadally', including Automated Test Generation and Clone Creation leveraging LangChain and LangSmith.",
      "Architected an Agentic conversational interface using LangGraph to support personalized, real-time learning for students.",
      "Engineered AI-driven tools resulting in a 53% increase in content team productivity.",
      "Fine-tuned Llama 3 and Mistral models improving domain-specific accuracy by 37%."
    ],
    color: "emerald"
  },
  {
    status: "RECENT",
    role: "Software Developer Trainee",
    company: "Avis E Solutions",
    period: "March 2024 – June 2024",
    highlights: [
      "Optimized Cassandra queries for high-volume datasets, effectively reducing latency and enabling server-side pagination.",
      "Developed a drag-and-drop chatbot builder allowing users to create custom conversational flows.",
      "Constructed a real-time, multilingual chatbot featuring Intent Classification powered by WebSockets."
    ],
    color: "slate"
  },
  {
    status: "INTERN",
    role: "Machine Learning Intern",
    company: "Times Internet Ltd.",
    period: "August 2023 – November 2023",
    highlights: [
      "Led a team of four to build an intent classification system using Deep Learning and fine-tuned LLMs (Meta LLAMA family).",
      "Gained experience with various open-source models from HuggingFace and SMol LLMs.",
      "Built end-to-end production pipelines integrating web scraping (Selenium/BeautifulSoup) and pretrained models."
    ],
    color: "slate"
  }
];

export default function ExperiencePage() {
  return (
    <>
      <section id="experience" className="mb-16 scroll-mt-12">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 mb-12">
          <span className="text-xl font-bold font-mono text-sky-600">06.</span>
          <h2 className="text-xl font-bold text-slate-900">Professional Experience</h2>
        </div>

        <div className="relative border-l-2 border-slate-200 ml-3 space-y-12 pb-4">
          {EXPERIENCE.map((exp, i) => (
            <div key={i} className="relative pl-8">
              <div 
                className={`absolute w-4 h-4 rounded-full -left-[9px] top-1 border-4 border-white ${
                  exp.color === 'emerald' ? 'bg-emerald-500' : 'bg-slate-300'
                }`} 
              />
              <div className="text-[10px] font-bold text-slate-500 font-mono mb-1">{exp.status} | {exp.period}</div>
              <h3 className="text-xl font-bold text-slate-900 leading-tight">{exp.role}</h3>
              <div className="text-sm text-sky-600 font-semibold font-mono mb-4">{exp.company}</div>
              <ul className="text-sm text-slate-600 space-y-3 list-none">
                {exp.highlights.map((h, j) => (
                  <li key={j} className="flex items-start">
                    <span className="mr-3 text-sky-500 font-bold font-mono text-xs mt-1">↳</span>
                    <span className="leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="education" className="mt-20">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 mb-8">
          <span className="text-xl font-bold font-mono text-sky-600">07.</span>
          <h2 className="text-xl font-bold text-slate-900">Educational Background</h2>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm font-serif">
          <h4 className="text-lg font-bold text-slate-900 mb-1 font-sans">Bachelors of Technology in Computer Science Engineering (AIML)</h4>
          <div className="text-sky-600 font-mono text-sm mb-4">ABES Engineering College | 2020 - 2024</div>
          <p className="text-slate-600 text-sm leading-relaxed italic">
            Specialized in Artificial Intelligence and Machine Learning, focusing on advanced neural networks and data engineering during my undergraduate studies.
          </p>
        </div>
      </section>
    </>
  );
}
