import React from 'react';
import { Sparkles, Globe2, ShieldCheck, Zap, ArrowRight, Layers, Wand2, Image as ImageIcon } from 'lucide-react';
import { Language } from '../types';
import coverBannerImg from '../assets/images/livetool_cover_banner_1787696977557.jpg';

interface Props {
  lang: Language;
  onExploreTools?: () => void;
  onSelectTool?: (toolId: string) => void;
}

export const GlobalCoverBanner: React.FC<Props> = ({ lang, onExploreTools, onSelectTool }) => {
  return (
    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-2">
      {/* Container with modern glowing border & optical depth */}
      <div className="relative rounded-3xl sm:rounded-[32px] overflow-hidden bg-gradient-to-br from-slate-950 via-[#0B0F19] to-indigo-950 border border-indigo-900/40 shadow-2xl shadow-indigo-950/40 text-white">
        {/* Background ambient lighting effects */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-indigo-600/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-purple-600/20 blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12 relative z-10">
          {/* Left: Text & Call to Action */}
          <div className="lg:col-span-6 space-y-5 text-left">
            {/* Top Brand Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-bold backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-indigo-400 animate-ping"></span>
              <Globe2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>
                {lang === 'bn' 
                  ? 'বিশ্বজুড়ে এআই • বাংলাদেশ থেকে বিশ্বমঞ্চে' 
                  : 'Global AI Platform • Connected Worldwide'}
              </span>
            </div>

            {/* Main Headline from User Banner */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                {lang === 'bn' ? (
                  <>
                    বিশ্বজুড়ে এআই। <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-sky-200 to-indigo-400">
                      সবাই কানেক্টেড।
                    </span>
                  </>
                ) : (
                  <>
                    AI for Everyone. <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-sky-200 to-indigo-400">
                      Globally Connected.
                    </span>
                  </>
                )}
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed max-w-lg">
                {lang === 'bn'
                  ? 'The Global Platform for AI Tools. Connected from Bangladesh to the World. পেইড এআই টুলসের মতো ২০+ পাওয়ারফুল অনলাইন ইউটিলিটি — ১০০% প্রাইভেট ও ব্রাউজার প্রসেসিং।'
                  : 'The Global Platform for AI Tools. Connected from Bangladesh to the World. 22+ professional-grade online utilities running privately in your browser.'}
              </p>
            </div>

            {/* Quick Feature Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => onSelectTool?.('image-bg-remover')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold backdrop-blur-md transition-all cursor-pointer"
              >
                <Wand2 className="w-3.5 h-3.5 text-indigo-400" />
                <span>{lang === 'bn' ? 'এআই ব্যাকগ্রাউন্ড রিমুভার' : 'AI BG Remover'}</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectTool?.('image-enhancer')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold backdrop-blur-md transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{lang === 'bn' ? '৪K কোয়ালিটি এনহ্যান্সার' : '4K Enhancer'}</span>
              </button>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold backdrop-blur-md">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>0% Server Upload</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-2 flex-wrap">
              <button
                type="button"
                onClick={onExploreTools}
                className="px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white rounded-2xl text-xs sm:text-sm font-bold shadow-lg shadow-indigo-600/40 flex items-center gap-2 transition-all cursor-pointer hover:scale-[1.02] active:scale-95"
              >
                <span>{lang === 'bn' ? 'সকল ২০+ টুলস এক্সপ্লোর করুন' : 'Explore All 20+ Tools'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-slate-400 text-[11px] font-medium flex items-center gap-1.5 pl-1">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>{lang === 'bn' ? '১০০% ফ্রি ও ইনস্ট্যান্ট এক্সেস' : '100% Free & No Sign-up'}</span>
              </div>
            </div>
          </div>

          {/* Right: The World-Class Cover Artwork Visual */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-indigo-500/30 shadow-2xl group transition-all">
              <img
                src={coverBannerImg}
                alt="LiveTool Global AI Platform Cover"
                className="w-full h-auto object-cover rounded-2xl sm:rounded-3xl group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none rounded-2xl sm:rounded-3xl" />
              
              {/* Bottom Floating Badge inside Cover */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between p-2.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white text-[11px]">
                <span className="font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
                  <span>LiveTool Global AI Network</span>
                </span>
                <span className="text-indigo-300 font-mono font-bold">22+ Utilities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
