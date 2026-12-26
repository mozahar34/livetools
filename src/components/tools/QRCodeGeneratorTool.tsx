import React, { useState, useEffect, useRef } from 'react';
import { QrCode, Download, Copy, Check, Sparkles } from 'lucide-react';
import QRCode from 'qrcode';
import { Language } from '../../types';

interface Props {
  lang: Language;
}

export const QRCodeGeneratorTool: React.FC<Props> = ({ lang }) => {
  const [text, setText] = useState<string>('https://livetool.github.io/freetools-bd/');
  const [fgColor, setFgColor] = useState<string>('#0f172a');
  const [bgColor, setBgColor] = useState<string>('#ffffff');
  const [size, setSize] = useState<number>(512);
  const [qrUrl, setQrUrl] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    generateQR();
  }, [text, fgColor, bgColor, size]);

  const generateQR = async () => {
    if (!text.trim()) {
      setQrUrl('');
      return;
    }
    try {
      const dataUrl = await QRCode.toDataURL(text, {
        width: size,
        margin: 2,
        color: {
          dark: fgColor,
          light: bgColor,
        },
        errorCorrectionLevel: 'H',
      });
      setQrUrl(dataUrl);
    } catch (err) {
      console.error(err);
    }
  };

  const downloadQR = () => {
    if (!qrUrl) return;
    const a = document.createElement('a');
    a.href = qrUrl;
    a.download = 'livetool-qrcode-hd.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
          <QrCode className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {lang === 'bn' ? 'এইচডি কিউআর কোড জেনারেটর' : 'High-Res QR Code Generator'}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'bn' ? 'যেকোনো ওয়েবসাইট লিংক বা টেক্সটের জন্য ক্রিস্টাল ক্লিয়ার কিউআর কোড' : 'Generate crystal clear HD QR codes with custom colors and instant PNG download'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr,200px] gap-6 items-center">
        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              {lang === 'bn' ? 'লিংক বা টেক্সট লিখুন:' : 'Enter URL or Text:'}
            </label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="https://yourwebsite.com or text..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1">
                {lang === 'bn' ? 'কিউআর কোডের রঙ:' : 'QR Color:'}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200"
                />
                <span className="text-xs font-mono text-slate-600">{fgColor}</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-600 block mb-1">
                {lang === 'bn' ? 'ব্যাকগ্রাউন্ড রঙ:' : 'Background Color:'}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200"
                />
                <span className="text-xs font-mono text-slate-600">{bgColor}</span>
              </div>
            </div>
          </div>

          <button
            onClick={downloadQR}
            disabled={!qrUrl}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{lang === 'bn' ? 'এইচডি কিউআর কোড ডাউনলোড' : 'Download High-Res QR (PNG)'}</span>
          </button>
        </div>

        {/* QR Preview Box */}
        <div className="flex flex-col items-center justify-center p-4 bg-slate-50 border border-slate-200 rounded-2xl">
          {qrUrl ? (
            <img src={qrUrl} alt="QR Code" className="w-40 h-40 object-contain rounded-xl shadow-xs" />
          ) : (
            <div className="w-40 h-40 flex items-center justify-center text-slate-400 text-xs">
              {lang === 'bn' ? 'টেক্সট লিখুন' : 'Enter text'}
            </div>
          )}
          <span className="text-[11px] text-slate-400 font-semibold mt-2">Error Correction Level H</span>
        </div>
      </div>
    </div>
  );
};
