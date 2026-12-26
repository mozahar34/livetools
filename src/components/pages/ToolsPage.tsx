import React, { useState, useRef } from 'react';
import { ALL_TOOLS } from '../../data/toolsData';
import { ToolCategory, Language } from '../../types';
import { 
  Search, 
  Sparkles, 
  Maximize2, 
  Minimize2, 
  RefreshCw, 
  Crop, 
  Scale, 
  Cake, 
  Activity, 
  PiggyBank, 
  Receipt, 
  Tag, 
  Percent, 
  Calculator, 
  FileText, 
  Type, 
  AlignLeft, 
  Hash, 
  QrCode, 
  Lock,
  ArrowRight,
  Palette,
  FileCode,
  Zap,
  Wand2
} from 'lucide-react';
import { GlobalCoverBanner } from '../GlobalCoverBanner';
import { ImageBgRemoverTool } from '../tools/ImageBgRemoverTool';
import { ImageEnhancerTool } from '../tools/ImageEnhancerTool';
import { ImageResizerTool } from '../tools/ImageResizerTool';
import { ImageCompressorTool } from '../tools/ImageCompressorTool';
import { ImageConverterTool } from '../tools/ImageConverterTool';
import { ImageCropperTool } from '../tools/ImageCropperTool';
import { MultiUnitConverterTool } from '../tools/MultiUnitConverterTool';
import { AgeCalculatorTool } from '../tools/AgeCalculatorTool';
import { BMICalculatorTool } from '../tools/BMICalculatorTool';
import { FinancialCalculatorTool } from '../tools/FinancialCalculatorTool';
import { WordCounterTool } from '../tools/WordCounterTool';
import { CaseConverterTool } from '../tools/CaseConverterTool';
import { TextCleanersTool } from '../tools/TextCleanersTool';
import { NumberExtractorTool } from '../tools/NumberExtractorTool';
import { ColorPaletteTool } from '../tools/ColorPaletteTool';
import { JsonFormatterTool } from '../tools/JsonFormatterTool';
import { QRCodeGeneratorTool } from '../tools/QRCodeGeneratorTool';
import { PasswordGeneratorTool } from '../tools/PasswordGeneratorTool';
import { ReviewsSection } from '../ReviewsSection';
import { FeedbackBoard } from '../FeedbackBoard';

interface Props {
  lang: Language;
  onSelectContact: () => void;
}

export const ToolsPage: React.FC<Props> = ({ lang, onSelectContact }) => {
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeToolId, setActiveToolId] = useState<string>('image-bg-remover');
  const toolsSectionRef = useRef<HTMLDivElement | null>(null);

  const filteredTools = ALL_TOOLS.filter((tool) => {
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      tool.nameEn.toLowerCase().includes(q) ||
      tool.nameBn.toLowerCase().includes(q) ||
      tool.descEn.toLowerCase().includes(q) ||
      tool.descBn.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const scrollToTools = () => {
    if (toolsSectionRef.current) {
      toolsSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const selectAndScrollToTool = (toolId: string) => {
    setActiveToolId(toolId);
    scrollToTools();
  };

  const getToolIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'Maximize2': return <Maximize2 className="w-5 h-5" />;
      case 'Minimize2': return <Minimize2 className="w-5 h-5" />;
      case 'RefreshCw': return <RefreshCw className="w-5 h-5" />;
      case 'Crop': return <Crop className="w-5 h-5" />;
      case 'Scale': return <Scale className="w-5 h-5" />;
      case 'Cake': return <Cake className="w-5 h-5" />;
      case 'Activity': return <Activity className="w-5 h-5" />;
      case 'PiggyBank': return <PiggyBank className="w-5 h-5" />;
      case 'FileText': return <FileText className="w-5 h-5" />;
      case 'Type': return <Type className="w-5 h-5" />;
      case 'AlignLeft': return <AlignLeft className="w-5 h-5" />;
      case 'Hash': return <Hash className="w-5 h-5" />;
      case 'Palette': return <Palette className="w-5 h-5" />;
      case 'FileCode': return <FileCode className="w-5 h-5" />;
      case 'QrCode': return <QrCode className="w-5 h-5" />;
      case 'Lock': return <Lock className="w-5 h-5" />;
      default: return <Calculator className="w-5 h-5" />;
    }
  };

  const renderActiveToolComponent = () => {
    switch (activeToolId) {
      case 'image-bg-remover': return <ImageBgRemoverTool lang={lang} />;
      case 'image-enhancer': return <ImageEnhancerTool lang={lang} />;
      case 'image-resizer': return <ImageResizerTool lang={lang} />;
      case 'image-compressor': return <ImageCompressorTool lang={lang} />;
      case 'image-converter': return <ImageConverterTool lang={lang} />;
      case 'image-cropper': return <ImageCropperTool lang={lang} />;
      case 'multi-unit-converter': return <MultiUnitConverterTool lang={lang} />;
      case 'age-calculator': return <AgeCalculatorTool lang={lang} />;
      case 'bmi-calculator': return <BMICalculatorTool lang={lang} />;
      case 'financial-calculator':
      case 'vat-tax-calculator':
      case 'discount-calculator':
      case 'percentage-calculator':
      case 'basic-calculator':
        return <FinancialCalculatorTool lang={lang} />;
      case 'word-counter': return <WordCounterTool lang={lang} />;
      case 'case-converter': return <CaseConverterTool lang={lang} />;
      case 'text-cleaners': return <TextCleanersTool lang={lang} />;
      case 'number-extractor': return <NumberExtractorTool lang={lang} />;
      case 'color-palette': return <ColorPaletteTool lang={lang} />;
      case 'json-formatter': return <JsonFormatterTool lang={lang} />;
      case 'qr-code-generator': return <QRCodeGeneratorTool lang={lang} />;
      case 'password-generator': return <PasswordGeneratorTool lang={lang} />;
      default: return <ImageBgRemoverTool lang={lang} />;
    }
  };

  return (
    <div className="space-y-10">
      {/* 🌟 Global Futuristic Cover Photo Banner */}
      <GlobalCoverBanner
        lang={lang}
        onExploreTools={scrollToTools}
        onSelectTool={selectAndScrollToTool}
      />

      {/* Hero Section & Quick Search */}
      <div ref={toolsSectionRef} className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/30 to-white py-10 sm:py-14 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-indigo-200 shadow-xs mb-3">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
            <span className="text-xs font-bold text-indigo-900">
              {lang === 'bn' ? '১০০% ব্রাউজার প্রসেসিং • কোনো ফাইল বা ডাটা সার্ভারে যায় না' : '100% Client-Side Privacy • Lossless HD Processing'}
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight max-w-3xl mx-auto">
            {lang === 'bn' 
              ? 'দৈনন্দিন কাজের জন্য ২০+ আধুনিক ও নির্ভুল অনলাইন টুলস' 
              : '20+ Everyday High-Precision Online Browser Utilities.'}
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto mt-3">
            {lang === 'bn'
              ? 'এআই ব্যাকগ্রাউন্ড রিমুভার, ৪K কোয়ালিটি এনহ্যান্সার, ইমেজ রিসাইজ, ইউনিট কনভার্টার, আর্থিক হিসাব ও ডেভেলপার টুলস।'
              : 'AI Background Remover, 4K Super-Resolution Enhancer, Lossless Resizer, Multi-Unit & Finance Calculators running in browser.'}
          </p>

          {/* Quick Search */}
          <div className="max-w-xl mx-auto mt-6 relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'bn' ? 'টুলস খুঁজুন (যেমন: background, enhance, resize, convert, age, bmi, unit, json)...' : 'Search 20+ utilities (e.g. background, enhance, compress, convert, age, unit, qr, json)...'}
              className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-slate-200 rounded-2xl text-slate-900 shadow-sm text-xs sm:text-sm font-medium focus:border-indigo-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Category Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none mb-8">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {lang === 'bn' ? 'সকল টুলস (All)' : 'All Utilities'} ({ALL_TOOLS.length})
          </button>
          <button
            onClick={() => setSelectedCategory('image')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === 'image'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ✨ {lang === 'bn' ? 'এআই ও ইমেজ স্যুট' : 'AI & Image Suite'}
          </button>
          <button
            onClick={() => setSelectedCategory('converter')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === 'converter'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            📏 {lang === 'bn' ? 'ইউনিট কনভার্টার' : 'Unit Converters'}
          </button>
          <button
            onClick={() => setSelectedCategory('calc')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === 'calc'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            🧮 {lang === 'bn' ? 'ক্যালকুলেটর' : 'Calculators'}
          </button>
          <button
            onClick={() => setSelectedCategory('text')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === 'text'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            📝 {lang === 'bn' ? 'টেক্সট টুলস' : 'Text Utilities'}
          </button>
          <button
            onClick={() => setSelectedCategory('developer')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === 'developer'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            ⚡ {lang === 'bn' ? 'ডেভেলপার ও সিকিউরিটি' : 'Dev & Security'}
          </button>
        </div>

        {/* 2-Column Responsive Workspace: Active Tool on Left/Top, Catalog on Right/Bottom */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Active Live Tool Interactive Container */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200 uppercase tracking-wide flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'বর্তমানে সক্রিয় টুল' : 'Active Live Tool'}</span>
              </span>
              <span className="text-xs text-slate-400">
                {lang === 'bn' ? 'ক্যাটালগ থেকে যেকোনো টুলে ক্লিক করুন' : 'Click any tool in catalog to switch'}
              </span>
            </div>

            {renderActiveToolComponent()}
          </div>

          {/* Catalog Grid of All Available Tools */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                {lang === 'bn' ? 'টুলস ক্যাটালগ' : 'Tools Directory'} ({filteredTools.length})
              </h2>
            </div>

            <div className="space-y-2.5 max-h-[850px] overflow-y-auto pr-1">
              {filteredTools.map((tool) => {
                const isActive = activeToolId === tool.id;
                return (
                  <div
                    key={tool.id}
                    onClick={() => setActiveToolId(tool.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      isActive
                        ? 'bg-indigo-50/80 border-indigo-500 shadow-sm ring-1 ring-indigo-400'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isActive ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {getToolIcon(tool.iconName)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xs font-bold text-slate-900">
                            {lang === 'bn' ? tool.nameBn : tool.nameEn}
                          </h3>
                          {tool.badge && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                              {tool.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                          {lang === 'bn' ? tool.descBn : tool.descEn}
                        </p>
                      </div>
                    </div>

                    <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'text-indigo-600 translate-x-1' : 'text-slate-300'}`} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 🌟 Community Reviews & Ratings Section */}
        <div className="mt-14 pt-10 border-t border-slate-200">
          <ReviewsSection lang={lang} onSelectContact={onSelectContact} />
        </div>

        {/* 🚀 Feature Request & Roadmap Board */}
        <div className="mt-8 pt-8 border-t border-slate-200">
          <FeedbackBoard lang={lang} onSuggestClick={onSelectContact} />
        </div>

        {/* Suggestion Banner */}
        <div className="mt-14 p-6 sm:p-8 bg-slate-900 text-white rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg font-bold">
              {lang === 'bn' ? 'কোনো নতুন টুলের আইডিয়া আছে?' : 'Have an idea for a new utility?'}
            </h3>
            <p className="text-xs text-slate-400 max-w-xl">
              {lang === 'bn'
                ? 'আমাদের জানান এবং আমরা আপনার পছন্দের টুলটি যোগ করে দেব। ইমেল: Lifetooloffice@gmail.com'
                : 'Suggest a tool or report any bug. Direct email: Lifetooloffice@gmail.com'}
            </p>
          </div>
          <button
            onClick={onSelectContact}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold whitespace-nowrap shadow-md cursor-pointer transition-all"
          >
            {lang === 'bn' ? 'পরামর্শ বা ইস্যু জানান' : 'Suggest / Report Issue'}
          </button>
        </div>
      </div>
    </div>
  );
};
