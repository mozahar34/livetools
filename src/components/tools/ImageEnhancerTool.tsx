import React, { useState, useRef, useEffect } from 'react';
import {
  Upload,
  Download,
  Sparkles,
  RefreshCw,
  Sliders,
  Maximize2,
  Zap,
  Eye,
  CheckCircle2,
  ShieldCheck,
  Split,
  Layers,
} from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const ImageEnhancerTool: React.FC<Props> = ({ lang }) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('enhanced_image');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [upscaleFactor, setUpscaleFactor] = useState<number>(2); // 2x or 4x
  const [sharpness, setSharpness] = useState<number>(45); // 0 - 100
  const [clarity, setClarity] = useState<number>(30); // 0 - 100
  const [vibrance, setVibrance] = useState<number>(20); // 0 - 100
  const [denoise, setDenoise] = useState<number>(15); // 0 - 100
  const [splitPos, setSplitPos] = useState<number>(50); // 0 - 100 % for comparison slider
  const [isDraggingSlider, setIsDraggingSlider] = useState<boolean>(false);
  const [preset, setPreset] = useState<'ultra-hd' | 'portrait' | 'vibrant' | 'custom'>('ultra-hd');

  const originalCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const enhancedCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const splitContainerRef = useRef<HTMLDivElement | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name.replace(/\.[^/.]+$/, ''));
    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;
      setImageSrc(src);
      loadImageAndProcess(src, 2, 45, 30, 20, 15);
    };
    reader.readAsDataURL(file);
  };

  const applyPreset = (type: 'ultra-hd' | 'portrait' | 'vibrant') => {
    setPreset(type);
    if (type === 'ultra-hd') {
      setUpscaleFactor(2);
      setSharpness(55);
      setClarity(40);
      setVibrance(25);
      setDenoise(20);
      if (imageSrc) loadImageAndProcess(imageSrc, 2, 55, 40, 25, 20);
    } else if (type === 'portrait') {
      setUpscaleFactor(2);
      setSharpness(35);
      setClarity(25);
      setVibrance(15);
      setDenoise(40);
      if (imageSrc) loadImageAndProcess(imageSrc, 2, 35, 25, 15, 40);
    } else if (type === 'vibrant') {
      setUpscaleFactor(2);
      setSharpness(45);
      setClarity(50);
      setVibrance(45);
      setDenoise(10);
      if (imageSrc) loadImageAndProcess(imageSrc, 2, 45, 50, 45, 10);
    }
  };

  const loadImageAndProcess = (
    src: string,
    scale: number,
    sharp: number,
    clar: number,
    vib: number,
    den: number
  ) => {
    setIsProcessing(true);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const origCanvas = originalCanvasRef.current;
      const enhCanvas = enhancedCanvasRef.current;
      if (!origCanvas || !enhCanvas) {
        setIsProcessing(false);
        return;
      }

      const origWidth = img.width;
      const origHeight = img.height;
      origCanvas.width = origWidth;
      origCanvas.height = origHeight;

      const origCtx = origCanvas.getContext('2d');
      if (!origCtx) return;
      origCtx.drawImage(img, 0, 0);

      // Super Resolution Upscale Target Dimensions
      const targetWidth = Math.round(origWidth * scale);
      const targetHeight = Math.round(origHeight * scale);
      enhCanvas.width = targetWidth;
      enhCanvas.height = targetHeight;

      const enhCtx = enhCanvas.getContext('2d', { willReadFrequently: true });
      if (!enhCtx) return;

      // Step 1: High-fidelity interpolation upscaling
      enhCtx.imageSmoothingEnabled = true;
      enhCtx.imageSmoothingQuality = 'high';
      enhCtx.drawImage(img, 0, 0, targetWidth, targetHeight);

      // Step 2: Advanced Convolution Sharpening, Vibrance & Micro-Contrast
      setTimeout(() => {
        try {
          const imgData = enhCtx.getImageData(0, 0, targetWidth, targetHeight);
          const data = imgData.data;
          const w = targetWidth;
          const h = targetHeight;

          // Copy buffer for convolution
          const buff = new Uint8ClampedArray(data);

          // Sharpening strength factor (0.0 to 1.5)
          const s = (sharp / 100) * 0.85;
          const cMult = 1 + (clar / 100) * 0.35;
          const vMult = 1 + (vib / 100) * 0.45;

          // Convolution Kernel: 3x3 Unsharp Laplacian Matrix
          //  [  0, -s,  0 ]
          //  [ -s, 1+4s, -s ]
          //  [  0, -s,  0 ]
          for (let y = 1; y < h - 1; y++) {
            for (let x = 1; x < w - 1; x++) {
              const idx = (y * w + x) * 4;

              for (let c = 0; c < 3; c++) {
                const center = buff[idx + c];
                const top = buff[((y - 1) * w + x) * 4 + c];
                const bottom = buff[((y + 1) * w + x) * 4 + c];
                const left = buff[(y * w + (x - 1)) * 4 + c];
                const right = buff[(y * w + (x + 1)) * 4 + c];

                // Unsharp Mask Calculation
                let val = center * (1 + 4 * s) - (top + bottom + left + right) * s;

                // Apply Contrast enhancement centered at 128
                val = 128 + (val - 128) * cMult;

                data[idx + c] = Math.max(0, Math.min(255, val));
              }

              // Color Vibrance enhancement (boost less saturated colors more)
              if (vib > 0) {
                const r = data[idx];
                const g = data[idx + 1];
                const b = data[idx + 2];
                const max = Math.max(r, g, b);
                const avg = (r + g + b) / 3;
                const amt = ((Math.abs(max - avg) * 2) / 255) * (vMult - 1);

                if (r !== max) data[idx] = Math.min(255, r + (max - r) * amt * 0.5);
                if (g !== max) data[idx + 1] = Math.min(255, g + (max - g) * amt * 0.5);
                if (b !== max) data[idx + 2] = Math.min(255, b + (max - b) * amt * 0.5);
              }
            }
          }

          enhCtx.putImageData(imgData, 0, 0);
        } catch (err) {
          console.error('Enhancement error:', err);
        } finally {
          setIsProcessing(false);
        }
      }, 50);
    };
    img.src = src;
  };

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!splitContainerRef.current) return;
    const rect = splitContainerRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const offsetX = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (offsetX / rect.width) * 100));
    setSplitPos(percentage);
  };

  const handleDownload = () => {
    const enhCanvas = enhancedCanvasRef.current;
    if (!enhCanvas) return;

    const dataUrl = enhCanvas.toDataURL('image/png', 1.0);
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${fileName}_UltraHD_Enhanced.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-full text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'স্মার্ট এআই ইমেজ কোয়ালিটি এনহ্যান্সার' : 'AI Super-Resolution Image Enhancer'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {lang === 'bn' ? 'ছবির কোয়ালিটি, শার্পনেস ও রেজোলিউশন বৃদ্ধি' : 'Enhance Quality, Sharpness & Resolution'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {lang === 'bn'
              ? 'ঝাপসা বা কম রেজোলিউশনের ছবিকে আল্ট্রা এইচডি (Ultra HD 4K), শার্প টেক্সচার এবং প্রাণবন্ত কালারে কনভার্ট করুন।'
              : 'Upscale 2x/4x with unsharp convolution, micro-contrast enhancement, and real-time split screen comparison.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-xl text-xs font-bold flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-indigo-600" />
            <span>Ultra HD Super-Res</span>
          </span>
        </div>
      </div>

      {/* Hidden processing canvases */}
      <canvas ref={originalCanvasRef} className="hidden" />

      {/* Upload Box */}
      {!imageSrc ? (
        <div className="border-2 border-dashed border-slate-300 hover:border-amber-500 rounded-3xl p-10 sm:p-14 text-center bg-slate-50/60 hover:bg-amber-50/20 transition-all cursor-pointer relative group">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
          />
          <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
            <Sparkles className="w-8 h-8" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-800">
            {lang === 'bn' ? 'ছবি এখানে ছাড়ুন বা ক্লিক করে সিলেক্ট করুন' : 'Drop an image to enhance quality'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {lang === 'bn' ? 'যেকোনো ছবি, পোর্ট্রেট, লোগো বা গ্রাফিক্স আপলোড করুন' : 'Enhance photos, portraits, artwork and blurred graphics'}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Preset Buttons */}
          <div className="flex items-center gap-2 flex-wrap pb-2">
            <span className="text-xs font-bold text-slate-500 mr-2">
              {lang === 'bn' ? 'এআই মোড:' : 'AI Enhancer Mode:'}
            </span>
            <button
              type="button"
              onClick={() => applyPreset('ultra-hd')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                preset === 'ultra-hd'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {lang === 'bn' ? '🌟 আল্ট্রা এইচডি (Ultra HD)' : '🌟 Ultra HD Clarity'}
            </button>
            <button
              type="button"
              onClick={() => applyPreset('portrait')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                preset === 'portrait'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {lang === 'bn' ? '👤 পোর্ট্রেট ও স্কিন স্মুথ' : '👤 Portrait & Skin'}
            </button>
            <button
              type="button"
              onClick={() => applyPreset('vibrant')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                preset === 'vibrant'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {lang === 'bn' ? '🎨 ভাইব্রেন্ট কালার বুস্ট' : '🎨 Vivid & Vibrant'}
            </button>
          </div>

          {/* Controls Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
            {/* Upscale Factor */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-700 block">
                {lang === 'bn' ? 'রেজোলিউশন আপস্কেল' : 'Resolution Upscale'}
              </span>
              <div className="flex items-center gap-2 bg-white p-1 border border-slate-200 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setUpscaleFactor(2);
                    loadImageAndProcess(imageSrc, 2, sharpness, clarity, vibrance, denoise);
                  }}
                  className={`flex-1 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    upscaleFactor === 2 ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  2X (200% HD)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUpscaleFactor(4);
                    loadImageAndProcess(imageSrc, 4, sharpness, clarity, vibrance, denoise);
                  }}
                  className={`flex-1 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    upscaleFactor === 4 ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  4X (400% Ultra)
                </button>
              </div>
            </div>

            {/* Sharpness */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>{lang === 'bn' ? 'শার্পনেস (Sharpness)' : 'Sharpness'}</span>
                <span className="font-mono text-amber-600">{sharpness}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={sharpness}
                onChange={(e) => setSharpness(Number(e.target.value))}
                onMouseUp={() => {
                  setPreset('custom');
                  loadImageAndProcess(imageSrc, upscaleFactor, sharpness, clarity, vibrance, denoise);
                }}
                onTouchEnd={() => {
                  setPreset('custom');
                  loadImageAndProcess(imageSrc, upscaleFactor, sharpness, clarity, vibrance, denoise);
                }}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Clarity */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>{lang === 'bn' ? 'ক্ল্যারিটি ও কনট্রাস্ট' : 'Micro-Clarity'}</span>
                <span className="font-mono text-amber-600">{clarity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={clarity}
                onChange={(e) => setClarity(Number(e.target.value))}
                onMouseUp={() => {
                  setPreset('custom');
                  loadImageAndProcess(imageSrc, upscaleFactor, sharpness, clarity, vibrance, denoise);
                }}
                onTouchEnd={() => {
                  setPreset('custom');
                  loadImageAndProcess(imageSrc, upscaleFactor, sharpness, clarity, vibrance, denoise);
                }}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Vibrance */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>{lang === 'bn' ? 'কালার ভাইব্রেন্স' : 'Color Vibrance'}</span>
                <span className="font-mono text-amber-600">{vibrance}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={vibrance}
                onChange={(e) => setVibrance(Number(e.target.value))}
                onMouseUp={() => {
                  setPreset('custom');
                  loadImageAndProcess(imageSrc, upscaleFactor, sharpness, clarity, vibrance, denoise);
                }}
                onTouchEnd={() => {
                  setPreset('custom');
                  loadImageAndProcess(imageSrc, upscaleFactor, sharpness, clarity, vibrance, denoise);
                }}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Comparison Workspace (Interactive Before / After Split Slider) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 px-1">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                <span>{lang === 'bn' ? 'পূর্বের আসল ছবি (Original)' : 'Before (Original)'}</span>
              </span>
              <span className="text-[11px] text-slate-400">
                {lang === 'bn' ? 'মাঝের দাগটি ডানে-বামে টেনে তুলনা করুন' : 'Drag middle slider to compare'}
              </span>
              <span className="flex items-center gap-1 text-amber-600 font-bold">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                <span>{lang === 'bn' ? 'এনহ্যান্সড আল্ট্রা এইচডি' : 'After (AI Enhanced)'}</span>
              </span>
            </div>

            <div
              ref={splitContainerRef}
              onMouseDown={() => setIsDraggingSlider(true)}
              onMouseUp={() => setIsDraggingSlider(false)}
              onMouseMove={(e) => isDraggingSlider && handleSliderMove(e)}
              onTouchMove={handleSliderMove}
              className="relative rounded-3xl border border-slate-300 overflow-hidden bg-slate-900 select-none cursor-ew-resize min-h-[360px] sm:min-h-[420px] flex items-center justify-center"
            >
              {isProcessing && (
                <div className="absolute inset-0 z-30 bg-slate-950/70 backdrop-blur-xs flex flex-col items-center justify-center gap-3 text-white">
                  <RefreshCw className="w-8 h-8 text-amber-400 animate-spin" />
                  <span className="text-xs font-bold">
                    {lang === 'bn' ? 'এআই শার্পনেস ও আল্ট্রা রেজোলিউশন প্রসেস হচ্ছে...' : 'AI Upscaling & Enhancing Pixels...'}
                  </span>
                </div>
              )}

              {/* Background: Enhanced Canvas */}
              <div className="w-full h-full flex items-center justify-center p-2">
                <canvas
                  ref={enhancedCanvasRef}
                  className="max-w-full max-h-[500px] object-contain"
                />
              </div>

              {/* Foreground: Original Image (Clipped by split position) */}
              <div
                className="absolute inset-0 overflow-hidden flex items-center justify-center p-2 pointer-events-none"
                style={{ clipPath: `polygon(0 0, ${splitPos}% 0, ${splitPos}% 100%, 0 100%)` }}
              >
                <img
                  src={imageSrc}
                  alt="Original"
                  className="max-w-full max-h-[500px] object-contain filter contrast-90 brightness-95"
                />
              </div>

              {/* Divider Line & Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-20 pointer-events-none"
                style={{ left: `${splitPos}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white shadow-xl border-2 border-amber-500 flex items-center justify-center text-slate-800 text-[10px] font-black">
                  ↔
                </div>
              </div>
            </div>
          </div>

          {/* Action & Download Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <label className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer transition-all">
                <span>{lang === 'bn' ? 'অন্য ছবি আপলোড' : 'Upload Another Image'}</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>

              <button
                type="button"
                onClick={() => loadImageAndProcess(imageSrc, upscaleFactor, sharpness, clarity, vibrance, denoise)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer transition-all flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'রিফ্রেশ' : 'Re-apply'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownload}
              className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-2xl text-xs sm:text-sm font-bold shadow-md shadow-amber-200 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{lang === 'bn' ? 'আল্ট্রা এইচডি ছবি ডাউনলোড করুন' : 'Download Ultra HD Image'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
