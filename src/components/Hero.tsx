import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Camera, Scale, Activity, Flame } from 'lucide-react';
import { Language, UserProfile } from '../types';
import { translations } from '../data/translations';

interface HeroProps {
  lang: Language;
  onQuickDemo: () => void;
  userProfile?: UserProfile;
}

export const Hero: React.FC<HeroProps> = ({ lang, onQuickDemo, userProfile }) => {
  const t = translations[lang];

  const cW = userProfile?.currentWeightKg || 0;
  const tW = userProfile?.targetWeightKg || 0;
  const hasWeightGoal = cW > 0 && tW > 0;

  return (
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-28 bg-gradient-to-b from-emerald-500/5 via-transparent to-transparent">
      {/* Background Glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-emerald-500/10 dark:bg-emerald-500/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-zinc-900 dark:text-white tracking-tight leading-[1.15]"
          >
            {t.heroTitlePrefix}{' '}
            <span className="shimmer-text font-black drop-shadow-sm">
              {t.heroTitleHighlight}
            </span>{' '}
            {t.heroTitleSuffix}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal"
          >
            {t.heroDesc}
          </motion.p>

          {/* Goal Highlight Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs sm:text-sm font-semibold shadow-inner"
          >
            <Scale className="w-4 h-4 text-emerald-500" />
            <span>{t.quickGoalBadge}</span>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#calculator"
              onClick={onQuickDemo}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95"
            >
              <span>{t.getStartedBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#scanner"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-semibold text-sm border border-zinc-200 dark:border-zinc-800 flex items-center justify-center gap-2 transition-all"
            >
              <Camera className="w-4 h-4 text-emerald-500" />
              <span>{t.scanFoodHeroBtn}</span>
            </a>
          </motion.div>

          {/* Quick Metrics Bar with Rich Animations & Live AI Analysis */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.12,
                  delayChildren: 0.35,
                },
              },
            }}
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto items-stretch"
          >
            {/* Card 1: Target Weight */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.95 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 350, damping: 20 }}
              className="relative overflow-hidden p-4 sm:p-5 rounded-2xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200/90 dark:border-zinc-800/90 backdrop-blur-xl text-left shadow-md hover:shadow-xl hover:shadow-emerald-500/15 hover:border-emerald-500/60 transition-all group flex flex-col justify-between h-full"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-all pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-2.5 gap-1">
                  <div className="flex items-center gap-1.5 min-w-0 text-emerald-600 dark:text-emerald-400">
                    <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-zinc-950 transition-all shrink-0">
                      <Scale className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 truncate">
                      {lang === 'en' ? 'Target Weight' : lang === 'ru' ? 'Целевой вес' : 'Maqsadli Vazn'}
                    </span>
                  </div>
                  <span className="flex h-2 w-2 relative shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                </div>

                <div className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white tracking-tight mt-1">
                  {hasWeightGoal ? (
                    <span className="bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300 bg-clip-text text-transparent">
                      {cW} ➔ {tW} kg
                    </span>
                  ) : lang === 'en' ? (
                    'Smart Target'
                  ) : lang === 'ru' ? (
                    'Персональный'
                  ) : (
                    'Shaxsiy Rejim'
                  )}
                </div>
              </div>

              <div className="mt-4 pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 gap-1.5">
                <span className="font-semibold text-zinc-600 dark:text-zinc-300 text-[11px] truncate">
                  {lang === 'en' ? 'Custom Diet Regimen' : lang === 'ru' ? 'Персональный рацион' : 'Shaxsiy Rejim'}
                </span>
                <span className="shrink-0 px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono font-bold text-[10px]">
                  BMR+TDEE
                </span>
              </div>
            </motion.div>

            {/* Card 2: Power % (Kuch) */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.95 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 350, damping: 20 }}
              className="relative overflow-hidden p-4 sm:p-5 rounded-2xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200/90 dark:border-zinc-800/90 backdrop-blur-xl text-left shadow-md hover:shadow-xl hover:shadow-amber-500/15 hover:border-amber-500/60 transition-all group flex flex-col justify-between h-full"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/10 rounded-full blur-xl group-hover:bg-amber-500/20 transition-all pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-2.5 gap-1">
                  <div className="flex items-center gap-1.5 min-w-0 text-amber-500">
                    <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-all shrink-0">
                      <Flame className="w-4 h-4 animate-bounce-slow" />
                    </div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 truncate">
                      {lang === 'en' ? 'Power % (Energy)' : lang === 'ru' ? '% Энергии (КБЖУ)' : 'Power % (Kuch)'}
                    </span>
                  </div>
                  <span className="shrink-0 text-[10px] font-mono font-black text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                    100%
                  </span>
                </div>

                <div className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white tracking-tight mt-1">
                  Gram & %
                </div>
              </div>

              {/* Animated Mini Macro Bar */}
              <div className="mt-4 pt-1 space-y-1">
                <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden flex">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '35%' }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="bg-emerald-500 h-full"
                    title="Protein 35%"
                  />
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '45%' }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="bg-teal-400 h-full"
                    title="Carbs 45%"
                  />
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '20%' }}
                    transition={{ duration: 1, delay: 1 }}
                    className="bg-amber-400 h-full"
                    title="Fats 20%"
                  />
                </div>
                <div className="flex justify-between text-[11px] text-zinc-400 font-medium gap-1">
                  <span className="truncate">
                    {lang === 'en' ? 'Exact Macro Portioning' : lang === 'ru' ? 'Точные макронутриенты' : 'Aniq Makro Ulushi'}
                  </span>
                  <span className="shrink-0 font-bold text-amber-500">P/C/F</span>
                </div>
              </div>
            </motion.div>

            {/* Card 3: AI Vision Scanner */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.95 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 350, damping: 20 }}
              className="relative overflow-hidden p-4 sm:p-5 rounded-2xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200/90 dark:border-zinc-800/90 backdrop-blur-xl text-left shadow-md hover:shadow-xl hover:shadow-teal-500/15 hover:border-teal-500/60 transition-all group flex flex-col justify-between h-full"
            >
              {/* Laser Beam Scan Effect on Hover / Animation */}
              <motion.div
                animate={{
                  y: ['0%', '100%', '0%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-teal-400 to-transparent opacity-40 group-hover:opacity-100 pointer-events-none"
              />

              <div>
                <div className="flex items-center justify-between mb-2.5 gap-1">
                  <div className="flex items-center gap-1.5 min-w-0 text-teal-500">
                    <div className="p-2 rounded-lg bg-teal-500/10 border border-teal-500/20 group-hover:bg-teal-500 group-hover:text-zinc-950 transition-all shrink-0">
                      <Camera className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 truncate">
                      AI Vision
                    </span>
                  </div>
                  <span className="shrink-0 px-1.5 py-0.5 rounded bg-teal-500/10 text-teal-600 dark:text-teal-400 font-extrabold text-[10px] uppercase tracking-wider border border-teal-500/20">
                    Vision 2.5
                  </span>
                </div>

                <div className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white tracking-tight mt-1 flex items-center gap-1.5">
                  <span>{lang === 'en' ? 'Photo Scan' : lang === 'ru' ? 'Сканирование' : 'Rasm Tahlili'}</span>
                  <Sparkles className="w-4 h-4 text-teal-400 animate-pulse shrink-0" />
                </div>
              </div>

              <div className="mt-4 pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 gap-1.5">
                <span className="font-semibold text-zinc-600 dark:text-zinc-300 text-[11px] truncate">
                  {lang === 'en' ? 'Instant Dish Analysis' : lang === 'ru' ? 'Быстрый анализ блюда' : 'Tezkor Taom Tahlili'}
                </span>
                <span className="shrink-0 text-teal-500 font-bold text-[11px]">99.8% Acc</span>
              </div>
            </motion.div>

            {/* Card 4: Speed / Real-Time */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.95 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 350, damping: 20 }}
              className="relative overflow-hidden p-4 sm:p-5 rounded-2xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200/90 dark:border-zinc-800/90 backdrop-blur-xl text-left shadow-md hover:shadow-xl hover:shadow-emerald-500/15 hover:border-emerald-500/60 transition-all group flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center justify-between mb-2.5 gap-1">
                  <div className="flex items-center gap-1.5 min-w-0 text-emerald-500">
                    <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-zinc-950 transition-all shrink-0">
                      <Activity className="w-4 h-4 animate-pulse" />
                    </div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 truncate">
                      {lang === 'en' ? 'Speed' : lang === 'ru' ? 'Скорость' : 'Tezlik'}
                    </span>
                  </div>
                  <span className="shrink-0 px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono font-black text-[10px]">
                    &lt; 0.3s
                  </span>
                </div>

                <div className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white tracking-tight mt-1 flex items-center gap-1.5">
                  <span>0-Lag UI</span>
                </div>
              </div>

              <div className="mt-4 pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 gap-1.5">
                <span className="font-semibold text-zinc-600 dark:text-zinc-300 text-[11px] truncate">
                  {lang === 'en' ? 'Instant Calculation' : lang === 'ru' ? 'Мгновенный расчет' : 'Milli-Soniya Hisob'}
                </span>
                <span className="shrink-0 text-emerald-500 font-mono font-bold text-[11px]">Real-time</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
