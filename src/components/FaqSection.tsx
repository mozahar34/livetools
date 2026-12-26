import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';
import { Language } from '../types';
import { FAQ_LIST, TRANSLATIONS } from '../data/mockData';

interface FaqSectionProps {
  lang: Language;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredFaqs = FAQ_LIST.filter((item) => {
    const q = lang === 'bn' ? item.questionBn : item.questionEn;
    const a = lang === 'bn' ? item.answerBn : item.answerEn;
    const matchesSearch =
      q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = activeCategory === 'all' || item.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <section id="faq-section" className="max-w-4xl mx-auto px-4 sm:px-6 mb-16">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold mb-3">
          <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
          <span>FAQ & Guidance</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
          {t.faqTitle}
        </h2>
        <p className="text-sm text-slate-500 max-w-xl mx-auto">
          {t.faqSubtitle}
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'bn' ? 'প্রশ্ন সার্চ করুন...' : 'Search questions or keywords...'}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'all', label: t.allFaqs },
            { id: 'bugs', label: lang === 'bn' ? 'টুল সমস্যা' : 'Tool Bugs' },
            { id: 'suggestions', label: lang === 'bn' ? 'পরামর্শ' : 'Suggestions' },
            { id: 'privacy', label: lang === 'bn' ? 'প্রাইভেসি' : 'Privacy' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion list */}
      <div className="space-y-3">
        {filteredFaqs.map((faq) => {
          const isOpen = openFaq === faq.id;
          const question = lang === 'bn' ? faq.questionBn : faq.questionEn;
          const answer = lang === 'bn' ? faq.answerBn : faq.answerEn;

          return (
            <div
              key={faq.id}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isOpen
                  ? 'bg-white border-indigo-400 shadow-sm'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleFaq(faq.id)}
                id={`faq-btn-${faq.id}`}
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <span className="text-sm sm:text-base font-bold text-slate-900">
                  {question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 flex-shrink-0 ${
                    isOpen ? 'rotate-180 text-indigo-600' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 border-t border-slate-100 leading-relaxed">
                  {answer}
                </div>
              )}
            </div>
          );
        })}

        {filteredFaqs.length === 0 && (
          <div className="text-center py-8 text-slate-400 text-sm">
            {lang === 'bn'
              ? 'কোনো প্রশ্ন পাওয়া যায়নি। সরাসরি আমাদের ফর্ম বা ইমেলের মাধ্যমে জানান।'
              : 'No matching questions found. Feel free to submit your question via the contact form above.'}
          </div>
        )}
      </div>
    </section>
  );
};
