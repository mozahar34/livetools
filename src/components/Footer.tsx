import React, { useState } from 'react';
import { Sparkles, Mail, ShieldCheck, ArrowUp, Copy, Check, Heart } from 'lucide-react';
import { Language, PageView } from '../types';
import { SUPPORT_EMAIL } from '../data/mockData';

interface FooterProps {
  lang: Language;
  onNavigate: (page: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(SUPPORT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300 py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-800">
          {/* Brand & Mission */}
          <div className="space-y-3 max-w-md">
            <div className="flex items-center gap-2.5 font-bold tracking-tight text-xl text-white">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-sky-400 flex items-center justify-center shadow-sm">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-white">
                <span className="text-indigo-400">Live</span>Tool
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {lang === 'bn'
                ? 'দ্রুত ও ক্লায়েন্ট-সাইড সুরক্ষিত অনলাইন টুলস স্যুট। ইমেজ প্রসেসিং, বহুবিধ একক রূপান্তর ও নির্ভুল ক্যালকুলেটর।'
                : 'Fast, privacy-first online utilities crafted for creators, developers, designers, and everyday productivity.'}
            </p>
          </div>

          {/* Quick Contact Box */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="text-xs">
              <span className="text-slate-400 block mb-0.5">{lang === 'bn' ? 'অফিসিয়াল যোগাযোগ ইমেল:' : 'Official Inquiries:'}</span>
              <strong className="text-white font-mono text-xs">{SUPPORT_EMAIL}</strong>
            </div>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{lang === 'bn' ? 'ইমেল কপি হয়েছে' : 'Copied!'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>{lang === 'bn' ? 'ইমেল কপি করুন' : 'Copy Email'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 border-b border-slate-800 text-xs">
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">{lang === 'bn' ? 'ইমেজ টুলস' : 'Image Tools'}</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => onNavigate('tools')} className="hover:text-white cursor-pointer">HD Image Resizer</button></li>
              <li><button onClick={() => onNavigate('tools')} className="hover:text-white cursor-pointer">Smart Compressor</button></li>
              <li><button onClick={() => onNavigate('tools')} className="hover:text-white cursor-pointer">JPG ↔ PNG Converter</button></li>
              <li><button onClick={() => onNavigate('tools')} className="hover:text-white cursor-pointer">Precision Cropper</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">{lang === 'bn' ? 'ক্যালকুলেটর' : 'Calculators'}</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => onNavigate('tools')} className="hover:text-white cursor-pointer">Age & Life Stats</button></li>
              <li><button onClick={() => onNavigate('tools')} className="hover:text-white cursor-pointer">Smart BMI Calculator</button></li>
              <li><button onClick={() => onNavigate('tools')} className="hover:text-white cursor-pointer">Loan & EMI Calculator</button></li>
              <li><button onClick={() => onNavigate('tools')} className="hover:text-white cursor-pointer">VAT & Tax Calculator</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">{lang === 'bn' ? 'কনভার্টার ও টেক্সট' : 'Converters & Text'}</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => onNavigate('tools')} className="hover:text-white cursor-pointer">Universal Unit Converter</button></li>
              <li><button onClick={() => onNavigate('tools')} className="hover:text-white cursor-pointer">Live Word Counter</button></li>
              <li><button onClick={() => onNavigate('tools')} className="hover:text-white cursor-pointer">Case Converter</button></li>
              <li><button onClick={() => onNavigate('tools')} className="hover:text-white cursor-pointer">Number & Email Filter</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">{lang === 'bn' ? 'আইনি ও সহায়তা' : 'Legal & Support'}</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => onNavigate('reviews')} className="hover:text-white cursor-pointer flex items-center gap-1.5"><span className="text-amber-400">★</span> {lang === 'bn' ? 'কমিউনিটি রিভিউ' : 'User Reviews'}</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-white cursor-pointer">{lang === 'bn' ? 'যোগাযোগ ও সাপোর্ট' : 'Contact Us'}</button></li>
              <li><button onClick={() => onNavigate('privacy')} className="hover:text-white cursor-pointer">{lang === 'bn' ? 'প্রাইভেসি পলিসি' : 'Privacy Policy'}</button></li>
              <li><button onClick={() => onNavigate('terms')} className="hover:text-white cursor-pointer">{lang === 'bn' ? 'শর্তাবলী' : 'Terms of Service'}</button></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 LiveTool. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('tools')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'হোমপেজ' : 'Home'}
            </button>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer font-bold"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
