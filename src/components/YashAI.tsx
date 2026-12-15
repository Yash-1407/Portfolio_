import { useState, useRef, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles, User, Cpu, Download } from 'lucide-react';
import {
  PROFILE,
  EDUCATION,
  EXPERIENCES,
  PROJECTS,
  CERTIFICATIONS,
  ACHIEVEMENTS,
  type RoleId,
  type RoleProfile,
} from '../data/portfolioData';

interface YashAIProps {
  activeProfile: RoleProfile;
  onSelectRole: (roleId: RoleId) => void;
}

interface Message {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

const SUGGESTED_PROMPTS = [
  'Summarize skills for this role',
  "Summarize Yash's internships",
  'Tell me about AI Avengers & CarbonMeter',
  'Switch to Data Science / DevOps / AI',
];

function detectRoleSwitch(query: string): RoleId | null {
  const q = query.toLowerCase();
  if (!q.includes('switch') && !q.includes('show') && !q.includes('view') && !q.includes('change')) {
    return null;
  }
  if (q.includes('data scien') || q.includes(' ds')) return 'ds';
  if (q.includes('data analy') || q.includes(' da')) return 'da';
  if (q.includes('devops') || q.includes('cloud')) return 'devops';
  if (q.includes('ai') || q.includes('llm')) return 'ai';
  if (q.includes('java')) return 'java';
  if (q.includes('python')) return 'python';
  if (q.includes('sde') || q.includes('full stack') || q.includes('software')) return 'sde';
  return null;
}

function generateAIResponse(query: string, activeProfile: RoleProfile): string {
  const q = query.toLowerCase();

  if (q.includes('intern') || q.includes('experience') || q.includes('work') || q.includes('access') || q.includes('million') || q.includes('mavix') || q.includes('kiran') || q.includes('edunet') || q.includes('mssquare')) {
    const ordered = [...EXPERIENCES].sort((a, b) => {
      const ia = activeProfile.experienceOrder.indexOf(a.id);
      const ib = activeProfile.experienceOrder.indexOf(b.id);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
    const expSummary = ordered
      .map((e) => `• ${e.role} at ${e.company} (${e.period}): ${(e.roleBullets?.[activeProfile.id] ?? e.bullets)[0]}`)
      .join('\n');
    return `Experience ordered for the ${activeProfile.title} track:\n\n${expSummary}`;
  }

  if (q.includes('project') || q.includes('carbon') || q.includes('avenger') || q.includes('fraud') || q.includes('dashboard') || q.includes('sales') || q.includes('github')) {
    const ordered = [...PROJECTS].sort((a, b) => {
      const ia = activeProfile.projectOrder.indexOf(a.id);
      const ib = activeProfile.projectOrder.indexOf(b.id);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
    const topProjects = ordered
      .slice(0, 4)
      .map((p) => `• ${p.title} (${p.category}): ${p.description}`)
      .join('\n');
    return `Top projects aligned to ${activeProfile.shortName}:\n\n${topProjects}`;
  }

  if (q.includes('cert') || q.includes('azure') || q.includes('ibm') || q.includes('google') || q.includes('devtown')) {
    const ordered = [...CERTIFICATIONS].sort((a, b) => {
      const ia = activeProfile.certOrder.indexOf(a.id);
      const ib = activeProfile.certOrder.indexOf(b.id);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
    return `Certifications prioritized for ${activeProfile.shortName}:\n\n${ordered.map((c) => `• ${c.title} — ${c.issuer}`).join('\n')}`;
  }

  if (q.includes('award') || q.includes('achiev') || q.includes('hackathon') || q.includes('umang') || q.includes('paper') || q.includes('irjmets') || q.includes('conference')) {
    const highlights = ACHIEVEMENTS.flatMap((g) => g.items.slice(0, 2).map((i) => `• ${i.title}: ${i.detail}`)).join('\n');
    return `Highlights from Yash's research, awards & leadership:\n\n${highlights}`;
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('role')) {
    const clusters = activeProfile.skillClusters
      .map((c) => `• ${c.title}: ${c.skills.join(', ')}`)
      .join('\n');
    return `${activeProfile.title} Technical Stack:\n\n${clusters}`;
  }

  if (q.includes('edu') || q.includes('college') || q.includes('cgpa') || q.includes('degree')) {
    const edu = EDUCATION.map((e) => `• ${e.degree} — ${e.institution} (${e.score}, ${e.period})`).join('\n');
    return `Academic Background:\n\n${edu}`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('resume')) {
    return `Ready to connect for ${activeProfile.title}?\n\n• Email: ${PROFILE.email}\n• Phone: ${PROFILE.phone}\n• GitHub: ${PROFILE.githubUrl}\n• LinkedIn: ${PROFILE.linkedinUrl}\n\nUse the Download button below to get Yash's tailored ${activeProfile.shortName} Resume PDF!`;
  }

  return `I'm Athena, Goddess of Wisdom — guiding your view of Yash's ${activeProfile.title} profile.\n\nFocus: ${activeProfile.focusLine}\n\nYou can ask about his internships, projects, certifications, or say "Switch to Data Science / Data Analyst / DevOps / AI / Java / Python"!`;
}

export default function YashAI({ activeProfile, onSelectRole }: YashAIProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Greetings! I'm Athena, Goddess of Wisdom. You're currently viewing Yash's ${activeProfile.title} track. Ask me anything or say "Switch to Data Science / DevOps / Data Analyst"!`,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, open]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const targetRole = detectRoleSwitch(trimmed);
      let reply: string;
      if (targetRole) {
        onSelectRole(targetRole);
        reply = `Multiverse warp complete! Switched portfolio profile and Resume PDF strictly to the ${targetRole.toUpperCase()} track. Ask me anything about this profile!`;
      } else {
        reply = generateAIResponse(trimmed, activeProfile);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: reply,
        },
      ]);
      setIsTyping(false);
    }, 420);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-5 sm:bottom-5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className="celestial-glass mb-3 flex h-[min(72vh,490px)] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sky-200">
                  <Cpu className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 font-display text-sm font-bold text-white">
                    Athena
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  </div>
                  <p className="font-mono text-[10px] text-slate-400">
                    Goddess of Wisdom • {activeProfile.shortName}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <a
                  href={activeProfile.resumePath}
                  download={activeProfile.resumeDownloadName}
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-2 py-1 font-mono text-[10px] text-emerald-200 hover:bg-emerald-500/25"
                  title={`Download ${activeProfile.shortName} Resume`}
                >
                  <Download className="h-3 w-3" />
                  PDF
                </a>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                  aria-label="Close Athena"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${
                    msg.role === 'user' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                      msg.role === 'assistant'
                        ? 'border-cyan-400/30 bg-cyan-500/15 text-cyan-300'
                        : 'border-violet-400/30 bg-violet-500/15 text-violet-300'
                    }`}
                  >
                    {msg.role === 'assistant' ? (
                      <Bot className="h-3.5 w-3.5" />
                    ) : (
                      <User className="h-3.5 w-3.5" />
                    )}
                  </div>
                  <div
                    className={`max-w-[82%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.role === 'assistant'
                        ? 'border border-white/10 bg-slate-900/80 text-slate-200'
                        : 'bg-gradient-to-r from-cyan-600/80 to-violet-600/80 text-white'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-xs text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5 animate-spin" />
                  <span className="font-mono text-[11px]">Athena is synthesizing...</span>
                </div>
              )}
            </div>

            {/* Quick Prompts */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-white/5 bg-slate-950/50 px-3 py-2">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-slate-950/80 px-3 py-2.5"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Athena or switch role..."
                className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white transition-opacity disabled:opacity-40"
                aria-label="Send message"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Celestial Pearl Orb Trigger */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="celestial-glass group relative flex items-center gap-2.5 rounded-full px-4 py-3 text-xs font-semibold text-white transition-all hover:scale-105 hover:border-white/30"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-300 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-300" />
        </span>
        <Sparkles className="h-3.5 w-3.5 text-sky-200" />
        <span className="font-display">Ask Athena</span>
      </button>
    </div>
  );
}
