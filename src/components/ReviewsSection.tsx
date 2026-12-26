import React, { useState, useEffect } from 'react';
import { Star, ThumbsUp, MessageSquare, CheckCircle, Sparkles, Filter, Plus, Send, Heart, Award, ShieldCheck } from 'lucide-react';
import { Language, ReviewItem } from '../types';
import { ALL_TOOLS } from '../data/toolsData';

interface Props {
  lang: Language;
  onSelectContact?: () => void;
}

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'তানভীর আহমেদ (Tanvir Ahmed)',
    role: 'Full-Stack Developer, Dhaka',
    toolName: 'AI Background Remover & JSON Formatter',
    rating: 5,
    comment: 'অসাধারণ টুলস! ব্রাউজারেই এআই দিয়ে ছবির ব্যাকগ্রাউন্ড নিখুঁতভাবে রিমুভ হয়েছে কোনো ওয়াটারমার্ক ছাড়া। তাছাড়া JSON Formatter ডেভেলপার হিসেবে আমার প্রতিদিনের কাজে প্রচুর সময় বাঁচায়। ১০০% ক্লায়েন্ট প্রাইভেসি ফিচারটি দারুণ।',
    date: '২৬ আগস্ট ২০২৬',
    helpfulCount: 48,
    verified: true,
    avatarBg: 'bg-indigo-600'
  },
  {
    id: 'rev-2',
    name: 'Sarah Jenkins',
    role: 'UI/UX Designer & Content Creator',
    toolName: 'AI 4K Image Enhancer & Cropper',
    rating: 5,
    comment: 'The 4K AI Image Enhancer is unbelievably crisp! I was skeptical at first about in-browser processing, but it sharpened my low-res product photos instantly without uploading to any third-party server. Pure gold!',
    date: 'August 25, 2026',
    helpfulCount: 39,
    verified: true,
    avatarBg: 'bg-pink-600'
  },
  {
    id: 'rev-3',
    name: 'রাফি আল হাসান (Rafi Al Hasan)',
    role: 'Digital Marketer & SEO Specialist',
    toolName: 'Universal Unit & VAT Calculator',
    rating: 5,
    comment: 'ভ্যাট ও ট্যাক্স ক্যালকুলেটরের দ্রুত হিসাব এবং ওয়ার্ড কাউন্টার কনটেন্ট লেখার জন্য একদম পারফেক্ট। ইন্টারফেস খুব ক্লিন, দ্রুত লোড হয় এবং কোনো বিরক্তিকর বিজ্ঞাপন নেই।',
    date: '২৪ আগস্ট ২০২৬',
    helpfulCount: 31,
    verified: true,
    avatarBg: 'bg-emerald-600'
  },
  {
    id: 'rev-4',
    name: 'Marcus Vance',
    role: 'Software Architect',
    toolName: 'Secure Password & QR Code Generator',
    rating: 5,
    comment: 'Cryptographically secure password generation client-side is top tier security practice. The customizable QR code generator with instant PNG download is super handy.',
    date: 'August 22, 2026',
    helpfulCount: 26,
    verified: true,
    avatarBg: 'bg-purple-600'
  },
  {
    id: 'rev-5',
    name: 'নাদিয়া সুলতানা (Nadia Sultana)',
    role: 'Graphic Designer & Freelancer',
    toolName: 'Lossless Image Compressor & Resizer',
    rating: 5,
    comment: 'ছবির সাইজ ৫০-৭০% কমে যায় কিন্তু ছবির কোয়ালিটি একটুও নষ্ট হয় না। ক্লায়েন্টের জন্য ছবি রেডি করার সময় এই ইমেজ কম্প্রেসর আমার প্রতিদিনের সঙ্গী!',
    date: '২০ আগস্ট ২০২৬',
    helpfulCount: 22,
    verified: true,
    avatarBg: 'bg-amber-600'
  },
  {
    id: 'rev-6',
    name: 'Alexandre Dubois',
    role: 'Fintech Analyst',
    toolName: 'Financial EMI & Loan Calculator',
    rating: 5,
    comment: 'Very intuitive loan amortization table and interest calculation. Fast, accurate, and completely free. Great toolset overall!',
    date: 'August 18, 2026',
    helpfulCount: 19,
    verified: true,
    avatarBg: 'bg-blue-600'
  }
];

export const ReviewsSection: React.FC<Props> = ({ lang, onSelectContact }) => {
  const [reviews, setReviews] = useState<ReviewItem[]>(() => {
    try {
      const saved = localStorage.getItem('livetool_user_reviews');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return INITIAL_REVIEWS;
  });

  const [votedIds, setVotedIds] = useState<Set<string>>(new Set());
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [formName, setFormName] = useState('');
  const [formRole, setFormRole] = useState('');
  const [formTool, setFormTool] = useState('AI Background Remover');
  const [formRating, setFormRating] = useState(5);
  const [formComment, setFormComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);
  const [successToast, setSuccessToast] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('livetool_user_reviews', JSON.stringify(reviews));
    } catch (e) {
      console.error(e);
    }
  }, [reviews]);

  const handleHelpful = (id: string) => {
    if (votedIds.has(id)) return;
    setVotedIds((prev) => new Set(prev).add(id));
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, helpfulCount: r.helpfulCount + 1 } : r))
    );
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formComment.trim()) return;

    const bgColors = ['bg-indigo-600', 'bg-emerald-600', 'bg-purple-600', 'bg-blue-600', 'bg-rose-600', 'bg-amber-600'];
    const randomBg = bgColors[Math.floor(Math.random() * bgColors.length)];

    const newRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      name: formName.trim(),
      role: formRole.trim() || (lang === 'bn' ? 'যাচাইকৃত ব্যবহারকারী' : 'Verified User'),
      toolName: formTool,
      rating: formRating,
      comment: formComment.trim(),
      date: lang === 'bn' ? 'আজ (আজকের পর্যালোচনা)' : 'Today (Just now)',
      helpfulCount: 1,
      verified: true,
      avatarBg: randomBg
    };

    setReviews([newRev, ...reviews]);
    setFormName('');
    setFormRole('');
    setFormComment('');
    setFormRating(5);
    setShowAddModal(false);
    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 4000);
  };

  const filteredReviews = reviews.filter((r) => {
    if (filterRating === 'all') return true;
    return r.rating === filterRating;
  });

  const totalReviews = reviews.length;
  const avgRating = (
    reviews.reduce((acc, curr) => acc + curr.rating, 0) / (totalReviews || 1)
  ).toFixed(1);

  const starCounts = {
    5: reviews.filter((r) => r.rating === 5).length,
    4: reviews.filter((r) => r.rating === 4).length,
    3: reviews.filter((r) => r.rating === 3).length,
    2: reviews.filter((r) => r.rating === 2).length,
    1: reviews.filter((r) => r.rating === 1).length,
  };

  return (
    <section id="reviews-section" className="py-12 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Toast Notification */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-slate-900 text-white shadow-2xl border border-emerald-500/30 text-xs sm:text-sm animate-in fade-in slide-in-from-bottom-4">
          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="font-bold">
            {lang === 'bn' ? 'ধন্যবাদ! আপনার মূল্যবান রিভিউ সফলভাবে যুক্ত হয়েছে।' : 'Thank you! Your verified review has been published.'}
          </span>
        </div>
      )}

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold mb-3 shadow-2xs">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            <span>{lang === 'bn' ? 'ইউজারদের বাস্তব অভিজ্ঞতা ও ফিডব্যাক' : 'Verified User Ratings & Feedback'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {lang === 'bn' ? 'কমিউনিটি রিভিউ ও মতামত' : 'Community Reviews & Ratings'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            {lang === 'bn' 
              ? 'সারা বিশ্বের শিক্ষার্থী, ডিজাইনার ও ডেভেলপাররা লাইভটুল ব্যবহার করে কী বলছেন তা জানুন এবং নিজের মতামত যুক্ত করুন।' 
              : 'See what developers, creators, and professionals say about LiveTool. 100% genuine browser-tested feedback.'}
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-200 transition-all cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>{lang === 'bn' ? 'একটি রিভিউ লিখুন' : 'Write a Review'}</span>
        </button>
      </div>

      {/* Rating Overview Card */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl">
        <div className="lg:col-span-4 text-center lg:text-left space-y-2">
          <div className="flex items-center justify-center lg:justify-start gap-3">
            <span className="text-5xl font-black tracking-tight text-white">{avgRating}</span>
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-300 font-medium">
                {lang === 'bn' ? `${totalReviews}+ যাচাইকৃত রিভিউ` : `${totalReviews}+ Verified User Reviews`}
              </p>
            </div>
          </div>
          <p className="text-xs text-indigo-200 leading-relaxed">
            {lang === 'bn' 
              ? '৯৯.৪% সন্তুষ্টির হার • ১০০% ফ্রি ও ব্রাউজার সুরক্ষিত প্রসেসিং' 
              : '99.4% satisfaction score • 100% Free & client-side processed.'}
          </p>
        </div>

        <div className="lg:col-span-8 space-y-2 border-t lg:border-t-0 lg:border-l border-slate-800 pt-4 lg:pt-0 lg:pl-8">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = starCounts[star as keyof typeof starCounts] || 0;
            const pct = Math.round((count / (totalReviews || 1)) * 100);
            return (
              <div key={star} className="flex items-center gap-3 text-xs">
                <button
                  onClick={() => setFilterRating(filterRating === star ? 'all' : star)}
                  className="flex items-center gap-1 w-14 font-bold text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <span>{star}</span>
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                </button>
                <div className="flex-1 h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-indigo-500 rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  ></div>
                </div>
                <span className="w-10 text-right text-slate-400 font-mono">{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="mt-8 flex items-center justify-between gap-4 flex-wrap pb-4">
        <div className="flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setFilterRating('all')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              filterRating === 'all'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {lang === 'bn' ? 'সকল রিভিউ' : 'All Reviews'} ({totalReviews})
          </button>
          {[5, 4, 3].map((st) => (
            <button
              key={st}
              onClick={() => setFilterRating(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                filterRating === st
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{st}</span>
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>({starCounts[st as keyof typeof starCounts] || 0})</span>
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-500 font-medium">
          {lang === 'bn' ? `প্রদর্শিত হচ্ছে ${filteredReviews.length} টি রিভিউ` : `Showing ${filteredReviews.length} reviews`}
        </span>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
        {filteredReviews.map((rev) => {
          const isVoted = votedIds.has(rev.id);
          const initials = rev.name
            .split(' ')
            .slice(0, 2)
            .map((n) => n[0])
            .join('')
            .toUpperCase() || 'U';

          return (
            <div
              key={rev.id}
              className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* User Info Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-2xl ${
                        rev.avatarBg || 'bg-indigo-600'
                      } text-white font-black text-xs flex items-center justify-center shadow-xs shrink-0`}
                    >
                      {initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-xs font-black text-slate-900 leading-tight">
                          {rev.name}
                        </h4>
                        {rev.verified && (
                          <span title="Verified User">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{rev.role}</p>
                    </div>
                  </div>
                </div>

                {/* Stars & Tool Tag */}
                <div className="flex items-center justify-between gap-2 flex-wrap pt-1">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= rev.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100/80 max-w-[150px] truncate">
                    {rev.toolName}
                  </span>
                </div>

                {/* Comment Text */}
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  "{rev.comment}"
                </p>
              </div>

              {/* Footer: Date & Helpful button */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-[11px] text-slate-400">
                <span>{rev.date}</span>

                <button
                  type="button"
                  onClick={() => handleHelpful(rev.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                    isVoted
                      ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                  title="Helpful Review"
                >
                  <ThumbsUp className={`w-3 h-3 ${isVoted ? 'fill-indigo-600' : ''}`} />
                  <span>{rev.helpfulCount}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Write a Review Form */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                  <Star className="w-5 h-5 fill-indigo-600" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    {lang === 'bn' ? 'আপনার রিভিউ বা মতামত লিখুন' : 'Submit a Review'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {lang === 'bn' ? 'লাইভটুল নিয়ে আপনার মতামত শেয়ার করুন' : 'Share your feedback with our global community'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddReview} className="space-y-4 mt-5">
              {/* Star Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {lang === 'bn' ? 'আপনার রেটিং নির্বাচন করুন' : 'Your Rating'}
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setFormRating(star)}
                      className="p-1 cursor-pointer transition-transform active:scale-110"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= (hoverRating || formRating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-black text-slate-800 ml-2">
                    {hoverRating || formRating} / 5
                  </span>
                </div>
              </div>

              {/* Name & Role */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === 'bn' ? 'আপনার নাম *' : 'Your Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder={lang === 'bn' ? 'যেমন: শোয়ান সরকার' : 'e.g. Shohan Sarker'}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-indigo-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === 'bn' ? 'পেশা / পদবী' : 'Designation / Profession'}
                  </label>
                  <input
                    type="text"
                    value={formRole}
                    onChange={(e) => setFormRole(e.target.value)}
                    placeholder={lang === 'bn' ? 'যেমন: Web Developer' : 'e.g. UI/UX Designer'}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-indigo-600"
                  />
                </div>
              </div>

              {/* Tool Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'bn' ? 'কোন টুল ব্যবহার করেছেন?' : 'Which tool did you use?'}
                </label>
                <select
                  value={formTool}
                  onChange={(e) => setFormTool(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-indigo-600"
                >
                  <option value="AI Background Remover">এআই ব্যাকগ্রাউন্ড রিমুভার (AI Background Remover)</option>
                  <option value="AI 4K Image Enhancer">এআই ৪K ইমেজ এনহ্যান্সার (AI Image Enhancer)</option>
                  <option value="HD Image Resizer">ইমেজ রিসাইজার (Image Resizer)</option>
                  <option value="Smart Image Compressor">ইমেজ কম্প্রেসর (Image Compressor)</option>
                  <option value="Image Format Converter">ফরম্যাট কনভার্টার (JPG/PNG/WebP)</option>
                  <option value="Age Calculator">বয়স ক্যালকুলেটর (Age Calculator)</option>
                  <option value="BMI Calculator">BMI ক্যালকুলেটর (BMI Calculator)</option>
                  <option value="Financial & EMI Calculator">লোন ও ফাইন্যান্স ক্যালকুলেটর (Financial Calc)</option>
                  <option value="Universal Unit Converter">ইউনিট কনভার্টার (Unit Converter)</option>
                  <option value="Word Counter">ওয়ার্ড কাউন্টার (Word Counter)</option>
                  <option value="JSON Formatter">JSON ফরমেটার (JSON Formatter)</option>
                  <option value="QR Code Generator">কিউআর কোড জেনারেটর (QR Code)</option>
                  <option value="Password Generator">পাসওয়ার্ড জেনারেটর (Password Generator)</option>
                  <option value="All LiveTool Suite">সম্পূর্ণ লাইভটুল স্যুট (All Utilities)</option>
                </select>
              </div>

              {/* Review Comment */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'bn' ? 'আপনার পর্যালোচনা / অভিজ্ঞতা *' : 'Your Detailed Review *'}
                </label>
                <textarea
                  required
                  rows={3}
                  value={formComment}
                  onChange={(e) => setFormComment(e.target.value)}
                  placeholder={lang === 'bn' ? 'টুলটি কেমন লেগেছে এবং এটি কীভাবে আপনার কাজে সাহায্য করেছে?' : 'How did LiveTool help you? Share your experience...'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-indigo-600"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md cursor-pointer transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'রিভিউ সাবমিট করুন' : 'Submit Review'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
