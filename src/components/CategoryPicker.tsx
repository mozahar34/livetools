import React from 'react';
import { Bug, Lightbulb, Handshake, MessageSquare } from 'lucide-react';
import { Language, ContactCategory } from '../types';
import { TRANSLATIONS } from '../data/mockData';

interface CategoryPickerProps {
  lang: Language;
  selectedCategory: ContactCategory;
  onSelectCategory: (category: ContactCategory) => void;
}

export const CategoryPicker: React.FC<CategoryPickerProps> = ({
  lang,
  selectedCategory,
  onSelectCategory,
}) => {
  const t = TRANSLATIONS[lang];

  const categories: {
    id: ContactCategory;
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    badge?: string;
  }[] = [
    {
      id: 'bug',
      title: t.catBug,
      description: t.catBugDesc,
      icon: <Bug className="w-5 h-5" />,
      color: 'bg-rose-50 text-rose-600 border-rose-200',
      badge: 'Fast Triage',
    },
    {
      id: 'suggestion',
      title: t.catSuggestion,
      description: t.catSuggestionDesc,
      icon: <Lightbulb className="w-5 h-5" />,
      color: 'bg-amber-50 text-amber-600 border-amber-200',
      badge: 'Community Voted',
    },
    {
      id: 'partnership',
      title: t.catPartnership,
      description: t.catPartnershipDesc,
      icon: <Handshake className="w-5 h-5" />,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
      badge: 'B2B & API',
    },
    {
      id: 'support',
      title: t.catSupport,
      description: t.catSupportDesc,
      icon: <MessageSquare className="w-5 h-5" />,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10">
      <div className="mb-5">
        <h2 className="text-xl font-black text-slate-900 mb-1">
          {t.categoriesTitle}
        </h2>
        <p className="text-xs text-slate-500">{t.categoriesSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                onSelectCategory(cat.id);
                const formElem = document.getElementById('contact-form-section');
                if (formElem) {
                  formElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              id={`cat-card-${cat.id}`}
              className={`text-left p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between relative group cursor-pointer ${
                isSelected
                  ? 'bg-indigo-50/70 border-indigo-500 ring-2 ring-indigo-400 shadow-sm'
                  : 'bg-white hover:bg-slate-50 border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`h-9 w-9 rounded-xl flex items-center justify-center ${cat.color} border`}
                  >
                    {cat.icon}
                  </div>
                  {cat.badge && (
                    <span className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                      {cat.badge}
                    </span>
                  )}
                </div>
                <h3
                  className={`text-sm font-bold mb-1 ${
                    isSelected ? 'text-indigo-950' : 'text-slate-900'
                  }`}
                >
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold">
                <span
                  className={
                    isSelected ? 'text-indigo-700' : 'text-slate-400 group-hover:text-slate-700'
                  }
                >
                  {isSelected ? '✓ Selected' : 'Select'}
                </span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isSelected ? 'bg-indigo-600' : 'bg-transparent'
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
