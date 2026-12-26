import React from 'react';
import { Sparkles, Mail, ShieldCheck, Download, FileText, Scale, Star, MessageSquare } from 'lucide-react';
import { Language, PageView } from '../types';
import { SUPPORT_EMAIL } from '../data/mockData';

interface HeaderProps {
  lang: Language;
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  onLanguageChange: (lang: Language) => void;
  onDirectEmailClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  activePage,
  onNavigate,
  onLanguageChange,
  onDirectEmailClick,
}) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('tools')}
            className="flex items-center gap-2.5 text-left group transition-transform active:scale-95 cursor-pointer"
          >
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-sky-500 flex items-center justify-center shadow-md shadow-indigo-200">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1 font-black text-xl text-slate-900 tracking-tight">
                <span className="text-indigo-600">Live</span>
                <span>Tool</span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 -mt-1 tracking-wider uppercase">
                {lang === 'bn' ? 'ফ্রি অনলাইন টুলস ও কনভার্টার' : 'Free Online Tools Suite'}
              </span>
            </div>
          </button>

          {/* Privacy badge */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-xs ml-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{lang === 'bn' ? '১০০% ক্লায়েন্ট প্রাইভেসি' : '100% Client Privacy'}</span>
          </div>
        </div>

        {/* Navigation Tabs (Public User Menu - All Tools Free) */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-2xl border border-slate-200/80 text-xs font-bold">
          <button
            onClick={() => onNavigate('tools')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              activePage === 'tools'
                ? 'bg-white text-slate-900 shadow-sm border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            {lang === 'bn' ? 'টুলস হাব' : 'All Tools'}
          </button>
          <button
            onClick={() => onNavigate('reviews')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
              activePage === 'reviews'
                ? 'bg-white text-slate-900 shadow-sm border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${activePage === 'reviews' ? 'fill-amber-400 text-amber-500' : 'text-amber-500'}`} />
            <span>{lang === 'bn' ? 'রিভিউ ও মতামত' : 'Reviews'}</span>
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              activePage === 'contact'
                ? 'bg-white text-slate-900 shadow-sm border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            {lang === 'bn' ? 'যোগাযোগ ও সাপোর্ট' : 'Contact & Support'}
          </button>
          <button
            onClick={() => onNavigate('privacy')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              activePage === 'privacy'
                ? 'bg-white text-slate-900 shadow-sm border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            {lang === 'bn' ? 'প্রাইভেসি পলিসি' : 'Privacy'}
          </button>
          <button
            onClick={() => onNavigate('terms')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              activePage === 'terms'
                ? 'bg-white text-slate-900 shadow-sm border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            {lang === 'bn' ? 'শর্তাবলী' : 'Terms'}
          </button>
        </nav>

        {/* Right actions: Email + Language */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Email button */}
          <button
            onClick={onDirectEmailClick}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 hover:text-slate-950 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all cursor-pointer shadow-2xs"
            title="Click to copy official email"
          >
            <Mail className="w-3.5 h-3.5 text-indigo-600" />
            <span className="max-w-[140px] truncate">{SUPPORT_EMAIL}</span>
          </button>

          {/* Language Switcher */}
          <div className="flex items-center bg-slate-100 border border-slate-200 rounded-xl p-0.5">
            <button
              onClick={() => onLanguageChange('bn')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                lang === 'bn'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              বাং
            </button>
            <button
              onClick={() => onLanguageChange('en')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation bar */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-200 bg-slate-50 px-2 py-2 text-xs font-bold overflow-x-auto">
        <button
          onClick={() => onNavigate('tools')}
          className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap ${
            activePage === 'tools' ? 'bg-indigo-600 text-white' : 'text-slate-600'
          }`}
        >
          {lang === 'bn' ? 'টুলস' : 'Tools'}
        </button>
        <button
          onClick={() => onNavigate('reviews')}
          className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap flex items-center gap-1 ${
            activePage === 'reviews' ? 'bg-indigo-600 text-white' : 'text-slate-600'
          }`}
        >
          <Star className={`w-3 h-3 ${activePage === 'reviews' ? 'fill-white text-white' : 'fill-amber-400 text-amber-500'}`} />
          <span>{lang === 'bn' ? 'রিভিউ' : 'Reviews'}</span>
        </button>
        <button
          onClick={() => onNavigate('contact')}
          className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap ${
            activePage === 'contact' ? 'bg-indigo-600 text-white' : 'text-slate-600'
          }`}
        >
          {lang === 'bn' ? 'যোগাযোগ' : 'Contact'}
        </button>
        <button
          onClick={() => onNavigate('privacy')}
          className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap ${
            activePage === 'privacy' ? 'bg-indigo-600 text-white' : 'text-slate-600'
          }`}
        >
          {lang === 'bn' ? 'পলিসি' : 'Privacy'}
        </button>
        <button
          onClick={() => onNavigate('terms')}
          className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap ${
            activePage === 'terms' ? 'bg-indigo-600 text-white' : 'text-slate-600'
          }`}
        >
          {lang === 'bn' ? 'শর্ত' : 'Terms'}
        </button>
      </div>
    </header>
  );
};
