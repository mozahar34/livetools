import React, { useState, useRef } from 'react';
import { Crop, Download, Check, Image as ImageIcon } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const ImageCropperTool: React.FC<Props> = ({ lang }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [origWidth, setOrigWidth] = useState<number>(0);
  const [origHeight, setOrigHeight] = useState<number>(0);
  const [aspect, setAspect] = useState<'free' | '1:1' | '16:9' | '4:3' | '9:16'>('1:1');
  const [cropW, setCropW] = useState<number>(500);
  const [cropH, setCropH] = useState<number>(500);
  const [croppedPreview, setCroppedPreview] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;
      const img = new Image();
      img.onload = () => {
        imgRef.current = img;
        setOrigWidth(img.width);
        setOrigHeight(img.height);
        const minDim = Math.min(img.width, img.height);
        setCropW(minDim);
        setCropH(minDim);
        setSelectedImage(src);
        setCroppedPreview(null);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  const applyAspectRatio = (ratio: 'free' | '1:1' | '16:9' | '4:3' | '9:16') => {
    setAspect(ratio);
    if (!origWidth || !origHeight) return;

    if (ratio === '1:1') {
      const dim = Math.min(origWidth, origHeight);
      setCropW(dim);
      setCropH(dim);
    } else if (ratio === '16:9') {
      let w = origWidth;
      let h = Math.round((w * 9) / 16);
      if (h > origHeight) {
        h = origHeight;
        w = Math.round((h * 16) / 9);
      }
      setCropW(w);
      setCropH(h);
    } else if (ratio === '4:3') {
      let w = origWidth;
      let h = Math.round((w * 3) / 4);
      if (h > origHeight) {
        h = origHeight;
        w = Math.round((h * 4) / 3);
      }
      setCropW(w);
      setCropH(h);
    } else if (ratio === '9:16') {
      let h = origHeight;
      let w = Math.round((h * 9) / 16);
      if (w > origWidth) {
        w = origWidth;
        h = Math.round((w * 16) / 9);
      }
      setCropW(w);
      setCropH(h);
    }
  };

  const handleCrop = () => {
    if (!imgRef.current) return;
    const img = imgRef.current;

    const finalW = Math.min(cropW, img.width);
    const finalH = Math.min(cropH, img.height);
    const sx = (img.width - finalW) / 2;
    const sy = (img.height - finalH) / 2;

    const canvas = document.createElement('canvas');
    canvas.width = finalW;
    canvas.height = finalH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, sx, sy, finalW, finalH, 0, 0, finalW, finalH);

    canvas.toBlob((blob) => {
      if (blob) {
        setCroppedPreview(URL.createObjectURL(blob));
      }
    }, 'image/png');
  };

  const handleDownload = () => {
    if (!croppedPreview) return;
    const a = document.createElement('a');
    a.href = croppedPreview;
    a.download = `livetool-cropped-${cropW}x${cropH}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
          <Crop className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {lang === 'bn' ? 'প্রিসিশন ইমেজ ক্রপার' : 'Precision Image Cropper'}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'bn' ? 'সোশ্যাল মিডিয়া ও কাস্টম অ্যাসপেক্ট রেশিওতে ছবির অংশ ক্রপ করুন' : 'Crop images with standard social aspect ratios (1:1, 16:9, 9:16) or custom sizes'}
          </p>
        </div>
      </div>

      {!selectedImage ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-300 hover:border-purple-500 hover:bg-purple-50/40 transition-all rounded-xl p-8 text-center cursor-pointer flex flex-col items-center justify-center gap-3"
        >
          <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <ImageIcon className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-700">
              {lang === 'bn' ? 'ক্রপ করতে ছবি নির্বাচন করুন' : 'Click or drop image to crop'}
            </p>
            <p className="text-xs text-slate-400 mt-1">Automatic high-resolution center alignment</p>
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
            <span className="text-slate-600">{lang === 'bn' ? 'মূল মাপ:' : 'Source:'} {origWidth} × {origHeight} px</span>
            <button onClick={() => { setSelectedImage(null); setCroppedPreview(null); }} className="text-purple-600 font-semibold">
              {lang === 'bn' ? 'অন্য ছবি' : 'Change Image'}
            </button>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-2">{lang === 'bn' ? 'অনুপাত (Aspect Ratio):' : 'Aspect Ratio:'}</label>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => applyAspectRatio('1:1')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${aspect === '1:1' ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-50 text-slate-700'}`}>1:1 (Square / DP)</button>
              <button onClick={() => applyAspectRatio('16:9')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${aspect === '16:9' ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-50 text-slate-700'}`}>16:9 (Landscape / YouTube)</button>
              <button onClick={() => applyAspectRatio('9:16')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${aspect === '9:16' ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-50 text-slate-700'}`}>9:16 (Story / Reels / TikTok)</button>
              <button onClick={() => applyAspectRatio('4:3')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${aspect === '4:3' ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-50 text-slate-700'}`}>4:3 (Classic)</button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1">{lang === 'bn' ? 'ক্রপ প্রস্থ (Width px)' : 'Crop Width (px)'}</label>
              <input 
                type="number" 
                value={cropW} 
                onChange={(e) => setCropW(parseInt(e.target.value) || 0)} 
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none" 
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1">{lang === 'bn' ? 'ক্রপ উচ্চতা (Height px)' : 'Crop Height (px)'}</label>
              <input 
                type="number" 
                value={cropH} 
                onChange={(e) => setCropH(parseInt(e.target.value) || 0)} 
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none" 
              />
            </div>
          </div>

          <button 
            onClick={handleCrop}
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Crop className="w-4 h-4" />
            <span>{lang === 'bn' ? 'ক্রপ করুন ও প্রিভিউ দেখুন' : 'Apply Center Crop'}</span>
          </button>

          {croppedPreview && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-900">{lang === 'bn' ? 'ক্রপ সম্পন্ন!' : 'Cropped!'} ({cropW} × {cropH} px)</span>
              </div>
              <div className="max-h-48 overflow-hidden rounded-lg border border-emerald-200 bg-white flex items-center justify-center">
                <img src={croppedPreview} alt="Cropped Preview" className="max-h-48 object-contain" />
              </div>
              <button 
                onClick={handleDownload}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-lg flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>{lang === 'bn' ? 'ক্রপ করা ছবি ডাউনলোড করুন' : 'Download Cropped Image'}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
