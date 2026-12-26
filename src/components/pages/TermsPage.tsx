import React from 'react';
import { Scale, FileCheck, AlertCircle, HelpCircle } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const TermsPage: React.FC<Props> = ({ lang }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full text-xs font-bold mb-3">
            <Scale className="w-4 h-4" />
            <span>{lang === 'bn' ? 'ব্যবহারের শর্তাবলী ও নিয়ম' : 'Terms & Conditions of Service'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {lang === 'bn' ? 'লাইভটুল শর্তাবলী (Terms & Conditions)' : 'LiveTool Terms & Conditions'}
          </h1>
          <p className="text-xs text-slate-400 mt-2 font-medium">
            {lang === 'bn' ? 'সর্বশেষ হালনাগাদ: আগস্ট ২০২৬' : 'Last Updated: August 2026 • LiveTool Global'}
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-slate-700 space-y-6 text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-indigo-600" />
              {lang === 'bn' ? '১. প্ল্যাটফর্ম ব্যবহারের অনুমতি' : '1. Acceptance of Terms'}
            </h2>
            <p>
              {lang === 'bn'
                ? 'LiveTool প্ল্যাটফর্ম এবং এর সকল ডিজিটাল টুলস ব্যবহার করার মাধ্যমে আপনি এই শর্তাবলী সম্পূর্ণভাবে মেনে নিতে সম্মত হচ্ছেন। আপনি এই টুলগুলো ব্যক্তিগত, পেশাদার বা শিক্ষাগত কাজে সম্পূর্ণ বিনামূল্যে ব্যবহার করতে পারেন।'
                : 'By accessing and utilizing LiveTool utilities, you acknowledge that you have read, understood, and agreed to be bound by these Terms of Service in full.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-indigo-600" />
              {lang === 'bn' ? '২. দায়িত্ব ও সতর্কবার্তা (Disclaimer of Warranties)' : '2. Disclaimers & Accuracy'}
            </h2>
            <p>
              {lang === 'bn'
                ? 'আমরা প্রতিটি টুল অত্যন্ত সতর্কতার সাথে উচ্চ নির্ভুলতায় তৈরি করেছি। তবে আর্থিক হিসাব (লোন, সুদ, ভ্যাট), স্বাস্থ্য বিষয়ক বিএমআই অথবা আইনি তথ্যের ক্ষেত্রে চূড়ান্ত সিদ্ধান্তের আগে অনুগ্রহ করে নিজস্বভাবে যাচাই করে নিন।'
                : 'All computational algorithms and conversion tools are provided on an "as is" and "as available" basis. While we strive for extreme mathematical precision and lossless processing, users should independently verify critical financial or medical decisions.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-indigo-600" />
              {lang === 'bn' ? '৩. ওয়েবসাইট পরিচালকের সাথে যোগাযোগ' : '3. Official Contact'}
            </h2>
            <p>
              {lang === 'bn'
                ? 'যেকোনো আইনি বা সহায়তা সংক্রান্ত তথ্যের জন্য আমাদের অফিসিয়াল ইমেলে বার্তা পাঠাতে পারেন:'
                : 'For legal questions or operational notices, contact:'}
            </p>
            <div className="p-3 bg-slate-100 rounded-xl font-mono font-bold text-slate-900 inline-block border border-slate-200">
              Lifetooloffice@gmail.com
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
