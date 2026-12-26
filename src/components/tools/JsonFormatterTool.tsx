import React, { useState } from 'react';
import {
  Code,
  Copy,
  Check,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Minimize2,
  FileCode,
  Download,
} from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const JsonFormatterTool: React.FC<Props> = ({ lang }) => {
  const [input, setInput] = useState<string>(
    JSON.stringify(
      {
        platform: 'LiveTool Pro',
        version: '3.0.0',
        capabilities: ['Image AI', 'Math Engine', 'Privacy 100%'],
        activeUsers: 25000,
        status: 'Operational',
      },
      null,
      2
    )
  );
  const [output, setOutput] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [stats, setStats] = useState<{ size: number; keys: number } | null>(null);

  const formatJson = (indent: number = 2) => {
    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, indent);
      setOutput(formatted);
      setError(null);
      setStats({
        size: new Blob([formatted]).size,
        keys: countKeys(parsed),
      });
    } catch (e: any) {
      setError(e.message || 'Invalid JSON syntax');
      setOutput('');
      setStats(null);
    }
  };

  const minifyJson = () => {
    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      setOutput(minified);
      setError(null);
      setStats({
        size: new Blob([minified]).size,
        keys: countKeys(parsed),
      });
    } catch (e: any) {
      setError(e.message || 'Invalid JSON syntax');
      setOutput('');
    }
  };

  const countKeys = (obj: any): number => {
    if (typeof obj !== 'object' || obj === null) return 0;
    return Object.keys(obj).reduce((acc, key) => {
      return acc + 1 + countKeys(obj[key]);
    }, 0);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output || input);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full text-xs font-bold mb-2">
            <FileCode className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'জেসন ভ্যালিডেটর ও ফরমেটার' : 'JSON Formatter & Validator'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {lang === 'bn' ? 'JSON ডাটা ফরম্যাট ও সিনট্যাক্স চেক' : 'Format, Minify & Validate JSON'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {lang === 'bn'
              ? 'অগোছালো JSON কোড সুন্দরভাবে ইন্ডেন্ট করুন, মিনিফাই করুন এবং যেকোনো সিনট্যাক্স ভুল শনাক্ত করুন।'
              : 'Beautify messy JSON data, validate schema syntax errors, minify for production, and count keys.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => formatJson(2)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer"
          >
            {lang === 'bn' ? 'ফরম্যাট (2 Spaces)' : 'Beautify (2 Spaces)'}
          </button>
          <button
            type="button"
            onClick={minifyJson}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold border border-slate-200 transition-all cursor-pointer"
          >
            {lang === 'bn' ? 'মিনিফাই (Minify)' : 'Minify'}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl flex items-center gap-3 text-xs font-medium">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
          <div>
            <div className="font-bold">{lang === 'bn' ? 'JSON সিনট্যাক্স ত্রুটি:' : 'Syntax Error:'}</div>
            <div className="font-mono">{error}</div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600">
            <span>{lang === 'bn' ? 'ইনপুট JSON' : 'Input Raw JSON'}</span>
            <button
              type="button"
              onClick={() => setInput('')}
              className="text-slate-400 hover:text-slate-600"
            >
              Clear
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Paste JSON code here e.g. {"name": "LiveTool"}'
            className="w-full h-80 p-4 bg-slate-900 text-slate-100 font-mono text-xs rounded-2xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600">
            <span>{lang === 'bn' ? 'ফরমেটেড রেজাল্ট' : 'Formatted Output'}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-1 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <textarea
            readOnly
            value={output || (error ? '' : input)}
            className="w-full h-80 p-4 bg-slate-950 text-emerald-400 font-mono text-xs rounded-2xl border border-slate-800 focus:outline-none select-all"
          />
        </div>
      </div>
    </div>
  );
};
