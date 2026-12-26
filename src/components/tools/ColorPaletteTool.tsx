import React, { useState, useRef } from 'react';
import {
  Palette,
  Copy,
  Check,
  RefreshCw,
  Sparkles,
  Upload,
  Layers,
  Download,
  Share2,
} from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

interface ColorInfo {
  hex: string;
  name: string;
}

export const ColorPaletteTool: React.FC<Props> = ({ lang }) => {
  const [colors, setColors] = useState<ColorInfo[]>([
    { hex: '#4F46E5', name: 'Indigo Core' },
    { hex: '#06B6D4', name: 'Cyan Glow' },
    { hex: '#10B981', name: 'Emerald Prime' },
    { hex: '#F59E0B', name: 'Amber Burst' },
    { hex: '#EC4899', name: 'Rose Vivid' },
  ]);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [imageColors, setImageColors] = useState<string[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const generateRandomPalette = () => {
    const newColors: ColorInfo[] = [];
    const names = ['Vivid Shade', 'Deep Contrast', 'Electric Tone', 'Velvet Hue', 'Radiant Light'];
    for (let i = 0; i < 5; i++) {
      const hex = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase();
      newColors.push({ hex, name: names[i] });
    }
    setColors(newColors);
  };

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, img.width, img.height).data;
        const extracted: string[] = [];
        const step = Math.floor(imgData.length / 24);

        for (let i = 0; i < imgData.length && extracted.length < 8; i += step * 4) {
          const r = imgData[i];
          const g = imgData[i + 1];
          const b = imgData[i + 2];
          const hex = `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()}`;
          if (!extracted.includes(hex)) extracted.push(hex);
        }

        setImageColors(extracted);
        if (extracted.length >= 5) {
          setColors(extracted.slice(0, 5).map((hex, idx) => ({ hex, name: `Image Shade ${idx + 1}` })));
        }
      };
      img.src = ev.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const hexToRgb = (hex: string) => {
    const bigint = parseInt(hex.replace('#', ''), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-50 text-purple-700 border border-purple-200 rounded-full text-xs font-bold mb-2">
            <Palette className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'কালার প্যালেট ও এক্সট্রাক্টর' : 'Color Studio & Palette Extractor'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {lang === 'bn' ? 'স্মার্ট কালার প্যালেট জেনারেটর' : 'Smart Color Palette & Palette Generator'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {lang === 'bn'
              ? 'ওয়েবসাইট ও গ্রাফিক্স ডিজাইনের জন্য পারফেক্ট কালার কম্বিনেশন তৈরি করুন বা ছবি থেকে কালার এক্সট্রাক্ট করুন।'
              : 'Generate harmonic palettes or extract dominant color shades directly from any uploaded image.'}
          </p>
        </div>

        <button
          type="button"
          onClick={generateRandomPalette}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs shrink-0"
        >
          <RefreshCw className="w-4 h-4" />
          <span>{lang === 'bn' ? 'নতুন প্যালেট (Space/Click)' : 'Generate New Palette'}</span>
        </button>
      </div>

      <canvas ref={canvasRef} className="hidden" />

      {/* Palette Visual Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 h-48 sm:h-64 rounded-3xl overflow-hidden p-2 bg-slate-100 border border-slate-200">
        {colors.map((c) => {
          const isCopied = copiedHex === c.hex;
          return (
            <div
              key={c.hex}
              onClick={() => copyToClipboard(c.hex)}
              className="relative rounded-2xl flex flex-col justify-between p-3.5 text-white transition-all transform hover:scale-[1.02] cursor-pointer shadow-sm group"
              style={{ backgroundColor: c.hex }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-black/25 backdrop-blur-xs">
                  {c.name}
                </span>
                <span className="p-1 rounded-lg bg-black/25 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                </span>
              </div>

              <div className="space-y-1">
                <div className="font-mono font-black text-sm sm:text-base tracking-wide drop-shadow-xs">
                  {c.hex}
                </div>
                <div className="text-[10px] text-white/80 font-mono">
                  {hexToRgb(c.hex)}
                </div>
                {isCopied && (
                  <div className="text-[10px] font-bold text-emerald-200">
                    {lang === 'bn' ? 'কপি হয়েছে!' : 'HEX Copied!'}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Extract Colors from Image */}
      <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-600" />
            <span className="text-xs font-bold text-slate-800">
              {lang === 'bn' ? 'ছবি থেকে কালার এক্সট্রাক্ট করুন:' : 'Extract Dominant Colors from Image:'}
            </span>
          </div>
          <label className="px-3 py-1.5 bg-white border border-slate-300 hover:border-purple-500 rounded-xl text-xs font-bold text-slate-700 cursor-pointer transition-all flex items-center gap-1.5 shadow-xs">
            <Upload className="w-3.5 h-3.5 text-purple-600" />
            <span>{lang === 'bn' ? 'ছবি আপলোড' : 'Upload Image'}</span>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
        </div>

        {imageColors.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap pt-2">
            {imageColors.map((hex) => (
              <button
                key={hex}
                onClick={() => copyToClipboard(hex)}
                className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-800 shadow-xs hover:border-purple-400 cursor-pointer"
              >
                <span className="w-4 h-4 rounded-full border" style={{ backgroundColor: hex }} />
                <span>{hex}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
