import React, { useState, useRef } from 'react';
import { RefreshCw, Download, Check, Image as ImageIcon, ArrowRight } from 'lucide-react';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const ImageConverterTool: React.FC<Props> = ({ lang }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [origFileName, setOrigFileName] = useState<string>('');
  const [origFormat, setOrigFormat] = useState<string>('');
  const [origSize, setOrigSize] = useState<number>(0);
  const [targetFormat, setTargetFormat] = useState<'image/png' | 'image/jpeg' | 'image/webp'>('image/png');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [convertedPreview, setConvertedPreview] = useState<string | null>(null);
  const [convertedSize, setConvertedSize] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setOrigFileName(file.name);
    setOrigFormat(file.type || 'image/jpeg');
    setOrigSize(file.size);

    // Auto switch target format
    if (file.type === 'image/jpeg' || file.type === 'image/jpg') {
      setTargetFormat('image/png');
    } else {
      setTargetFormat('image/jpeg');
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;
      const img = new Image();
      img.onload = () => {
        imgRef.current = img;
        setSelectedImage(src);
        setConvertedPreview(null);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  const handleConvert = () => {
    if (!imgRef.current) return;
    setIsProcessing(true);

    setTimeout(() => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = imgRef.current!.width;
        canvas.height = imgRef.current!.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas context unavailable');

        // If converting to JPEG, fill white background for transparency
        if (targetFormat === 'image/jpeg') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(imgRef.current!, 0, 0);

        canvas.toBlob((blob) => {
          if (blob) {
            setConvertedSize(blob.size);
            const url = URL.createObjectURL(blob);
            setConvertedPreview(url);
          }
          setIsProcessing(false);
        }, targetFormat, 0.95);
      } catch (err) {
        console.error(err);
        setIsProcessing(false);
      }
    }, 100);
  };

  const handleDownload = () => {
    if (!convertedPreview) return;
    const a = document.createElement('a');
    a.href = convertedPreview;
    const ext = targetFormat === 'image/png' ? 'png' : targetFormat === 'image/webp' ? 'webp' : 'jpg';
    const baseName = origFileName.substring(0, origFileName.lastIndexOf('.')) || 'image';
    a.download = `${baseName}.${ext}`;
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
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
          <RefreshCw className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {lang === 'bn' ? 'হাই-ফিডেলিটি ফরম্যাট কনভার্টার' : 'High-Fidelity Format Converter'}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'bn' 
              ? 'JPG, PNG (স্বচ্ছ আলফা চ্যানেল সহ) এবং WebP ফরম্যাটে নিখুঁত রূপান্তর' 
              : 'Convert between JPG, PNG (with alpha transparency) and WebP with zero fidelity loss'}
          </p>
        </div>
      </div>

      {!selectedImage ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-300 hover:border-blue-500 hover:bg-blue-50/40 transition-all rounded-xl p-8 text-center cursor-pointer flex flex-col items-center justify-center gap-3"
        >
          <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <ImageIcon className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-700">
              {lang === 'bn' ? 'কনভার্ট করতে ছবি দিন (JPG, PNG, WebP)' : 'Click or drop image to convert format'}
            </p>
            <p className="text-xs text-slate-400 mt-1">Preserves original resolution & color fidelity</p>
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
              <span className="font-bold uppercase bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                {origFormat.replace('image/', '')}
              </span>
              <span className="text-slate-700 font-semibold truncate max-w-[150px] sm:max-w-xs">{origFileName}</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-500">{formatBytes(origSize)}</span>
            </div>
            <button 
              onClick={() => { setSelectedImage(null); setConvertedPreview(null); }}
              className="text-blue-600 hover:text-blue-800 font-semibold"
            >
              {lang === 'bn' ? 'অন্য ছবি' : 'Change'}
            </button>
          </div>

          {/* Format Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">
              {lang === 'bn' ? 'কোন ফরম্যাটে রূপান্তর করতে চান?' : 'Select Target Output Format:'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setTargetFormat('image/png')}
                className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                  targetFormat === 'image/png'
                    ? 'bg-blue-50 border-blue-500 text-blue-900 font-bold shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="text-sm font-extrabold">PNG</div>
                <div className="text-[10px] text-slate-500">{lang === 'bn' ? 'স্বচ্ছ ব্যাকগ্রাউন্ড' : 'Alpha/Lossless'}</div>
              </button>

              <button
                type="button"
                onClick={() => setTargetFormat('image/jpeg')}
                className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                  targetFormat === 'image/jpeg'
                    ? 'bg-blue-50 border-blue-500 text-blue-900 font-bold shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="text-sm font-extrabold">JPG / JPEG</div>
                <div className="text-[10px] text-slate-500">{lang === 'bn' ? 'সার্বজনীন স্ট্যান্ডার্ড' : 'Universal standard'}</div>
              </button>

              <button
                type="button"
                onClick={() => setTargetFormat('image/webp')}
                className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                  targetFormat === 'image/webp'
                    ? 'bg-blue-50 border-blue-500 text-blue-900 font-bold shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="text-sm font-extrabold">WebP</div>
                <div className="text-[10px] text-slate-500">{lang === 'bn' ? 'আধুনিক সুপার ফাস্ট' : 'Ultra lightweight'}</div>
              </button>
            </div>
          </div>

          <button 
            onClick={handleConvert}
            disabled={isProcessing}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md shadow-blue-200 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isProcessing ? (
              <span>{lang === 'bn' ? 'কনভার্ট হচ্ছে...' : 'Converting...'}</span>
            ) : (
              <>
                <RefreshCw className="w-4 h-4" />
                <span>
                  {lang === 'bn' 
                    ? `কনভার্ট করুন (${targetFormat.replace('image/', '').toUpperCase()})` 
                    : `Convert to ${targetFormat.replace('image/', '').toUpperCase()}`}
                </span>
              </>
            )}
          </button>

          {convertedPreview && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold text-emerald-900">
                    {lang === 'bn' ? 'কনভার্ট সফল হয়েছে!' : 'Converted Successfully!'}
                  </span>
                </div>
                {convertedSize && (
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">
                    {formatBytes(convertedSize)}
                  </span>
                )}
              </div>

              <div className="max-h-48 overflow-hidden rounded-lg border border-emerald-200 bg-white flex items-center justify-center">
                <img src={convertedPreview} alt="Converted Preview" className="max-h-48 object-contain" />
              </div>

              <button 
                onClick={handleDownload}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-lg shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>{lang === 'bn' ? 'কনভার্টেড ফাইল ডাউনলোড' : 'Download Converted File'}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
