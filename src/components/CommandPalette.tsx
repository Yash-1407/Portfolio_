import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, ArrowRight, Copy, Check } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const COMMAND_RESPONSES: Record<string, string[]> = {
  help: [
    'Available commands:',
    '  whoami     — Display developer identity & academic standing',
    '  skills     — List core Full-Stack, AI/ML & DevOps stack',
    '  awards     — Show hackathons, quizzes & leadership highlights',
    '  contact    — Display email, phone, GitHub & LinkedIn',
    '  clear      — Clear terminal output',
  ],
  whoami: [
    `${PROFILE.fullName} (@${PROFILE.handle})`,
    `Role: ${PROFILE.headline}`,
    `Education: B.Tech CSE @ ${PROFILE.college} (8.51 CGPA, 2022–2026)`,
    `Latest Internship: Data Analyst Intern @ Access Million (Mar–Sep 2026, Kothrud Pune)`,
    `Location: ${PROFILE.location}`,
  ],
  skills: [
    'Full-Stack : React.js, Next.js, TypeScript, Node.js, Java, Spring Boot, JSP, PHP',
    'AI & Data  : Python, Multi-Agent AI, LLM Routing, Scikit-learn, Pandas, Azure ML',
    'Cloud/Ops  : Docker, Jenkins, AWS, Microsoft Azure, PostgreSQL, MySQL, CI/CD',
  ],
  awards: [
    '• Project of Honor — MIT Hackathon',
    '• Winner — Umang 2K23 & Quiz 2023',
    '• 1st Prize — Quiz Contest at STP Workshop (Twice)',
    '• Coordinator — 1st International Conference on Silk Fibroin & 10+ Events',
    '• Vice-Captain — Department Football Team (Umang 2K23 Runner-Up)',
  ],
  contact: [
    `Email    : ${PROFILE.email}`,
    `Phone    : ${PROFILE.phone}`,
    `GitHub   : ${PROFILE.githubUrl}`,
    `LinkedIn : ${PROFILE.linkedinUrl}`,
  ],
};

const QUICK_JUMPS = [
  { label: 'Jump to Projects', href: '#projects' },
  { label: 'Jump to Experience', href: '#experience' },
  { label: 'Jump to Certifications', href: '#certifications' },
  { label: 'Jump to Awards', href: '#achievements' },
];

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ cmd: string; output: string[] }[]>([
    {
      cmd: 'welcome',
      output: [
        'Yash-1407 Neural HUD initialized. Type "help" for commands or use quick navigation below.',
      ],
    },
  ]);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    const output = COMMAND_RESPONSES[cmd] ?? [
      `Command not found: "${cmd}". Try "help", "whoami", "skills", "awards", or "contact".`,
    ];
    setHistory((prev) => [...prev, { cmd, output }]);
    setInput('');
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-2xl overflow-hidden rounded-3xl border border-cyan-400/30 shadow-2xl shadow-cyan-950/50"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/70 px-5 py-3.5">
              <div className="flex items-center gap-2.5 font-mono text-xs text-cyan-300">
                <Terminal className="h-4 w-4" />
                <span>YASH_OS // INTERACTIVE_HUD</span>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close Terminal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Output area */}
            <div className="max-h-72 space-y-3 overflow-y-auto bg-slate-950/50 p-5 font-mono text-xs">
              {history.map((entry, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center gap-2 text-violet-300">
                    <span className="text-cyan-400">$</span>
                    <span>{entry.cmd}</span>
                  </div>
                  {entry.output.map((line, i) => (
                    <div key={i} className="pl-4 text-slate-300">
                      {line}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2 border-t border-white/10 bg-slate-900/80 px-5 py-3"
            >
              <span className="font-mono text-sm text-cyan-400">&gt;</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Type a command ("help", "whoami", "skills", "awards")...'
                className="w-full bg-transparent font-mono text-xs text-white placeholder-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-cyan-500/20 px-3 py-1 font-mono text-[11px] text-cyan-300 hover:bg-cyan-500/30"
              >
                Run
              </button>
            </form>

            {/* Quick actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-slate-950/70 px-5 py-3">
              <div className="flex flex-wrap gap-1.5">
                {QUICK_JUMPS.map((jump) => (
                  <a
                    key={jump.href}
                    href={jump.href}
                    onClick={onClose}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300 hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    {jump.label}
                    <ArrowRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300 hover:bg-emerald-500/20"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copied ? 'Copied Email!' : 'Copy Email'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
