export default function ResearchLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="prose prose-slate prose-serif lg:prose-xl selection:bg-sky-100 max-w-none">
        {children}
      </div>
    </div>
  );
}
