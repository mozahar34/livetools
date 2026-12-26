import React, { useState } from 'react';
import { ThumbsUp, Sparkles, CheckCircle2, Clock, Lightbulb } from 'lucide-react';
import { Language, FeatureRequest } from '../types';
import { FEATURE_REQUESTS_DATA, TRANSLATIONS } from '../data/mockData';

interface FeedbackBoardProps {
  lang: Language;
  onSuggestClick: () => void;
}

export const FeedbackBoard: React.FC<FeedbackBoardProps> = ({
  lang,
  onSuggestClick,
}) => {
  const t = TRANSLATIONS[lang];
  const [requests, setRequests] = useState<FeatureRequest[]>(FEATURE_REQUESTS_DATA);
  const [votedIds, setVotedIds] = useState<Set<string>>(new Set());

  const handleVote = (id: string) => {
    setRequests((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const isVoted = votedIds.has(id);
          const nextVoted = new Set(votedIds);
          if (isVoted) {
            nextVoted.delete(id);
            setVotedIds(nextVoted);
            return { ...item, votes: item.votes - 1 };
          } else {
            nextVoted.add(id);
            setVotedIds(nextVoted);
            return { ...item, votes: item.votes + 1 };
          }
        }
        return item;
      })
    );
  };

  const getStatusBadge = (status: FeatureRequest['status']) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3" />
            {t.statusCompleted}
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-800 border border-blue-200">
            <Clock className="w-3 h-3" />
            {t.statusInProgress}
          </span>
        );
      case 'planned':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-100 text-indigo-800 border border-indigo-200">
            {t.statusPlanned}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
            {t.statusReviewing}
          </span>
        );
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold border border-amber-200 mb-2">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Community Driven Roadmap</span>
          </div>
          <h3 className="text-xl font-black text-slate-900">{t.roadmapTitle}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{t.roadmapSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={onSuggestClick}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-all w-fit cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? '+ নতুন টুল প্রস্তাব করুন' : '+ Suggest a New Tool'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {requests.map((item) => {
          const isVoted = votedIds.has(item.id);
          const title = lang === 'bn' ? item.titleBn : item.titleEn;

          return (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-white border border-slate-200 flex items-start justify-between gap-4 hover:border-slate-300 transition-all shadow-2xs"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  {getStatusBadge(item.status)}
                  <span className="text-[11px] text-slate-400 font-mono">
                    {item.category}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 leading-snug">
                  {title}
                </h4>
              </div>

              <button
                type="button"
                onClick={() => handleVote(item.id)}
                className={`flex flex-col items-center justify-center min-w-[52px] px-2.5 py-2 rounded-xl border transition-all cursor-pointer ${
                  isVoted
                    ? 'bg-indigo-50 border-indigo-500 text-indigo-700 ring-1 ring-indigo-400 shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
                title="Vote for this tool"
              >
                <ThumbsUp
                  className={`w-3.5 h-3.5 mb-0.5 ${
                    isVoted ? 'fill-indigo-600 text-indigo-600' : ''
                  }`}
                />
                <span className="text-xs font-bold font-mono">{item.votes}</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
