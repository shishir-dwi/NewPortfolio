const PUBLICATIONS = [
  {
    title: "Analysing the Impact of LSTM and MFCC on Speech Emotion Recognition Accuracy",
    venue: "ICSEIET 2023",
    contribution: "Engineered an LSTM-based architecture and optimized MFCC feature extraction, improving emotional state prediction accuracy from voice recordings.",
    tags: ["LSTM", "MFCC", "Speech AI", "Python"]
  },
  {
    title: "Healpal Chatmate: AI Driven Disease Diagnosis and Recommendation System",
    venue: "ICDT 2024",
    contribution: "Developed a multilingual diagnostic engine using RAG and Prompt Engineering, bridging the gap between clinical symptoms and treatment suggestions.",
    tags: ["RAG", "Prompt Engineering", "Medical AI", "Diagnosis"]
  }
];

export default function ResearchPage() {
  return (
    <>
      <section id="publications" className="mb-16 scroll-mt-12 max-w-4xl">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 mb-12">
          <span className="text-xl font-bold font-mono text-sky-600">08.</span>
          <h2 className="text-xl font-bold text-slate-900">Research & Publications</h2>
        </div>

        <div className="space-y-12">
          {PUBLICATIONS.map((item, i) => (
            <article key={i} className="group">
              <div className="flex items-center gap-3 text-xs font-mono text-slate-500 mb-2">
                <span className="text-sky-600 font-bold uppercase tracking-tight">{item.venue}</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full" />
                <span>TECHNICAL_PUBLICATION</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 font-sans leading-tight">
                {item.title}
              </h3>
              <p className="text-slate-600 font-serif text-lg leading-relaxed mb-6">
                {item.contribution}
              </p>
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono bg-slate-100 px-2 py-1 rounded text-slate-500">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="research-focus" className="mt-20 pt-12 border-t border-slate-200">
        <h3 className="text-sm font-bold font-mono text-slate-400 uppercase tracking-widest mb-8 text-center">Core Research Focus</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-serif text-center md:text-left">
          <div>
            <h4 className="text-lg font-bold text-slate-900 mb-2 font-sans">LLM Optimization</h4>
            <p className="text-slate-600">Focusing on fine-tuning methodologies (LoRA/QLoRA) and efficient inferencing techniques like quantization and paged attention.</p>
          </div>
          <div>
            <h4 className="text-lg font-bold text-slate-900 mb-2 font-sans">Human-AI Interaction</h4>
            <p className="text-slate-600">Architecting agentic systems and conversational interfaces that bridge clinical or educational gaps through AI.</p>
          </div>
        </div>
      </section>
    </>
  );
}
