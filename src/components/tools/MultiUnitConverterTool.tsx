import React, { useState } from 'react';
import { Scale, ArrowRightLeft, Copy, Check } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

type UnitCategory = 'length' | 'weight' | 'temp' | 'area' | 'volume' | 'digital' | 'speed' | 'time';

interface UnitDef {
  id: string;
  nameEn: string;
  nameBn: string;
  factor: number; // relative to base unit
}

const CATEGORIES_DATA: Record<UnitCategory, { nameEn: string; nameBn: string; units: UnitDef[] }> = {
  length: {
    nameEn: 'Length & Distance',
    nameBn: 'দৈর্ঘ্য ও দূরত্ব',
    units: [
      { id: 'm', nameEn: 'Meters (m)', nameBn: 'মিটার (m)', factor: 1 },
      { id: 'km', nameEn: 'Kilometers (km)', nameBn: 'কিলোমিটার (km)', factor: 1000 },
      { id: 'cm', nameEn: 'Centimeters (cm)', nameBn: 'সেন্টিমিটার (cm)', factor: 0.01 },
      { id: 'mm', nameEn: 'Millimeters (mm)', nameBn: 'মিলিমিটার (mm)', factor: 0.001 },
      { id: 'mi', nameEn: 'Miles (mi)', nameBn: 'মাইল (mi)', factor: 1609.344 },
      { id: 'yd', nameEn: 'Yards (yd)', nameBn: 'গজ (yd)', factor: 0.9144 },
      { id: 'ft', nameEn: 'Feet (ft)', nameBn: 'ফুট (ft)', factor: 0.3048 },
      { id: 'in', nameEn: 'Inches (in)', nameBn: 'ইঞ্চি (in)', factor: 0.0254 },
      { id: 'nmi', nameEn: 'Nautical Miles', nameBn: 'নটিক্যাল মাইল', factor: 1852 },
    ]
  },
  weight: {
    nameEn: 'Weight & Mass',
    nameBn: 'ওজন ও ভর',
    units: [
      { id: 'kg', nameEn: 'Kilograms (kg)', nameBn: 'কিলোগ্রাম (kg)', factor: 1 },
      { id: 'g', nameEn: 'Grams (g)', nameBn: 'গ্রাম (g)', factor: 0.001 },
      { id: 'mg', nameEn: 'Milligrams (mg)', nameBn: 'মিলিগ্রাম (mg)', factor: 0.000001 },
      { id: 'lb', nameEn: 'Pounds (lbs)', nameBn: 'পাউন্ড (lbs)', factor: 0.45359237 },
      { id: 'oz', nameEn: 'Ounces (oz)', nameBn: 'আউন্স (oz)', factor: 0.02834952 },
      { id: 'ton', nameEn: 'Metric Ton (t)', nameBn: 'মেট্রিক টন (t)', factor: 1000 },
      { id: 'mon', nameEn: 'Bangladeshi Mon (মণ = 40kg)', nameBn: 'মণ (৪০ কেজি)', factor: 40 },
      { id: 'tola', nameEn: 'Tola (তোলা = 11.66g)', nameBn: 'তোলা (১১.৬৬ গ্রাম)', factor: 0.011664 },
    ]
  },
  temp: {
    nameEn: 'Temperature',
    nameBn: 'তাপমাত্রা',
    units: [
      { id: 'c', nameEn: 'Celsius (°C)', nameBn: 'সেলসিয়াস (°C)', factor: 1 },
      { id: 'f', nameEn: 'Fahrenheit (°F)', nameBn: 'ফারেনহাইট (°F)', factor: 1 },
      { id: 'k', nameEn: 'Kelvin (K)', nameBn: 'কেলভিন (K)', factor: 1 },
    ]
  },
  area: {
    nameEn: 'Area & Land',
    nameBn: 'ক্ষেত্রফল ও জমির পরিমাপ',
    units: [
      { id: 'sqm', nameEn: 'Square Meters (m²)', nameBn: 'বর্গমিটার (m²)', factor: 1 },
      { id: 'sqkm', nameEn: 'Square Kilometers (km²)', nameBn: 'বর্গকিলোমিটার (km²)', factor: 1000000 },
      { id: 'sqft', nameEn: 'Square Feet (sq ft)', nameBn: 'বর্গফুট (sq ft)', factor: 0.092903 },
      { id: 'acre', nameEn: 'Acres (একর)', nameBn: 'একর (Acre)', factor: 4046.86 },
      { id: 'hectare', nameEn: 'Hectares (হেক্টর)', nameBn: 'হেক্টর (Hectare)', factor: 10000 },
      { id: 'shatak', nameEn: 'Decimal / Shatak (শতাংশ/ডেসিমেল)', nameBn: 'শতাংশ / শতক (৪৩৫.৬ বর্গফুট)', factor: 40.4686 },
      { id: 'katha', nameEn: 'Katha (কাঠা = 720 sq ft)', nameBn: 'কাঠা (৭২০ বর্গফুট)', factor: 66.8903 },
      { id: 'bigha', nameEn: 'Bigha (বিঘা = 20 কাঠা)', nameBn: 'বিঘা (২০ কাঠা)', factor: 1337.8 },
    ]
  },
  volume: {
    nameEn: 'Volume & Liquids',
    nameBn: 'আয়তন ও তরল পরিমাপ',
    units: [
      { id: 'l', nameEn: 'Liters (L)', nameBn: 'লিটার (L)', factor: 1 },
      { id: 'ml', nameEn: 'Milliliters (mL)', nameBn: 'মিলিলিটার (mL)', factor: 0.001 },
      { id: 'gal', nameEn: 'US Gallons (gal)', nameBn: 'ইউএস গ্যালন (gal)', factor: 3.78541 },
      { id: 'cbm', nameEn: 'Cubic Meters (m³)', nameBn: 'ঘনমিটার (m³)', factor: 1000 },
      { id: 'cbft', nameEn: 'Cubic Feet (cft/CFT)', nameBn: 'সিএফটি (ঘনফুট)', factor: 28.3168 },
    ]
  },
  digital: {
    nameEn: 'Digital Data Storage',
    nameBn: 'ডিজিটাল ডেটা ও মেমোরি',
    units: [
      { id: 'mb', nameEn: 'Megabytes (MB)', nameBn: 'মেগাবাইট (MB)', factor: 1 },
      { id: 'kb', nameEn: 'Kilobytes (KB)', nameBn: 'কিলোবাইট (KB)', factor: 0.001 },
      { id: 'gb', nameEn: 'Gigabytes (GB)', nameBn: 'গিগাবাইট (GB)', factor: 1000 },
      { id: 'tb', nameEn: 'Terabytes (TB)', nameBn: 'টেরাবাইট (TB)', factor: 1000000 },
      { id: 'b', nameEn: 'Bytes (B)', nameBn: 'বাইট (B)', factor: 0.000001 },
      { id: 'bit', nameEn: 'Bits (b)', nameBn: 'বিট (bit)', factor: 0.000000125 },
    ]
  },
  speed: {
    nameEn: 'Speed & Velocity',
    nameBn: 'গতিবেগ ও স্পিড',
    units: [
      { id: 'kmh', nameEn: 'Kilometers per hour (km/h)', nameBn: 'কিমি/ঘণ্টা (km/h)', factor: 1 },
      { id: 'mph', nameEn: 'Miles per hour (mph)', nameBn: 'মাইল/ঘণ্টা (mph)', factor: 1.60934 },
      { id: 'ms', nameEn: 'Meters per second (m/s)', nameBn: 'মিটার/সেকেন্ড (m/s)', factor: 3.6 },
      { id: 'knot', nameEn: 'Knots (নট)', nameBn: 'নট (Knots)', factor: 1.852 },
    ]
  },
  time: {
    nameEn: 'Time & Duration',
    nameBn: 'সময় ও কাল',
    units: [
      { id: 'hour', nameEn: 'Hours (h)', nameBn: 'ঘণ্টা (h)', factor: 1 },
      { id: 'min', nameEn: 'Minutes (min)', nameBn: 'মিনিট (min)', factor: 1 / 60 },
      { id: 'sec', nameEn: 'Seconds (s)', nameBn: 'সেকেন্ড (s)', factor: 1 / 3600 },
      { id: 'day', nameEn: 'Days (d)', nameBn: 'দিন (d)', factor: 24 },
      { id: 'week', nameEn: 'Weeks (wk)', nameBn: 'সপ্তাহ (wk)', factor: 168 },
      { id: 'month', nameEn: 'Months (30d)', nameBn: 'মাস (৩০ দিন)', factor: 720 },
      { id: 'year', nameEn: 'Years (365d)', nameBn: 'বছর (৩৬৫ দিন)', factor: 8760 },
    ]
  }
};

export const MultiUnitConverterTool: React.FC<Props> = ({ lang }) => {
  const [category, setCategory] = useState<UnitCategory>('length');
  const [inputValue, setInputValue] = useState<number>(100);
  const [fromUnitIndex, setFromUnitIndex] = useState<number>(0);
  const [toUnitIndex, setToUnitIndex] = useState<number>(1);
  const [copied, setCopied] = useState<boolean>(false);

  const currentCategory = CATEGORIES_DATA[category];
  const units = currentCategory.units;

  const calculateResult = (): number => {
    if (isNaN(inputValue)) return 0;
    const fromUnit = units[fromUnitIndex] || units[0];
    const toUnit = units[toUnitIndex] || units[0];

    if (category === 'temp') {
      const f = fromUnit.id;
      const t = toUnit.id;
      if (f === t) return inputValue;

      let c = inputValue;
      if (f === 'f') c = (inputValue - 32) * (5 / 9);
      if (f === 'k') c = inputValue - 273.15;

      if (t === 'c') return c;
      if (t === 'f') return (c * 9) / 5 + 32;
      if (t === 'k') return c + 273.15;
      return c;
    }

    const baseValue = inputValue * fromUnit.factor;
    return baseValue / toUnit.factor;
  };

  const swapUnits = () => {
    const temp = fromUnitIndex;
    setFromUnitIndex(toUnitIndex);
    setToUnitIndex(temp);
  };

  const result = calculateResult();

  const handleCopy = () => {
    const fromName = lang === 'bn' ? units[fromUnitIndex]?.nameBn : units[fromUnitIndex]?.nameEn;
    const toName = lang === 'bn' ? units[toUnitIndex]?.nameBn : units[toUnitIndex]?.nameEn;
    const text = `${inputValue} ${fromName} = ${result.toLocaleString(undefined, { maximumFractionDigits: 6 })} ${toName}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
          <Scale className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {lang === 'bn' ? 'সার্বজনীন ইউনিট কনভার্টার' : 'Universal Multi-Unit Converter'}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'bn' 
              ? 'দৈর্ঘ্য, ভর, তাপমাত্রা, জমির হিসাব (শতক/কাঠা/বিঘা), ডেটা এবং তরল আয়তন রূপান্তর' 
              : 'Convert 8+ domains including Length, Weight, Land area, Temperature, Speed & Bytes'}
          </p>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none">
        {(Object.keys(CATEGORIES_DATA) as UnitCategory[]).map((catKey) => {
          const cat = CATEGORIES_DATA[catKey];
          const isActive = category === catKey;
          return (
            <button
              key={catKey}
              onClick={() => {
                setCategory(catKey);
                setFromUnitIndex(0);
                setToUnitIndex(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                isActive 
                  ? 'bg-teal-600 text-white shadow-sm' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {lang === 'bn' ? cat.nameBn : cat.nameEn}
            </button>
          );
        })}
      </div>

      {/* Conversion Inputs */}
      <div className="space-y-4">
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">
            {lang === 'bn' ? 'মান বা সংখ্যা লিখুন:' : 'Enter Value to Convert:'}
          </label>
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(parseFloat(e.target.value) || 0)}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold text-base focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[1fr,auto,1fr] gap-2 items-center">
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">
              {lang === 'bn' ? 'এই একক থেকে (From):' : 'From Unit:'}
            </label>
            <select
              value={fromUnitIndex}
              onChange={(e) => setFromUnitIndex(parseInt(e.target.value))}
              className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none"
            >
              {units.map((u, idx) => (
                <option key={u.id} value={idx}>
                  {lang === 'bn' ? u.nameBn : u.nameEn}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-center pt-5">
            <button
              onClick={swapUnits}
              title="Swap Units"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all cursor-pointer"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">
              {lang === 'bn' ? 'এই এককে (To):' : 'To Unit:'}
            </label>
            <select
              value={toUnitIndex}
              onChange={(e) => setToUnitIndex(parseInt(e.target.value))}
              className="w-full px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none"
            >
              {units.map((u, idx) => (
                <option key={u.id} value={idx}>
                  {lang === 'bn' ? u.nameBn : u.nameEn}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Big Conversion Display */}
        <div className="p-4 bg-teal-50/60 border border-teal-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs text-teal-800 font-semibold mb-1">
              {lang === 'bn' ? 'রূপান্তরিত ফলাফল:' : 'Calculated Conversion:'}
            </div>
            <div className="text-xl sm:text-2xl font-black text-teal-950 font-mono">
              {result.toLocaleString(undefined, { maximumFractionDigits: 6 })}
              <span className="text-sm font-semibold text-teal-700 ml-1.5 font-sans">
                {lang === 'bn' ? units[toUnitIndex]?.nameBn : units[toUnitIndex]?.nameEn}
              </span>
            </div>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-teal-300 text-teal-800 rounded-lg text-xs font-bold shadow-sm hover:bg-teal-50 transition-all cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? (lang === 'bn' ? 'কপি হয়েছে!' : 'Copied!') : (lang === 'bn' ? 'ফলাফল কপি' : 'Copy')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
