"use client";

import { Doughnut, Bar } from "@/components/Charts";

const PROJECTS = [
  {
    id: "PROJ-01",
    title: "HealPal Chatmate",
    description: "An AI-driven medical chatbot developed using Llama and Mistral models. Implements RAG and custom prompt engineering to provide multilingual diagnostic suggestions based on clinical symptoms.",
    tags: ["Llama", "Mistral", "LangChain", "RAG", "Prompt Engineering"],
    link: "https://github.com/shishir-dwi",
    color: "sky"
  },
  {
    id: "PROJ-02",
    title: "IAB News Article Classification",
    description: "A robust classification system utilizing LLaMA 2 and LangChain. Achieved high-precision categorization according to IAB standards using zero-shot learning and NLP-based model tuning.",
    tags: ["LLaMA 2", "LangChain", "LangSmith", "NLP"],
    link: "https://github.com/shishir-dwi",
    color: "emerald"
  },
  {
    id: "PROJ-03",
    title: "Speech Emotion Recognition",
    description: "Deep learning model using TensorFlow's LSTM architecture to predict emotional states from voice recordings. Integrated Librosa for advanced MFCC-based audio feature extraction.",
    tags: ["TensorFlow", "LSTM", "Librosa", "Python"],
    link: "https://github.com/shishir-dwi",
    color: "sky"
  },
  {
    id: "PROJ-04",
    title: "Dog Breed Classification",
    description: "A computer vision system utilizing transfer learning to classify 120+ dog breeds with high accuracy. Built using TensorFlow and optimized for real-time inference.",
    tags: ["TensorFlow", "Transfer Learning", "Computer Vision", "Python"],
    link: "https://github.com/shishir-dwi",
    color: "emerald"
  }
];

export default function ProjectsPage() {
  const stackData = {
    labels: ['AI/LLMs', 'MLOps', 'Full Stack', 'Cloud/Infra'],
    datasets: [{
      data: [45, 20, 20, 15],
      backgroundColor: ['#0ea5e9', '#10b981', '#6366f1', '#f59e0b'],
      borderWidth: 2,
      borderColor: '#ffffff',
      hoverOffset: 4
    }]
  };

  const benchmarkData = {
    labels: ['Content Productivity (%)', 'Model Accuracy (%)', 'Latency Reduction (%)'],
    datasets: [
      {
        label: 'Before Optimization',
        data: [100, 60, 0],
        backgroundColor: '#cbd5e1',
        borderRadius: 4
      },
      {
        label: 'After Optimization',
        data: [153, 97, 40],
        backgroundColor: '#0ea5e9',
        borderRadius: 4
      }
    ]
  };

  return (
    <>
      <section id="stack" className="mb-16 scroll-mt-12">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 mb-6">
          <span className="text-xl font-bold font-mono text-sky-600">03.</span>
          <h2 className="text-xl font-bold text-slate-900">Technical Expertise</h2>
        </div>
        
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="w-full md:w-1/2 h-[250px]">
             <Doughnut 
               data={stackData} 
               options={{
                 maintainAspectRatio: false,
                 cutout: '70%',
                 plugins: { legend: { display: false } }
               }} 
             />
          </div>
          <div className="w-full md:w-1/2 space-y-4">
            {[
              { label: 'Generative AI & LLMs (45%)', color: 'text-sky-600', desc: 'LangChain, LangGraph, RAG, Fine-tuning (LoRA/QLoRA), Quantization.' },
              { label: 'MLOps & Core ML (20%)', color: 'text-emerald-600', desc: 'PyTorch, TensorFlow, Hugging Face, CI/CD Pipelines, Docker.' },
              { label: 'Backend & Frontend (20%)', color: 'text-indigo-600', desc: 'FastAPI, React.js, Next.js, Node.js, TypeScript.' },
              { label: 'Data & Cloud (15%)', color: 'text-amber-500', desc: 'AWS, Vector DBs (Pinecone), PostgreSQL, Cassandra.' }
            ].map((item, i) => (
              <div key={i}>
                <div className={`text-xs font-bold uppercase tracking-wider mb-1 ${item.color}`}>
                  {item.label}
                </div>
                <p className="text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="metrics" className="mb-16 scroll-mt-12">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 mb-6">
          <span className="text-xl font-bold font-mono text-sky-600">04.</span>
          <h2 className="text-xl font-bold text-slate-900">Impact Metrics</h2>
        </div>
        
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 font-mono">System Performance Gains</h3>
            <p className="text-sm text-slate-500">Quantitative outcomes from AI engineering and architectural optimizations.</p>
          </div>
          
          <div className="h-[300px]">
            <Bar 
              data={benchmarkData}
              options={{
                maintainAspectRatio: false,
                scales: {
                  y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
                  x: { grid: { display: false } }
                },
                plugins: {
                  legend: { position: 'top' as const, labels: { usePointStyle: true, boxWidth: 8 } }
                }
              }}
            />
          </div>
          
          <div className="mt-6 p-4 bg-slate-50 border border-slate-100 rounded text-sm text-slate-700 italic">
            <strong>Key Outcome:</strong> Engineered AI tools resulted in a 53% increase in content team productivity and improved model accuracy by 37% through domain adaptation.
          </div>
        </div>
      </section>

      <section id="projects" className="mb-16 scroll-mt-12">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 mb-6">
          <span className="text-xl font-bold font-mono text-sky-600">05.</span>
          <h2 className="text-xl font-bold text-slate-900">Selected Systems</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className="group bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex flex-col h-full relative overflow-hidden hover:border-sky-500 transition-all hover:-translate-y-1"
            >
              <div className={`absolute top-0 right-0 ${project.color === 'sky' ? 'bg-sky-100 text-sky-700' : 'bg-emerald-100 text-emerald-700'} text-[10px] font-bold px-2 py-1 rounded-bl-lg font-mono`}>
                {project.id}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{project.title}</h3>
              <p className="text-sm text-slate-600 flex-grow mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] rounded font-mono uppercase tracking-tight">
                    {tag}
                  </span>
                ))}
              </div>
              <a 
                href={project.link} 
                target="_blank" 
                className="text-sky-600 text-sm font-bold flex items-center hover:text-sky-800 transition"
              >
                Inspect Source <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
