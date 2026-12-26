import React, { useState, useEffect } from 'react';
import { Lock, RefreshCw, Copy, Check, ShieldCheck, ShieldAlert } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const PasswordGeneratorTool: React.FC<Props> = ({ lang }) => {
  const [length, setLength] = useState<number>(16);
  const [includeUpper, setIncludeUpper] = useState<boolean>(true);
  const [includeLower, setIncludeLower] = useState<boolean>(true);
  const [includeNumbers, setIncludeNumbers] = useState<boolean>(true);
  const [includeSymbols, setIncludeSymbols] = useState<boolean>(true);
  const [password, setPassword] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    generate();
  }, [length, includeUpper, includeLower, includeNumbers, includeSymbols]);

  const generate = () => {
    let chars = '';
    if (includeUpper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeLower) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (includeNumbers) chars += '0123456789';
    if (includeSymbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (!chars) {
      setPassword('');
      return;
    }

    let pass = '';
    const cryptoObj = window.crypto || (window as any).msCrypto;
    if (cryptoObj && cryptoObj.getRandomValues) {
      const array = new Uint32Array(length);
      cryptoObj.getRandomValues(array);
      for (let i = 0; i < length; i++) {
        pass += chars[array[i] % chars.length];
      }
    } else {
      for (let i = 0; i < length; i++) {
        pass += chars.charAt(Math.floor(Math.random() * chars.length));
      }
    }
    setPassword(pass);
  };

  const getStrength = (): { labelEn: string; labelBn: string; color: string; percent: number } => {
    if (length < 8) return { labelEn: 'Weak', labelBn: 'দুর্বল', color: 'bg-rose-500', percent: 25 };
    if (length < 12) return { labelEn: 'Moderate', labelBn: 'মাঝারি', color: 'bg-amber-500', percent: 55 };
    if (length < 16) return { labelEn: 'Strong', labelBn: 'শক্তিশালী', color: 'bg-emerald-500', percent: 80 };
    return { labelEn: 'Ultra Secure (Military)', labelBn: 'অতি সুরক্ষিত (মিলিটারি গ্রেড)', color: 'bg-indigo-600', percent: 100 };
  };

  const strength = getStrength();

  const handleCopy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {lang === 'bn' ? 'নিরাপদ পাসওয়ার্ড জেনারেটর' : 'Cryptographic Password Generator'}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'bn' ? 'হ্যাকার-প্রুফ শক্তিশালী পাসওয়ার্ড এবং এনট্রপি পরিমাপ' : 'Generate unhackable, high-entropy passwords with custom character rules'}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* Password Output Box */}
        <div className="flex items-center gap-2 p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
          <input
            type="text"
            readOnly
            value={password}
            className="w-full bg-transparent font-mono text-base font-bold text-slate-900 outline-none"
          />
          <button
            onClick={generate}
            className="p-2 hover:bg-slate-200 text-slate-600 rounded-lg transition-all cursor-pointer"
            title="Regenerate"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold shadow-xs hover:bg-slate-800 transition-all cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? (lang === 'bn' ? 'কপি!' : 'Copied!') : (lang === 'bn' ? 'কপি' : 'Copy')}</span>
          </button>
        </div>

        {/* Strength Indicator */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-500">{lang === 'bn' ? 'পাসওয়ার্ড শক্তি:' : 'Password Security:'}</span>
            <span className="text-slate-800">{lang === 'bn' ? strength.labelBn : strength.labelEn}</span>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full ${strength.color} transition-all duration-300`} style={{ width: `${strength.percent}%` }}></div>
          </div>
        </div>

        {/* Length Slider */}
        <div className="space-y-2 pt-2">
          <div className="flex justify-between text-xs font-bold text-slate-700">
            <span>{lang === 'bn' ? 'পাসওয়ার্ডের দৈর্ঘ্য (Length):' : 'Password Length:'}</span>
            <span className="px-2 py-0.5 bg-slate-100 rounded font-mono">{length} chars</span>
          </div>
          <input
            type="range"
            min="6"
            max="64"
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
          />
        </div>

        {/* Character Checkboxes */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={includeUpper}
              onChange={(e) => setIncludeUpper(e.target.checked)}
              className="rounded text-slate-900 focus:ring-slate-900"
            />
            ABC (A-Z)
          </label>
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={includeLower}
              onChange={(e) => setIncludeLower(e.target.checked)}
              className="rounded text-slate-900 focus:ring-slate-900"
            />
            abc (a-z)
          </label>
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
              className="rounded text-slate-900 focus:ring-slate-900"
            />
            123 (0-9)
          </label>
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
              className="rounded text-slate-900 focus:ring-slate-900"
            />
            #$& (@!?)
          </label>
        </div>
      </div>
    </div>
  );
};
