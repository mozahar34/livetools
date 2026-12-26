import React, { useState, useRef } from 'react';
import { Maximize2, Download, RefreshCw, Check, Image as ImageIcon, Lock, Unlock } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const ImageResizerTool: React.FC<Props> = ({ lang }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [origWidth, setOrigWidth] = useState<number>(0);
  const [origHeight, setOrigHeight] = useState<number>(0);
  const [origSize, setOrigSize] = useState<number>(0);
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [lockRatio, setLockRatio] = useState<boolean>(true);
  const [format, setFormat] = useState<'image/png' | 'image/jpeg' | 'image/webp'>('image/png');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [resizedPreview, setResizedPreview] = useState<string | null>(null);
  const [resizedSize, setResizedSize] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert(lang === 'bn' ? 'অনুগ্রহ করে একটি সঠিক ইমেজ ফাইল নির্বাচন করুন।' : 'Please select a valid image file.');
      return;
    }

    setOrigSize(file.size);
    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;
      const img = new Image();
      img.onload = () => {
        imgRef.current = img;
        setOrigWidth(img.width);
        setOrigHeight(img.height);
        setWidth(img.width);
        setHeight(img.height);
        setSelectedImage(src);
        setResizedPreview(null);
        setResizedSize(null);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  const handleWidthChange = (newWidth: number) => {
    setWidth(newWidth);
    if (lockRatio && origWidth > 0) {
      setHeight(Math.round((newWidth / origWidth) * origHeight));
    }
  };

  const handleHeightChange = (newHeight: number) => {
    setHeight(newHeight);
    if (lockRatio && origHeight > 0) {
      setWidth(Math.round((newHeight / origHeight) * origWidth));
    }
  };

  const applyPreset = (w: number, h: number) => {
    setWidth(w);
    setHeight(h);
  };

  const applyScalePercent = (pct: number) => {
    if (!origWidth || !origHeight) return;
    setWidth(Math.round((origWidth * pct) / 100));
    setHeight(Math.round((origHeight * pct) / 100));
  };

  const handleResize = () => {
    if (!imgRef.current || width <= 0 || height <= 0) return;
    setIsProcessing(true);

    setTimeout(() => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas context unavailable');

        // High quality bicubic resampling
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(imgRef.current!, 0, 0, width, height);

        canvas.toBlob((blob) => {
          if (blob) {
            setResizedSize(blob.size);
            const url = URL.createObjectURL(blob);
            setResizedPreview(url);
          }
          setIsProcessing(false);
        }, format, 0.95);
      } catch (err) {
        console.error(err);
        setIsProcessing(false);
      }
    }, 100);
  };

  const handleDownload = () => {
    if (!resizedPreview) return;
    const a = document.createElement('a');
    a.href = resizedPreview;
    const ext = format === 'image/png' ? 'png' : format === 'image/webp' ? 'webp' : 'jpg';
    a.download = `livetool-resized-${width}x${height}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (bytes / Math.pow(k, i)).toFixed(1) + ' ' + sizes[i];
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
          <Maximize2 className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {lang === 'bn' ? 'এইচডি ইমেজ রিসাইজার (Lossless)' : 'HD Image Resizer (Lossless)'}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'bn' 
              ? 'হাই-কোয়ালিটি স্মুথিং সহ ছবির পিক্সেল বা রেজোলিউশন পরিবর্তন করুন' 
              : 'Resize images with high-definition bicubic smoothing and zero pixelation'}
          </p>
        </div>
      </div>

      {!selectedImage ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-300 hover:border-indigo-500 hover:bg-indigo-50/40 transition-all rounded-xl p-8 text-center cursor-pointer flex flex-col items-center justify-center gap-3"
        >
          <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <ImageIcon className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-700">
              {lang === 'bn' ? 'ছবি নির্বাচন করতে ক্লিক করুন বা টেনে আনুন' : 'Click to upload or drag & drop image'}
            </p>
            <p className="text-xs text-slate-400 mt-1">PNG, JPG, WebP, SVG, BMP (Up to 25MB)</p>
          </div>
          <input 
            ref={fileInputRef} 
            type="file" 
            accept="image/*" 
            className="hidden" 
            onChange={handleFileChange} 
          />
        </div>
      ) : (
        <div className="space-y-5">
          {/* File Info Bar */}
          <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-slate-700">
                {lang === 'bn' ? 'মূল মাপ:' : 'Original:'} {origWidth} × {origHeight} px
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-600">{formatBytes(origSize)}</span>
            </div>
            <button 
              onClick={() => { setSelectedImage(null); setResizedPreview(null); }}
              className="text-indigo-600 hover:text-indigo-800 font-semibold"
            >
              {lang === 'bn' ? 'অন্য ছবি দিন' : 'Change Image'}
            </button>
          </div>

          {/* Quick Presets */}
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              {lang === 'bn' ? 'দ্রুত মাপ নির্বাচন (Presets):' : 'Quick Presets & Scalers:'}
            </label>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => applyScalePercent(50)} className="px-2.5 py-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium">50% Half</button>
              <button onClick={() => applyScalePercent(75)} className="px-2.5 py-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium">75%</button>
              <button onClick={() => applyScalePercent(200)} className="px-2.5 py-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium">200% 2x</button>
              <button onClick={() => applyPreset(1920, 1080)} className="px-2.5 py-1 text-xs bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg font-medium">1080p FHD</button>
              <button onClick={() => applyPreset(1080, 1080)} className="px-2.5 py-1 text-xs bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg font-medium">1:1 Square</button>
              <button onClick={() => applyPreset(1280, 720)} className="px-2.5 py-1 text-xs bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg font-medium">720p HD</button>
            </div>
          </div>

          {/* Custom Dimension Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang === 'bn' ? 'প্রস্থ (Width in px)' : 'Width (Pixels)'}
              </label>
              <input 
                type="number" 
                value={width || ''} 
                onChange={(e) => handleWidthChange(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                min="1"
                max="15000"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                {lang === 'bn' ? 'উচ্চতা (Height in px)' : 'Height (Pixels)'}
              </label>
              <input 
                type="number" 
                value={height || ''} 
                onChange={(e) => handleHeightChange(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                min="1"
                max="15000"
              />
            </div>
          </div>

          {/* Settings Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button 
              type="button"
              onClick={() => setLockRatio(!lockRatio)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                lockRatio ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-slate-50 text-slate-600 border-slate-200'
              }`}
            >
              {lockRatio ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
              {lang === 'bn' ? 'অনুপাত ধরে রাখুন (Aspect Ratio)' : 'Lock Aspect Ratio'}
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">{lang === 'bn' ? 'আউটপুট ফরম্যাট:' : 'Format:'}</span>
              <select 
                value={format} 
                onChange={(e) => setFormat(e.target.value as any)}
                className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 outline-none"
              >
                <option value="image/png">PNG (Lossless)</option>
                <option value="image/jpeg">JPG (Standard)</option>
                <option value="image/webp">WebP (Modern)</option>
              </select>
            </div>
          </div>

          {/* Action Button */}
          <button 
            onClick={handleResize}
            disabled={isProcessing || width <= 0 || height <= 0}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-md shadow-indigo-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {isProcessing ? (
              <span>{lang === 'bn' ? 'রিসাইজ হচ্ছে...' : 'Processing HD Resizing...'}</span>
            ) : (
              <>
                <Maximize2 className="w-4 h-4" />
                <span>{lang === 'bn' ? 'রিসাইজ করুন ও প্রিভিউ দেখুন' : 'Apply Resizing & Generate'}</span>
              </>
            )}
          </button>

          {/* Result & Download Box */}
          {resizedPreview && (
            <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold text-emerald-900">
                    {lang === 'bn' ? 'সফলভাবে তৈরি হয়েছে!' : 'High-Res Ready!'} ({width} × {height} px)
                  </span>
                </div>
                {resizedSize && (
                  <span className="text-xs text-emerald-800 font-semibold">
                    {formatBytes(resizedSize)}
                  </span>
                )}
              </div>

              <div className="max-h-48 overflow-hidden rounded-lg border border-emerald-200 bg-white flex items-center justify-center">
                <img src={resizedPreview} alt="Resized Preview" className="max-h-48 object-contain" />
              </div>

              <button 
                onClick={handleDownload}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-lg shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>{lang === 'bn' ? 'ছবি ডাউনলোড করুন' : 'Download Resized Image'}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
