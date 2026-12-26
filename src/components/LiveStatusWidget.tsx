import React from 'react';
import { Activity, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { TOOL_STATUS_DATA, TRANSLATIONS } from '../data/mockData';

interface LiveStatusWidgetProps {
  lang: Language;
}

export const LiveStatusWidget: React.FC<LiveStatusWidgetProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-16">
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Real-Time Health Status</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              {t.systemStatusTitle}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.systemStatusSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Global Service Health:</span>
            <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              99.99% Operational
            </span>
          </div>
        </div>

        {/* Status Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TOOL_STATUS_DATA.map((srv, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-xs font-bold text-slate-800 leading-snug">
                  {srv.service}
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-200/60 font-mono">
                <span>
                  {t.latencyLabel}: <strong className="text-slate-900">{srv.latency}</strong>
                </span>
                <span className="text-emerald-700 font-bold">{srv.uptime}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
