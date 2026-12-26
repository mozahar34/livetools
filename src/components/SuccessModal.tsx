import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Copy,
  Check,
  X,
  Mail,
  ExternalLink,
} from 'lucide-react';
import { Language, ContactFormData } from '../types';
import { TRANSLATIONS, SUPPORT_EMAIL } from '../data/mockData';

interface SuccessModalProps {
  lang: Language;
  ticketId: string;
  data: ContactFormData;
  onClose: () => void;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  lang,
  ticketId,
  data,
  onClose,
}) => {
  const t = TRANSLATIONS[lang];
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b'],
      });
    } catch {
      // ignore in iframe
    }
  }, []);

  const handleCopyTicket = () => {
    navigator.clipboard.writeText(ticketId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mailtoUrl = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    `[Ticket #${ticketId}] ${data.subject}`
  )}&body=${encodeURIComponent(
    `Sender: ${data.fullName} (${data.email})\nCategory: ${data.category}\nTool: ${
      data.relatedTool || 'General'
    }\nPriority: ${data.priority}\nTicket Ref: ${ticketId}\n\nMessage:\n${data.message}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          id="close-success-modal-btn"
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-xs border border-emerald-200">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
            {t.ticketCreated}
          </h3>

          <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
            {t.ticketNotice}
          </p>

          {/* Ticket ID Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 mb-6 text-left">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span>{t.ticketRef}</span>
              <span className="font-mono text-indigo-700 font-bold">{ticketId}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-800 pt-2 border-t border-slate-200 mt-2 font-medium">
              <span className="truncate max-w-[200px] text-slate-600">
                {data.fullName} ({data.email})
              </span>
              <button
                onClick={handleCopyTicket}
                id="copy-ticket-id-btn"
                className="inline-flex items-center gap-1 text-[11px] text-indigo-600 hover:text-indigo-800 font-bold cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{t.copiedTicketId}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.copyTicketId}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={mailtoUrl}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-indigo-600" />
              <span>{lang === 'bn' ? 'ইমেল ব্যাকআপ খুলুন' : 'Email Backup'}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>

            <button
              onClick={onClose}
              id="confirm-close-btn"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors cursor-pointer"
            >
              <span>{t.closeModal}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
