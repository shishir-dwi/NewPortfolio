"use client";

import { useState } from "react";
import Terminal from "@/components/Terminal";

export default function ContactPage() {
  const [terminalLines, setTerminalLines] = useState<string[]>([
    '<div class="mb-4 text-emerald-400"># Interactive Communication Protocol Initiated.</div>',
    '<div class="mb-4 text-slate-400">Select a command to execute or simulate a handshake:</div>'
  ]);

  const runCommand = (cmd: string) => {
    const prompt = `<div><span class="text-emerald-400">➜</span> <span class="text-sky-400">~</span> `;
    let outputHTML = "";

    switch (cmd) {
      case "email":
        outputHTML = `${prompt} <span class="font-bold text-white">./get_email.sh</span></div>
                      <div class="text-slate-300 ml-4 py-2">> Decrypting contact vector... <br>> Email: <a href="mailto:shishir.spiral@gmail.com" class="text-sky-400 hover:underline">shishir.spiral@gmail.com</a></div>`;
        break;
      case "linkedin":
        outputHTML = `${prompt} <span class="font-bold text-white">./open_linkedin.sh</span></div>
                      <div class="text-slate-300 ml-4 py-2">> Establishing secure connection to LinkedIn... <br>> Profile: <a href="https://www.linkedin.com/in/shishir-dwi" target="_blank" class="text-sky-400 hover:underline">linkedin.com/in/shishir-dwi</a></div>`;
        setTimeout(() => window.open("https://www.linkedin.com/in/shishir-dwi", "_blank"), 800);
        break;
      case "github":
        outputHTML = `${prompt} <span class="font-bold text-white">./fetch_github.sh</span></div>
                      <div class="text-slate-300 ml-4 py-2">> Pulling repository data... <br>> GitHub: <a href="https://github.com/shishir-dwi" target="_blank" class="text-sky-400 hover:underline">github.com/shishir-dwi</a></div>`;
        setTimeout(() => window.open("https://github.com/shishir-dwi", "_blank"), 800);
        break;
      case "clear":
        setTerminalLines([
          '<div class="mb-4 text-emerald-400"># Interactive Communication Protocol Initiated.</div>',
          '<div class="mb-4 text-slate-400">Select a command to execute or simulate a handshake:</div>'
        ]);
        return;
      default:
        return;
    }

    setTerminalLines(prev => [...prev, outputHTML]);
  };

  return (
    <>
      <section id="contact" className="mb-16 scroll-mt-12">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 mb-8">
          <span className="text-xl font-bold font-mono text-sky-600">09.</span>
          <h2 className="text-xl font-bold text-slate-900">Initiate Handshake</h2>
        </div>

        <div className="terminal-window bg-slate-900 border border-slate-700">
          <div className="terminal-header border-b border-slate-700">
            <div className="terminal-dot bg-slate-500" />
            <div className="terminal-dot bg-slate-500" />
            <div className="terminal-dot bg-slate-500" />
            <div className="text-[10px] text-slate-400 font-mono ml-2">guest@shishir-network:~</div>
          </div>
          
          <div className="p-6 font-mono text-sm">
            <div className="flex flex-wrap gap-3 mb-8">
              {[
                { id: 'email', label: './get_email.sh' },
                { id: 'linkedin', label: './open_linkedin.sh' },
                { id: 'github', label: './fetch_github.sh' },
                { id: 'clear', label: 'clear', variant: 'slate' }
              ].map((cmd) => (
                <button
                  key={cmd.id}
                  onClick={() => runCommand(cmd.id)}
                  className={`bg-slate-800 hover:bg-slate-700 ${cmd.variant === 'slate' ? 'text-slate-400' : 'text-sky-400'} px-4 py-2 rounded transition border border-slate-700 text-xs`}
                >
                  {cmd.label}
                </button>
              ))}
            </div>

            <Terminal 
              initialLines={terminalLines} 
              interactive 
              className="bg-transparent shadow-none border-none !p-0"
              title="" // Title is already in the outer wrapper
            />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-white border border-slate-200 rounded-lg shadow-sm">
            <h3 className="font-bold text-slate-900 mb-2">Office Hours</h3>
            <p className="text-sm text-slate-600 font-serif">
              Available for technical consultations, research collaborations, and system design reviews. Typically active during GMT+5:30.
            </p>
          </div>
          <div className="p-6 bg-white border border-slate-200 rounded-lg shadow-sm">
            <h3 className="font-bold text-slate-900 mb-2">Secure Channel</h3>
            <p className="text-sm text-slate-600 font-serif">
              PGP Key: <code className="bg-slate-100 px-1 rounded">0xDEADC0DE...</code><br />
              Encrypted communications preferred for sensitive architectural discussions.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 pt-8 pb-4 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-500 font-mono">
        <div>SYSTEM TERMINATED SUCCESSFULLY. STATUS: 0</div>
        <div className="mt-2 md:mt-0">© 2026 Shishir Dwivedi. AI & ML Engineer.</div>
      </footer>
    </>
  );
}
