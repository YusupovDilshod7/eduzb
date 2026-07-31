import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare,
  Send,
  Bot,
  User,
  Sparkles,
  Loader2,
  HelpCircle,
  Zap,
} from 'lucide-react';
import { Language, ChatMessage, UserProfile } from '../types';
import { translations } from '../data/translations';
import { sendChatMessageClient } from '../services/aiChatClient';

interface AIChatSectionProps {
  lang: Language;
  userProfile: UserProfile;
}

const getGreetingMessage = (language: Language, profile: UserProfile) => {
  const cW = profile?.currentWeightKg || 0;
  const tW = profile?.targetWeightKg || 0;
  const hasWeights = cW > 0 && tW > 0;

  if (language === 'en') {
    return hasWeights
      ? `Hello! I am EDA AI Nutrition Assistant. Ask me anything about your ${cW}kg -> ${tW}kg weight goal, calories, food grams or healthy recipes!`
      : `Hello! I am EDA AI Nutrition Assistant. Ask me anything about your nutrition, calories, food grams or healthy recipes!`;
  }
  if (language === 'ru') {
    return hasWeights
      ? `Здравствуйте! Я EDA AI Нутрициолог. Отвечу на любые вопросы по вашей цели снижения веса с ${cW} кг до ${tW} кг, калориям и правильному рациону!`
      : `Здравствуйте! Я EDA AI Нутрициолог. Отвечу на любые вопросы по вашему питанию, калориям и правильному рациону!`;
  }
  return hasWeights
    ? `Assalomu alaykum! Men EDA AI Ovqatlanish Maslahatchisiman. Sizning ${cW} kg dan ${tW} kg ga tushish rejangiz, kaloriyalar va to'g'ri taom grammlari bo'yicha savollaringizga mamnuniyat bilan javob beraman!`
    : `Assalomu alaykum! Men EDA AI Ovqatlanish Maslahatchisiman. Vazningizni me'yorda ushlash, kaloriyalar va to'g'ri taom grammlari bo'yicha savollaringizga mamnuniyat bilan javob beraman!`;
};

const getPrompts = (language: Language, profile: UserProfile) => {
  const cW = profile?.currentWeightKg || 0;
  const tW = profile?.targetWeightKg || 0;
  const hasWeights = cW > 0 && tW > 0;

  if (language === 'en') {
    return [
      hasWeights
        ? `How many calories & water do I need to reach from ${cW}kg to ${tW}kg?`
        : `How many calories & water do I need daily for healthy weight management?`,
      `What are 3 best low-calorie, high-protein breakfast meals?`,
      `Is eating 150g grilled chicken breast and salad ideal for dinner?`,
      `What healthy snack should I eat for night sweet cravings?`,
    ];
  }
  if (language === 'ru') {
    return [
      hasWeights
        ? `Сколько калорий и воды нужно в день, чтобы похудеть с ${cW} кг до ${tW} кг?`
        : `Сколько калорий и воды нужно в день для поддержания хорошей формы?`,
      `Назови 3 лучших низкокалорийных сытных завтрака?`,
      `Правильно ли съесть на обед 150г куриного филе и салат?`,
      `Что съесть вечером при сильном желании съесть сладкое?`,
    ];
  }
  return [
    hasWeights
      ? `${cW} kg dan ${tW} kg ga tushish uchun kunlik necha kaloriya va suv kerak?`
      : `Sog'lom va me'yordagi vaznni saqlash uchun kunlik necha kaloriya va suv kerak?`,
    `Nonushtaga eng yaxshi 3 ta kam kaloriyali va to'q tutadigan taom?`,
    `Tushlikka 150g tovuq ko'kragi va salat yeyish to'g'rimi?`,
    `Kechki payt shirinlik xohishi kelganda nima yeyish kerak?`,
  ];
};

export const AIChatSection: React.FC<AIChatSectionProps> = ({ lang, userProfile }) => {
  const t = translations[lang];

  const hasWeightGoal = (userProfile?.currentWeightKg || 0) > 0 && (userProfile?.targetWeightKg || 0) > 0;
  const prompts = getPrompts(lang, userProfile);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      role: 'assistant',
      content: getGreetingMessage(lang, userProfile),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'm-1') {
        return [
          {
            id: 'm-1',
            role: 'assistant',
            content: getGreetingMessage(lang, userProfile),
            timestamp: prev[0].timestamp,
          },
        ];
      }
      return prev;
    });
  }, [userProfile.currentWeightKg, userProfile.targetWeightKg, lang]);

  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages.length, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsLoading(true);

    try {
      const allMsgs = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));
      const replyText = await sendChatMessageClient(allMsgs, lang, userProfile);

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Chat error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="chat" className="py-12 md:py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold mb-3">
            <Bot className="w-3.5 h-3.5" />
            <span>24/7 Smart AI Companion</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            <span className="shimmer-text drop-shadow-sm">{t.chatTitle}</span>
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            {t.chatSubtitle}
          </p>
        </div>

        {/* Chat Box Shell */}
        <div className="rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden flex flex-col h-[560px]">
          {/* Top Chat Header */}
          <div className="p-4 sm:px-6 bg-zinc-50 dark:bg-zinc-800/80 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-zinc-950 font-black shadow-md shadow-emerald-500/20">
                <Bot className="w-5 h-5 text-zinc-950" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                  <span>EDA AI Assistant</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </h4>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Online • Gemini 3.6 Flash Engine
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-medium border border-emerald-500/20">
              <Zap className="w-3.5 h-3.5" />
              <span>
                {hasWeightGoal
                  ? `Target: ${userProfile.currentWeightKg}kg ➔ ${userProfile.targetWeightKg}kg`
                  : lang === 'en'
                  ? 'Healthy Nutrition'
                  : lang === 'ru'
                  ? 'Здоровый Рацион'
                  : "To'g'ri Ovqatlanish Rejimi"}
              </span>
            </div>
          </div>

          {/* Messages Area */}
          <div ref={chatContainerRef} className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-zinc-50/50 dark:bg-zinc-950/40">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex items-start gap-3 ${
                  msg.role === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                    msg.role === 'user'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'bg-emerald-500 text-zinc-950'
                  }`}
                >
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`max-w-[82%] sm:max-w-[75%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-emerald-500 text-zinc-950 font-medium rounded-tr-none shadow-sm'
                      : 'bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200/80 dark:border-zinc-700/80 rounded-tl-none shadow-sm'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                  <span
                    className={`block text-[10px] mt-1.5 text-right ${
                      msg.role === 'user'
                        ? 'text-zinc-900/60'
                        : 'text-zinc-400 dark:text-zinc-500'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </motion.div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 text-zinc-400 text-xs p-2">
                <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
                <span>AI javob tayyorlamoqda...</span>
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-4 py-2 bg-white dark:bg-zinc-900 border-t border-zinc-100 dark:border-zinc-800 overflow-x-auto flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 shrink-0 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-500" />
              <span>Tezkor:</span>
            </span>
            {prompts.map((pText, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(pText)}
                className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 text-[11px] font-medium text-zinc-600 dark:text-zinc-300 transition-all whitespace-nowrap shrink-0 border border-zinc-200 dark:border-zinc-700/60"
              >
                {pText}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 sm:p-4 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t.chatInputPlaceholder}
              className="flex-1 px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 border border-zinc-200 dark:border-zinc-700"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-zinc-950 font-bold text-xs sm:text-sm shadow-lg shadow-emerald-500/20 flex items-center gap-1.5 transition-all"
            >
              <span>{t.sendBtn}</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
