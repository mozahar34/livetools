import React, { useState } from 'react';
import { PiggyBank, DollarSign, TrendingUp, Percent } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

type TabType = 'emi' | 'interest' | 'discount' | 'vat';

export const FinancialCalculatorTool: React.FC<Props> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<TabType>('emi');

  // Loan EMI State
  const [loanAmount, setLoanAmount] = useState<number>(500000);
  const [loanRate, setLoanRate] = useState<number>(9);
  const [loanTenureYears, setLoanTenureYears] = useState<number>(5);

  // Interest State
  const [principal, setPrincipal] = useState<number>(100000);
  const [interestRate, setInterestRate] = useState<number>(8);
  const [interestYears, setInterestYears] = useState<number>(3);
  const [compoundFreq, setCompoundFreq] = useState<number>(1); // 1 = yearly, 4 = quarterly, 12 = monthly

  // Discount State
  const [originalPrice, setOriginalPrice] = useState<number>(2500);
  const [discountPercent, setDiscountPercent] = useState<number>(20);

  // VAT State
  const [vatPrice, setVatPrice] = useState<number>(1000);
  const [vatRate, setVatRate] = useState<number>(15);

  // EMI Calculations
  const calculateEMI = () => {
    const p = loanAmount;
    const r = loanRate / 12 / 100;
    const n = loanTenureYears * 12;
    if (p <= 0 || r <= 0 || n <= 0) return { emi: 0, totalPayable: 0, totalInterest: 0 };

    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayable = emi * n;
    const totalInterest = totalPayable - p;
    return { emi, totalPayable, totalInterest };
  };

  // Interest Calculations
  const calculateInterest = () => {
    const p = principal;
    const r = interestRate / 100;
    const t = interestYears;
    const n = compoundFreq;

    const simpleInterest = p * r * t;
    const simpleTotal = p + simpleInterest;

    const compoundTotal = p * Math.pow(1 + r / n, n * t);
    const compoundInterest = compoundTotal - p;

    return { simpleInterest, simpleTotal, compoundInterest, compoundTotal };
  };

  const { emi, totalPayable, totalInterest } = calculateEMI();
  const { simpleInterest, simpleTotal, compoundInterest, compoundTotal } = calculateInterest();

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
          <PiggyBank className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {lang === 'bn' ? 'আর্থিক ক্যালকুলেটর (EMI, সুদ, ডিসকাউন্ট ও ভ্যাট)' : 'Financial Suite (EMI, Interest, Discount & VAT)'}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'bn' ? 'ঋণের কিস্তি (EMI), চক্রবৃদ্ধি সুদ, বিক্রয় মূল্য ও ভ্যাটের নিখুঁত হিসাব' : 'Precise Loan Monthly EMI, Simple/Compound Growth, Discounts and VAT'}
          </p>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-3 mb-5 overflow-x-auto">
        <button
          onClick={() => setActiveTab('emi')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
            activeTab === 'emi' ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
          }`}
        >
          {lang === 'bn' ? 'ঋণ / লোন EMI' : 'Loan & Mortgage EMI'}
        </button>
        <button
          onClick={() => setActiveTab('interest')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
            activeTab === 'interest' ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
          }`}
        >
          {lang === 'bn' ? 'সুদ ও মুনাফা (Simple/Compound)' : 'Interest & Growth'}
        </button>
        <button
          onClick={() => setActiveTab('discount')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
            activeTab === 'discount' ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
          }`}
        >
          {lang === 'bn' ? 'ডিসকাউন্ট ও সাশ্রয়' : 'Discount Calculator'}
        </button>
        <button
          onClick={() => setActiveTab('vat')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
            activeTab === 'vat' ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
          }`}
        >
          {lang === 'bn' ? 'ভ্যাট (VAT) ক্যালকুলেটর' : 'VAT / Sales Tax'}
        </button>
      </div>

      {/* Tab 1: EMI */}
      {activeTab === 'emi' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang === 'bn' ? 'লোনের পরিমাণ (Principal):' : 'Loan Amount ($ / ৳):'}
              </label>
              <input
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang === 'bn' ? 'বার্ষিক সুদের হার (%):' : 'Annual Interest Rate (%):'}
              </label>
              <input
                type="number"
                step="0.1"
                value={loanRate}
                onChange={(e) => setLoanRate(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang === 'bn' ? 'মেয়াদ (বছর):' : 'Tenure (Years):'}
              </label>
              <input
                type="number"
                value={loanTenureYears}
                onChange={(e) => setLoanTenureYears(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
              />
            </div>
          </div>

          <div className="p-5 bg-blue-50 border border-blue-200 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div>
              <span className="text-xs font-semibold text-blue-700 block mb-1">
                {lang === 'bn' ? 'প্রতি মাসের কিস্তি (EMI):' : 'Monthly EMI:'}
              </span>
              <span className="text-2xl font-black text-blue-950 font-mono">
                {emi.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
            </div>
            <div>
              <span className="text-xs font-semibold text-blue-700 block mb-1">
                {lang === 'bn' ? 'মোট প্রদেয় সুদ:' : 'Total Interest:'}
              </span>
              <span className="text-2xl font-black text-amber-700 font-mono">
                {totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
            </div>
            <div>
              <span className="text-xs font-semibold text-blue-700 block mb-1">
                {lang === 'bn' ? 'মোট পরিশোধযোগ্য টাকা:' : 'Total Payable Amount:'}
              </span>
              <span className="text-2xl font-black text-slate-900 font-mono">
                {totalPayable.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Interest */}
      {activeTab === 'interest' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang === 'bn' ? 'মূলধন / আসল (Principal):' : 'Principal Amount:'}
              </label>
              <input
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang === 'bn' ? 'সুদের হার (% p.a.):' : 'Interest Rate (%):'}
              </label>
              <input
                type="number"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang === 'bn' ? 'সময় (বছর):' : 'Time Period (Years):'}
              </label>
              <input
                type="number"
                value={interestYears}
                onChange={(e) => setInterestYears(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-xs font-bold text-slate-700 uppercase block mb-2">
                {lang === 'bn' ? 'সরল সুদ (Simple Interest)' : 'Simple Interest'}
              </span>
              <div className="text-xl font-bold text-slate-900 font-mono">
                {lang === 'bn' ? 'সুদ:' : 'Interest:'} {simpleInterest.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </div>
              <div className="text-xs text-slate-500 font-semibold mt-1">
                {lang === 'bn' ? 'মোট ফেরত:' : 'Total Amount:'} {simpleTotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </div>
            </div>

            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
              <span className="text-xs font-bold text-emerald-800 uppercase block mb-2">
                {lang === 'bn' ? 'চক্রবৃদ্ধি মুনাফা (Compound Interest)' : 'Compound Interest (Yearly)'}
              </span>
              <div className="text-xl font-bold text-emerald-950 font-mono">
                {lang === 'bn' ? 'সুদ:' : 'Growth:'} {compoundInterest.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </div>
              <div className="text-xs text-emerald-700 font-semibold mt-1">
                {lang === 'bn' ? 'মোট ম্যাচিউরিটি:' : 'Maturity Amount:'} {compoundTotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Discount */}
      {activeTab === 'discount' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang === 'bn' ? 'মূল দাম (Original Price):' : 'Original Price ($ / ৳):'}
              </label>
              <input
                type="number"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang === 'bn' ? 'ডিসকাউন্ট বা ছাড়ের হার (%):' : 'Discount Percentage (%):'}
              </label>
              <input
                type="number"
                value={discountPercent}
                onChange={(e) => setDiscountPercent(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
              />
            </div>
          </div>

          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div>
              <span className="text-xs font-bold text-amber-800">
                {lang === 'bn' ? 'ছাড়ের পর চূড়ান্ত মূল্য (Final Sale Price):' : 'Final Sale Price:'}
              </span>
              <div className="text-3xl font-black text-amber-950 font-mono">
                {(originalPrice - (originalPrice * discountPercent) / 100).toFixed(2)}
              </div>
            </div>
            <div className="px-4 py-2 bg-white rounded-xl border border-amber-200">
              <span className="text-xs text-slate-500 block">{lang === 'bn' ? 'আপনি সাশ্রয় করলেন:' : 'You Save:'}</span>
              <span className="text-lg font-black text-emerald-600 font-mono">
                {((originalPrice * discountPercent) / 100).toFixed(2)} ({discountPercent}%)
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: VAT */}
      {activeTab === 'vat' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang === 'bn' ? 'টাকার পরিমাণ (Amount):' : 'Amount ($ / ৳):'}
              </label>
              <input
                type="number"
                value={vatPrice}
                onChange={(e) => setVatPrice(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang === 'bn' ? 'ভ্যাট / ট্যাক্স রেট (%):' : 'VAT Rate (%):'}
              </label>
              <input
                type="number"
                value={vatRate}
                onChange={(e) => setVatRate(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-xs font-bold text-slate-700 block mb-1">
                {lang === 'bn' ? 'ভ্যাট যোগ করার পর (Add VAT):' : 'Gross Price (Add VAT):'}
              </span>
              <div className="text-2xl font-black text-slate-900 font-mono">
                {(vatPrice * (1 + vatRate / 100)).toFixed(2)}
              </div>
              <span className="text-xs text-slate-500 font-semibold">
                {lang === 'bn' ? 'ভ্যাটের পরিমাণ:' : 'Tax Amount:'} {((vatPrice * vatRate) / 100).toFixed(2)}
              </span>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-xs font-bold text-slate-700 block mb-1">
                {lang === 'bn' ? 'ভ্যাট বাদ দিয়ে মূল দাম (Extract VAT):' : 'Net Price (Remove VAT):'}
              </span>
              <div className="text-2xl font-black text-slate-900 font-mono">
                {(vatPrice / (1 + vatRate / 100)).toFixed(2)}
              </div>
              <span className="text-xs text-slate-500 font-semibold">
                {lang === 'bn' ? 'অন্তর্ভুক্ত ভ্যাট:' : 'Extracted Tax:'} {(vatPrice - vatPrice / (1 + vatRate / 100)).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
