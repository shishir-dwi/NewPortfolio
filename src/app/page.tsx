import Terminal from "@/components/Terminal";
import Link from "next/link";
import SkillBadge from "@/components/SkillBadge";
import GlassCard from "@/components/GlassCard";

export default function Home() {
  const bio = "AI & Machine Learning Engineer with 3+ years of experience specialized in the end-to-end development of Large Language Models (LLMs) and Generative AI. Expert in architecting Multi-Agent Systems (LangGraph), optimizing RAG pipelines, and building real-time NLP solutions. I bridge the gap between theoretical research and scalable, production-grade applications.";

  const focusCards = [
    { emoji: "🤖", title: "Focus", value: "LLMs & Generative AI" },
    { emoji: "🧠", title: "Architecture", value: "Multi-Agent Systems" },
    { emoji: "⚡", title: "Optimization", value: "RAG Pipelines" },
    { emoji: "📊", title: "Domain", value: "NLP & Computer Vision" },
  ];

  const skillGroups = [
    { category: "language" as const, skills: ["Python", "JavaScript", "TypeScript", "C++"] },
    { category: "ai" as const, skills: ["PyTorch", "TensorFlow", "LangChain", "LangGraph", "Hugging Face"] },
    { category: "web" as const, skills: ["FastAPI", "Next.js", "React.js", "Node.js"] },
    { category: "infra" as const, skills: ["AWS", "Docker", "Git", "CI/CD"] },
  ];

  return (
    <>
      <section id="overview" className="mb-16 scroll-mt-12">
        <Terminal autoType={bio} className="mb-8" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {focusCards.map((card, i) => (
            <GlassCard
              key={i}
              className="p-4 border border-slate-200 hover:border-sky-500 transition-colors"
            >
              <div className="text-2xl mb-2">{card.emoji}</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-1 font-mono">
                {card.title}
              </div>
              <div className="font-semibold text-slate-800">{card.value}</div>
            </GlassCard>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <Link
            href="/research"
            className="flex-1 px-6 py-4 bg-slate-900 text-white rounded-lg font-mono text-sm text-center hover:bg-slate-800 transition shadow-lg flex items-center justify-center gap-2 group"
          >
            <span>./research.sh</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
          <Link
            href="/projects"
            className="flex-1 px-6 py-4 bg-white text-slate-900 border border-slate-200 rounded-lg font-mono text-sm text-center hover:border-sky-500 transition shadow-sm flex items-center justify-center gap-2 group"
          >
            <span>./projects.yml</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        <div className="max-w-3xl">
           <div className="flex items-center gap-2 border-b border-slate-200 pb-2 mb-6">
            <span className="text-xl font-bold font-mono text-sky-600">01.</span>
            <h2 className="text-xl font-bold text-slate-900">Technical Arsenal</h2>
          </div>
          <div className="space-y-6">
            {skillGroups.map((group, i) => (
              <div key={i} className="flex flex-wrap gap-2">
                {group.skills.map(skill => (
                  <SkillBadge key={skill} name={skill} category={group.category} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="philosophy" className="max-w-3xl">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 mb-6">
          <span className="text-xl font-bold font-mono text-sky-600">02.</span>
          <h2 className="text-xl font-bold text-slate-900">Engineering Philosophy</h2>
        </div>
        <p className="text-slate-600 leading-relaxed font-serif text-lg">
          I specialize in bridging the gap between innovative research and scalable production-grade applications. 
          My focus is on end-to-end development of intelligent systems that leverage Large Language Models 
          and Generative AI to solve real-world complexities. I believe in architecting for robustness, 
          scalability, and meaningful user impact.
        </p>
      </section>
    </>
  );
}
