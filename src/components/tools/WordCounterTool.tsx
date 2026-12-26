import React, { useState } from 'react';
import { FileText, Copy, Check, Clock, Mic, Trash2 } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const WordCounterTool: React.FC<Props> = ({ lang }) => {
  const [text, setText] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charsWithSpaces = text.length;
  const charsNoSpaces = text.replace(/\s+/g, '').length;
  const sentences = text.trim() ? text.split(/[.!?]+/).filter(Boolean).length : 0;
  const paragraphs = text.trim() ? text.split(/\n+/).filter(Boolean).length : 0;
  const readingTimeMin = Math.ceil(words / 200);
  const speakingTimeMin = Math.ceil(words / 130);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center font-bold">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {lang === 'bn' ? 'শব্দ ও অক্ষর বিশ্লেষক (Word Counter)' : 'Live Word, Char & Reading Analytics'}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'bn' ? 'রিয়েল-টাইম শব্দ সংখ্যা, বর্ণ, বাক্য, অনুচ্ছেদ ও পড়ার সময় পরিমাপ' : 'Live counting of words, characters, sentences, paragraphs and reading time'}
            </p>
          </div>
        </div>

        {text && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-all cursor-pointer"
              title="Copy text"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setText('')}
              className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-all cursor-pointer"
              title="Clear"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={lang === 'bn' ? 'এখানে টেক্সট লিখুন বা পেস্ট করুন...' : 'Type or paste your text here for real-time analysis...'}
          className="w-full h-44 p-4 text-slate-800 bg-slate-50 border border-slate-200 rounded-xl text-sm leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500 resize-y"
        />

        {/* Live Counters Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-violet-50/70 border border-violet-200 rounded-xl text-center">
            <span className="text-2xl sm:text-3xl font-black text-violet-950 font-mono block">{words}</span>
            <span className="text-xs font-bold text-violet-700">{lang === 'bn' ? 'মোট শব্দ (Words)' : 'Words'}</span>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-center">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono block">{charsWithSpaces}</span>
            <span className="text-xs font-bold text-slate-600">{lang === 'bn' ? 'অক্ষর (স্পেস সহ)' : 'Characters (w/ space)'}</span>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-center">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono block">{sentences}</span>
            <span className="text-xs font-bold text-slate-600">{lang === 'bn' ? 'বাক্য (Sentences)' : 'Sentences'}</span>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-center">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono block">{paragraphs}</span>
            <span className="text-xs font-bold text-slate-600">{lang === 'bn' ? 'প্যারাগ্রাফ' : 'Paragraphs'}</span>
          </div>
        </div>

        {/* Reading & Speaking Time Estimation */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600">
          <div className="flex items-center gap-2 font-medium">
            <Clock className="w-4 h-4 text-violet-600" />
            <span>
              {lang === 'bn' ? 'আনুমানিক পড়ার সময়:' : 'Est. Reading Time:'} <strong>~{readingTimeMin} {lang === 'bn' ? 'মিনিট' : 'min'}</strong> (200 wpm)
            </span>
          </div>
          <div className="flex items-center gap-2 font-medium">
            <Mic className="w-4 h-4 text-pink-600" />
            <span>
              {lang === 'bn' ? 'আনুমানিক বলার সময়:' : 'Speaking Time:'} <strong>~{speakingTimeMin} {lang === 'bn' ? 'মিনিট' : 'min'}</strong> (130 wpm)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
