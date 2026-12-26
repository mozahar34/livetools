import React, { useState } from 'react';
import { Cake, Calendar, Heart, Clock, Sparkles } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const AgeCalculatorTool: React.FC<Props> = ({ lang }) => {
  const [birthDate, setBirthDate] = useState<string>('2000-01-01');
  const [stats, setStats] = useState<{
    years: number;
    months: number;
    days: number;
    totalDays: number;
    totalHours: number;
    totalMinutes: number;
    dayOfWeek: string;
    nextBirthdayDays: number;
    zodiacSign: string;
  } | null>(null);

  const calculateAge = () => {
    if (!birthDate) return;
    const birth = new Date(birthDate + 'T00:00:00');
    const today = new Date();

    if (birth > today) {
      alert(lang === 'bn' ? 'জন্মতারিখ ভবিষ্যতের হতে পারে না।' : 'Birth date cannot be in the future.');
      return;
    }

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    const diffMs = today.getTime() - birth.getTime();
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;

    const daysOfWeekEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const daysOfWeekBn = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
    const dayOfWeek = lang === 'bn' ? daysOfWeekBn[birth.getDay()] : daysOfWeekEn[birth.getDay()];

    // Next Birthday calculation
    const nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < today) {
      nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    const nextDiff = Math.ceil((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    // Zodiac Sign
    const m = birth.getMonth() + 1;
    const d = birth.getDate();
    let zodiac = 'Capricorn';
    if ((m === 1 && d >= 20) || (m === 2 && d <= 18)) zodiac = 'Aquarius';
    else if ((m === 2 && d >= 19) || (m === 3 && d <= 20)) zodiac = 'Pisces';
    else if ((m === 3 && d >= 21) || (m === 4 && d <= 19)) zodiac = 'Aries';
    else if ((m === 4 && d >= 20) || (m === 5 && d <= 20)) zodiac = 'Taurus';
    else if ((m === 5 && d >= 21) || (m === 6 && d <= 20)) zodiac = 'Gemini';
    else if ((m === 6 && d >= 21) || (m === 7 && d <= 22)) zodiac = 'Cancer';
    else if ((m === 7 && d >= 23) || (m === 8 && d <= 22)) zodiac = 'Leo';
    else if ((m === 8 && d >= 23) || (m === 9 && d <= 22)) zodiac = 'Virgo';
    else if ((m === 9 && d >= 23) || (m === 10 && d <= 22)) zodiac = 'Libra';
    else if ((m === 10 && d >= 23) || (m === 11 && d <= 21)) zodiac = 'Scorpio';
    else if ((m === 11 && d >= 22) || (m === 12 && d <= 21)) zodiac = 'Sagittarius';

    setStats({
      years,
      months,
      days,
      totalDays,
      totalHours,
      totalMinutes,
      dayOfWeek,
      nextBirthdayDays: nextDiff,
      zodiacSign: zodiac,
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center font-bold">
          <Cake className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {lang === 'bn' ? 'সঠিক বয়স ও জীবন পরিসংখ্যান' : 'Precision Age & Life Stats'}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'bn' ? 'বছর, মাস, দিন, মোট জীবিত সময় এবং পরবর্তী জন্মদিনের কাউন্টডাউন' : 'Exact age breakdown, lifetime hours, birth day of week & next birthday'}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">
            {lang === 'bn' ? 'আপনার জন্ম তারিখ নির্বাচন করুন:' : 'Select Your Date of Birth:'}
          </label>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>

        <button
          onClick={calculateAge}
          className="w-full py-3 bg-pink-600 hover:bg-pink-700 text-white font-bold text-sm rounded-xl shadow-md shadow-pink-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>{lang === 'bn' ? 'বয়স ও জীবন পরিসংখ্যান হিসাব করুন' : 'Calculate Age & Lifetime Stats'}</span>
        </button>

        {stats && (
          <div className="space-y-4 pt-2">
            {/* Primary Age Display */}
            <div className="p-4 bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 rounded-2xl text-center">
              <span className="text-xs font-bold text-pink-700 uppercase tracking-wide">
                {lang === 'bn' ? 'আপনার সঠিক বর্তমান বয়স' : 'Your Current Exact Age'}
              </span>
              <div className="flex justify-center items-baseline gap-3 my-2 text-slate-900">
                <div>
                  <span className="text-3xl sm:text-4xl font-black font-mono">{stats.years}</span>
                  <span className="text-xs font-bold text-slate-500 block">{lang === 'bn' ? 'বছর' : 'Years'}</span>
                </div>
                <span className="text-2xl font-light text-slate-300">•</span>
                <div>
                  <span className="text-3xl sm:text-4xl font-black font-mono">{stats.months}</span>
                  <span className="text-xs font-bold text-slate-500 block">{lang === 'bn' ? 'মাস' : 'Months'}</span>
                </div>
                <span className="text-2xl font-light text-slate-300">•</span>
                <div>
                  <span className="text-3xl sm:text-4xl font-black font-mono">{stats.days}</span>
                  <span className="text-xs font-bold text-slate-500 block">{lang === 'bn' ? 'দিন' : 'Days'}</span>
                </div>
              </div>
            </div>

            {/* Interesting Life Milestones Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="text-slate-400 block mb-1">{lang === 'bn' ? 'জন্মবার' : 'Birth Day'}</span>
                <span className="font-bold text-slate-800 text-sm">{stats.dayOfWeek}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="text-slate-400 block mb-1">{lang === 'bn' ? 'পরবর্তী জন্মদিন' : 'Next Birthday'}</span>
                <span className="font-bold text-pink-600 text-sm">{stats.nextBirthdayDays} {lang === 'bn' ? 'দিন বাকি' : 'Days left'}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="text-slate-400 block mb-1">{lang === 'bn' ? 'মোট দিন জীবিত' : 'Total Days'}</span>
                <span className="font-bold text-slate-800 text-sm">{stats.totalDays.toLocaleString()}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="text-slate-400 block mb-1">{lang === 'bn' ? 'রাশি (Zodiac)' : 'Zodiac'}</span>
                <span className="font-bold text-indigo-600 text-sm">{stats.zodiacSign}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
