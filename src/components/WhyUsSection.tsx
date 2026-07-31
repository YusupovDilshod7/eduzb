import React from 'react';
import { motion } from 'motion/react';
import { ScanEye, Zap, Target, Bot, CheckCircle2, Sparkles, ShieldCheck, Cpu, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { whyUsFeatures } from '../data/sampleData';

interface WhyUsSectionProps {
  lang: Language;
}

export const WhyUsSection: React.FC<WhyUsSectionProps> = ({ lang }) => {
  const t = translations[lang];

  const getFeatureBadge = (index: number) => {
    switch (index) {
      case 0:
        return { tag: 'AI Vision 2.5', highlight: '99.8% Acc', color: 'from-emerald-500 to-teal-400' };
      case 1:
        return { tag: '0-Lag Engine', highlight: '60 FPS', color: 'from-teal-400 to-emerald-500' };
      case 2:
        return { tag: 'Smart Matrix', highlight: 'BMR/TDEE', color: 'from-emerald-400 to-green-500' };
      case 3:
        return { tag: 'Gemini 2.5', highlight: '24/7 Live', color: 'from-green-500 to-teal-400' };
      default:
        return { tag: 'Pro Feature', highlight: 'Active', color: 'from-emerald-500 to-teal-400' };
    }
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'ScanEye':
        return <ScanEye className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-amber-500 dark:text-amber-400 animate-pulse" />;
      case 'Target':
        return <Target className="w-6 h-6 text-teal-500 dark:text-teal-400" />;
      case 'MessageSquareBot':
      case 'Bot':
        return <Bot className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />;
      default:
        return <CheckCircle2 className="w-6 h-6 text-emerald-500" />;
    }
  };

  return (
    <section id="why-us" className="py-16 md:py-24 bg-zinc-50 dark:bg-zinc-950 relative overflow-hidden">
      {/* Decorative Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/10 dark:bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-teal-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Animated Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold border border-emerald-500/20 shadow-sm mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
            <span>{lang === 'en' ? 'Platform Advantages • AI Power 3.0' : lang === 'ru' ? 'Преимущества платформы • ИИ Power 3.0' : 'Platforma Afzalliklari • AI Power 3.0'}</span>
          </motion.div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            <span className="shimmer-text drop-shadow-sm">
              {t.whyUsTitle}
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl mx-auto font-medium">
            {t.whyUsSubtitle}
          </p>
        </motion.div>

        {/* Animated Stagger Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
        >
          {whyUsFeatures.map((f, idx) => {
            const title =
              lang === 'en' ? f.titleEn : lang === 'ru' ? f.titleRu : f.titleUz;
            const desc =
              lang === 'en' ? f.descEn : lang === 'ru' ? f.descRu : f.descUz;

            const badge = getFeatureBadge(idx);

            return (
              <motion.div
                key={f.id}
                variants={{
                  hidden: { opacity: 0, y: 35, scale: 0.95 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative overflow-hidden p-6 sm:p-7 rounded-3xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200/90 dark:border-zinc-800/90 backdrop-blur-xl shadow-lg hover:shadow-2xl hover:shadow-emerald-500/15 hover:border-emerald-500/60 dark:hover:border-emerald-500/60 transition-all duration-300 group flex flex-col justify-between h-full"
              >
                {/* Glowing Corner Aura */}
                <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-emerald-500/10 to-teal-500/0 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all pointer-events-none" />

                {/* Shimmer Light effect across card on hover */}
                <motion.div
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: 'easeInOut',
                  }}
                  className="absolute inset-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/10 dark:via-white/5 to-transparent transform -skew-x-12 pointer-events-none"
                />

                <div className="flex flex-col flex-1">
                  {/* Top Header Badge & Tag */}
                  <div className="flex items-center justify-between gap-2 mb-5 h-7">
                    <span className="px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 text-[10px] font-extrabold uppercase tracking-wider border border-zinc-200 dark:border-zinc-700/80">
                      {badge.tag}
                    </span>

                    <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      <Cpu className="w-3 h-3" />
                      <span>{badge.highlight}</span>
                    </span>
                  </div>

                  {/* Icon Container with Spring Hover */}
                  <div className="mb-5">
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: [0, -8, 8, 0] }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                      className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-emerald-500/5 dark:from-emerald-500/20 dark:to-teal-500/10 border border-emerald-500/20 flex items-center justify-center shadow-sm group-hover:bg-emerald-500 group-hover:text-zinc-950 transition-colors"
                    >
                      {getIcon(f.icon)}
                    </motion.div>
                  </div>

                  {/* Title (Aligned Height) */}
                  <div className="min-h-[56px] sm:min-h-[60px] flex items-start mb-3">
                    <h3 className="font-extrabold text-lg sm:text-xl text-zinc-900 dark:text-white leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {title}
                    </h3>
                  </div>

                  {/* Description (Flexible Height) */}
                  <div className="flex-1 min-h-[84px] sm:min-h-[96px] mb-4">
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal">
                      {desc}
                    </p>
                  </div>
                </div>

                {/* Footer Feature Status Indicator (Aligned Bottom Divider) */}
                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-[11px]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{lang === 'en' ? 'Verified AI Feature' : lang === 'ru' ? 'Проверенная ИИ функция' : 'Tasdiqlangan AI Imkoniyati'}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

