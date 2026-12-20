import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Bot,
  Info,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { Reveal } from '../components/Reveal';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  askAiConfig,
  buildPortfolioSystemPrompt,
  certifications,
  education,
  experienceGroups,
  profile,
  projects,
  skillGroups,
} from '../data';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  source?: 'gemini' | 'fallback' | 'error';
}

const GEMINI_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

function getLocalAnswer(question: string): string {
  const q = question.toLowerCase();

  if (q.includes('project') || q.includes('authentiscan') || q.includes('procureflow') || q.includes('molecular') || q.includes('moleq')) {
    return [
      `Raja has built ${projects.length} featured projects:`,
      ...projects.map((p) => `• ${p.shortTitle} (${p.year}): ${p.summary}`),
    ].join('\n');
  }

  if (q.includes('intern') || q.includes('experience') || q.includes('ambassador') || q.includes('google') || q.includes('iit') || q.includes('qaic') || q.includes('infosys') || q.includes('eduqra')) {
    const lines: string[] = ['Here is a summary of Raja’s experience:'];
    for (const group of experienceGroups) {
      lines.push(`\n${group.title}:`);
      for (const item of group.items) {
        lines.push(`• ${item.role} — ${item.organization} (${item.period})`);
      }
    }
    return lines.join('\n');
  }

  if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('language') || q.includes('ai') || q.includes('quantum')) {
    return [
      'Raja’s technical skills are grouped as:',
      ...skillGroups.map((g) => `• ${g.category}: ${g.skills.join(', ')}`),
    ].join('\n');
  }

  if (q.includes('education') || q.includes('college') || q.includes('university') || q.includes('scholarship') || q.includes('gpa') || q.includes('school')) {
    return [
      'Education background:',
      ...education.map((e) => {
        const extra = [e.highlight, e.score].filter(Boolean).join(', ');
        return `• ${e.degree} — ${e.institution} (${e.period})${extra ? ` | ${extra}` : ''}`;
      }),
    ].join('\n');
  }

  if (q.includes('certif') || q.includes('salesforce') || q.includes('agentforce')) {
    return [
      `Raja holds ${certifications.length} certifications:`,
      ...certifications.map((c) => `• ${c.title} — ${c.issuer} (${c.date})`),
    ].join('\n');
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('linkedin') || q.includes('github') || q.includes('location')) {
    return `You can reach ${profile.displayName} in ${profile.location} at ${profile.email} or ${profile.phone}. GitHub: ${profile.githubUrl} | LinkedIn: ${profile.linkedinUrl}`;
  }

  return `I'm currently running in local preview mode because VITE_GEMINI_API_KEY is not configured. Try asking about Raja's projects, skills, education, internships, ambassador roles, certifications, or contact details!`;
}

function createInitialMessages(): ChatMessage[] {
  return [
    {
      id: 'welcome',
      role: 'assistant',
      content: askAiConfig.greeting,
    },
  ];
}

export default function AskAI() {
  useDocumentMeta({
    title: 'Ask My AI',
    description:
      'Chat with an AI assistant powered by Gemini and grounded exclusively in Golla Raja Venkata Satya Sai Nadh’s portfolio data.',
  });

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim() ?? '';
  const hasApiKey = apiKey.length > 0 && apiKey !== 'your_gemini_api_key_here';

  const [messages, setMessages] = useState<ChatMessage[]>(createInitialMessages);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    if (!hasApiKey) {
      window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: getLocalAnswer(trimmed),
            source: 'fallback',
          },
        ]);
        setLoading(false);
      }, 420);
      return;
    }

    try {
      const contents = nextHistory
        .filter((msg) => msg.id !== 'welcome')
        .map((msg) => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }],
        }));

      const response = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: buildPortfolioSystemPrompt() }],
          },
          contents,
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 600,
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Gemini API returned ${response.status}: ${errorText.slice(0, 140)}`);
      }

      const data = (await response.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };

      const reply =
        data.candidates?.[0]?.content?.parts
          ?.map((part) => part.text ?? '')
          .join('')
          .trim() ||
        "I couldn't generate a response for that question. Please try rephrasing it.";

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: reply,
          source: 'gemini',
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          content:
            'Sorry, I had trouble reaching the Gemini API right now. Please check your VITE_GEMINI_API_KEY and network connection, or try again in a moment.',
          source: 'error',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages(createInitialMessages());
    setInput('');
  };

  return (
    <PageTransition>
      <section className="py-4 sm:py-8">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Gemini Powered
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
                Ask My AI
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                Ask anything about my projects, skills, education, internships, ambassador roles, or
                certifications. Responses are strictly grounded in <code className="text-cyan-300">src/data.ts</code>.
              </p>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Chat</span>
            </button>
          </div>
        </Reveal>

        {/* Friendly missing-API-key notice */}
        {!hasApiKey && (
          <Reveal delay={0.05} className="mt-6">
            <div
              role="status"
              className="flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-100 sm:text-sm"
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
              <div>
                <p className="font-semibold text-amber-200">
                  Gemini API key not detected (showing local portfolio preview)
                </p>
                <p className="mt-1 text-amber-100/85">
                  To enable live Gemini responses, copy <code className="rounded bg-amber-950/60 px-1.5 py-0.5">.env.example</code> to{' '}
                  <code className="rounded bg-amber-950/60 px-1.5 py-0.5">.env</code>, add your{' '}
                  <code className="rounded bg-amber-950/60 px-1.5 py-0.5">VITE_GEMINI_API_KEY</code>, and restart the dev server.
                  Until then, I&apos;ll answer common questions directly from <code className="rounded bg-amber-950/60 px-1.5 py-0.5">src/data.ts</code>.
                </p>
              </div>
            </div>
          </Reveal>
        )}

        {/* Chat container */}
        <Reveal delay={0.08} className="mt-6">
          <div className="glass-card flex h-[540px] flex-col overflow-hidden rounded-2xl sm:h-[580px]">
            {/* Message list */}
            <div
              role="log"
              aria-live="polite"
              aria-label="Conversation with portfolio assistant"
              className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6"
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
                  >
                    <div
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                        isUser
                          ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                          : 'border-slate-700/80 bg-slate-900/80 text-cyan-300'
                      }`}
                    >
                      {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>

                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:text-[15px] ${
                        isUser
                          ? 'border border-cyan-400/35 bg-cyan-400/15 text-slate-50'
                          : msg.source === 'error'
                            ? 'border border-rose-400/35 bg-rose-500/10 text-rose-100'
                            : 'border border-slate-700/70 bg-slate-900/75 text-slate-200'
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.content}</p>
                      {msg.source === 'fallback' && (
                        <span className="mt-2 inline-block text-[11px] font-medium text-amber-300/90">
                          Local data preview
                        </span>
                      )}
                      {msg.source === 'gemini' && (
                        <span className="mt-2 inline-block text-[11px] font-medium text-cyan-300/80">
                          Answered via Gemini API
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {loading && (
                <div className="flex items-start gap-3">
                  <div
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-cyan-300"
                  >
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-700/70 bg-slate-900/75 px-4 py-3 text-sm text-slate-300">
                    <Loader2 className="h-4 w-4 animate-spin text-cyan-400" aria-hidden="true" />
                    <span>Thinking…</span>
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Suggested prompts */}
            <div className="flex gap-2 overflow-x-auto border-t border-slate-800/70 bg-[#07090f]/45 px-4 py-2.5 sm:px-6">
              {askAiConfig.suggestedQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  disabled={loading}
                  onClick={() => void sendMessage(question)}
                  className="shrink-0 rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200 disabled:opacity-50"
                >
                  {question}
                </button>
              ))}
            </div>

            {/* Input form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2.5 border-t border-slate-800/80 bg-[#07090f]/70 p-3 sm:p-4"
            >
              <label htmlFor="ask-ai-input" className="sr-only">
                Ask a question about Raja&apos;s portfolio
              </label>
              <input
                id="ask-ai-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, education, or experience…"
                disabled={loading}
                className="flex-1 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-cyan-400/70 focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-slate-950 shadow-[0_0_20px_-6px_rgba(34,211,238,0.65)] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </Reveal>

        {/* Production backend proxy note */}
        <Reveal delay={0.12} className="mt-4">
          <div className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-slate-900/45 px-4 py-3 text-xs leading-relaxed text-slate-400">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
            <p>{askAiConfig.productionNote}</p>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}
