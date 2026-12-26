import React, { useState } from 'react';
import { Activity, Heart, Info, ArrowUpRight } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const BMICalculatorTool: React.FC<Props> = ({ lang }) => {
  const [unitMode, setUnitMode] = useState<'metric' | 'imperial'>('metric');
  const [heightCm, setHeightCm] = useState<number>(170);
  const [heightFeet, setHeightFeet] = useState<number>(5);
  const [heightInches, setHeightInches] = useState<number>(7);
  const [weightKg, setWeightKg] = useState<number>(65);
  const [weightLbs, setWeightLbs] = useState<number>(145);

  const calculateBMI = (): { bmi: number; categoryEn: string; categoryBn: string; color: string; idealMin: number; idealMax: number } => {
    let hMeters = 0;
    let wKg = 0;

    if (unitMode === 'metric') {
      hMeters = heightCm / 100;
      wKg = weightKg;
    } else {
      const totalInches = (heightFeet * 12) + heightInches;
      hMeters = totalInches * 0.0254;
      wKg = weightLbs * 0.453592;
    }

    if (hMeters <= 0 || wKg <= 0) {
      return { bmi: 0, categoryEn: 'Invalid', categoryBn: 'ভুল ইনপুট', color: 'text-slate-400', idealMin: 0, idealMax: 0 };
    }

    const bmi = wKg / (hMeters * hMeters);
    const idealMin = 18.5 * (hMeters * hMeters);
    const idealMax = 24.9 * (hMeters * hMeters);

    if (bmi < 18.5) {
      return { bmi, categoryEn: 'Underweight', categoryBn: 'কম ওজন (Underweight)', color: 'text-amber-500', idealMin, idealMax };
    } else if (bmi >= 18.5 && bmi <= 24.9) {
      return { bmi, categoryEn: 'Normal / Healthy Weight', categoryBn: 'স্বাভাবিক ও স্বাস্থ্যকর ওজন', color: 'text-emerald-600', idealMin, idealMax };
    } else if (bmi >= 25 && bmi <= 29.9) {
      return { bmi, categoryEn: 'Overweight', categoryBn: 'অতিরিক্ত ওজন (Overweight)', color: 'text-orange-500', idealMin, idealMax };
    } else {
      return { bmi, categoryEn: 'Obese (Class I/II)', categoryBn: 'স্থূলতা (Obese)', color: 'text-rose-600', idealMin, idealMax };
    }
  };

  const { bmi, categoryEn, categoryBn, color, idealMin, idealMax } = calculateBMI();

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
          <Activity className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {lang === 'bn' ? 'স্মার্ট বিএমআই ও আদর্শ ওজন ক্যালকুলেটর' : 'Smart BMI & Health Weight Calculator'}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'bn' ? 'উচ্চতা অনুযায়ী বডি ম্যাস ইনডেক্স ও আদর্শ ওজন নির্ণয়' : 'Body Mass Index gauge, health category and ideal weight range for your height'}
          </p>
        </div>
      </div>

      {/* Unit Toggle */}
      <div className="flex justify-end mb-4">
        <div className="inline-flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
          <button
            type="button"
            onClick={() => setUnitMode('metric')}
            className={`px-3 py-1 rounded-lg transition-all ${unitMode === 'metric' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
          >
            Metric (cm / kg)
          </button>
          <button
            type="button"
            onClick={() => setUnitMode('imperial')}
            className={`px-3 py-1 rounded-lg transition-all ${unitMode === 'imperial' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
          >
            US (ft-in / lbs)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        {unitMode === 'metric' ? (
          <>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang === 'bn' ? 'উচ্চতা (সেন্টিমিটার / cm):' : 'Height (Centimeters):'}
              </label>
              <input
                type="number"
                value={heightCm}
                onChange={(e) => setHeightCm(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang === 'bn' ? 'ওজন (কিলোগ্রাম / kg):' : 'Weight (Kilograms):'}
              </label>
              <input
                type="number"
                value={weightKg}
                onChange={(e) => setWeightKg(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
              />
            </div>
          </>
        ) : (
          <>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-xs font-semibold text-slate-700 block mb-1">Feet (ft):</label>
                <input
                  type="number"
                  value={heightFeet}
                  onChange={(e) => setHeightFeet(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
                />
              </div>
              <div className="flex-1">
                <label className="text-xs font-semibold text-slate-700 block mb-1">Inches (in):</label>
                <input
                  type="number"
                  value={heightInches}
                  onChange={(e) => setHeightInches(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Weight (Pounds / lbs):</label>
              <input
                type="number"
                value={weightLbs}
                onChange={(e) => setWeightLbs(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
              />
            </div>
          </>
        )}
      </div>

      {/* Result Card */}
      {bmi > 0 && (
        <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs text-slate-500 font-semibold">{lang === 'bn' ? 'আপনার বিএমআই স্কোর:' : 'Your BMI Score:'}</span>
              <div className="text-3xl sm:text-4xl font-black font-mono text-slate-900">
                {bmi.toFixed(1)} <span className={`text-base font-bold ml-2 ${color}`}>{lang === 'bn' ? categoryBn : categoryEn}</span>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs text-slate-500 font-semibold">{lang === 'bn' ? 'আদর্শ ওজনের সীমা:' : 'Ideal Healthy Range:'}</span>
              <div className="text-sm font-bold text-slate-800">
                {unitMode === 'metric' 
                  ? `${idealMin.toFixed(1)} kg – ${idealMax.toFixed(1)} kg`
                  : `${(idealMin * 2.20462).toFixed(1)} lbs – ${(idealMax * 2.20462).toFixed(1)} lbs`}
              </div>
            </div>
          </div>

          {/* Color Range Indicator Bar */}
          <div className="space-y-1.5">
            <div className="h-3 w-full rounded-full bg-slate-200 flex overflow-hidden">
              <div className="w-[18.5%] bg-amber-400" title="Underweight (<18.5)"></div>
              <div className="w-[30%] bg-emerald-500" title="Normal (18.5 - 24.9)"></div>
              <div className="w-[25%] bg-orange-400" title="Overweight (25 - 29.9)"></div>
              <div className="w-[26.5%] bg-rose-500" title="Obese (30+)"></div>
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
              <span>{lang === 'bn' ? '< ১৮.৫ কম' : '<18.5 Low'}</span>
              <span className="text-emerald-700 font-bold">{lang === 'bn' ? '১৮.৫ - ২৪.৯ স্বাভাবিক' : '18.5-24.9 Normal'}</span>
              <span>{lang === 'bn' ? '২৫ - ২৯.৯ বেশি' : '25-29.9 Over'}</span>
              <span>{lang === 'bn' ? '৩০+ স্থূলতা' : '30+ Obese'}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
