import Sidebar from "./Sidebar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row relative">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-8 lg:p-12 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}
