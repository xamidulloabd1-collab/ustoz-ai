'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Bot, Send, UserRound } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { getTutorAnswer } from '@/lib/knowledge-base';
import type { Locale } from '@/i18n';

type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
};

function isChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== 'object') return false;
  const message = value as Record<string, unknown>;
  return (
    typeof message.id === 'string' &&
    (message.role === 'user' || message.role === 'assistant') &&
    typeof message.text === 'string'
  );
}

export default function AiTutorPage() {
  const t = useTranslations('tutor');
  const locale = useLocale() as Locale;
  const storageKey = `ustoz-ai-chat-${locale}`;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [storageError, setStorageError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.every(isChatMessage)) {
          setMessages(parsed);
        } else {
          setStorageError(true);
        }
      }
    } catch (error) {
      console.error('Unable to restore the saved tutor conversation.', error);
      setStorageError(true);
    } finally {
      setIsLoaded(true);
    }
  }, [storageKey]);

  function persistMessages(nextMessages: ChatMessage[]) {
    setMessages(nextMessages);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextMessages));
      setStorageError(false);
    } catch (error) {
      console.error('Unable to persist the tutor conversation.', error);
      setStorageError(true);
    }
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;

    const now = Date.now();
    const nextMessages: ChatMessage[] = [
      ...messages,
      { id: `user-${now}`, role: 'user', text },
      {
        id: `assistant-${now}`,
        role: 'assistant',
        text: getTutorAnswer(text, locale),
      },
    ];
    persistMessages(nextMessages);
    setInput('');
  }

  function clearConversation() {
    setMessages([]);
    try {
      window.localStorage.removeItem(storageKey);
      setStorageError(false);
    } catch (error) {
      console.error('Unable to clear the saved tutor conversation.', error);
      setStorageError(true);
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight">{t('title')}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          {t('subtitle')}
        </p>
      </div>

      <Card className="overflow-hidden">
        <div
          className="min-h-80 space-y-4 p-5 sm:min-h-96 sm:p-6"
          aria-live="polite"
          aria-busy={!isLoaded}
        >
          {!messages.length && isLoaded && (
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Bot size={19} aria-hidden="true" />
              </span>
              <p className="max-w-[85%] rounded-2xl rounded-tl-sm bg-slate-100 p-4 leading-7 dark:bg-slate-800">
                {t('welcome')}
              </p>
            </div>
          )}
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-3 ${
                message.role === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  message.role === 'assistant'
                    ? 'bg-primary/10 text-primary'
                    : 'bg-emerald-500/10 text-emerald-600'
                }`}
              >
                {message.role === 'assistant' ? (
                  <Bot size={19} aria-hidden="true" />
                ) : (
                  <UserRound size={19} aria-hidden="true" />
                )}
              </span>
              <p
                className={`max-w-[85%] rounded-2xl p-4 leading-7 ${
                  message.role === 'assistant'
                    ? 'rounded-tl-sm bg-slate-100 dark:bg-slate-800'
                    : 'rounded-tr-sm bg-primary text-white'
                }`}
              >
                {message.text}
              </p>
            </div>
          ))}
        </div>

        <form
          onSubmit={sendMessage}
          className="flex gap-2 border-t border-slate-200 p-4 dark:border-slate-800"
        >
          <label htmlFor="tutor-question" className="sr-only">
            {t('placeholder')}
          </label>
          <input
            id="tutor-question"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={t('placeholder')}
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-background px-4 py-3 outline-none transition focus:border-primary dark:border-slate-700"
            maxLength={500}
          />
          <Button type="submit" disabled={!input.trim()} aria-label={t('send')}>
            <Send size={17} aria-hidden="true" />
            <span className="hidden sm:inline">{t('send')}</span>
          </Button>
        </form>
      </Card>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600 dark:text-slate-300">
        <p>{t('localNotice')}</p>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={clearConversation}
            className="font-semibold text-primary hover:underline"
          >
            {t('clear')}
          </button>
        )}
      </div>
      {storageError && (
        <p className="mt-3 text-sm text-red-600" role="alert">
          {t('storageError')}
        </p>
      )}
    </main>
  );
}