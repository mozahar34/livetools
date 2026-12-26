import React, { useState } from 'react';
import { Mail, Copy, Check, ExternalLink, Clock, Shield } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS, SUPPORT_EMAIL } from '../data/mockData';

interface DirectChannelsProps {
  lang: Language;
  onSelectCategory: (cat: 'bug' | 'suggestion' | 'partnership' | 'support') => void;
}

export const DirectChannels: React.FC<DirectChannelsProps> = ({
  lang,
}) => {
  const t = TRANSLATIONS[lang];
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SUPPORT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const mailtoUrl = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    '[LiveTool Inquiry] Support / Feedback'
  )}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10">
      <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold">
              <Mail className="w-3.5 h-3.5" />
              <span>{t.directEmailLabel}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
              <span>{SUPPORT_EMAIL}</span>
            </h2>

            <p className="text-sm text-slate-600 max-w-xl">
              {t.directEmailDesc}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
                <Clock className="w-3.5 h-3.5" />
                {t.responseTime}
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <Shield className="w-3.5 h-3.5 text-indigo-600" />
                Direct creator & engineering inbox
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleCopy}
              id="copy-email-hero-btn"
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm border transition-all cursor-pointer ${
                copied
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700 shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>{t.copiedEmail}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-500" />
                  <span>{t.copyEmail}</span>
                </>
              )}
            </button>

            <a
              href={mailtoUrl}
              id="open-mail-client-btn"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200 transition-all hover:scale-[1.01] active:scale-95 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>{t.openMailApp}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
