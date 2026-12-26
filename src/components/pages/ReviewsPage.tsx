import React from 'react';
import { ReviewsSection } from '../ReviewsSection';
import { FeedbackBoard } from '../FeedbackBoard';
import { Language } from '../../types';
import { Star, ShieldCheck, Heart, Sparkles, MessageSquare } from 'lucide-react';

interface Props {
  lang: Language;
  onSelectContact: () => void;
}

export const ReviewsPage: React.FC<Props> = ({ lang, onSelectContact }) => {
  return (
    <div className="space-y-8 pb-16">
      {/* Top Banner */}
      <div className="bg-gradient-to-b from-indigo-900 via-slate-900 to-slate-950 text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-bold shadow-xs">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>{lang === 'bn' ? '১০০% বাস্তব ব্যবহারকারীদের মতামত ও রেটিং' : '100% Genuine User Reviews & Ratings'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white max-w-3xl mx-auto leading-tight">
            {lang === 'bn' ? 'ব্যবহারকারীদের রিভিউ ও অভিজ্ঞতা' : 'User Reviews & Community Ratings'}
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {lang === 'bn'
              ? 'লাইভটুল কীভাবে বিশ্বজুড়ে হাজার হাজার মানুষের প্রতিদিনের ফটো এডিটিং, হিসাব-নিকাশ ও ফাইল কনভার্ট করার কাজ সহজ করেছে তা জানুন।'
              : 'Discover how LiveTool empowers creators, developers, and students globally with private, client-side online utilities.'}
          </p>
        </div>
      </div>

      {/* Main Reviews Interactive Section */}
      <ReviewsSection lang={lang} onSelectContact={onSelectContact} />

      {/* Feature Request Roadmap Board */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 border-t border-slate-200">
        <FeedbackBoard lang={lang} onSuggestClick={onSelectContact} />
      </div>
    </div>
  );
};
