import { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  Bot,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getFallbackAnswer } from '../../data/faqFallback';
import type { ChatFallbackResponse, ChatMessage } from '../../types/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

const MAX_INPUT_CHARS = 500;

function isPrimaryPersian(text: string): boolean {
  const persianMatches = text.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g) ?? [];
  const latinMatches = text.match(/[A-Za-z]/g) ?? [];
  if (persianMatches.length === 0) return false;
  return persianMatches.length >= latinMatches.length;
}

function renderInlineFormatting(line: string) {
  const tokens = line.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|<br\s*\/?>)/gi);
  return tokens.map((token, idx) => {
    if (/^<br\s*\/?>$/i.test(token)) {
      return <br key={idx} />;
    }
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-card-foreground">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return (
        <em key={idx} className="italic text-foreground">
          {token.slice(1, -1)}
        </em>
      );
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code
          key={idx}
          className="border border-border bg-muted px-1.5 py-0.5 font-mono-tech text-[12px] text-primary"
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
            <div key={idx} className="my-2 max-w-full overflow-x-auto border border-input/80 bg-popover">
              <table className="w-full min-w-[420px] border-collapse text-[13px]">
                <thead className="bg-muted text-card-foreground">
                  <tr>
                    {block.headers.map((h, hIdx) => (
                      <th
                        key={hIdx}
                        scope="col"
                        className="border-b border-border px-3.5 py-2.5 font-semibold"
                      >
                        {renderInlineFormatting(h)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3.5 py-2.5 align-top text-foreground">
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
            <h4 key={idx} className="pt-1 text-sm font-semibold text-card-foreground">
              {renderInlineFormatting(headingMatch[1])}
            </h4>
          );
        }

        if (trimmed.startsWith('>')) {
          return (
            <blockquote
              key={idx}
              className="border-s-2 border-primary ps-3 text-xs leading-relaxed text-foreground"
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
                className="mt-2 h-1.5 w-1.5 shrink-0 bg-primary"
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

export function AskAmirAI() {
  const { isFa, profile, ui } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      content: ui.chat.welcomeMessage,
    },
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const inputId = useId();
  const hintId = useId();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0]?.id === 'welcome') {
        return [{ id: 'welcome', role: 'assistant', content: ui.chat.welcomeMessage }];
      }
      return prev;
    });
  }, [ui.chat.welcomeMessage]);

  const scrollToBottom = () => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  };

  const resetChat = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: ui.chat.welcomeMessage,
      },
    ]);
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
            if (payload === '[DONE]') {
              continue;
            }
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
          setStatusNotice(ui.chat.fallbackEmptyNotice);
        }
        return;
      }

      const data = (await response.json()) as Partial<ChatFallbackResponse> & {
        error?: string;
      };

      if (!response.ok && !data.reply) {
        throw new Error(data.error || ui.chat.genericError);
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
        setStatusNotice(ui.chat.fallbackUnavailableNotice);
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
      setStatusNotice(ui.chat.fallbackUnreachableNotice);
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
      className="border-b border-border py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="gsap-reveal min-w-0 lg:col-span-4">
            <SectionHeader
              index={ui.chat.index}
              eyebrow={ui.chat.eyebrow}
              title={ui.chat.title}
              subtitle={ui.chat.subtitle}
            />

            <div className="border-t border-border pt-5">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {ui.chat.suggestedHeading}
              </p>
              <div className="mt-3 flex flex-col gap-2">
                {profile.suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={isStreaming}
                    onClick={() => void sendQuestion(question)}
                    className="group flex min-h-[42px] items-center justify-between gap-3 border border-border bg-popover px-4 py-2.5 text-start text-sm font-medium text-card-foreground transition-colors hover:border-primary hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span>{question}</span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-mono-tech text-[11px] font-semibold text-muted-foreground transition-colors group-hover:text-primary"
                    >
                      {ui.chat.askChip}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="gsap-reveal min-w-0 lg:col-span-8">
            <div className="min-w-0 border border-input bg-popover shadow-[0_1px_3px_rgba(20,20,19,0.06)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-sidebar px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center border border-primary/50 bg-primary/10 text-primary">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-bold text-card-foreground">
                      {ui.chat.headerTitle}
                    </p>
                    <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
                      {ui.chat.headerSubtitle}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={resetChat}
                  className="inline-flex min-h-[36px] items-center gap-1.5 border border-input bg-popover px-3.5 py-1.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-card-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ui.chat.reset}</span>
                </button>
              </div>

              <div
                ref={scrollContainerRef}
                aria-live="polite"
                aria-label={ui.chat.liveRegionAria}
                className="h-[380px] space-y-4 overflow-y-auto px-5 py-6 sm:h-[430px] sm:px-6"
              >
                {messages.map((message) => {
                  const isUser = message.role === 'user';
                  const isPersian = isPrimaryPersian(message.content);
                  const isWaitingFirstToken =
                    !isUser && isStreaming && !message.content;
                  const useRtlBubble = isWaitingFirstToken ? isFa : isPersian;

                  return (
                    <div
                      key={message.id}
                      className={`flex items-start gap-2.5 sm:gap-3 ${
                        isUser ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {!isUser ? (
                        <div className="mt-0.5 hidden h-8 w-8 shrink-0 items-center justify-center border border-primary/40 bg-primary/10 text-primary sm:flex">
                          <Bot className="h-4 w-4" aria-hidden="true" />
                        </div>
                      ) : null}

                      <div
                        dir={useRtlBubble ? 'rtl' : 'ltr'}
                        lang={useRtlBubble ? 'fa' : 'en'}
                        className={`min-w-0 max-w-full overflow-hidden px-4 py-3 text-[15px] leading-relaxed sm:max-w-[84%] ${
                          useRtlBubble ? 'font-persian text-right' : 'text-left'
                        } ${
                          isUser
                            ? 'bg-primary text-primary-foreground whitespace-pre-wrap'
                            : 'border border-border bg-sidebar text-card-foreground'
                        }`}
                      >
                        {isWaitingFirstToken ? (
                          <span className="inline-flex items-center gap-2 text-muted-foreground">
                            <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
                            <span>{ui.chat.thinking}</span>
                          </span>
                        ) : isUser ? (
                          message.content
                        ) : (
                          <FormattedChatContent content={message.content} />
                        )}
                      </div>

                      {isUser ? (
                        <div className="mt-0.5 hidden h-8 w-8 shrink-0 items-center justify-center border border-border bg-sidebar text-card-foreground sm:flex">
                          <User className="h-4 w-4" aria-hidden="true" />
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {errorBanner || statusNotice ? (
                <div
                  role={errorBanner ? 'alert' : 'status'}
                  className={`mx-5 mb-3 flex items-center gap-2 border px-3.5 py-2 text-xs sm:mx-6 ${
                    errorBanner
                      ? 'border-red-600/35 bg-red-500/10 text-red-700 dark:text-red-300'
                      : 'border-border bg-sidebar text-muted-foreground'
                  }`}
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errorBanner ?? statusNotice}</span>
                </div>
              ) : null}

              <form
                onSubmit={handleSubmit}
                className="border-t border-border bg-sidebar p-5 sm:px-6"
              >
                <label
                  htmlFor={inputId}
                  className="block font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-card-foreground sm:text-[13px]"
                >
                  {ui.chat.inputLabel}
                </label>
                <p id={hintId} className="mt-1 mb-3 text-[13px] text-muted-foreground">
                  {ui.chat.inputHint}
                </p>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                  <textarea
                    id={inputId}
                    rows={2}
                    maxLength={MAX_INPUT_CHARS}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    aria-describedby={hintId}
                    dir={input.trim() ? (isPrimaryPersian(input) ? 'rtl' : 'ltr') : isFa ? 'rtl' : 'ltr'}
                    placeholder={ui.chat.inputPlaceholder}
                    className="w-full resize-none border border-input bg-popover px-3.5 py-2.5 text-[15px] text-card-foreground placeholder:text-muted-foreground focus:border-primary"
                  />

                  <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                    <span className="font-mono-tech text-xs font-medium text-muted-foreground">
                      <span dir="ltr" className="ltr-tech">{remaining}</span> {ui.chat.charsLeft}
                    </span>
                    <button
                      type="submit"
                      disabled={isStreaming || !input.trim()}
                      className="inline-flex min-h-[44px] min-w-[116px] items-center justify-center gap-2 bg-primary px-4 py-2 font-mono-tech text-[13px] font-semibold uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isStreaming ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          <span>{ui.chat.sending}</span>
                        </>
                      ) : (
                        <>
                          <span>{ui.chat.send}</span>
                          <Send className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
