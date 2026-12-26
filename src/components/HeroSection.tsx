import React from 'react';
import { ShieldCheck, Zap, Sparkles, MessageSquareHeart } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/mockData';

interface HeroSectionProps {
  lang: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section className="relative pt-10 pb-8 text-center max-w-4xl mx-auto px-4">
      {/* Eyebrow badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs mb-5 shadow-2xs font-bold">
        <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
        <span>LiveTool Creator & Developer Support Desk</span>
      </div>

      <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 mb-4 leading-tight">
        {t.heroTitle}
      </h1>

      <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
        {t.heroSubtitle}
      </p>

      {/* Trust badges */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs font-semibold text-slate-700">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>100% Client-First Privacy</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <Zap className="w-4 h-4 text-indigo-600" />
          <span>12–24h Direct SLA</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <MessageSquareHeart className="w-4 h-4 text-pink-600" />
          <span>User-Driven Roadmap</span>
        </div>
      </div>
    </section>
  );
};
