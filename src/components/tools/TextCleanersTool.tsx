import React, { useState } from 'react';
import { AlignLeft, ArrowUpDown, Trash2, Copy, Check } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const TextCleanersTool: React.FC<Props> = ({ lang }) => {
  const [text, setText] = useState<string>('Banana\nApple\nOrange\nApple\nMango\nBanana\nGrape');
  const [copied, setCopied] = useState<boolean>(false);

  const removeDuplicates = () => {
    const lines = text.split('\n');
    const unique = [...new Set(lines)];
    setText(unique.join('\n'));
  };

  const sortLines = (reverse: boolean) => {
    const lines = text.split('\n').filter((l) => l.trim() !== '');
    lines.sort((a, b) => a.localeCompare(b));
    if (reverse) lines.reverse();
    setText(lines.join('\n'));
  };

  const sortByLength = () => {
    const lines = text.split('\n').filter((l) => l.trim() !== '');
    lines.sort((a, b) => a.length - b.length);
    setText(lines.join('\n'));
  };

  const removeEmptyLines = () => {
    const lines = text.split('\n').filter((l) => l.trim() !== '');
    setText(lines.join('\n'));
  };

  const trimLines = () => {
    const lines = text.split('\n').map((l) => l.trim());
    setText(lines.join('\n'));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold">
            <AlignLeft className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {lang === 'bn' ? 'ডুপ্লিকেট রিমুভার ও লাইন সর্টার' : 'Duplicate Lines Cleaner & Sorter'}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'bn' ? 'এক ক্লিকে একই ধরনের লাইন মুছুন এবং বর্ণানুক্রমিকভাবে সাজান' : 'Remove duplicate lines, sort alphabetically A-Z / Z-A, and clean empty lines'}
            </p>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 hover:bg-orange-100 text-orange-700 font-bold rounded-lg text-xs transition-all cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? (lang === 'bn' ? 'কপি হয়েছে!' : 'Copied!') : (lang === 'bn' ? 'কপি' : 'Copy')}</span>
        </button>
      </div>

      <div className="space-y-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste lines of text here..."
          className="w-full h-36 p-4 text-slate-800 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 resize-y"
        />

        <div className="flex flex-wrap gap-2">
          <button
            onClick={removeDuplicates}
            className="px-3.5 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
          >
            {lang === 'bn' ? 'ডুপ্লিকেট লাইন মুছুন' : 'Remove Duplicate Lines'}
          </button>
          <button
            onClick={() => sortLines(false)}
            className="px-3.5 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            {lang === 'bn' ? 'সাজান (A থেকে Z)' : 'Sort A → Z'}
          </button>
          <button
            onClick={() => sortLines(true)}
            className="px-3.5 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            {lang === 'bn' ? 'সাজান (Z থেকে A)' : 'Sort Z → A'}
          </button>
          <button
            onClick={sortByLength}
            className="px-3.5 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            {lang === 'bn' ? 'দৈর্ঘ্য অনুযায়ী সাজান' : 'Sort by Length'}
          </button>
          <button
            onClick={removeEmptyLines}
            className="px-3.5 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            {lang === 'bn' ? 'খালি লাইন বাদ দিন' : 'Remove Empty Lines'}
          </button>
          <button
            onClick={trimLines}
            className="px-3.5 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            {lang === 'bn' ? 'স্পেস ট্রিম করুন' : 'Trim Whitespace'}
          </button>
        </div>
      </div>
    </div>
  );
};
