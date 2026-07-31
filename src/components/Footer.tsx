import React from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = translations[lang];

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
        
        {/* Brand Logo & Info */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center text-zinc-950 font-black text-lg shadow-md shadow-emerald-500/20">
            E
          </div>
          <div>
            <span className="font-black text-base text-zinc-900 dark:text-white leading-tight block">
              EDA AI
            </span>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              {t.appSub}
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <p>© 2026 EDA AI. {t.footerRights}</p>
        </div>

      </div>
    </footer>
  );
};
