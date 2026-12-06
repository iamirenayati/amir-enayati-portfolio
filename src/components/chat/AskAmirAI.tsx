import { useId, useRef, useState } from 'react';
import {
  AlertCircle,
  Bot,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import profile from '../../data/profile.json';
import { detectPersian, getFallbackAnswer } from '../../data/faqFallback';
import type { ChatFallbackResponse, ChatMessage } from '../../types/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const MAX_INPUT_CHARS = 500;

function isPrimaryPersian(text: string): boolean {
  const persianMatches = text.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g) ?? [];
  const latinMatches = text.match(/[A-Za-z]/g) ?? [];
  if (persianMatches.length === 0) return false;
  return persianMatches.length >= latinMatches.length;
}

function renderInlineFormatting(line: string) {
  const tokens = line.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return (
        <em key={idx} className="italic text-zinc-200">
          {token.slice(1, -1)}
        </em>
      );
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono-tech text-[12px] text-violet-200"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

function FormattedChatContent({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  const blocks: Array<
    | { type: 'paragraph'; text: string }
    | { type: 'table'; headers: string[]; rows: string[][] }
  > = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i] ?? '';
    const nextLine = lines[i + 1] ?? '';
    const isTableHeader =
      line.trim().startsWith('|') &&
      nextLine.trim().startsWith('|') &&
      /^\|[\s:|-]+\|?$/.test(nextLine.trim());

    if (isTableHeader) {
      const parseCells = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = parseCells(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && (lines[i] ?? '').trim().startsWith('|')) {
        rows.push(parseCells(lines[i] ?? ''));
        i += 1;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    blocks.push({ type: 'paragraph', text: line });
    i += 1;
  }

  return (
    <div className="space-y-1.5">
      {blocks.map((block, idx) => {
        if (block.type === 'table') {
          return (
            <div key={idx} className="my-2 overflow-x-auto rounded-xl border border-white/[0.08]">
              <table className="w-full border-collapse text-xs">
                <thead className="bg-white/[0.04] text-zinc-200">
                  <tr>
                    {block.headers.map((h, hIdx) => (
                      <th
                        key={hIdx}
                        scope="col"
                        className="border-b border-white/[0.08] px-3 py-2 font-semibold"
                      >
                        {renderInlineFormatting(h)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-2 align-top text-zinc-300">
                          {renderInlineFormatting(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        const trimmed = block.text.trim();
        if (!trimmed) {
          return <div key={idx} className="h-1.5" />;
        }

        const headingMatch = trimmed.match(/^#{1,4}\s+(.+)$/);
        if (headingMatch) {
          return (
            <h4 key={idx} className="pt-1 text-sm font-semibold text-white">
              {renderInlineFormatting(headingMatch[1])}
            </h4>
          );
        }

        if (trimmed.startsWith('>')) {
          return (
            <blockquote
              key={idx}
              className="border-s-2 border-[#8B5CF6]/60 ps-3 text-xs leading-relaxed text-zinc-300"
            >
              {renderInlineFormatting(trimmed.replace(/^>\s*/, ''))}
            </blockquote>
          );
        }

        const bulletMatch = trimmed.match(/^[-•*]\s+(.+)$/);
        if (bulletMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 ps-1 leading-relaxed">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]"
                aria-hidden="true"
              />
              <span>{renderInlineFormatting(bulletMatch[1])}</span>
            </div>
          );
        }

        return (
          <p key={idx} className="leading-relaxed">
            {renderInlineFormatting(block.text)}
          </p>
        );
      })}
    </div>
  );
}

const INITIAL_ASSISTANT_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi — I'm Ask Amir AI. Ask me in English or Persian (فارسی) about Amir Hossein Enayati's applied AI projects, RAG/MCP experience, engineering workflow, or role fit.",
};

export function AskAmirAI() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    INITIAL_ASSISTANT_MESSAGE,
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const inputId = useId();
  const hintId = useId();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const scrollToBottom = () => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  };

  const resetChat = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
    setMessages([INITIAL_ASSISTANT_MESSAGE]);
    setStatusNotice(null);
    setErrorBanner(null);
    setInput('');
  };

  const sendQuestion = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isStreaming) {
      return;
    }

    const clipped = trimmed.slice(0, MAX_INPUT_CHARS);
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: clipped,
    };
    const assistantId = `assistant-${Date.now() + 1}`;
    const placeholderAssistant: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
    };

    const nextHistory = [...messages, userMessage];
    setMessages([...nextHistory, placeholderAssistant]);
    setInput('');
    setErrorBanner(null);
    setStatusNotice(null);
    setIsStreaming(true);

    requestAnimationFrame(scrollToBottom);

    const controller = new AbortController();
    abortRef.current = controller;

    const apiMessages = nextHistory
      .filter((m) => m.id !== 'welcome')
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content }));

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
        signal: controller.signal,
      });

      const contentType = response.headers.get('Content-Type') ?? '';

      if (contentType.includes('text/event-stream') && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let sseBuffer = '';
        let accumulated = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          sseBuffer += decoder.decode(value, { stream: true });
          const lines = sseBuffer.split(/\r?\n/);
          sseBuffer = lines.pop() ?? '';

          for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line.startsWith('data:')) continue;
            const payload = line.slice(5).trim();
            if (payload === '[DONE]') continue;
            try {
              const parsed = JSON.parse(payload) as { delta?: string };
              if (parsed.delta) {
                accumulated += parsed.delta;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId ? { ...m, content: accumulated } : m
                  )
                );
                scrollToBottom();
              }
            } catch {
              // Skip partial JSON frames
            }
          }
        }

        if (!accumulated.trim()) {
          const fallbackText = getFallbackAnswer(clipped);
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? { ...m, content: fallbackText, isFallback: true }
                : m
            )
          );
          setStatusNotice(
            'Answered using the verified profile FAQ fallback.'
          );
        }
        return;
      }

      const data = (await response.json()) as Partial<ChatFallbackResponse> & {
        error?: string;
      };

      if (!response.ok && !data.reply) {
        throw new Error(data.error || 'Unable to process your question.');
      }

      const replyText = data.reply || getFallbackAnswer(clipped);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? { ...m, content: replyText, isFallback: Boolean(data.fallback) }
            : m
        )
      );

      if (data.error) {
        setErrorBanner(data.error);
      } else if (data.fallback) {
        setStatusNotice(
          'Live Groq stream is currently unavailable; answered from the grounded FAQ fallback.'
        );
      }
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      const fallbackText = getFallbackAnswer(clipped);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? { ...m, content: fallbackText, isFallback: true }
            : m
        )
      );
      setStatusNotice(
        'Answered from the grounded profile FAQ fallback because the chat API was unreachable.'
      );
    } finally {
      setIsStreaming(false);
      requestAnimationFrame(scrollToBottom);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void sendQuestion(input);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void sendQuestion(input);
    }
  };

  const remaining = MAX_INPUT_CHARS - input.length;

  return (
    <section
      id="ask-ai"
      className="border-b border-white/[0.06] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="06 · Interactive Recruiter Assistant"
            title="Ask Amir AI"
            subtitle="Get to know Amir, his experience, and his projects."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="surface-card overflow-hidden rounded-2xl border border-white/[0.1]">
            {/* Top bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#101018] px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#8B5CF6]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Ask Amir AI
                  </p>
                  <p className="font-mono-tech text-[11px] text-zinc-400">
                    Grounded in resume · English &amp; فارسی
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={resetChat}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset chat</span>
              </button>
            </div>

            {/* Suggested prompts */}
            <div className="border-b border-white/[0.06] bg-[#0D0D14] px-4 py-3.5 sm:px-6">
              <p className="mb-2.5 font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500">
                Suggested recruiter questions
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={isStreaming}
                    onClick={() => void sendQuestion(question)}
                    className="min-h-[34px] rounded-lg border border-white/[0.08] bg-[#14141F] px-3 py-1.5 text-left text-xs text-zinc-300 transition-colors hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {/* Message transcript */}
            <div
              ref={scrollContainerRef}
              aria-live="polite"
              aria-label="Conversation with Ask Amir AI"
              className="h-[360px] space-y-4 overflow-y-auto px-4 py-5 sm:h-[400px] sm:px-6"
            >
              {messages.map((message) => {
                const isUser = message.role === 'user';
                const isPersian = isPrimaryPersian(message.content);
                const isWaitingFirstToken =
                  !isUser && isStreaming && !message.content;

                return (
                  <div
                    key={message.id}
                    className={`flex items-start gap-3 ${
                      isUser ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {!isUser ? (
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#8B5CF6]">
                        <Bot className="h-4 w-4" aria-hidden="true" />
                      </div>
                    ) : null}

                    <div
                      dir={isPersian ? 'rtl' : 'ltr'}
                      lang={isPersian ? 'fa' : 'en'}
                      className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[80%] ${
                        isPersian ? 'font-persian text-right' : 'text-left'
                      } ${
                        isUser
                          ? 'border border-[#8B5CF6]/40 bg-[#8B5CF6]/20 text-white whitespace-pre-wrap'
                          : 'border border-white/[0.08] bg-[#14141E] text-zinc-200'
                      }`}
                    >
                      {isWaitingFirstToken ? (
                        <span className="inline-flex items-center gap-2 text-zinc-400">
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#8B5CF6]" />
                          <span>Thinking...</span>
                        </span>
                      ) : isUser ? (
                        message.content
                      ) : (
                        <FormattedChatContent content={message.content} />
                      )}
                    </div>

                    {isUser ? (
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300">
                        <User className="h-4 w-4" aria-hidden="true" />
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            {/* Status / error banner */}
            {errorBanner || statusNotice ? (
              <div
                role={errorBanner ? 'alert' : 'status'}
                className={`mx-4 mb-3 flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:mx-6 ${
                  errorBanner
                    ? 'border-red-500/30 bg-red-500/10 text-red-200'
                    : 'border-white/[0.08] bg-white/[0.03] text-zinc-400'
                }`}
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errorBanner ?? statusNotice}</span>
              </div>
            ) : null}

            {/* Input form */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-white/[0.07] bg-[#101018] p-4 sm:px-6"
            >
              <label
                htmlFor={inputId}
                className="mb-1.5 block text-xs font-medium text-zinc-300"
              >
                Ask a question (English or فارسی)
              </label>
              <p id={hintId} className="mb-2.5 text-[11px] text-zinc-500">
                Press Enter to send, Shift+Enter for a new line. Grounded strictly in Amir&apos;s verified resume.
              </p>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end">
                <textarea
                  id={inputId}
                  rows={2}
                  maxLength={MAX_INPUT_CHARS}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  aria-describedby={hintId}
                  dir={detectPersian(input) ? 'rtl' : 'ltr'}
                  placeholder="e.g. How does Amir use RAG and MCP in his projects? / درباره پروژه‌های امیر بپرسید..."
                  className="w-full resize-none rounded-xl border border-white/[0.1] bg-[#0B0B10] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#8B5CF6]"
                />

                <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <span className="font-mono-tech text-[11px] text-zinc-500">
                    {remaining} left
                  </span>
                  <button
                    type="submit"
                    disabled={isStreaming || !input.trim()}
                    className="inline-flex min-h-[42px] min-w-[104px] items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isStreaming ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending</span>
                      </>
                    ) : (
                      <>
                        <span>Send</span>
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
