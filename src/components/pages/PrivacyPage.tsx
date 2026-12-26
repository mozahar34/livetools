import React from 'react';
import { ShieldCheck, Lock, EyeOff, Server, HelpCircle } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const PrivacyPage: React.FC<Props> = ({ lang }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-bold mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>{lang === 'bn' ? '১০০% ক্লায়েন্ট-সাইড প্রাইভেসি গ্যারান্টি' : '100% Client-Side Privacy Guarantee'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {lang === 'bn' ? 'লাইভটুল গোপনীয়তা নীতিমালা (Privacy Policy)' : 'LiveTool Privacy Policy'}
          </h1>
          <p className="text-xs text-slate-400 mt-2 font-medium">
            {lang === 'bn' ? 'সর্বশেষ হালনাগাদ: আগস্ট ২০২৬' : 'Last Updated: August 2026 • Effective Worldwide'}
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-slate-700 space-y-6 text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Lock className="w-5 h-5 text-indigo-600" />
              {lang === 'bn' ? '১. আপনার ফাইল ও ডেটা আমাদের সার্ভারে কখনো আপলোড হয় না' : '1. Zero File Upload & Local Processing Architecture'}
            </h2>
            <p>
              {lang === 'bn'
                ? 'LiveTool-এর মূল দর্শন হলো সর্বোচ্চ ব্যবহারকারী গোপনীয়তা। আপনি যখন কোনো ছবি রিসাইজ করেন, কম্প্রেস করেন, ফরম্যাট কনভার্ট করেন অথবা কোনো টেক্সট বা সংখ্যার হিসাব করেন—সেই সব ফাইল ও ডেটা সম্পূর্ণভাবে আপনার নিজের ডিভাইসের ব্রাউজার মেমোরির মধ্যে প্রসেস হয়। কোনো অবস্থাতেই আপনার ব্যক্তিগত ছবি বা তথ্য আমাদের বা অন্য কোনো সার্ভারে পাঠানো হয় না।'
                : 'LiveTool is engineered on a strict zero-upload architecture. When you resize, compress, or convert images, or input sensitive numerical data into calculators, all operations execute 100% inside your local browser sandbox (RAM). Your files are never transmitted, uploaded, or stored on any remote cloud server.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <EyeOff className="w-5 h-5 text-indigo-600" />
              {lang === 'bn' ? '২. কোনো রেজিস্ট্রেশন বা অ্যাকাউন্ট প্রয়োজন নেই' : '2. No Registration or Personal Account Required'}
            </h2>
            <p>
              {lang === 'bn'
                ? 'আমাদের কোনো টুল ব্যবহার করার জন্য আপনাকে নাম, ফোন নম্বর, পাসওয়ার্ড বা অ্যাকাউন্ট তৈরি করতে হয় না। আপনি সম্পূর্ণ নাম প্রকাশহীনভাবে (anonymously) এবং স্বাধীনভাবে প্রতিটি টুল যতবার খুশি ব্যবহার করতে পারবেন।'
                : 'We do not require users to create accounts, provide passwords, or submit phone numbers. You can utilize every tool with complete anonymity and without arbitrary rate limits.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Server className="w-5 h-5 text-indigo-600" />
              {lang === 'bn' ? '৩. সার্ভার লগ ও অ্যানোনিমাস ট্রাফিক' : '3. Server Logs & Edge Network Security'}
            </h2>
            <p>
              {lang === 'bn'
                ? 'ওয়েবসাইটের নিরাপত্তা এবং স্প্যাম/ডিডিওএস আক্রমণ প্রতিরোধের জন্য সাধারণ এজ-নেটওয়ার্ক লগ (যেমন ব্রাউজার ধরন, পেজ রিকোয়েস্ট সময়) সাময়িকভাবে রেকর্ড হতে পারে। এতে কোনো ব্যক্তিগত ফাইল বা ব্যবহারকারীর ফাইল অন্তর্ভুক্ত থাকে না।'
                : 'Standard anonymous edge network logs (browser user-agent, request timestamp, bandwidth routing) may be processed transiently by edge CDN nodes exclusively for DDoS prevention, uptime monitoring, and routing performance.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-indigo-600" />
              {lang === 'bn' ? '৪. প্রশ্ন ও যোগাযোগ' : '4. Privacy Inquiries & Contact'}
            </h2>
            <p>
              {lang === 'bn'
                ? 'আমাদের প্রাইভেসি পলিসি সম্পর্কে আপনার কোনো প্রশ্ন থাকলে সরাসরি ইমেল করতে পারেন:'
                : 'If you have any questions or security concerns regarding this privacy statement, please contact us directly at:'}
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
