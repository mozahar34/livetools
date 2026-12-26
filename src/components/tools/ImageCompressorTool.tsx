import React, { useState, useRef } from 'react';
import { Minimize2, Download, Check, Image as ImageIcon, Sparkles } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const ImageCompressorTool: React.FC<Props> = ({ lang }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [origSize, setOrigSize] = useState<number>(0);
  const [origWidth, setOrigWidth] = useState<number>(0);
  const [origHeight, setOrigHeight] = useState<number>(0);
  const [quality, setQuality] = useState<number>(75);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [compressedPreview, setCompressedPreview] = useState<string | null>(null);
  const [compressedSize, setCompressedSize] = useState<number | null>(null);
  const [savedPercent, setSavedPercent] = useState<number>(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setOrigSize(file.size);
    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;
      const img = new Image();
      img.onload = () => {
        imgRef.current = img;
        setOrigWidth(img.width);
        setOrigHeight(img.height);
        setSelectedImage(src);
        setCompressedPreview(null);
        setCompressedSize(null);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  const handleCompress = () => {
    if (!imgRef.current) return;
    setIsProcessing(true);

    setTimeout(() => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = imgRef.current!.width;
        canvas.height = imgRef.current!.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas context unavailable');

        ctx.drawImage(imgRef.current!, 0, 0);

        canvas.toBlob((blob) => {
          if (blob) {
            setCompressedSize(blob.size);
            const saved = Math.max(0, Math.round(((origSize - blob.size) / origSize) * 100));
            setSavedPercent(saved);
            const url = URL.createObjectURL(blob);
            setCompressedPreview(url);
          }
          setIsProcessing(false);
        }, 'image/jpeg', quality / 100);
      } catch (err) {
        console.error(err);
        setIsProcessing(false);
      }
    }, 100);
  };

  const handleDownload = () => {
    if (!compressedPreview) return;
    const a = document.createElement('a');
    a.href = compressedPreview;
    a.download = `livetool-compressed-q${quality}.jpg`;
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
        <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
          <Minimize2 className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {lang === 'bn' ? 'স্মার্ট ইমেজ কম্প্রেসর' : 'Smart Image Compressor'}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'bn' 
              ? 'ছবির রেজোলিউশন ও স্পষ্টতা নষ্ট না করে ফাইল সাইজ ৯০% পর্যন্ত কমান' 
              : 'Reduce image file size up to 90% without visible quality degradation'}
          </p>
        </div>
      </div>

      {!selectedImage ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-300 hover:border-amber-500 hover:bg-amber-50/40 transition-all rounded-xl p-8 text-center cursor-pointer flex flex-col items-center justify-center gap-3"
        >
          <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <ImageIcon className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-700">
              {lang === 'bn' ? 'কম্প্রেস করতে ছবি নির্বাচন করুন' : 'Click or drop image to compress'}
            </p>
            <p className="text-xs text-slate-400 mt-1">Supports JPG, PNG, WebP (Fast local processing)</p>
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
          <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">{lang === 'bn' ? 'মূল সাইজ:' : 'Original:'}</span>
              <span className="text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                {formatBytes(origSize)}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-500">{origWidth} × {origHeight} px</span>
            </div>
            <button 
              onClick={() => { setSelectedImage(null); setCompressedPreview(null); }}
              className="text-amber-600 hover:text-amber-800 font-semibold"
            >
              {lang === 'bn' ? 'অন্য ছবি' : 'Change'}
            </button>
          </div>

          {/* Quality Slider */}
          <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700">
                {lang === 'bn' ? 'কোয়ালিটি ও কম্প্রেশন লেভেল:' : 'Target Quality & Level:'}
              </label>
              <span className="text-xs font-bold px-2.5 py-1 bg-amber-600 text-white rounded-md">
                {quality}%
              </span>
            </div>
            <input 
              type="range" 
              min="15" 
              max="95" 
              value={quality} 
              onChange={(e) => setQuality(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600" 
            />
            <div className="flex justify-between text-[11px] text-slate-400 font-medium">
              <span>{lang === 'bn' ? 'সর্বোচ্চ সাইজ সেভ (15%)' : 'Max Compression (15%)'}</span>
              <span>{lang === 'bn' ? 'ভারসাম্যপূর্ণ (75% রিকমেন্ডেড)' : 'Balanced (75% Recommended)'}</span>
              <span>{lang === 'bn' ? 'সর্বোচ্চ মান (95%)' : 'Ultra High (95%)'}</span>
            </div>
          </div>

          <button 
            onClick={handleCompress}
            disabled={isProcessing}
            className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm rounded-xl shadow-md shadow-amber-200 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isProcessing ? (
              <span>{lang === 'bn' ? 'কম্প্রেস হচ্ছে...' : 'Optimizing Image...'}</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>{lang === 'bn' ? 'কম্প্রেস করুন' : 'Compress & Optimize Now'}</span>
              </>
            )}
          </button>

          {compressedPreview && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold text-emerald-900">
                    {lang === 'bn' ? 'কম্প্রেস সম্পন্ন!' : 'Compression Complete!'}
                  </span>
                </div>
                {compressedSize && (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="line-through text-slate-400">{formatBytes(origSize)}</span>
                    <span className="font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">
                      {formatBytes(compressedSize)} ({savedPercent}% Saved)
                    </span>
                  </div>
                )}
              </div>

              <div className="max-h-48 overflow-hidden rounded-lg border border-emerald-200 bg-white flex items-center justify-center">
                <img src={compressedPreview} alt="Compressed Preview" className="max-h-48 object-contain" />
              </div>

              <button 
                onClick={handleDownload}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-lg shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>{lang === 'bn' ? 'কম্প্রেসড ছবি ডাউনলোড করুন' : 'Download Compressed Image'}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
