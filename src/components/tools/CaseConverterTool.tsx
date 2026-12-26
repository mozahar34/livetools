import React, { useState } from 'react';
import { Type, Copy, Check, Sparkles } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const CaseConverterTool: React.FC<Props> = ({ lang }) => {
  const [text, setText] = useState<string>('LiveTool provides fast browser utilities.');
  const [copied, setCopied] = useState<boolean>(false);

  const applyCase = (type: string) => {
    let result = text;
    if (type === 'upper') {
      result = text.toUpperCase();
    } else if (type === 'lower') {
      result = text.toLowerCase();
    } else if (type === 'title') {
      result = text.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
    } else if (type === 'sentence') {
      result = text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
    } else if (type === 'camel') {
      result = text
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
    } else if (type === 'kebab') {
      result = text
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '');
    } else if (type === 'snake') {
      result = text
        .toLowerCase()
        .replace(/\s+/g, '_')
        .replace(/[^a-z0-9_]/g, '');
    } else if (type === 'pascal') {
      result = text
        .toLowerCase()
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .replace(/\s+/g, '');
    } else if (type === 'alternating') {
      result = text
        .split('')
        .map((c, i) => (i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()))
        .join('');
    }
    setText(result);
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
          <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold">
            <Type className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {lang === 'bn' ? 'স্মার্ট কেস কনভার্টার' : 'Universal Text Case Converter'}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'bn' ? 'বড় হাতের, ছোট হাতের, Title Case, camelCase ও URL স্লাগে রূপান্তর' : 'Convert text to UPPER, lower, Title Case, camelCase, kebab-case, snake_case'}
            </p>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-50 hover:bg-cyan-100 text-cyan-700 font-bold rounded-lg text-xs transition-all cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? (lang === 'bn' ? 'কপি হয়েছে!' : 'Copied!') : (lang === 'bn' ? 'কপি' : 'Copy Text')}</span>
        </button>
      </div>

      <div className="space-y-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste text..."
          className="w-full h-36 p-4 text-slate-800 bg-slate-50 border border-slate-200 rounded-xl text-sm leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-y"
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <button onClick={() => applyCase('upper')} className="px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 transition-all cursor-pointer">
            UPPERCASE
          </button>
          <button onClick={() => applyCase('lower')} className="px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 transition-all cursor-pointer">
            lowercase
          </button>
          <button onClick={() => applyCase('title')} className="px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 transition-all cursor-pointer">
            Title Case
          </button>
          <button onClick={() => applyCase('sentence')} className="px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 transition-all cursor-pointer">
            Sentence case
          </button>
          <button onClick={() => applyCase('camel')} className="px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 transition-all cursor-pointer font-mono">
            camelCase
          </button>
          <button onClick={() => applyCase('kebab')} className="px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 transition-all cursor-pointer font-mono">
            kebab-case
          </button>
          <button onClick={() => applyCase('snake')} className="px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 transition-all cursor-pointer font-mono">
            snake_case
          </button>
          <button onClick={() => applyCase('alternating')} className="px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 transition-all cursor-pointer">
            aLtErNaTiNg
          </button>
        </div>
      </div>
    </div>
  );
};
