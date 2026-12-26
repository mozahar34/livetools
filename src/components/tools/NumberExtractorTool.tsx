import React, { useState } from 'react';
import { Hash, Copy, Check, Mail, Phone, Globe } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const NumberExtractorTool: React.FC<Props> = ({ lang }) => {
  const [text, setText] = useState<string>(
    'Contact office at +1-800-555-0199 or support@livetool.com. Product invoice #49281 total is $1,450.75 for 12 items. Alt email: Lifetooloffice@gmail.com'
  );
  const [extractedList, setExtractedList] = useState<string[]>([]);
  const [extractedType, setExtractedType] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const extractNumbers = () => {
    const matches = text.match(/-?\d+(?:[,\.]\d+)?/g) || [];
    setExtractedList(matches);
    setExtractedType(lang === 'bn' ? 'সংখ্যা (Numbers)' : 'Numbers');
  };

  const extractEmails = () => {
    const matches = text.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi) || [];
    setExtractedList([...new Set(matches)]);
    setExtractedType(lang === 'bn' ? 'ইমেল এড্রেস (Emails)' : 'Emails');
  };

  const extractPhones = () => {
    const matches = text.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}/g) || [];
    setExtractedList([...new Set(matches)]);
    setExtractedType(lang === 'bn' ? 'ফোন নম্বর' : 'Phone Numbers');
  };

  const handleCopy = () => {
    if (extractedList.length === 0) return;
    navigator.clipboard.writeText(extractedList.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-lime-50 text-lime-700 flex items-center justify-center font-bold">
            <Hash className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {lang === 'bn' ? 'সংখ্যা, ইমেল ও ফোন ফিল্টার' : 'Data & Number Extractor'}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'bn' ? 'যেকোনো লেখা থেকে মুহূর্তেই সমস্ত সংখ্যা, ইমেল এবং নম্বর আলাদা করুন' : 'Pull numbers, prices, email addresses and phones from unstructured raw text'}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste raw text here..."
          className="w-full h-28 p-3 text-slate-800 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-lime-500 resize-y"
        />

        <div className="flex flex-wrap gap-2">
          <button
            onClick={extractNumbers}
            className="flex items-center gap-1.5 px-3 py-2 bg-lime-600 hover:bg-lime-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <Hash className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'সংখ্যা ফিল্টার' : 'Extract Numbers'}</span>
          </button>
          <button
            onClick={extractEmails}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-blue-600" />
            <span>{lang === 'bn' ? 'ইমেল ফিল্টার' : 'Extract Emails'}</span>
          </button>
          <button
            onClick={extractPhones}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-600" />
            <span>{lang === 'bn' ? 'ফোন নম্বর ফিল্টার' : 'Extract Phone Numbers'}</span>
          </button>
        </div>

        {/* Results Box */}
        {extractedList.length > 0 && (
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">
                {lang === 'bn' ? `${extractedType} পাওয়া গেছে (${extractedList.length}টি):` : `Extracted ${extractedType} (${extractedList.length} found):`}
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-xs font-bold text-lime-800 bg-lime-100 px-2.5 py-1 rounded-md hover:bg-lime-200 transition-all cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? (lang === 'bn' ? 'কপি হয়েছে!' : 'Copied!') : (lang === 'bn' ? 'সব কপি' : 'Copy All')}</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
              {extractedList.map((item, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-white border border-slate-200 text-slate-900 rounded-lg text-xs font-mono font-medium shadow-xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
