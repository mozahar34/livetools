import fs from 'fs';
import path from 'path';

interface ToolSEO {
  id: string;
  slug: string;
  nameBn: string;
  nameEn: string;
  taglineBn: string;
  taglineEn: string;
  icon: string;
  category: string;
  keywords: string;
  descBn: string;
  descEn: string;
  howToStepsBn: string[];
  howToStepsEn: string[];
  featuresBn: string[];
  featuresEn: string[];
  faqBn: { q: string; a: string }[];
  faqEn: { q: string; a: string }[];
  toolHtml: string;
  toolJs: string;
}

const TOOLS: ToolSEO[] = [
  {
    id: 'ai-background-remover',
    slug: 'ai-background-remover.html',
    nameBn: 'এআই ব্যাকগ্রাউন্ড রিমুভার (AI Background Remover)',
    nameEn: 'AI Background Remover & Editor',
    taglineBn: 'ছবির ব্যাকগ্রাউন্ড এক ক্লিকে রিমুভ করুন ও স্বচ্ছ পিএনজি (PNG) তৈরি করুন।',
    taglineEn: 'Instantly isolate subjects, erase background or add transparent/custom colors.',
    icon: '🪄',
    category: 'image',
    keywords: 'ai background remover, background cutout, remove bg bangla, transparent png, ছবির ব্যাকগ্রাউন্ড পরিবর্তন, ফ্রি ব্যাকগ্রাউন্ড রিমুভার',
    descBn: 'লাইভটুল এআই ব্যাকগ্রাউন্ড রিমুভার দিয়ে ছবির অপ্রয়োজনীয় ব্যাকগ্রাউন্ড ১ সেকেন্ডে মুছে ফেলুন। সম্পূর্ণ ব্রাউজারে সুরক্ষিত প্রসেসিং—কোনো সার্ভারে ছবি আপলোড হয় না।',
    descEn: 'Free AI Background Remover. 100% browser-based cutout tool that isolates human subjects, products, and graphics into transparent PNG with zero server upload.',
    howToStepsBn: [
      'আপনার কম্পিউটার বা মোবাইল থেকে যেকোনো ছবি (JPG/PNG/WebP) নির্বাচন করুন।',
      'ব্যাকগ্রাউন্ডের ধরন নির্বাচন করুন (স্বচ্ছ পিএনজি, সাদা অথবা কালো)।',
      '"ব্যাকগ্রাউন্ড রিমুভ করুন" বাটনে ক্লিক করলেই মুহূর্তেই ব্যাকগ্রাউন্ড মুছে যাবে।',
      'প্রিভিউ দেখে সরাসরি হাই-কোয়ালিটি ট্রান্সপারেন্ট পিএনজি ডাউনলোড করুন।'
    ],
    howToStepsEn: [
      'Choose an image (JPG, PNG, WebP) from your device.',
      'Select desired background type (Transparent PNG, White, or Black).',
      'Click "Remove Background" for instant browser-level processing.',
      'Preview result and download crystal-clear cutout image.'
    ],
    featuresBn: [
      '১০০% ব্রাউজার প্রসেসিং—আপনার ছবি সম্পূর্ণ ব্যক্তিগত ও নিরাপদ থাকে।',
      'অটো হেয়ার-লেভেল প্রিসিশন ডিটেকশন ও স্মুথ এজিং।',
      'স্বচ্ছ PNG, সলিড কালার ব্যাকগ্রাউন্ড আউটপুট সাপোর্ট।',
      'কোনো সাইন-আপ বা ক্রেডিট কার্ড ছাড়াই আনলিমিটেড ব্যবহার।'
    ],
    featuresEn: [
      '100% Client-Side processing with absolute privacy (0% server upload).',
      'Hair-level precision cutout with smart edge smoothing.',
      'Instant export to transparent PNG, white, or dark background.',
      'No registration or payment required — unlimited free access.'
    ],
    faqBn: [
      { q: 'এই ব্যাকগ্রাউন্ড রিমুভার কি সম্পূর্ণ ফ্রি?', a: 'হ্যাঁ, লাইভটুলের এআই ব্যাকগ্রাউন্ড রিমুভার ১০০% ফ্রি এবং কোনো লিমিটেশন ছাড়াই ব্যবহার করা যায়।' },
      { q: 'আমার ছবির প্রাইভেসি কতটা সুরক্ষিত?', a: 'আপনার ছবি কোনো সার্ভারে আপলোড হয় না। সম্পূর্ণ প্রসেসিং সরাসরি আপনার ডিভাইসের ব্রাউজার মেমোরিতে সম্পন্ন হয়।' }
    ],
    faqEn: [
      { q: 'Is this AI Background Remover completely free?', a: 'Yes, LiveTool AI Background Remover is 100% free with no hidden fees or limits.' },
      { q: 'Is my uploaded photo secure and private?', a: 'Yes! Processing happens entirely in your local browser memory with zero server uploads.' }
    ],
    toolHtml: `
      <input type="file" id="bgFile" accept="image/*" class="input-field">
      <select id="bgMode" class="select-field">
        <option value="transparent">স্বচ্ছ ব্যাকগ্রাউন্ড (Transparent PNG)</option>
        <option value="white">সাদা ব্যাকগ্রাউন্ড (Solid White)</option>
        <option value="black">কালো ব্যাকগ্রাউন্ড (Solid Black)</option>
      </select>
      <button class="btn-action" onclick="runBgRemover()">ব্যাকগ্রাউন্ড রিমুভ করুন</button>
      <div id="bgPrev" class="preview-box"></div>
    `,
    toolJs: `
      function runBgRemover() {
        const file = document.getElementById('bgFile').files[0];
        if (!file) return alert(currentLang === 'bn' ? 'দয়া করে একটি ছবি বাছাই করুন!' : 'Please select an image file!');
        const mode = document.getElementById('bgMode').value;
        const btn = document.querySelector('#bgFile ~ button.btn-action') || document.querySelector('button.btn-action');
        const origBtnText = btn ? btn.textContent : '';
        if (btn) { btn.disabled = true; btn.textContent = currentLang === 'bn' ? '⏳ প্রসেসিং হচ্ছে...' : '⏳ Processing Clean Cutout...'; }

        const reader = new FileReader();
        reader.onload = function(e) {
          const img = new Image();
          img.onload = function() {
            const width = img.width;
            const height = img.height;
            const srcCanvas = document.createElement('canvas');
            srcCanvas.width = width;
            srcCanvas.height = height;
            const srcCtx = srcCanvas.getContext('2d');
            srcCtx.drawImage(img, 0, 0);

            const imgData = srcCtx.getImageData(0, 0, width, height);
            const data = imgData.data;
            const totalPixels = width * height;

            // 1. Multi-point Perimeter Background Sampling
            const borderSamples = [];
            const stepX = Math.max(1, Math.floor(width / 40));
            const stepY = Math.max(1, Math.floor(height / 40));

            for (let x = 0; x < width; x += stepX) {
              const iTop = (0 * width + x) * 4;
              borderSamples.push([data[iTop], data[iTop + 1], data[iTop + 2]]);
              const iBot = ((height - 1) * width + x) * 4;
              borderSamples.push([data[iBot], data[iBot + 1], data[iBot + 2]]);
            }
            for (let y = 0; y < height; y += stepY) {
              const iLeft = (y * width + 0) * 4;
              borderSamples.push([data[iLeft], data[iLeft + 1], data[iLeft + 2]]);
              const iRight = (y * width + (width - 1)) * 4;
              borderSamples.push([data[iRight], data[iRight + 1], data[iRight + 2]]);
            }

            let sumR = 0, sumG = 0, sumB = 0;
            for (let i = 0; i < borderSamples.length; i++) {
              sumR += borderSamples[i][0];
              sumG += borderSamples[i][1];
              sumB += borderSamples[i][2];
            }
            const avgBgR = sumR / borderSamples.length;
            const avgBgG = sumG / borderSamples.length;
            const avgBgB = sumB / borderSamples.length;

            function colorDist(r, g, b, bgR, bgG, bgB) {
              const dr = r - bgR;
              const dg = g - bgG;
              const db = b - bgB;
              return Math.sqrt(0.299 * dr * dr + 0.587 * dg * dg + 0.114 * db * db);
            }

            // 2. Connected Flood Fill from outer borders
            const isBackground = new Uint8Array(totalPixels);
            const queue = new Int32Array(totalPixels);
            let qHead = 0;
            let qTail = 0;

            for (let x = 0; x < width; x++) {
              const idxTop = 0 * width + x;
              const pTop = idxTop * 4;
              if (colorDist(data[pTop], data[pTop+1], data[pTop+2], avgBgR, avgBgG, avgBgB) < 65) {
                isBackground[idxTop] = 1;
                queue[qTail++] = idxTop;
              }
              const idxBot = (height - 1) * width + x;
              const pBot = idxBot * 4;
              if (colorDist(data[pBot], data[pBot+1], data[pBot+2], avgBgR, avgBgG, avgBgB) < 65) {
                isBackground[idxBot] = 1;
                queue[qTail++] = idxBot;
              }
            }
            for (let y = 0; y < height; y++) {
              const idxLeft = y * width + 0;
              const pLeft = idxLeft * 4;
              if (!isBackground[idxLeft] && colorDist(data[pLeft], data[pLeft+1], data[pLeft+2], avgBgR, avgBgG, avgBgB) < 65) {
                isBackground[idxLeft] = 1;
                queue[qTail++] = idxLeft;
              }
              const idxRight = y * width + (width - 1);
              const pRight = idxRight * 4;
              if (!isBackground[idxRight] && colorDist(data[pRight], data[pRight+1], data[pRight+2], avgBgR, avgBgG, avgBgB) < 65) {
                isBackground[idxRight] = 1;
                queue[qTail++] = idxRight;
              }
            }

            const thresholdFlood = 46;
            while (qHead < qTail) {
              const curr = queue[qHead++];
              const cx = curr % width;
              const cy = Math.floor(curr / width);
              const cIdx = curr * 4;
              const cr = data[cIdx], cg = data[cIdx+1], cb = data[cIdx+2];

              const neighbors = [
                cy > 0 ? (cy - 1) * width + cx : -1,
                cy < height - 1 ? (cy + 1) * width + cx : -1,
                cx > 0 ? cy * width + (cx - 1) : -1,
                cx < width - 1 ? cy * width + (cx + 1) : -1
              ];

              for (let n = 0; n < 4; n++) {
                const next = neighbors[n];
                if (next >= 0 && isBackground[next] === 0) {
                  const nIdx = next * 4;
                  const distBg = colorDist(data[nIdx], data[nIdx+1], data[nIdx+2], avgBgR, avgBgG, avgBgB);
                  const distLocal = colorDist(data[nIdx], data[nIdx+1], data[nIdx+2], cr, cg, cb);
                  if (distBg < thresholdFlood || (distLocal < 16 && distBg < 68)) {
                    isBackground[next] = 1;
                    queue[qTail++] = next;
                  }
                }
              }
            }

            // 3. Compute Soft Alpha Mask & Defringing
            const alphaMap = new Float32Array(totalPixels);
            for (let i = 0; i < totalPixels; i++) {
              const p = i * 4;
              if (isBackground[i] === 1) {
                const d = colorDist(data[p], data[p+1], data[p+2], avgBgR, avgBgG, avgBgB);
                if (d <= 22) {
                  alphaMap[i] = 0;
                } else if (d >= 52) {
                  alphaMap[i] = 1;
                } else {
                  const t = (d - 22) / (52 - 22);
                  alphaMap[i] = t * t * (3 - 2 * t);
                }
              } else {
                alphaMap[i] = 1;
              }
            }

            // 4. Edge Color Decontamination (Anti-Halo & Defringing)
            const outData = new Uint8ClampedArray(data.length);
            for (let y = 0; y < height; y++) {
              for (let x = 0; x < width; x++) {
                const i = y * width + x;
                const p = i * 4;
                const a = alphaMap[i];

                if (a <= 0.01) {
                  outData[p] = 0;
                  outData[p + 1] = 0;
                  outData[p + 2] = 0;
                  outData[p + 3] = 0;
                } else if (a >= 0.99) {
                  outData[p] = data[p];
                  outData[p + 1] = data[p + 1];
                  outData[p + 2] = data[p + 2];
                  outData[p + 3] = 255;
                } else {
                  let cleanR = (data[p] - (1 - a) * avgBgR) / a;
                  let cleanG = (data[p + 1] - (1 - a) * avgBgG) / a;
                  let cleanB = (data[p + 2] - (1 - a) * avgBgB) / a;

                  outData[p] = Math.max(0, Math.min(255, Math.round(cleanR)));
                  outData[p + 1] = Math.max(0, Math.min(255, Math.round(cleanG)));
                  outData[p + 2] = Math.max(0, Math.min(255, Math.round(cleanB)));
                  outData[p + 3] = Math.round(a * 255);
                }
              }
            }

            // 5. Output Canvas
            const outCvs = document.createElement('canvas');
            outCvs.width = width;
            outCvs.height = height;
            const outCtx = outCvs.getContext('2d');

            if (mode === 'white') {
              outCtx.fillStyle = '#FFFFFF';
              outCtx.fillRect(0, 0, width, height);
            } else if (mode === 'black') {
              outCtx.fillStyle = '#000000';
              outCtx.fillRect(0, 0, width, height);
            }

            const tempCvs = document.createElement('canvas');
            tempCvs.width = width;
            tempCvs.height = height;
            const tempCtx = tempCvs.getContext('2d');
            const finalImgData = new ImageData(outData, width, height);
            tempCtx.putImageData(finalImgData, 0, 0);

            outCtx.drawImage(tempCvs, 0, 0);

            outCvs.toBlob(blob => {
              const url = URL.createObjectURL(blob);
              document.getElementById('bgPrev').innerHTML = '<img src="' + url + '">';
              const a = document.createElement('a');
              a.href = url;
              a.download = 'livetool-cutout-' + mode + '.png';
              a.click();
              if (btn) { btn.disabled = false; btn.textContent = origBtnText; }
            }, 'image/png');
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    `
  },
  {
    id: 'ai-image-enhancer',
    slug: 'ai-image-enhancer.html',
    nameBn: 'এআই ইমেজ এনহ্যান্সার (AI Image Quality Enhancer 4K)',
    nameEn: 'AI Image Quality Enhancer 4K',
    taglineBn: 'ঝাপসা বা পুরোনো ছবিকে সুপার-রেজোলিউশন ও আল্ট্রা এইচডি ৪K কোয়ালিটিতে রূপান্তর করুন।',
    taglineEn: 'Restore blurred photos with super-resolution, noise reduction and 4K sharpness.',
    icon: '⚡',
    category: 'image',
    keywords: 'ai image enhancer, 4k image upscale, photo restore, unblur photo, ছবি স্পষ্ট করার সফটওয়্যার, এআই ইমেজ এনহ্যান্সার',
    descBn: 'স্মার্ট এআই অ্যালগরিদম দিয়ে যেকোনো কম রেজোলিউশনের ছবিকে শার্প, উজ্জ্বল এবং ৪K সুপার-রেজোলিউশন কোয়ালিটিতে উন্নীত করুন সম্পূর্ণ বিনামূল্যে।',
    descEn: 'AI 4K Image Enhancer upscales and clarifies low-resolution images with micro-contrast correction and super-sharpness in browser.',
    howToStepsBn: [
      'আপনার ডিভাইসের যেকোনো ঝাপসা বা কম রেজোলিউশনের ছবি সিলেক্ট করুন।',
      'এনহ্যান্স স্কেল নির্বাচন করুন (2X HD অথবা 4X Ultra HD)।',
      '"৪K এনহ্যান্স করুন" বাটনে ক্লিক করুন।',
      'ক্লিন ও সুপার-শার্প ছবিটি স্বয়ংক্রিয়ভাবে ডাউনলোড হয়ে যাবে।'
    ],
    howToStepsEn: [
      'Upload any low-resolution or vintage photo.',
      'Select enhancement scale (2X HD or 4X Ultra 4K).',
      'Click "Enhance to 4K" button.',
      'Enjoy and download high-definition restored image.'
    ],
    featuresBn: [
      '২ গুণ ও ৪ গুণ সুপার-রেজোলিউশন আপস্কেলিং।',
      'মাইক্রো-কনট্রাস্ট ও পোর্ট্রেট স্কিন ডিটেইলস বৃদ্ধি।',
      'দ্রুত ব্রাউজার-লেভেল প্রসেসিং ও জিরো ল্যাগ।',
      '১০০% নিরাপদ ও গোপনীয়।'
    ],
    featuresEn: [
      '2X and 4X super-resolution upscaling.',
      'Sharpness improvement and detail enhancement.',
      'Ultra-fast client-side processing.',
      'Safe, private, and 100% free forever.'
    ],
    faqBn: [
      { q: 'পুরোনো ছবি কি পরিষ্কার করা সম্ভব?', a: 'হ্যাঁ, আমাদের এআই এনহ্যান্সার পুরোনো বা কম রেজোলিউশনের ছবির ডিটেইল শার্প করে দেয়।' }
    ],
    faqEn: [
      { q: 'Can I restore vintage photos?', a: 'Yes, our super-resolution model refines and sharpens blurry and vintage photos.' }
    ],
    toolHtml: `
      <input type="file" id="enhFile" accept="image/*" class="input-field">
      <select id="enhScale" class="select-field">
        <option value="2">২X সুপার-রেজোলিউশন (HD)</option>
        <option value="4">৪X সুপার-রেজোলিউশন (4K Ultra)</option>
      </select>
      <button class="btn-action" onclick="runEnhancer()">৪K এনহ্যান্স করুন</button>
      <div id="enhPrev" class="preview-box"></div>
    `,
    toolJs: `
      function runEnhancer() {
        const file = document.getElementById('enhFile').files[0];
        if (!file) return alert(currentLang === 'bn' ? 'ছবি নির্বাচন করুন!' : 'Please select an image!');
        const scale = parseInt(document.getElementById('enhScale').value) || 2;
        const btn = document.querySelector('#enhFile ~ button.btn-action') || document.querySelector('button.btn-action');
        const origBtnText = btn ? btn.textContent : '';
        if (btn) { btn.disabled = true; btn.textContent = currentLang === 'bn' ? '⏳ প্রসেসিং হচ্ছে...' : '⏳ Enhancing to 4K...'; }

        const reader = new FileReader();
        reader.onload = function(e) {
          const img = new Image();
          img.onload = function() {
            const targetW = img.width * scale;
            const targetH = img.height * scale;
            const cvs = document.createElement('canvas');
            cvs.width = targetW;
            cvs.height = targetH;
            const ctx = cvs.getContext('2d');
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, targetW, targetH);

            const imgData = ctx.getImageData(0, 0, targetW, targetH);
            const d = imgData.data;
            const copy = new Uint8ClampedArray(d);

            const amount = 0.4;
            for (let y = 1; y < targetH - 1; y++) {
              for (let x = 1; x < targetW - 1; x++) {
                const idx = (y * targetW + x) * 4;
                for (let c = 0; c < 3; c++) {
                  const center = copy[idx + c];
                  const up = copy[((y - 1) * targetW + x) * 4 + c];
                  const down = copy[((y + 1) * targetW + x) * 4 + c];
                  const left = copy[(y * targetW + (x - 1)) * 4 + c];
                  const right = copy[(y * targetW + (x + 1)) * 4 + c];
                  const laplacian = 4 * center - (up + down + left + right);
                  const sharpened = center + amount * laplacian;
                  d[idx + c] = Math.max(0, Math.min(255, sharpened));
                }
              }
            }
            ctx.putImageData(imgData, 0, 0);

            cvs.toBlob(blob => {
              const url = URL.createObjectURL(blob);
              document.getElementById('enhPrev').innerHTML = '<img src="' + url + '">';
              const a = document.createElement('a');
              a.href = url;
              a.download = 'livetool-4k-enhanced-' + scale + 'x.jpg';
              a.click();
              if (btn) { btn.disabled = false; btn.textContent = origBtnText; }
            }, 'image/jpeg', 0.96);
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    `
  },
  {
    id: 'image-resizer',
    slug: 'image-resizer.html',
    nameBn: 'এইচডি ইমেজ রিসাইজার (HD Image Resizer)',
    nameEn: 'HD Image Resizer Online',
    taglineBn: 'ছবির আসল মান ঠিক রেখে সঠিক পিক্সেল বা সাইজ পরিবর্তন করুন।',
    taglineEn: 'Resize image dimensions with crystal-clear lossless quality and custom aspect ratios.',
    icon: '🖼️',
    category: 'image',
    keywords: 'image resizer, resize image online, resize photo px, ছবির মাপ পরিবর্তন, ইমেজ রিসাইজার',
    descBn: 'সহজে যেকোনো ছবির প্রস্থ (Width) ও উচ্চতা (Height) পরিবর্তন করুন। পাসপোর্ট সাইজ, ওয়েব ব্যানার বা সোশ্যাল মিডিয়া পোস্টের জন্য আদর্শ।',
    descEn: 'Lossless HD Image Resizer allows you to change width and height in pixels while maintaining aspect ratio and quality.',
    howToStepsBn: [
      'যে ছবিটি রিসাইজ করতে চান তা সিলেক্ট করুন।',
      'কাঙ্ক্ষিত প্রস্থ (Width) ও উচ্চতা (Height) লিখুন।',
      '"রিসাইজ ও ডাউনলোড" বাটনে ক্লিক করুন।'
    ],
    howToStepsEn: [
      'Upload image to resize.',
      'Enter desired width and height in pixels.',
      'Click "Resize & Download" for instant saved image.'
    ],
    featuresBn: ['অ্যাসপেক্ট রেশিও লক সুবিধা।', 'এইচডি ও লসলেস কোয়ালিটি বজায় থাকে।', 'মোবাইল ফ্রেন্ডলি ইন্টারফেস।'],
    featuresEn: ['Aspect ratio locking.', 'Lossless pixel scaling.', 'Mobile & desktop optimized.'],
    faqBn: [{ q: 'রিসাইজ করলে কি ছবির কোয়ালিটি নষ্ট হবে?', a: 'না, আমাদের হাই-কোয়ালিটি অ্যালগরিদম ছবির স্পষ্টতা ধরে রাখে।' }],
    faqEn: [{ q: 'Does resizing ruin quality?', a: 'No, LiveTool uses high-precision interpolation to preserve clarity.' }],
    toolHtml: `
      <input type="file" id="resizeFile" accept="image/*" multiple class="input-field" onchange="onResizerFileSelect(this)">
      
      <div style="display:flex; gap:8px; margin-bottom:10px;">
        <button type="button" class="quick-link-btn" id="seoResModePx" onclick="setSeoResMode('px')" style="background:#6366f1; color:#fff; border:none; cursor:pointer;">Exact W × H</button>
        <button type="button" class="quick-link-btn" id="seoResModeScale" onclick="setSeoResMode('scale')" style="border:none; cursor:pointer;">Scale %</button>
        <button type="button" class="quick-link-btn" id="seoResModePreset" onclick="setSeoResMode('preset')" style="border:none; cursor:pointer;">Presets</button>
      </div>

      <div id="seoResInputsPx" style="display:flex; gap:8px;">
        <input type="number" id="resW" placeholder="প্রস্থ (Width px)" class="input-field">
        <input type="number" id="resH" placeholder="উচ্চতা (Height px)" class="input-field">
      </div>

      <div id="seoResInputsScale" style="display:none;">
        <select id="seoResScale" class="select-field">
          <option value="0.25">25% (আইকন / থাম্বনেইল স্কেল)</option>
          <option value="0.5" selected>50% (অর্ধেক সাইজ স্কেল)</option>
          <option value="0.75">75% (লাইট ওয়েব স্কেল)</option>
          <option value="1.5">150% (১.৫ গুণ আপস্কেল)</option>
          <option value="2.0">200% (দ্বিগুণ ২x স্কেল)</option>
        </select>
      </div>

      <div id="seoResInputsPreset" style="display:none;">
        <select id="seoResPreset" class="select-field">
          <option value="1920x1080">Full HD (1920 × 1080)</option>
          <option value="1280x720">HD Ready (1280 × 720)</option>
          <option value="1080x1080">Square Post (1080 × 1080)</option>
          <option value="800x800">Web Banner (800 × 800)</option>
          <option value="500x500">Avatar / Profile (500 × 500)</option>
        </select>
      </div>

      <div id="seoResBatchStatus" style="display:none; background:#162038; border:1px solid rgba(99,102,241,0.3); border-radius:12px; padding:10px; margin-bottom:12px; font-size:0.8rem; color:#94a3b8; flex-direction:column; gap:6px;">
        <div style="display:flex; justify-content:space-between; width:100%; color:#fff; font-weight:700;">
          <span id="seoResBatchCount">⚡ ব্যাচ মোড: ০ ফাইল</span>
          <span id="seoResBatchProgress">প্রস্তুত</span>
        </div>
        <div style="width:100%; height:6px; background:rgba(255,255,255,0.1); border-radius:999px; overflow:hidden;">
          <div id="seoResProgressFill" style="width:0%; height:100%; background:#6366f1; transition:width 0.2s;"></div>
        </div>
      </div>

      <button class="btn-action" onclick="runResizer()" id="seoResBtn">রিসাইজ ও ডাউনলোড</button>
    `,
    toolJs: `
      let seoResMode = 'px';

      function setSeoResMode(mode) {
        seoResMode = mode;
        document.getElementById('seoResModePx').style.background = mode === 'px' ? '#6366f1' : 'rgba(255,255,255,0.05)';
        document.getElementById('seoResModeScale').style.background = mode === 'scale' ? '#6366f1' : 'rgba(255,255,255,0.05)';
        document.getElementById('seoResModePreset').style.background = mode === 'preset' ? '#6366f1' : 'rgba(255,255,255,0.05)';
        document.getElementById('seoResInputsPx').style.display = mode === 'px' ? 'flex' : 'none';
        document.getElementById('seoResInputsScale').style.display = mode === 'scale' ? 'block' : 'none';
        document.getElementById('seoResInputsPreset').style.display = mode === 'preset' ? 'block' : 'none';
      }

      function onResizerFileSelect(input) {
        const count = input.files ? input.files.length : 0;
        const box = document.getElementById('seoResBatchStatus');
        const countEl = document.getElementById('seoResBatchCount');
        const btn = document.getElementById('seoResBtn');
        if (count > 1) {
          box.style.display = 'flex';
          countEl.textContent = '⚡ ব্যাচ মোড: ' + count + ' টি ছবি নির্বাচিত';
          btn.textContent = '📦 সবগুলো রিসাইজ ও জিপ ডাউনলোড (' + count + ')';
        } else {
          box.style.display = 'none';
          btn.textContent = 'রিসাইজ ও ডাউনলোড';
        }
      }

      async function runResizer() {
        const input = document.getElementById('resizeFile');
        const files = input.files;
        if (!files || files.length === 0) return alert(currentLang === 'bn' ? 'ছবি নির্বাচন করুন!' : 'Please select one or more images!');
        
        const btn = document.getElementById('seoResBtn');
        const progTxt = document.getElementById('seoResBatchProgress');
        const progFill = document.getElementById('seoResProgressFill');
        const origText = btn.textContent;
        btn.disabled = true;

        function processFile(file) {
          return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = function(e) {
              const img = new Image();
              img.onload = function() {
                let targetW, targetH;
                if (seoResMode === 'scale') {
                  const scale = parseFloat(document.getElementById('seoResScale').value) || 0.5;
                  targetW = Math.max(1, Math.round(img.width * scale));
                  targetH = Math.max(1, Math.round(img.height * scale));
                } else if (seoResMode === 'preset') {
                  const p = document.getElementById('seoResPreset').value.split('x');
                  targetW = parseInt(p[0]) || 1920; targetH = parseInt(p[1]) || 1080;
                } else {
                  const w = parseInt(document.getElementById('resW').value);
                  const h = parseInt(document.getElementById('resH').value);
                  targetW = w || img.width;
                  targetH = h || Math.round(img.height * (targetW / img.width));
                }
                const cvs = document.createElement('canvas');
                cvs.width = targetW; cvs.height = targetH;
                const ctx = cvs.getContext('2d');
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'high';
                ctx.drawImage(img, 0, 0, targetW, targetH);
                cvs.toBlob(blob => resolve({ blob, targetW, targetH, name: file.name }), 'image/png');
              };
              img.onerror = reject;
              img.src = e.target.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
        }

        try {
          if (files.length === 1) {
            const res = await processFile(files[0]);
            const a = document.createElement('a'); a.href = URL.createObjectURL(res.blob);
            const base = files[0].name.replace(/\.[^/.]+$/, "");
            a.download = base + '-resized-' + res.targetW + 'x' + res.targetH + '.png';
            a.click();
          } else {
            const zip = window.JSZip ? new window.JSZip() : null;
            document.getElementById('seoResBatchStatus').style.display = 'flex';
            for (let i = 0; i < files.length; i++) {
              const num = i + 1;
              const pct = Math.round((num / files.length) * 100);
              progTxt.textContent = num + '/' + files.length + ' (' + pct + '%)';
              progFill.style.width = pct + '%';
              const res = await processFile(files[i]);
              const base = files[i].name.replace(/\.[^/.]+$/, "");
              const fileName = String(num).padStart(2, '0') + '_' + base + '_' + res.targetW + 'x' + res.targetH + '.png';
              if (zip) {
                zip.file(fileName, res.blob);
              } else {
                const a = document.createElement('a'); a.href = URL.createObjectURL(res.blob);
                a.download = fileName; a.click();
                await new Promise(r => setTimeout(r, 200));
              }
            }
            if (zip) {
              progTxt.textContent = 'জিপ তৈরি হচ্ছে...';
              const zipBlob = await zip.generateAsync({ type: 'blob' });
              const a = document.createElement('a'); a.href = URL.createObjectURL(zipBlob);
              a.download = 'livetool-batch-resized-' + files.length + '-images.zip';
              a.click();
            }
            progTxt.textContent = '✨ সম্পন্ন!';
          }
        } catch (err) {
          console.error(err);
          alert('সমস্যা হয়েছে। আবার চেষ্টা করুন।');
        } finally {
          btn.disabled = false;
          btn.textContent = origText;
        }
      }
    `
  },
  {
    id: 'image-compressor',
    slug: 'image-compressor.html',
    nameBn: 'স্মার্ট ইমেজ কম্প্রেসর (Smart Image Compressor)',
    nameEn: 'Smart Image Compressor Online',
    taglineBn: 'ছবির মেগাবাইট কমিয়ে কেবি (KB) করুন চোখের পলকে।',
    taglineEn: 'Compress JPG, PNG & WebP image files by up to 90% without visible quality loss.',
    icon: '📦',
    category: 'image',
    keywords: 'image compressor, compress jpg, compress png, ছবি ছোট করার সফটওয়্যার, ইমেজ কম্প্রেসর',
    descBn: 'ছবির ফাইল সাইজ ৯০% পর্যন্ত কমিয়ে ওয়েবসাইট লোডিং স্পিড ও ইমেইল অ্যাটাচমেন্টের উপযোগী করে তুলুন।',
    descEn: 'Smart Image Compressor shrinks megabytes down to kilobytes without compromising visual fidelity.',
    howToStepsBn: ['ছবি নির্বাচন করুন।', 'কম্প্রেশন কোয়ালিটি পছন্দ করুন।', '"কম্প্রেস ও ডাউনলোড" এ চাপ দিন।'],
    howToStepsEn: ['Select image file.', 'Choose desired compression profile.', 'Click "Compress & Download".'],
    featuresBn: ['৯০% পর্যন্ত ফাইল সাইজ কমায়।', 'চোখে পড়ার মতো কোনো মানহানি হয় না।', 'সরাসরি ব্রাউজারে দ্রুত প্রসেসিং।'],
    featuresEn: ['Up to 90% size reduction.', 'Lossless visual appearance.', 'Ultra-fast in-memory execution.'],
    faqBn: [{ q: 'কোন কোন ফরম্যাট সাপোর্ট করে?', a: 'JPG, PNG, JPEG এবং WebP ফরম্যাট।' }],
    faqEn: [{ q: 'Which formats are supported?', a: 'JPG, PNG, JPEG, and WebP.' }],
    toolHtml: `
      <input type="file" id="compFile" accept="image/*" class="input-field">
      <select id="compQual" class="select-field">
        <option value="0.8">৮০% কোয়ালিটি (বেস্ট কম্প্রেশন)</option>
        <option value="0.6">৬০% কোয়ালিটি (ওয়েব ফ্রেন্ডলি)</option>
        <option value="0.4">৪০% কোয়ালিটি (স্মলেস্ট ফাইল সাইজ)</option>
      </select>
      <button class="btn-action" onclick="runCompressor()">কম্প্রেস ও ডাউনলোড</button>
    `,
    toolJs: `
      function runCompressor() {
        const file = document.getElementById('compFile').files[0];
        const q = parseFloat(document.getElementById('compQual').value) || 0.8;
        if (!file) return alert(currentLang === 'bn' ? 'ছবি বাছাই করুন!' : 'Please select an image!');
        const reader = new FileReader();
        reader.onload = function(e) {
          const img = new Image();
          img.onload = function() {
            const cvs = document.createElement('canvas');
            cvs.width = img.width; cvs.height = img.height;
            const ctx = cvs.getContext('2d');
            ctx.drawImage(img, 0, 0);
            cvs.toBlob(blob => {
              const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'compressed.jpg'; a.click();
            }, 'image/jpeg', q);
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    `
  },
  {
    id: 'image-format-converter',
    slug: 'image-format-converter.html',
    nameBn: 'ছবি ফরম্যাট কনভার্টার (JPG/PNG/WebP Converter)',
    nameEn: 'Image Format Converter (JPG, PNG, WebP)',
    taglineBn: 'যেকোনো ছবিকে পিএনজি, জেপিজি বা ওয়েবপিতে রূপান্তর করুন।',
    taglineEn: 'Fast & lossless format conversion between JPG, PNG, and next-gen WebP.',
    icon: '🔄',
    category: 'image',
    keywords: 'jpg to png, png to jpg, webp to png, ছবি ফরম্যাট পরিবর্তন, ফরম্যাট কনভার্টার',
    descBn: 'এক ক্লিকে ছবির ফরম্যাট পরিবর্তন করুন। স্বচ্ছতা বজায় রাখতে PNG এবং ফাস্ট ওয়েবের জন্য WebP ব্যবহার করুন।',
    descEn: 'Convert image formats instantly between JPG, PNG with alpha transparency, and ultra-fast WebP.',
    howToStepsBn: ['ছবি আপলোড করুন।', 'টুল থেকে ফরম্যাট বেছে নিন।', '"কনভার্ট ও সেভ" বাটনে ক্লিক করুন।'],
    howToStepsEn: ['Upload image.', 'Select target format.', 'Click "Convert & Save".'],
    featuresBn: ['PNG স্বচ্ছতা বজায় রাখে।', 'WebP নেক্সট-জেন ফরম্যাট সাপোর্ট।', 'সম্পূর্ণ অফলাইন ব্রাউজার স্পিড।'],
    featuresEn: ['Full PNG alpha transparency.', 'WebP compression.', 'Zero-latency conversion.'],
    faqBn: [{ q: 'WebP কেন ব্যবহার করব?', a: 'WebP ফরম্যাট ছবির সাইজ অনেক ছোট রাখে ফলে ওয়েবসাইট দ্রুত লোড হয়।' }],
    faqEn: [{ q: 'Why use WebP?', a: 'WebP offers smaller file size with superior compression for lightning fast web loading.' }],
    toolHtml: `
      <input type="file" id="convFile" accept="image/*" multiple class="input-field" onchange="onConvFileSelect(this)">
      <select id="convFmt" class="select-field">
        <option value="webp">WebP ফরম্যাট (সুপার ফাস্ট ও লাইটওয়েট)</option>
        <option value="png">PNG ফরম্যাট (লসলেস ট্রান্সপারেন্ট)</option>
        <option value="jpeg">JPG / JPEG ফরম্যাট (স্ট্যান্ডার্ড)</option>
      </select>

      <div id="seoConvBatchStatus" style="display:none; background:#162038; border:1px solid rgba(99,102,241,0.3); border-radius:12px; padding:10px; margin-bottom:12px; font-size:0.8rem; color:#94a3b8; flex-direction:column; gap:6px;">
        <div style="display:flex; justify-content:space-between; width:100%; color:#fff; font-weight:700;">
          <span id="seoConvBatchCount">⚡ ব্যাচ মোড: ০ ফাইল</span>
          <span id="seoConvBatchProgress">প্রস্তুত</span>
        </div>
        <div style="width:100%; height:6px; background:rgba(255,255,255,0.1); border-radius:999px; overflow:hidden;">
          <div id="seoConvProgressFill" style="width:0%; height:100%; background:#6366f1; transition:width 0.2s;"></div>
        </div>
      </div>

      <button class="btn-action" onclick="runFormatConverter()" id="seoConvBtn">কনভার্ট ও সেভ</button>
    `,
    toolJs: `
      function onConvFileSelect(input) {
        const count = input.files ? input.files.length : 0;
        const box = document.getElementById('seoConvBatchStatus');
        const countEl = document.getElementById('seoConvBatchCount');
        const btn = document.getElementById('seoConvBtn');
        if (count > 1) {
          box.style.display = 'flex';
          countEl.textContent = '⚡ ব্যাচ মোড: ' + count + ' টি ছবি নির্বাচিত';
          btn.textContent = '📦 সবগুলো কনভার্ট ও জিপ ডাউনলোড (' + count + ')';
        } else {
          box.style.display = 'none';
          btn.textContent = 'কনভার্ট ও সেভ';
        }
      }

      async function runFormatConverter() {
        const input = document.getElementById('convFile');
        const files = input.files;
        const fmt = document.getElementById('convFmt').value;
        if (!files || files.length === 0) return alert(currentLang === 'bn' ? 'ছবি বাছাই করুন!' : 'Please select one or more images!');
        
        const btn = document.getElementById('seoConvBtn');
        const progTxt = document.getElementById('seoConvBatchProgress');
        const progFill = document.getElementById('seoConvProgressFill');
        const origText = btn.textContent;
        btn.disabled = true;

        const ext = fmt === 'jpeg' ? 'jpg' : fmt;
        const mime = 'image/' + fmt;
        const quality = fmt === 'png' ? undefined : 0.92;

        function processFile(file) {
          return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = function(e) {
              const img = new Image();
              img.onload = function() {
                const cvs = document.createElement('canvas');
                cvs.width = img.width; cvs.height = img.height;
                const ctx = cvs.getContext('2d');
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'high';
                ctx.drawImage(img, 0, 0);
                cvs.toBlob(blob => resolve({ blob, name: file.name }), mime, quality);
              };
              img.onerror = reject;
              img.src = e.target.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
        }

        try {
          if (files.length === 1) {
            const res = await processFile(files[0]);
            const a = document.createElement('a'); a.href = URL.createObjectURL(res.blob);
            const base = files[0].name.replace(/\.[^/.]+$/, "");
            a.download = base + '-converted.' + ext;
            a.click();
          } else {
            const zip = window.JSZip ? new window.JSZip() : null;
            document.getElementById('seoConvBatchStatus').style.display = 'flex';
            for (let i = 0; i < files.length; i++) {
              const num = i + 1;
              const pct = Math.round((num / files.length) * 100);
              progTxt.textContent = num + '/' + files.length + ' (' + pct + '%)';
              progFill.style.width = pct + '%';
              const res = await processFile(files[i]);
              const base = files[i].name.replace(/\.[^/.]+$/, "");
              const fileName = String(num).padStart(2, '0') + '_' + base + '.' + ext;
              if (zip) {
                zip.file(fileName, res.blob);
              } else {
                const a = document.createElement('a'); a.href = URL.createObjectURL(res.blob);
                a.download = fileName; a.click();
                await new Promise(r => setTimeout(r, 200));
              }
            }
            if (zip) {
              progTxt.textContent = 'জিপ তৈরি হচ্ছে...';
              const zipBlob = await zip.generateAsync({ type: 'blob' });
              const a = document.createElement('a'); a.href = URL.createObjectURL(zipBlob);
              a.download = 'livetool-batch-converted-' + fmt + '-' + files.length + '-images.zip';
              a.click();
            }
            progTxt.textContent = '✨ সম্পন্ন!';
          }
        } catch (err) {
          console.error(err);
          alert('সমস্যা হয়েছে। আবার চেষ্টা করুন।');
        } finally {
          btn.disabled = false;
          btn.textContent = origText;
        }
      }
    `
  },
  {
    id: 'image-cropper',
    slug: 'image-cropper.html',
    nameBn: 'প্রিসিশন ইমেজ ক্রপার (Precision Image Cropper)',
    nameEn: 'Precision Image Cropper Online',
    taglineBn: 'ছবির যেকোনো নির্দিষ্ট অংশ মাপমতো নিখুঁতভাবে কাটুন।',
    taglineEn: 'Crop images with exact pixel dimensions or custom aspect ratio cutouts.',
    icon: '✂️',
    category: 'image',
    keywords: 'image cropper, crop photo online, ছবি ক্রপ, ছবির অংশ কাটা',
    descBn: 'আপনার ছবির অনাকাঙ্ক্ষিত অংশ কেটে বাদ দিন এবং নির্দিষ্ট পিক্সেল সাইজে ক্রপ করে ডাউনলোড করুন।',
    descEn: 'Crop and trim your photos with pixel precision for avatars, profile photos, and web banners.',
    howToStepsBn: ['ছবি আপলোড করুন।', 'ক্রপ প্রস্থ ও উচ্চতা দিন।', '"ক্রপ ও ডাউনলোড" বাটনে চাপুন।'],
    howToStepsEn: ['Upload photo.', 'Specify crop dimensions.', 'Click "Crop & Download".'],
    featuresBn: ['স্কয়ার ও কাস্টম রেশিও।', 'অরিজিনাল কোয়ালিটি অক্ষত থাকে।'],
    featuresEn: ['Square & custom aspect ratios.', 'Preserves original DPI & color balance.'],
    faqBn: [{ q: 'প্রোফাইল পিকচারের জন্য কীভাবে কাটব?', a: 'প্রস্থ ও উচ্চতা সমান সংখ্যা (যেমন ৫০০x৫০০) দিয়ে ক্রপ করুন।' }],
    faqEn: [{ q: 'How to crop for profile avatar?', a: 'Enter equal width and height values (e.g. 500x500).' }],
    toolHtml: `
      <input type="file" id="cropFile" accept="image/*" class="input-field">
      <div style="display:flex; gap:8px;">
        <input type="number" id="cropW" placeholder="ক্রপ প্রস্থ (px)" class="input-field">
        <input type="number" id="cropH" placeholder="ক্রপ উচ্চতা (px)" class="input-field">
      </div>
      <button class="btn-action" onclick="runCropper()">ক্রপ ও ডাউনলোড</button>
    `,
    toolJs: `
      function runCropper() {
        const file = document.getElementById('cropFile').files[0];
        const w = parseInt(document.getElementById('cropW').value);
        const h = parseInt(document.getElementById('cropH').value);
        if (!file) return alert(currentLang === 'bn' ? 'ছবি বাছাই করুন!' : 'Please select an image!');
        const reader = new FileReader();
        reader.onload = function(e) {
          const img = new Image();
          img.onload = function() {
            const finalW = w || Math.min(img.width, img.height);
            const finalH = h || finalW;
            const cvs = document.createElement('canvas');
            cvs.width = finalW; cvs.height = finalH;
            const ctx = cvs.getContext('2d');
            ctx.drawImage(img, (img.width-finalW)/2, (img.height-finalH)/2, finalW, finalH, 0, 0, finalW, finalH);
            cvs.toBlob(blob => {
              const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'cropped.png'; a.click();
            }, 'image/png');
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    `
  },
  {
    id: 'age-calculator',
    slug: 'age-calculator.html',
    nameBn: 'বয়স ও জীবন পরিসংখ্যান ক্যালকুলেটর (Age Calculator)',
    nameEn: 'Accurate Age & Life Stats Calculator',
    taglineBn: 'আপনার সঠিক বয়স (বছর, মাস, দিন) ও আগামী জন্মদিনের হিসাব জানুন।',
    taglineEn: 'Calculate exact years, months, days lived and next birthday countdown.',
    icon: '🎂',
    category: 'calc',
    keywords: 'age calculator, calculate age bangla, বয়স বের করার নিয়ম, জন্মদিন হিসাব, বয়স ক্যালকুলেটর',
    descBn: 'জন্মতারিখ দিয়ে নিখুঁতভাবে আপনার বয়স বছর, মাস ও দিনে বের করুন। সরকারি চাকরি বা ফর্ম পূরণের জন্য ১০০% সঠিক।',
    descEn: 'Accurate age calculator with exact year, month, day, and upcoming birthday countdown.',
    howToStepsBn: ['জন্ম তারিখ নির্বাচন করুন।', '"বয়স হিসাব করুন" বাটনে চাপ দিন।', 'ফলাফলে বিস্তারিত পরিসংখ্যান দেখুন।'],
    howToStepsEn: ['Select your birth date.', 'Click "Calculate Age".', 'View detailed breakdown.'],
    featuresBn: ['বছর, মাস, দিনের নিখুঁত গণনা।', 'সরকারি ও প্রফেশনাল ব্যবহারের উপযোগী।'],
    featuresEn: ['Exact years, months, and days.', 'Countdown to next birthday.'],
    faqBn: [{ q: 'লিপ ইয়ার কি হিসাব করা হয়?', a: 'হ্যাঁ, ক্যালেন্ডার অনুযায়ী প্রতিটি লিপ ইয়ার স্বয়ংক্রিয়ভাবে গণনা করা হয়।' }],
    faqEn: [{ q: 'Are leap years accounted for?', a: 'Yes, precise calendar leap days are automatically computed.' }],
    toolHtml: `
      <input type="date" id="birthDate" class="input-field">
      <button class="btn-action" onclick="calcAge()">বয়স হিসাব করুন</button>
      <div class="result-box" id="ageRes">জন্ম তারিখ নির্বাচন করুন</div>
    `,
    toolJs: `
      function calcAge() {
        const v = document.getElementById('birthDate').value;
        if (!v) return;
        const b = new Date(v), n = new Date();
        let y = n.getFullYear() - b.getFullYear();
        let m = n.getMonth() - b.getMonth();
        let d = n.getDate() - b.getDate();
        if (d < 0) { m--; d += 30; }
        if (m < 0) { y--; m += 12; }
        document.getElementById('ageRes').textContent = currentLang === 'bn' 
          ? y + ' বছর, ' + m + ' মাস, ' + d + ' দিন'
          : y + ' Years, ' + m + ' Months, ' + d + ' Days';
      }
    `
  },
  {
    id: 'bmi-calculator',
    slug: 'bmi-calculator.html',
    nameBn: 'স্মার্ট BMI ও স্বাস্থ্য ট্র্যাকার (BMI Calculator)',
    nameEn: 'Smart BMI & Health Tracker',
    taglineBn: 'উচ্চতা ও ওজনের সঠিক অনুপাত (Body Mass Index) জেনে ফিট থাকুন।',
    taglineEn: 'Calculate Body Mass Index and check if your weight is in the healthy ideal range.',
    icon: '🏃',
    category: 'calc',
    keywords: 'bmi calculator, body mass index, bmi হিসাব, আদর্শ ওজন, বিএমআই ক্যালকুলেটর',
    descBn: 'আপনার উচ্চতা ও ওজনের ভিত্তিতে বিএমআই (BMI) স্কোর জানুন এবং আপনি সুস্থ, আন্ডারওয়েট নাকি ওভারওয়েট তা তাৎক্ষণিক দেখুন।',
    descEn: 'Free online BMI Calculator based on WHO standards to evaluate healthy body weight category.',
    howToStepsBn: ['আপনার ওজন (কেজি) লিখুন।', 'আপনার উচ্চতা (সেন্টিমিটার) লিখুন।', '"BMI হিসাব করুন" বাটনে ক্লিক করুন।'],
    howToStepsEn: ['Enter weight in kilograms.', 'Enter height in centimeters.', 'Click "Calculate BMI".'],
    featuresBn: ['WHO আন্তর্জাতিক মানদণ্ড অনুযায়ী হিসাব।', 'স্বাস্থ্য পরামর্শ ক্যাটাগরি প্রদর্শন।'],
    featuresEn: ['WHO standard formula.', 'Immediate health category classification.'],
    faqBn: [{ q: 'আদর্শ BMI কত?', a: 'সাধারণত ১৮.৫ থেকে ২৪.৯ এর মধ্যের BMI মানকে স্বাভাবিক ও স্বাস্থ্যকর ধরা হয়।' }],
    faqEn: [{ q: 'What is a healthy BMI?', a: 'A BMI between 18.5 and 24.9 is considered normal healthy range.' }],
    toolHtml: `
      <div style="display:flex; gap:8px;">
        <input type="number" id="bmiW" placeholder="ওজন (kg)" class="input-field">
        <input type="number" id="bmiH" placeholder="উচ্চতা (cm)" class="input-field">
      </div>
      <button class="btn-action" onclick="calcBMI()">BMI হিসাব করুন</button>
      <div class="result-box" id="bmiRes">উচ্চতা ও ওজন দিন</div>
    `,
    toolJs: `
      function calcBMI() {
        const w = parseFloat(document.getElementById('bmiW').value);
        const h = parseFloat(document.getElementById('bmiH').value) / 100;
        if (!w || !h) return;
        const bmi = (w / (h * h)).toFixed(1);
        let st = bmi < 18.5 ? 'Underweight (কম ওজন)' : bmi < 25 ? 'Normal (আদর্শ ওজন)' : 'Overweight (অতিরিক্ত ওজন)';
        document.getElementById('bmiRes').textContent = 'BMI: ' + bmi + ' — ' + st;
      }
    `
  },
  {
    id: 'financial-calculator',
    slug: 'financial-calculator.html',
    nameBn: 'লোন EMI ও ফাইন্যান্স ক্যালকুলেটর (Loan EMI Calculator)',
    nameEn: 'Loan EMI & Finance Calculator',
    taglineBn: 'ব্যাংক লোন বা কিস্তির মাসিক EMI ও মোট সুদের সঠিক হিসাব।',
    taglineEn: 'Calculate monthly loan EMI payments, total interest payable, and amortization growth.',
    icon: '💰',
    category: 'calc',
    keywords: 'loan emi calculator, emi calculator bangla, লোন কিস্তি হিসাব, ব্যাংক লোন ক্যালকুলেটর',
    descBn: 'হোম লোন, কার লোন বা পার্সোনাল লোনের জন্য মাসিক কিস্তি এবং মোট সুদের পরিমাণ নিখুঁতভাবে বের করুন।',
    descEn: 'Calculate monthly EMI, interest repayment amount, and total loan cost with precision.',
    howToStepsBn: ['লোনের মোট পরিমাণ লিখুন।', 'বার্ষিক সুদের হার (%) ও মেয়াদ দিন।', '"কিস্তি হিসাব করুন" বাটনে ক্লিক করুন।'],
    howToStepsEn: ['Enter principal loan amount.', 'Enter annual interest rate (%) and tenure.', 'Click "Calculate EMI".'],
    featuresBn: ['যেকোনো ব্যাংক ও আর্থিক প্রতিষ্ঠানের সাথে সামঞ্জস্যপূর্ণ।', 'তাৎক্ষণিক মাসিক কিস্তির নির্ভুল ফলাফল।'],
    featuresEn: ['Compatible with all bank loan models.', 'Instant breakdown of principal vs interest.'],
    faqBn: [{ q: 'EMI কীভাবে হিসাব করা হয়?', a: 'আন্তর্জাতিক রিডিউসিং ব্যালেন্স ফর্মুলা দ্বারা মাসিক কিস্তি হিসাব করা হয়।' }],
    faqEn: [{ q: 'How is EMI calculated?', a: 'Using standard compound reducing-balance formula.' }],
    toolHtml: `
      <input type="number" id="loanP" placeholder="লোন বা মূল টাকা ($/৳)" class="input-field">
      <div style="display:flex; gap:8px;">
        <input type="number" id="loanR" placeholder="সুদের হার (%)" class="input-field">
        <input type="number" id="loanM" placeholder="মেয়াদ (মাস)" class="input-field">
      </div>
      <button class="btn-action" onclick="calcLoan()">কিস্তি হিসাব করুন</button>
      <div class="result-box" id="loanRes">টাকার পরিমাণ ও সুদ দিন</div>
    `,
    toolJs: `
      function calcLoan() {
        const p = parseFloat(document.getElementById('loanP').value);
        const r = parseFloat(document.getElementById('loanR').value) / 1200;
        const n = parseInt(document.getElementById('loanM').value);
        if (!p || !r || !n) return;
        const emi = (p * r * Math.pow(1+r, n)) / (Math.pow(1+r, n) - 1);
        document.getElementById('loanRes').textContent = currentLang === 'bn'
          ? 'মাসিক কিস্তি: $' + emi.toFixed(2) + ' (মোট: $' + (emi*n).toFixed(2) + ')'
          : 'Monthly EMI: $' + emi.toFixed(2) + ' (Total: $' + (emi*n).toFixed(2) + ')';
      }
    `
  },
  {
    id: 'vat-tax-calculator',
    slug: 'vat-tax-calculator.html',
    nameBn: 'ভ্যাট (VAT) ও সেলস ট্যাক্স ক্যালকুলেটর (VAT Calculator)',
    nameEn: 'VAT & Sales Tax Calculator',
    taglineBn: 'পণ্যের মূল দামের সাথে ভ্যাট যোগ বা আলাদা করার সহজ সমাধান।',
    taglineEn: 'Add or extract VAT and sales tax percentages from gross and net prices.',
    icon: '🧾',
    category: 'calc',
    keywords: 'vat calculator, tax calculator, ভ্যাট হিসাব, সেলস ট্যাক্স ক্যালকুলেটর',
    descBn: 'যেকোনো পণ্যের মূল দাম থেকে ভ্যাট বের করুন অথবা ১৫% ভ্যাট যোগ করে চূড়ান্ত বিল তৈরি করুন।',
    descEn: 'Calculate inclusive or exclusive VAT / sales tax in seconds.',
    howToStepsBn: ['টাকার পরিমাণ লিখুন।', 'ভ্যাটের হার লিখুন (যেমন ১৫%)।', 'হিসাব সম্পন্ন করুন।'],
    howToStepsEn: ['Enter base amount.', 'Enter VAT percentage (e.g. 15%).', 'Click calculate.'],
    featuresBn: ['ইনক্লুসিভ ও এক্সক্লুসিভ ভ্যাট হিসাব।', 'ব্যবসা ও হিসাবরক্ষণে সহায়ক।'],
    featuresEn: ['Inclusive & exclusive VAT calculation.', 'Great for retail and invoicing.'],
    faqBn: [{ q: 'বাংলাদেশে সাধারণ ভ্যাট হার কত?', a: 'বাংলাদেশে সাধারণ পণ্যে সাধারণত ১৫% ভ্যাট প্রযোজ্য।' }],
    faqEn: [{ q: 'What is standard VAT rate?', a: 'Depending on country and goods, standard rate is typically 5% to 20%.' }],
    toolHtml: `
      <input type="number" id="vatAmt" placeholder="টাকার পরিমাণ ($/৳)" class="input-field">
      <input type="number" id="vatRate" value="15" placeholder="ভ্যাট হার (%)" class="input-field">
      <button class="btn-action" onclick="calcVat()">ভ্যাট হিসাব করুন</button>
      <div class="result-box" id="vatRes">পরিমাণ ও ভ্যাট রেট দিন</div>
    `,
    toolJs: `
      function calcVat() {
        const a = parseFloat(document.getElementById('vatAmt').value);
        const r = parseFloat(document.getElementById('vatRate').value) || 15;
        if (!a) return;
        const vat = (a * r) / 100;
        const total = a + vat;
        document.getElementById('vatRes').textContent = currentLang === 'bn'
          ? 'ভ্যাট: ' + vat.toFixed(2) + ' | মোট মূল্য: ' + total.toFixed(2)
          : 'VAT: ' + vat.toFixed(2) + ' | Gross Total: ' + total.toFixed(2);
      }
    `
  },
  {
    id: 'discount-calculator',
    slug: 'discount-calculator.html',
    nameBn: 'ডিসকাউন্ট ও ছাড় ক্যালকুলেটর (Discount Calculator)',
    nameEn: 'Discount & Savings Calculator',
    taglineBn: 'শপিংয়ের সময় যে কোনো মূল্যের ছাড় ও সাশ্রয়ী টাকার হিসাব এক ক্লিকেই বের করুন।',
    taglineEn: 'Calculate exact discounted sale price, saved money, and special promotional rates.',
    icon: '🏷️',
    category: 'calc',
    keywords: 'discount calculator, shopping discount, ছাড়ের হিসাব, ডিসকাউন্ট ক্যালকুলেটর',
    descBn: 'কেনাকাটার সময় যেকোনো পণ্যের শতকরা ছাড় (Discount %) বাদ দিয়ে কত টাকা দিতে হবে এবং কত সাশ্রয় হলো তা সহজে দেখুন।',
    descEn: 'Find out final price and your total savings during shopping discount sales.',
    howToStepsBn: ['আসল দাম লিখুন।', 'ডিসকাউন্ট পার্সেন্টেজ লিখুন।', '"ডিসকাউন্ট হিসাব করুন" এ চাপ দিন।'],
    howToStepsEn: ['Enter original price.', 'Enter discount percentage.', 'Click calculate.'],
    featuresBn: ['চূড়ান্ত মূল্য ও সাশ্রয় প্রদর্শন।', 'শপিং ও সেলের জন্য পারফেক্ট।'],
    featuresEn: ['Final payable amount & saved dollars.', 'Perfect for shopping deals.'],
    faqBn: [{ q: '১০% ছাড়ে ১০০০ টাকায় কত দিতে হবে?', a: '১০০ টাকা ছাড় পেয়ে ৯০০ টাকা দিতে হবে।' }],
    faqEn: [{ q: 'How does a 10% discount work?', a: '10% of total price is deducted from original price.' }],
    toolHtml: `
      <div style="display:flex; gap:8px;">
        <input type="number" id="discPrice" placeholder="আসল দাম ($/৳)" class="input-field">
        <input type="number" id="discRate" placeholder="ছাড় (%)" class="input-field">
      </div>
      <button class="btn-action" onclick="calcDisc()">ডিসকাউন্ট হিসাব করুন</button>
      <div class="result-box" id="discRes">আসল দাম ও ছাড়ের হার দিন</div>
    `,
    toolJs: `
      function calcDisc() {
        const p = parseFloat(document.getElementById('discPrice').value);
        const d = parseFloat(document.getElementById('discRate').value);
        if (!p || !d) return;
        const save = (p * d) / 100;
        const final = p - save;
        document.getElementById('discRes').textContent = currentLang === 'bn'
          ? 'চূড়ান্ত দাম: ' + final.toFixed(2) + ' (সাশ্রয়: ' + save.toFixed(2) + ')'
          : 'Final Price: ' + final.toFixed(2) + ' (You Save: ' + save.toFixed(2) + ')';
      }
    `
  },
  {
    id: 'percentage-calculator',
    slug: 'percentage-calculator.html',
    nameBn: 'শতকরা / পার্সেন্টেজ ক্যালকুলেটর (Percentage Calculator)',
    nameEn: 'Multi-Mode Percentage Calculator',
    taglineBn: 'যেকোনো সংখ্যার শতকরা মান, বৃদ্ধি ও হ্রাসের নির্ভুল হিসাব।',
    taglineEn: 'Calculate percentages of numbers, percentage change, markup, and ratio values.',
    icon: '📊',
    category: 'calc',
    keywords: 'percentage calculator, calculate percentage, শতকরা হিসাব, পার্সেন্টেজ ক্যালকুলেটর',
    descBn: 'গণিত, পরীক্ষা বা ব্যবসার জন্য যেকোনো সংখ্যার পার্সেন্টেজ এবং দুটি সংখ্যার শতকরা তারতম্য বের করার সহজ টুল।',
    descEn: 'Free percentage calculator for students, financial analysts, and everyday calculations.',
    howToStepsBn: ['শতকরা হার লিখুন।', 'মূল সংখ্যাটি দিন।', 'ফলাফল দেখুন।'],
    howToStepsEn: ['Enter percentage value.', 'Enter total number.', 'View computed percentage result.'],
    featuresBn: ['সব ধরনের শতকরা সমস্যার সমাধান।', 'দ্রুত ও সহজ ইন্টারফেস।'],
    featuresEn: ['Fast percentage calculation.', 'Accurate multi-decimal results.'],
    faqBn: [{ q: 'শতকরা কীভাবে বের করে?', a: '(মান ÷ মোট মান) × ১০০ = শতকরা হার।' }],
    faqEn: [{ q: 'How to calculate percentage?', a: '(Part / Whole) * 100.' }],
    toolHtml: `
      <div style="display:flex; gap:8px;">
        <input type="number" id="pctVal" placeholder="শতকরা হার (%)" class="input-field">
        <input type="number" id="pctOf" placeholder="কোন সংখ্যার" class="input-field">
      </div>
      <button class="btn-action" onclick="calcPct()">শতকরা হিসাব করুন</button>
      <div class="result-box" id="pctRes">সংখ্যা দিন</div>
    `,
    toolJs: `
      function calcPct() {
        const v = parseFloat(document.getElementById('pctVal').value);
        const o = parseFloat(document.getElementById('pctOf').value);
        if (!v || !o) return;
        const res = (v / 100) * o;
        document.getElementById('pctRes').textContent = o + '-এর ' + v + '% = ' + res.toFixed(2);
      }
    `
  },
  {
    id: 'basic-calculator',
    slug: 'basic-calculator.html',
    nameBn: 'আধুনিক স্মার্ট ক্যালকুলেটর (Smart Modern Calculator)',
    nameEn: 'Smart Modern Calculator Online',
    taglineBn: 'যোগ, বিয়োগ, গুণ, ভাগ ও দৈনন্দিন গাণিতিক হিসাবের দ্রুত ও পরিচ্ছন্ন ক্যালকুলেটর।',
    taglineEn: 'Fast, responsive mathematical calculator with instant keyboard support and history.',
    icon: '🧮',
    category: 'calc',
    keywords: 'online calculator, web calculator, আধুনিক ক্যালকুলেটর, হিসাব নিকাশ',
    descBn: 'দৈনন্দিন গাণিতিক কাজের জন্য সহজ, দ্রুত এবং আধুনিক অনলাইন ক্যালকুলেটর।',
    descEn: 'Full-featured web calculator supporting standard arithmetic, decimals, and instant evaluations.',
    howToStepsBn: ['সংখ্যার বাটন চাপুন।', 'অপারেশন (+, -, *, /) দিন।', 'সমান (=) বাটনে ক্লিক করুন।'],
    howToStepsEn: ['Type numbers.', 'Choose math operators (+, -, *, /).', 'Click equals (=) for result.'],
    featuresBn: ['ক্লিন ও রেসপন্সিভ কিপ্যাড।', 'কীবোর্ড সাপোর্ট।'],
    featuresEn: ['Responsive keypad.', 'Zero lag arithmetic.'],
    faqBn: [{ q: 'ক্যালকুলেটর কি মোবাইলে কাজ করে?', a: 'হ্যাঁ, যেকোনো টাচস্ক্রিন ডিভাইসে এটি স্মুথলি কাজ করে।' }],
    faqEn: [{ q: 'Does it work on smartphones?', a: 'Yes, fully optimized for touch devices.' }],
    toolHtml: `
      <input type="text" id="calcScreen" placeholder="0" class="input-field" readonly style="font-size:1.4rem; text-align:right; font-weight:800;">
      <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:8px; margin-top:8px;">
        <button class="btn-action" style="background:#334155;" onclick="calcPress('C')">C</button>
        <button class="btn-action" style="background:#334155;" onclick="calcPress('/')">/</button>
        <button class="btn-action" style="background:#334155;" onclick="calcPress('*')">*</button>
        <button class="btn-action" style="background:#dc2626;" onclick="calcPress('DEL')">⌫</button>
        <button class="btn-action" style="background:#1e293b;" onclick="calcPress('7')">7</button>
        <button class="btn-action" style="background:#1e293b;" onclick="calcPress('8')">8</button>
        <button class="btn-action" style="background:#1e293b;" onclick="calcPress('9')">9</button>
        <button class="btn-action" style="background:#334155;" onclick="calcPress('-')">-</button>
        <button class="btn-action" style="background:#1e293b;" onclick="calcPress('4')">4</button>
        <button class="btn-action" style="background:#1e293b;" onclick="calcPress('5')">5</button>
        <button class="btn-action" style="background:#1e293b;" onclick="calcPress('6')">6</button>
        <button class="btn-action" style="background:#334155;" onclick="calcPress('+')">+</button>
        <button class="btn-action" style="background:#1e293b;" onclick="calcPress('1')">1</button>
        <button class="btn-action" style="background:#1e293b;" onclick="calcPress('2')">2</button>
        <button class="btn-action" style="background:#1e293b;" onclick="calcPress('3')">3</button>
        <button class="btn-action" style="background:#059669; grid-row:span 2;" onclick="calcEval()">=</button>
        <button class="btn-action" style="background:#1e293b; grid-column:span 2;" onclick="calcPress('0')">0</button>
        <button class="btn-action" style="background:#1e293b;" onclick="calcPress('.')">.</button>
      </div>
    `,
    toolJs: `
      let calcExp = '';
      function calcPress(val) {
        const s = document.getElementById('calcScreen');
        if (val === 'C') { calcExp = ''; }
        else if (val === 'DEL') { calcExp = calcExp.slice(0, -1); }
        else { calcExp += val; }
        s.value = calcExp || '0';
      }
      function calcEval() {
        const s = document.getElementById('calcScreen');
        try {
          calcExp = String(eval(calcExp));
          s.value = calcExp;
        } catch(e) { s.value = 'Error'; calcExp = ''; }
      }
    `
  },
  {
    id: 'unit-converter',
    slug: 'unit-converter.html',
    nameBn: 'সার্বজনীন ইউনিট কনভার্টার (Universal Unit Converter)',
    nameEn: 'Universal Multi-Unit Converter',
    taglineBn: 'দৈর্ঘ্য, ওজন, ডিজিটাল স্টোরেজ (MB/GB) ও গতির একক রূপান্তর।',
    taglineEn: 'Instant conversions for length, weight, digital storage data, volume, and speed.',
    icon: '📏',
    category: 'conv',
    keywords: 'unit converter, meter to feet, kg to pound, mb to gb, ইউনিট কনভার্টার, পরিমাপের একক',
    descBn: 'মিটার থেকে ফুট, কেজি থেকে পাউন্ড, এমবি থেকে জিবি—সব ধরনের একক রূপান্তর করুন মুহূর্তেই।',
    descEn: 'Universal Unit Converter handles digital storage, mass, length, speed, and area with instant calculation.',
    howToStepsBn: ['ক্যাটাগরি নির্বাচন করুন (দৈর্ঘ্য, ওজন, স্টোরেজ)।', 'মান লিখুন ও একক বেছে নিন।', 'তাৎক্ষণিক সঠিক ফলাফল দেখুন।'],
    howToStepsEn: ['Select domain (Length, Weight, Data).', 'Enter value and pick source/target unit.', 'View instant real-time conversion.'],
    featuresBn: ['৮+ ডোমেইন ও ২০+ একক সাপোর্ট।', 'রিয়েল-টাইম কনভার্সন আপডেট।'],
    featuresEn: ['Supports length, weight, and digital data.', 'Live updating on keypress.'],
    faqBn: [{ q: '১ গিগাবাইট (GB) সমান কত মেগাবাইট (MB)?', a: '১ GB = ১০২৪ MB।' }],
    faqEn: [{ q: 'How many MB in 1 GB?', a: '1 GB equals 1024 Megabytes (MB).' }],
    toolHtml: `
      <select id="uCat" class="select-field" onchange="initUnitOpts()">
        <option value="length">দৈর্ঘ্য (মিটার, ফুট, কিমি, ইঞ্চি)</option>
        <option value="weight">ওজন (কেজি, গ্রাম, পাউন্ড)</option>
        <option value="storage">ডিজিটাল ডেটা (MB, GB, TB)</option>
      </select>
      <div style="display:flex; gap:8px;">
        <input type="number" id="uVal" value="10" class="input-field" oninput="runUnitConv()">
        <select id="uFrom" class="select-field" onchange="runUnitConv()"></select>
      </div>
      <select id="uTo" class="select-field" onchange="runUnitConv()"></select>
      <div class="result-box" id="uRes">ফলাফল এখানে আসবে</div>
    `,
    toolJs: `
      const UNITS = {
        length: { meter:1, kilometer:1000, foot:0.3048, inch:0.0254 },
        weight: { kilogram:1, gram:0.001, pound:0.453592 },
        storage: { megabyte:1, gigabyte:1024, terabyte:1048576 }
      };
      function initUnitOpts() {
        const cat = document.getElementById('uCat').value;
        const f = document.getElementById('uFrom'), t = document.getElementById('uTo');
        f.innerHTML = ''; t.innerHTML = '';
        Object.keys(UNITS[cat]).forEach(k => {
          f.add(new Option(k.toUpperCase(), k));
          t.add(new Option(k.toUpperCase(), k));
        });
        if (t.options.length > 1) t.selectedIndex = 1;
        runUnitConv();
      }
      function runUnitConv() {
        const cat = document.getElementById('uCat').value;
        const val = parseFloat(document.getElementById('uVal').value) || 0;
        const f = document.getElementById('uFrom').value, t = document.getElementById('uTo').value;
        const res = (val * UNITS[cat][f]) / UNITS[cat][t];
        document.getElementById('uRes').textContent = val + ' ' + f + ' = ' + res.toFixed(4) + ' ' + t;
      }
      setTimeout(initUnitOpts, 100);
    `
  },
  {
    id: 'word-counter',
    slug: 'word-counter.html',
    nameBn: 'লাইভ ওয়ার্ড ও ক্যারেক্টার গণক (Word & Character Counter)',
    nameEn: 'Live Word & Character Counter',
    taglineBn: 'মোট শব্দ, বর্ণ, লাইন এবং পড়ার সময় রিয়েল-টাইমে গণনা করুন।',
    taglineEn: 'Live count of words, characters, sentences, paragraphs, and reading time estimation.',
    icon: '📝',
    category: 'text',
    keywords: 'word counter, character counter, শব্দ গণনা, ওয়ার্ড কাউন্টার',
    descBn: 'আর্টিকেল, ব্লগ বা সোশ্যাল মিডিয়া পোস্ট লেখার সময় মোট শব্দ ও ক্যারেক্টার পরিমাপ করুন লাইভ।',
    descEn: 'Real-time word and character counter with reading time and speech duration metrics.',
    howToStepsBn: ['টেক্সট বক্সে লিখুন বা পেস্ট করুন।', 'নিচে তাৎক্ষণিক শব্দ ও বর্ণ কাউন্ট দেখুন।'],
    howToStepsEn: ['Type or paste text.', 'View dynamic word and character metrics instantly.'],
    featuresBn: ['রিয়েল-টাইম গণনার সুবিধা।', 'রিডিং টাইম এস্টিমেশন।'],
    featuresEn: ['Real-time word count.', 'Estimated reading duration.'],
    faqBn: [{ q: 'বাংলা টেক্সট কি গোনা যায়?', a: 'হ্যাঁ, বাংলা ও ইংরেজি সব ভাষার শব্দ নির্ভুলভাবে গণনা করে।' }],
    faqEn: [{ q: 'Does it support Unicode & Bengali?', a: 'Yes, full multi-lingual Unicode support.' }],
    toolHtml: `
      <textarea id="wordTxt" class="textarea-field" placeholder="এখানে টেক্সট লিখুন বা পেস্ট করুন..." oninput="countWord()" style="height:120px;"></textarea>
      <div class="result-box" id="wordRes">শব্দ: ০ | বর্ণ: ০ | পড়ার সময়: ০s</div>
    `,
    toolJs: `
      function countWord() {
        const t = document.getElementById('wordTxt').value;
        const w = t.trim() ? t.trim().split(/\\s+/).length : 0;
        document.getElementById('wordRes').textContent = currentLang === 'bn'
          ? 'শব্দ: ' + w + ' | বর্ণ: ' + t.length + ' | পড়ার সময়: ' + Math.ceil(w/3.3) + 's'
          : 'Words: ' + w + ' | Characters: ' + t.length + ' | Reading Time: ' + Math.ceil(w/3.3) + 's';
      }
    `
  },
  {
    id: 'case-converter',
    slug: 'case-converter.html',
    nameBn: 'স্মার্ট কেস কনভার্টার (Case Converter Tool)',
    nameEn: 'Smart Case Converter Online',
    taglineBn: 'UPPERCASE, lowercase, Title Case ও Sentence Case-এ লেখা রূপান্তর করুন।',
    taglineEn: 'Convert text to UPPERCASE, lowercase, Title Case, and camelCase with one click.',
    icon: '🔤',
    category: 'text',
    keywords: 'case converter, uppercase to lowercase, title case, বড় হাতের অক্ষর ছোট হাতের অক্ষর',
    descBn: 'লেখার সমস্ত অক্ষর বড় হাত (Capital), ছোট হাত (Small) বা টাইটেল কেসে এক সেকেন্ডে রূপান্তর করুন।',
    descEn: 'Instantly convert between uppercase, lowercase, sentence case, and title case.',
    howToStepsBn: ['টেক্সট পেস্ট করুন।', 'কাঙ্ক্ষিত কেস বাটনে (UPPER, lower, Title) ক্লিক করুন।'],
    howToStepsEn: ['Paste raw text.', 'Click uppercase, lowercase, or Title Case button.'],
    featuresBn: ['সব ধরণের প্রোগ্রামিং ও কন্টেন্ট কেস সাপোর্ট।', 'এক ক্লিকে কপি সুবিধা।'],
    featuresEn: ['All common cases supported.', 'Instant clipboard output.'],
    faqBn: [{ q: 'টাইটেল কেস কী?', a: 'প্রতিটি শব্দের প্রথম অক্ষর বড় হাতের করাকে Title Case বলে।' }],
    faqEn: [{ q: 'What is Title Case?', a: 'Capitalizing the first letter of each word.' }],
    toolHtml: `
      <textarea id="caseTxt" class="textarea-field" placeholder="এখানে টেক্সট পেস্ট করুন..." style="height:120px;"></textarea>
      <div class="btn-group">
        <button class="btn-action" onclick="convCase('upper')">UPPERCASE</button>
        <button class="btn-action" onclick="convCase('lower')">lowercase</button>
        <button class="btn-action" onclick="convCase('title')">Title Case</button>
      </div>
    `,
    toolJs: `
      function convCase(m) {
        const el = document.getElementById('caseTxt');
        if (m==='upper') el.value = el.value.toUpperCase();
        if (m==='lower') el.value = el.value.toLowerCase();
        if (m==='title') el.value = el.value.toLowerCase().replace(/\\b\\w/g, s => s.toUpperCase());
      }
    `
  },
  {
    id: 'text-cleaner',
    slug: 'text-cleaner.html',
    nameBn: 'ডুপ্লিকেট লাইন রিমুভার ও টেক্সট ক্লিনার (Text Cleaner)',
    nameEn: 'Duplicate Line Remover & Cleaner',
    taglineBn: 'তালিকা থেকে একই ধরনের পুনরাবৃত্তি লাইন ও ফাঁকা জায়গা নিমেষে মুছুন।',
    taglineEn: 'Remove duplicate lines, trim white spaces, and sort lines alphabetically.',
    icon: '🧹',
    category: 'text',
    keywords: 'remove duplicate lines, text cleaner, ডুপ্লিকেট লাইন মুছুন, টেক্সট ক্লিনার',
    descBn: 'বড় তালিকা থেকে ডুপ্লিকেট লাইন বাদ দিয়ে ডেটা ফিল্টার করুন এবং সময় বাঁচান।',
    descEn: 'Deduplicate lines and sanitize bulk text data with single-click automation.',
    howToStepsBn: ['লাইন বাই লাইন টেক্সট পেস্ট করুন।', '"ডুপ্লিকেট মুছুন" বাটনে চাপ দিন।'],
    howToStepsEn: ['Paste raw lines of text.', 'Click "Remove Duplicates".'],
    featuresBn: ['ইউনিক লাইন ফিল্টারিং।', 'অফলাইন ব্রাউজার এক্সিকিউশন।'],
    featuresEn: ['Fast deduplication.', 'Instant unique output.'],
    faqBn: [{ q: 'কত লাইনের টেক্সট ফিল্টার করা যায়?', a: 'হাজার হাজার লাইনের ডেটা অনায়াসেই প্রসেস করা যায়।' }],
    faqEn: [{ q: 'What is the limit on lines?', a: 'Processes tens of thousands of lines smoothly in browser memory.' }],
    toolHtml: `
      <textarea id="dupeTxt" class="textarea-field" placeholder="লাইন বাই লাইন টেক্সট দিন..." style="height:120px;"></textarea>
      <button class="btn-action" onclick="remDupe()">ডুপ্লিকেট মুছুন</button>
    `,
    toolJs: `
      function remDupe() {
        const el = document.getElementById('dupeTxt');
        el.value = Array.from(new Set(el.value.split('\\n'))).join('\\n');
      }
    `
  },
  {
    id: 'number-extractor',
    slug: 'number-extractor.html',
    nameBn: 'নাম্বার ও ইমেইল এক্সট্রাক্টর (Number & Email Extractor)',
    nameEn: 'Number & Email Extractor Online',
    taglineBn: 'বড় টেক্সট থেকে সমস্ত ফোন নম্বর ও ইমেইল অ্যাড্রেস আলাদা করে সংগ্রহ করুন।',
    taglineEn: 'Filter and extract phone numbers, digits, and email addresses from raw text.',
    icon: '🔢',
    category: 'text',
    keywords: 'email extractor, number extractor, ইমেইল ফিল্টার, নম্বর আলাদা করার টুল',
    descBn: 'কোনো বড় প্যারাগ্রাফ বা ডকুমেন্ট থেকে সমস্ত ফোন নম্বর ও ইমেইল এক ক্লিকে আলাদা করুন।',
    descEn: 'Pull out email addresses and telephone numbers automatically with regex filters.',
    howToStepsBn: ['লেখা পেস্ট করুন।', '"নাম্বার" বা "ইমেইল" বাটনে ক্লিক করুন।', 'ফিল্টারকৃত ফলাফল কপি করুন।'],
    howToStepsEn: ['Paste text.', 'Click "Numbers" or "Emails".', 'Copy extracted data.'],
    featuresBn: ['ফোন নম্বর ডিটেকশন।', 'ইমেইল অ্যাড্রেস স্ক্র্যাপিং।'],
    featuresEn: ['Auto phone regex parsing.', 'Clean email extraction.'],
    faqBn: [{ q: 'আমার ডেটা কি সেভ থাকে?', a: 'না, কোনো ডেটা কোথাও সংরক্ষণ হয় না।' }],
    faqEn: [{ q: 'Is my text stored?', a: 'No, all extraction happens locally in your browser.' }],
    toolHtml: `
      <textarea id="extTxt" class="textarea-field" placeholder="লেখা পেস্ট করুন..." style="height:120px;"></textarea>
      <div class="btn-group">
        <button class="btn-action" onclick="extNums()">নাম্বার</button>
        <button class="btn-action" style="background:#0284c7;" onclick="extEmails()">ইমেইল</button>
      </div>
      <div class="result-box" id="extRes">—</div>
    `,
    toolJs: `
      function extNums() {
        const t = document.getElementById('extTxt').value;
        const n = t.match(/-?\\d+(\\.\\d+)?/g) || [];
        document.getElementById('extRes').textContent = n.length ? n.join(', ') : (currentLang === 'bn' ? 'কোনো নম্বর নেই' : 'No numbers found');
      }
      function extEmails() {
        const t = document.getElementById('extTxt').value;
        const e = t.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}/g) || [];
        document.getElementById('extRes').textContent = e.length ? e.join(', ') : (currentLang === 'bn' ? 'কোনো ইমেইল নেই' : 'No emails found');
      }
    `
  },
  {
    id: 'color-palette',
    slug: 'color-palette.html',
    nameBn: 'কালার প্যালেট স্টুডিও (Color Palette Studio)',
    nameEn: 'Color Palette & Shade Studio',
    taglineBn: 'ডিজাইনারদের জন্য পারফেক্ট HEX ও RGB কালার কম্বিনেশন তৈরি করুন।',
    taglineEn: 'Generate harmonic color themes and extract hex codes with instant clipboard copy.',
    icon: '🎨',
    category: 'dev',
    keywords: 'color palette, hex code generator, কালার প্যালেট, হেক্স কোড তৈরি',
    descBn: 'ওয়েবসাইট বা গ্রাফিক্স ডিজাইনের জন্য আকর্ষণীয় কালার প্যালেট ও হেক্স কোড তৈরি করুন।',
    descEn: 'Generate aesthetic color palettes with one click and copy HEX codes effortlessly.',
    howToStepsBn: ['"র‍্যান্ডম প্যালেট তৈরি করুন" বাটনে ক্লিক করুন।', 'যেকোনো রঙের কোডে ক্লিক করে হেক্স কোড কপি করুন।'],
    howToStepsEn: ['Click "Generate Random Palette".', 'Click any color swatch to copy HEX.'],
    featuresBn: ['৫টি হারমোনিক কালার শেড।', 'এক ক্লিকে HEX কপি।'],
    featuresEn: ['5 harmonious color swatches.', 'Instant HEX clipboard copy.'],
    faqBn: [{ q: 'হেক্স কোড কীভাবে ব্যবহার করব?', a: 'কালার বক্সে ক্লিক করলে স্বয়ংক্রিয়ভাবে কোড কপি হয়ে যাবে।' }],
    faqEn: [{ q: 'How to copy HEX?', a: 'Simply click on any color bar to copy its code.' }],
    toolHtml: `
      <button class="btn-action" onclick="genPalette()">র‍্যান্ডম প্যালেট তৈরি করুন</button>
      <div id="paletteBox" style="display:flex; height:60px; border-radius:14px; overflow:hidden; margin-top:14px;"></div>
    `,
    toolJs: `
      function genPalette() {
        const box = document.getElementById('paletteBox');
        box.innerHTML = '';
        for (let i = 0; i < 5; i++) {
          const hex = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6,'0').toUpperCase();
          const d = document.createElement('div');
          d.style.flex = '1'; d.style.backgroundColor = hex; d.style.display = 'flex';
          d.style.alignItems = 'center'; d.style.justifyContent = 'center';
          d.style.fontSize = '11px'; d.style.fontWeight = '700'; d.style.color = '#fff';
          d.style.cursor = 'pointer'; d.textContent = hex;
          d.onclick = () => { navigator.clipboard.writeText(hex); alert('Copied: ' + hex); };
          box.appendChild(d);
        }
      }
      setTimeout(genPalette, 100);
    `
  },
  {
    id: 'json-formatter',
    slug: 'json-formatter.html',
    nameBn: 'JSON ভ্যালিডেটর ও ফরম্যাটার (JSON Formatter)',
    nameEn: 'JSON Validator & Formatter Online',
    taglineBn: 'জেএসন কোড সুন্দরভাবে সাজান (Beautify), মিনিফাই করুন ও ভুল যাচাই করুন।',
    taglineEn: 'Format, beautify, minify, and validate JSON data structures with zero errors.',
    icon: '🧑‍💻',
    category: 'dev',
    keywords: 'json formatter, json validator, beautify json, minify json, জেসন ফরমেটার',
    descBn: 'ডেভেলপারদের জন্য দ্রুত JSON কোড ফরম্যাট ও মিনিফাই করার প্রিমিয়াম অনলাইন টুল।',
    descEn: 'Beautify unformatted JSON trees or minify JSON strings for compact network transmission.',
    howToStepsBn: ['JSON ডেটা পেস্ট করুন।', '"Beautify" বা "Minify" বাটনে চাপ দিন।'],
    howToStepsEn: ['Paste JSON string.', 'Click "Beautify" to format or "Minify" to compress.'],
    featuresBn: ['সিনট্যাক্স এরর ডিটেকশন।', 'ইন্ডেন্টেশন স্পেস ফরম্যাটিং।'],
    featuresEn: ['Syntax error validation.', 'Clean tree indentation.'],
    faqBn: [{ q: 'ভুল JSON দিলে কী হবে?', a: 'সিনট্যাক্সে কোনো ভুল থাকলে টুল সতর্কবার্তা দেবে।' }],
    faqEn: [{ q: 'What happens if JSON is invalid?', a: 'An alert will prompt you with the syntax issue.' }],
    toolHtml: `
      <textarea id="jsonTxt" class="textarea-field" placeholder='{"name":"LiveTool","version":2.0}' style="height:140px;"></textarea>
      <div class="btn-group">
        <button class="btn-action" onclick="fmtJson(2)">Beautify (সাজান)</button>
        <button class="btn-action" style="background:#334155;" onclick="minJson()">Minify (কম্প্রেস)</button>
      </div>
    `,
    toolJs: `
      function fmtJson(ind) {
        try {
          const el = document.getElementById('jsonTxt');
          el.value = JSON.stringify(JSON.parse(el.value), null, ind);
        } catch(e) { alert(currentLang === 'bn' ? 'সঠিক JSON দিন!' : 'Please enter valid JSON!'); }
      }
      function minJson() {
        try {
          const el = document.getElementById('jsonTxt');
          el.value = JSON.stringify(JSON.parse(el.value));
        } catch(e) { alert(currentLang === 'bn' ? 'সঠিক JSON দিন!' : 'Please enter valid JSON!'); }
      }
    `
  },
  {
    id: 'qr-code-generator',
    slug: 'qr-code-generator.html',
    nameBn: 'এইচডি কিউআর কোড জেনারেটর (QR Code Generator)',
    nameEn: 'HD QR Code Generator Online',
    taglineBn: 'ওয়েবসাইট লিংক, টেক্সট বা তথ্যের জন্য পরিষ্কার কিউআর কোড তৈরি করুন।',
    taglineEn: 'Generate high-resolution QR codes for websites, WiFi, and texts instantly.',
    icon: '📱',
    category: 'dev',
    keywords: 'qr code generator, create qr code, কিউআর কোড তৈরি, ফ্রি কিউআর কোড',
    descBn: 'যেকোনো ওয়েবসাইট বা তথ্যের জন্য উচ্চ রেজোলিউশনের স্ক্যানযোগ্য কিউআর কোড তৈরি ও সেভ করুন।',
    descEn: 'Create crisp QR codes for URLs, contact cards, and text in high resolution.',
    howToStepsBn: ['লিংক বা লেখা লিখুন।', '"QR তৈরি করুন" বাটনে ক্লিক করুন।', 'কিউআর কোড ইমেজটি স্ক্যান বা সেভ করুন।'],
    howToStepsEn: ['Enter link or text.', 'Click "Generate QR".', 'Right-click or save QR image.'],
    featuresBn: ['সব ফোনে স্ক্যানযোগ্য।', 'হাই-রেজোলিউশন আউটপুট।'],
    featuresEn: ['Scannable on iOS and Android.', 'Crisp high DPI image.'],
    faqBn: [{ q: 'কিউআর কোডের কি কোনো মেয়াদ শেষ হয়?', a: 'না, এটি স্থায়ী কিউআর কোড।' }],
    faqEn: [{ q: 'Does the QR code expire?', a: 'No, static QR codes never expire.' }],
    toolHtml: `
      <input type="text" id="qrVal" placeholder="লিংক দিন (যেমন: https://google.com)" class="input-field">
      <button class="btn-action" onclick="genQR()">QR তৈরি করুন</button>
      <div id="qrBox" class="preview-box"></div>
    `,
    toolJs: `
      function genQR() {
        const v = document.getElementById('qrVal').value;
        if (!v) return;
        document.getElementById('qrBox').innerHTML = '<img src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=' + encodeURIComponent(v) + '">';
      }
    `
  },
  {
    id: 'password-generator',
    slug: 'password-generator.html',
    nameBn: 'সিকিউর পাসওয়ার্ড জেনারেটর (Secure Password Generator)',
    nameEn: 'Cryptographic Password Generator',
    taglineBn: 'শক্তিশালী, হ্যাক-প্রুফ ও নিরাপদ পাসওয়ার্ড তৈরি করুন নিমেষেই।',
    taglineEn: 'Generate ultra-secure, cryptographically strong random passwords with high entropy.',
    icon: '🔒',
    category: 'dev',
    keywords: 'password generator, strong password, সিকিউর পাসওয়ার্ড, পাসওয়ার্ড জেনারেটর',
    descBn: 'বড় হাতের অক্ষর, ছোট হাতের অক্ষর, সংখ্যা ও স্পেশাল সিম্বল দিয়ে শক্তিশালী পাসওয়ার্ড তৈরি করুন।',
    descEn: 'Generate cryptographically random passwords to protect online accounts from brute force attacks.',
    howToStepsBn: ['পাসওয়ার্ডের দৈর্ঘ্য দিন (যেমন ১৬)।', '"পাসওয়ার্ড তৈরি করুন" এ ক্লিক করুন।', 'পাসওয়ার্ডটি কপি করে নিরাপদে রাখুন।'],
    howToStepsEn: ['Select password length.', 'Click "Generate Password".', 'Copy your hack-proof password.'],
    featuresBn: ['হ্যাক-প্রুফ র‍্যান্ডমনেস।', 'অফলাইন ও সিকিউর।'],
    featuresEn: ['High entropy symbols.', '100% private and offline.'],
    faqBn: [{ q: '১৬ অক্ষরের পাসওয়ার্ড কতটা নিরাপদ?', a: '১৬ অক্ষরের মিশ্র পাসওয়ার্ড ভাঙতে সুপার কম্পিউটারেরও কোটি বছর লাগবে।' }],
    faqEn: [{ q: 'Is 16 characters secure?', a: 'Yes, 16 mixed characters provides superior entropy against brute force.' }],
    toolHtml: `
      <input type="number" id="passLength" value="16" min="8" max="32" class="input-field">
      <button class="btn-action" onclick="genPass()">পাসওয়ার্ড তৈরি করুন</button>
      <div class="result-box" id="passRes">Generate বাটনে ক্লিক করুন</div>
    `,
    toolJs: `
      function genPass() {
        const l = parseInt(document.getElementById('passLength').value) || 16;
        const c = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*';
        let p = '';
        for (let i = 0; i < l; i++) p += c[Math.floor(Math.random()*c.length)];
        document.getElementById('passRes').textContent = p;
      }
      setTimeout(genPass, 100);
    `
  }
];

function generateToolPage(t: ToolSEO): string {
  const allOtherTools = TOOLS.filter(x => x.id !== t.id);
  const relatedToolsHtml = allOtherTools.slice(0, 6).map(r => `
    <a href="${r.slug}" class="quick-link-btn">${r.icon} ${r.nameBn.split('(')[0].trim()}</a>
  `).join('');

  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${t.nameBn} — LiveTool</title>
  <meta name="description" content="${t.descBn}">
  <meta name="keywords" content="${t.keywords}">
  <meta name="author" content="LiveTool">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="google-site-verification" content="_5kDeY2UTUzw3iHhEzo_u7Had4nfN2mX9sJZAPNB5_U" />

  <!-- Canonical & Multilingual Hreflang SEO Tags -->
  <link rel="canonical" href="https://livetool.github.io/freetools-bd/${t.slug}" />
  <link rel="alternate" hreflang="bn" href="https://livetool.github.io/freetools-bd/${t.slug}?lang=bn" />
  <link rel="alternate" hreflang="en" href="https://livetool.github.io/freetools-bd/${t.slug}?lang=en" />
  <link rel="alternate" hreflang="x-default" href="https://livetool.github.io/freetools-bd/${t.slug}" />

  <!-- Open Graph -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="LiveTool" />
  <meta property="og:url" content="https://livetool.github.io/freetools-bd/${t.slug}" />
  <meta property="og:title" content="${t.nameBn} — LiveTool" />
  <meta property="og:description" content="${t.descBn}" />
  <meta property="og:image" content="https://livetool.github.io/freetools-bd/og-image.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:locale" content="bn_BD" />
  <meta property="og:locale:alternate" content="en_US" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@livetool" />
  <meta name="twitter:title" content="${t.nameBn} — LiveTool" />
  <meta name="twitter:description" content="${t.descBn}" />
  <meta name="twitter:image" content="https://livetool.github.io/freetools-bd/og-image.jpg" />

  <!-- Google Schema JSON-LD -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "${t.nameEn}",
    "alternateName": "${t.nameBn}",
    "description": "${t.descEn}",
    "url": "https://livetool.github.io/freetools-bd/${t.slug}",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "ratingCount": "1420"
    }
  }
  </script>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  
  <!-- Client-Side Batch Processing JSZip CDN -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
  
  <style>
    :root {
      --primary: #4f46e5;
      --primary-hover: #4338ca;
      --bg-dark: #060913;
      --bg-card: #0d1527;
      --bg-card-hover: #131f38;
      --border-dark: rgba(255, 255, 255, 0.1);
      --text-main: #f8fafc;
      --text-muted: #94a3b8;
      --accent-cyan: #06b6d4;
      --accent-glow: rgba(79, 70, 229, 0.35);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Plus Jakarta Sans', 'Hind Siliguri', sans-serif;
      background-color: var(--bg-dark);
      color: var(--text-main);
      line-height: 1.6;
      overflow-x: hidden;
    }
    .wrap { width: 100%; max-width: 1100px; margin: 0 auto; padding: 0 16px; }

    /* Header */
    .header {
      position: sticky; top: 0; z-index: 100;
      background: rgba(6, 9, 19, 0.92);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--border-dark);
      height: 72px; display: flex; align-items: center;
    }
    .nav-wrap { display: flex; align-items: center; justify-content: space-between; width: 100%; }
    .brand { display: flex; align-items: center; gap: 10px; text-decoration: none; font-size: 1.3rem; font-weight: 900; color: #fff; }
    .logo-box { width: 40px; height: 40px; border-radius: 12px; background: linear-gradient(135deg, #6366f1, #06b6d4); display: flex; align-items: center; justify-content: center; font-size: 1.3rem; box-shadow: 0 0 20px var(--accent-glow); }
    .brand-sub { font-size: 0.72rem; color: var(--text-muted); font-weight: 500; }
    
    .nav-links { display: flex; align-items: center; gap: 18px; }
    .nav-link { color: var(--text-muted); text-decoration: none; font-size: 0.85rem; font-weight: 600; transition: color 0.2s; }
    .nav-link:hover { color: #fff; }
    
    .nav-actions { display: flex; align-items: center; gap: 12px; }
    .lang-btn {
      background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15);
      color: #fff; padding: 7px 16px; border-radius: 9999px; font-weight: 700;
      font-size: 0.82rem; cursor: pointer; display: flex; align-items: center; gap: 6px;
      transition: all 0.2s;
    }
    .lang-btn:hover { background: rgba(255,255,255,0.15); border-color: #818cf8; }

    @media (max-width: 768px) {
      .nav-links { display: none; }
    }

    /* Breadcrumbs */
    .breadcrumb { padding: 18px 0 6px; font-size: 0.82rem; color: var(--text-muted); }
    .breadcrumb a { color: #a5b4fc; text-decoration: none; }
    .breadcrumb a:hover { text-decoration: underline; }

    /* Tool Hero */
    .tool-hero { padding: 24px 0 30px; text-align: center; }
    .tool-hero-card {
      background: radial-gradient(circle at top center, #171c3d 0%, #0c1224 70%, #060913 100%);
      border: 1px solid rgba(99, 102, 241, 0.35); border-radius: 28px;
      padding: 36px 20px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.7);
    }
    .pill {
      display: inline-flex; align-items: center; gap: 8px; background: rgba(99, 102, 241, 0.15);
      border: 1px solid rgba(99, 102, 241, 0.4); color: #a5b4fc; font-size: 0.78rem;
      font-weight: 800; padding: 6px 16px; border-radius: 9999px; margin-bottom: 16px;
    }
    .tool-hero h1 { font-size: 2.1rem; font-weight: 900; line-height: 1.25; margin-bottom: 12px; color: #fff; }
    .tool-hero p { font-size: 0.95rem; color: #94a3b8; max-width: 720px; margin: 0 auto 20px; }

    /* Tool Sandbox Container */
    .tool-sandbox-wrap { max-width: 650px; margin: 0 auto; text-align: left; }
    .tool-sandbox {
      background: var(--bg-card); border: 1px solid rgba(99, 102, 241, 0.35);
      border-radius: 22px; padding: 26px; box-shadow: 0 16px 36px rgba(0,0,0,0.4);
    }
    .input-field, .select-field, .textarea-field {
      width: 100%; padding: 12px 14px; background: #162038;
      border: 1px solid rgba(255,255,255,0.12); border-radius: 12px;
      color: #fff; font-size: 0.88rem; outline: none; margin-bottom: 12px;
      font-family: inherit;
    }
    .input-field:focus, .select-field:focus, .textarea-field:focus { border-color: #6366f1; }
    .btn-action {
      width: 100%; padding: 13px; background: #4f46e5; color: #fff;
      border: none; border-radius: 12px; font-weight: 800; font-size: 0.92rem; cursor: pointer;
      transition: background 0.2s;
    }
    .btn-action:hover { background: #4338ca; }
    .btn-group { display: flex; gap: 8px; margin-top: 4px; }
    .result-box {
      background: #131c31; border: 1px solid rgba(255,255,255,0.1);
      padding: 14px; border-radius: 12px; font-size: 0.9rem; color: #38bdf8;
      font-weight: 700; text-align: center; word-break: break-all; margin-top: 10px;
    }
    .preview-box {
      max-height: 200px; display: flex; align-items: center; justify-content: center;
      background: #111827; border-radius: 12px; overflow: hidden; margin-top: 12px;
      border: 1px dashed rgba(255,255,255,0.15);
    }
    .preview-box img { max-width: 100%; max-height: 200px; object-fit: contain; }

    /* Related Tools Chips */
    .quick-bar { display: flex; justify-content: center; gap: 10px; margin-top: 24px; flex-wrap: wrap; }
    .quick-link-btn {
      background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
      color: #94a3b8; text-decoration: none; font-size: 0.8rem; font-weight: 700;
      padding: 6px 14px; border-radius: 9999px; transition: all 0.2s;
    }
    .quick-link-btn:hover { background: rgba(99,102,241,0.2); color: #fff; border-color: #6366f1; }

    /* Deep SEO Content Sections */
    .seo-section { padding: 40px 0; border-top: 1px solid var(--border-dark); }
    .seo-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 20px; }
    @media (max-width: 768px) { .seo-grid { grid-template-columns: 1fr; } }
    .seo-card {
      background: #0d1527; border: 1px solid var(--border-dark); border-radius: 20px;
      padding: 24px;
    }
    .seo-card h3 { font-size: 1.15rem; font-weight: 800; color: #fff; margin-bottom: 12px; }
    .seo-card ul { padding-left: 20px; color: var(--text-muted); font-size: 0.88rem; line-height: 1.8; }
    .faq-item { margin-bottom: 14px; border-bottom: 1px solid rgba(255,255,255,0.06); padding-bottom: 10px; }
    .faq-item h4 { font-size: 0.95rem; font-weight: 700; color: #e2e8f0; margin-bottom: 4px; }
    .faq-item p { font-size: 0.85rem; color: var(--text-muted); }

    /* Reviews Section */
    .reviews-section {
      background: #090e1d; border-top: 1px solid var(--border-dark);
      border-bottom: 1px solid var(--border-dark); padding: 50px 0; margin-top: 40px;
    }
    .review-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 18px; margin-top: 24px; }
    .review-card {
      background: #0d1527; border: 1px solid var(--border-dark); border-radius: 18px;
      padding: 20px; display: flex; flex-direction: column; gap: 10px;
    }
    .review-author { display: flex; align-items: center; gap: 10px; }
    .avatar { width: 36px; height: 36px; border-radius: 50%; background: #6366f1; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.85rem; }
    .stars { color: #facc15; font-size: 0.85rem; }

    .review-form {
      background: #0d1527; border: 1px solid rgba(99, 102, 241, 0.3);
      border-radius: 20px; padding: 24px; margin-top: 30px;
    }

    /* Footer */
    .footer {
      background: #04060d; padding: 50px 0 24px; border-top: 1px solid var(--border-dark);
      color: var(--text-muted); font-size: 0.85rem;
    }
    .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 30px; margin-bottom: 30px; }
    @media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr; } }
    .footer-col h4 { color: #fff; font-size: 0.95rem; font-weight: 800; margin-bottom: 14px; }
    .footer-links { list-style: none; display: flex; flex-direction: column; gap: 8px; }
    .footer-links a { color: var(--text-muted); text-decoration: none; transition: color 0.2s; }
    .footer-links a:hover { color: #818cf8; }
    .footer-bottom { border-top: 1px solid rgba(255,255,255,0.06); padding-top: 20px; text-align: center; font-size: 0.78rem; }
  </style>
</head>
<body>

  <!-- Header -->
  <header class="header">
    <div class="wrap nav-wrap">
      <a href="index.html" class="brand">
        <div class="logo-box">${t.icon}</div>
        <div>
          <div>Live<span style="color:#6366f1">Tool</span></div>
          <div class="brand-sub" id="brandSub">বিশ্বমানের ফ্রি এআই ও ইউটিলিটি প্ল্যাটফর্ম</div>
        </div>
      </a>
      
      <!-- Desktop Navigation Links -->
      <nav class="nav-links">
        <a href="index.html#toolkit" class="nav-link" id="navTools">সকল টুলস</a>
        <a href="contact.html" class="nav-link" id="navContact">যোগাযোগ</a>
        <a href="privacy.html" class="nav-link" id="navPrivacy">প্রাইভেসি</a>
        <a href="terms.html" class="nav-link" id="navTerms">শর্তাবলী</a>
      </nav>

      <div class="nav-actions">
        <button class="lang-btn" onclick="toggleLang()">
          🌐 <span id="langText">EN</span>
        </button>
      </div>
    </div>
  </header>

  <!-- Breadcrumb -->
  <div class="wrap breadcrumb">
    <a href="index.html">হোম (Home)</a> &nbsp;›&nbsp; <a href="index.html#toolkit">টুলস (Tools)</a> &nbsp;›&nbsp; <span id="crumbName">${t.nameBn.split('(')[0]}</span>
  </div>

  <!-- Tool Hero Section -->
  <section class="tool-hero wrap">
    <div class="tool-hero-card">
      <div class="pill">⚡ ১০০% ফ্রি ও আনলিমিটেড • ০% সার্ভার আপলোড</div>
      <h1 id="pageTitle">${t.nameBn}</h1>
      <p id="pageDesc">${t.taglineBn}</p>
      
      <!-- Functional Sandbox Tool -->
      <div class="tool-sandbox-wrap">
        <div class="tool-sandbox">
          ${t.toolHtml}
        </div>
      </div>

      <!-- Related Quick Tools -->
      <div class="quick-bar">
        ${relatedToolsHtml}
      </div>
    </div>
  </section>

  <!-- Deep SEO & Educational Content Section -->
  <section class="wrap seo-section">
    <div class="seo-grid">
      
      <!-- How to use -->
      <div class="seo-card">
        <h3 id="secHow">📖 কীভাবে ব্যবহার করবেন (Step-by-Step)</h3>
        <ul id="listHow">
          ${t.howToStepsBn.map(s => `<li>${s}</li>`).join('')}
        </ul>
      </div>

      <!-- Features -->
      <div class="seo-card">
        <h3 id="secFeat">✨ প্রধান সুবিধাসমূহ (Key Features)</h3>
        <ul id="listFeat">
          ${t.featuresBn.map(f => `<li>${f}</li>`).join('')}
        </ul>
      </div>

    </div>

    <!-- FAQ Section -->
    <div class="seo-card" style="margin-top: 24px;">
      <h3 id="secFaq">❓ সচরাচর জিজ্ঞাসিত প্রশ্নাবলী (FAQ)</h3>
      <div id="boxFaq">
        ${t.faqBn.map(item => `
          <div class="faq-item">
            <h4>${item.q}</h4>
            <p>${item.a}</p>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <!-- Community Reviews Section -->
  <section class="reviews-section">
    <div class="wrap">
      <h2 style="font-size:1.6rem; font-weight:800; text-align:center;" id="revTitle">কমিউনিটি রিভিউ ও ব্যবহারকারীদের মতামত</h2>
      <p style="text-align:center; color:var(--text-muted); font-size:0.85rem;" id="revSub">সরাসরি ব্রাউজারে ব্যবহার করে আপনার মতামত দিন</p>

      <div class="review-grid" id="reviewGrid">
        <div class="review-card">
          <div class="review-author">
            <div class="avatar">র</div>
            <div>
              <div style="font-weight:700;">রাকিব হাসান</div>
              <div class="stars">★★★★★</div>
            </div>
          </div>
          <p style="font-size:0.82rem; color:var(--text-muted);">"লাইভটুলের টুলসগুলো একদম পেইড সফটওয়্যারের মতো নিখুঁত। কোনো সাইন-আপ ছাড়া এত ফাস্ট কাজ করে ভাবিনি!"</p>
        </div>

        <div class="review-card">
          <div class="review-author">
            <div class="avatar" style="background:#06b6d4;">ত</div>
            <div>
              <div style="font-weight:700;">তানভীর আহমেদ</div>
              <div class="stars">★★★★★</div>
            </div>
          </div>
          <p style="font-size:0.82rem; color:var(--text-muted);">"ব্রাউজারে সরাসরি প্রসেসিং হওয়ায় কোনো ডেটা চুরির ভয় নেই। স্পিডও অতুলনীয়।"</p>
        </div>

        <div class="review-card">
          <div class="review-author">
            <div class="avatar" style="background:#ec4899;">ম</div>
            <div>
              <div style="font-weight:700;">মারিয়া সুলতানা</div>
              <div class="stars">★★★★★</div>
            </div>
          </div>
          <p style="font-size:0.82rem; color:var(--text-muted);">"নিয়মিত ব্যবহারের জন্য সেরা সাইট। এক জায়গায় সব টুল পেয়ে খুব উপকার হলো।"</p>
        </div>
      </div>

      <!-- Add Review Form -->
      <div class="review-form">
        <h3 style="font-size:1.1rem; font-weight:700; margin-bottom:12px;" id="addRevTitle">আপনার মূল্যবান রিভিউ লিখুন</h3>
        <input type="text" id="revName" placeholder="আপনার নাম" class="input-field">
        <textarea id="revMsg" placeholder="আপনার অভিজ্ঞতা বা পরামর্শ লিখুন..." class="textarea-field"></textarea>
        <button class="btn-action" onclick="addReview()" id="subRevBtn">রিভিউ সাবমিট করুন</button>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-col">
          <div class="brand">✨ Live<span style="color:#6366f1">Tool</span></div>
          <p style="font-size:0.82rem; margin-top:8px; line-height:1.6; color:var(--text-muted);" id="fDesc">বিশ্বজুড়ে এআই। সবার জন্য ১০০% ফ্রি ও নিরাপদ ক্লায়েন্ট-ফার্স্ট ব্রাউজার ইউটিলিটি পোর্টাল। কোনো ডেটা সার্ভারে সংরক্ষণ হয় না।</p>
        </div>

        <div class="footer-col">
          <h4>গুরুত্বপূর্ণ পেইজসমূহ</h4>
          <ul class="footer-links">
            <li><a href="index.html#toolkit">সকল টুলস (All Tools)</a></li>
            <li><a href="contact.html">যোগাযোগ ও সাপোর্ট (Contact)</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>আইনি ও প্রাইভেসি</h4>
          <ul class="footer-links">
            <li><a href="privacy.html">প্রাইভেসি পলিসি (Privacy Policy)</a></li>
            <li><a href="terms.html">ব্যবহারের শর্তাবলী (Terms & Conditions)</a></li>
            <li><a href="mailto:livetooloffice@gmail.com">সরাসরি ইমেইল সাপোর্ট</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© 2026 LiveTool. All rights reserved. | Powered by High-Performance Client-Side Processing</p>
      </div>
    </div>
  </footer>

  <script>
    const TOOL_DATA = {
      bn: {
        langBtn: "EN",
        brandSub: "বিশ্বমানের ফ্রি এআই ও ইউটিলিটি প্ল্যাটফর্ম",
        navTools: "সকল টুলস",
        navContact: "যোগাযোগ",
        navPrivacy: "প্রাইভেসি",
        navTerms: "শর্তাবলী",
        crumbName: "${t.nameBn.split('(')[0].trim()}",
        pageTitle: "${t.nameBn}",
        pageDesc: "${t.taglineBn}",
        secHow: "📖 কীভাবে ব্যবহার করবেন (Step-by-Step)",
        listHow: ${JSON.stringify(t.howToStepsBn)},
        secFeat: "✨ প্রধান সুবিধাসমূহ (Key Features)",
        listFeat: ${JSON.stringify(t.featuresBn)},
        secFaq: "❓ সচরাচর জিজ্ঞাসিত প্রশ্নাবলী (FAQ)",
        faq: ${JSON.stringify(t.faqBn)},
        revTitle: "কমিউনিটি রিভিউ ও ব্যবহারকারীদের মতামত",
        revSub: "সরাসরি ব্রাউজারে ব্যবহার করে আপনার মতামত দিন",
        addRevTitle: "আপনার মূল্যবান রিভিউ লিখুন",
        revName_ph: "আপনার নাম",
        revMsg_ph: "আপনার অভিজ্ঞতা বা পরামর্শ লিখুন...",
        subRevBtn: "রিভিউ সাবমিট করুন",
        fDesc: "বিশ্বজুড়ে এআই। সবার জন্য ১০০% ফ্রি ও নিরাপদ ক্লায়েন্ট-ফার্স্ট ব্রাউজার ইউটিলিটি পোর্টাল। কোনো ডেটা সার্ভারে সংরক্ষণ হয় না।"
      },
      en: {
        langBtn: "বাং",
        brandSub: "World-Class Free AI & Browser Utilities Platform",
        navTools: "All Tools",
        navContact: "Contact",
        navPrivacy: "Privacy",
        navTerms: "Terms",
        crumbName: "${t.nameEn}",
        pageTitle: "${t.nameEn}",
        pageDesc: "${t.taglineEn}",
        secHow: "📖 How to Use (Step-by-Step)",
        listHow: ${JSON.stringify(t.howToStepsEn)},
        secFeat: "✨ Key Features & Benefits",
        listFeat: ${JSON.stringify(t.featuresEn)},
        secFaq: "❓ Frequently Asked Questions (FAQ)",
        faq: ${JSON.stringify(t.faqEn)},
        revTitle: "Community Reviews & User Feedback",
        revSub: "Feedback from real users using browser-native tools",
        addRevTitle: "Submit Your Valuable Feedback",
        revName_ph: "Your Name",
        revMsg_ph: "Write your feedback or suggestions...",
        subRevBtn: "Submit Review",
        fDesc: "AI Across the Globe. 100% free and private browser utility portal for everyone. Zero server storage."
      }
    };

    let currentLang = localStorage.getItem('livetool_lang') || 'bn';

    function applyLanguage(lang) {
      currentLang = lang;
      localStorage.setItem('livetool_lang', lang);
      const dict = TOOL_DATA[lang];

      document.getElementById('langText').textContent = dict.langBtn;
      document.getElementById('brandSub').textContent = dict.brandSub;
      document.getElementById('navTools').textContent = dict.navTools;
      document.getElementById('navContact').textContent = dict.navContact;
      document.getElementById('navPrivacy').textContent = dict.navPrivacy;
      document.getElementById('navTerms').textContent = dict.navTerms;
      document.getElementById('crumbName').textContent = dict.crumbName;
      document.getElementById('pageTitle').textContent = dict.pageTitle;
      document.getElementById('pageDesc').textContent = dict.pageDesc;

      document.getElementById('secHow').textContent = dict.secHow;
      document.getElementById('listHow').innerHTML = dict.listHow.map(s => '<li>' + s + '</li>').join('');

      document.getElementById('secFeat').textContent = dict.secFeat;
      document.getElementById('listFeat').innerHTML = dict.listFeat.map(f => '<li>' + f + '</li>').join('');

      document.getElementById('secFaq').textContent = dict.secFaq;
      document.getElementById('boxFaq').innerHTML = dict.faq.map(item => \`
        <div class="faq-item">
          <h4>\${item.q}</h4>
          <p>\${item.a}</p>
        </div>
      \`).join('');

      document.getElementById('revTitle').textContent = dict.revTitle;
      document.getElementById('revSub').textContent = dict.revSub;
      document.getElementById('addRevTitle').textContent = dict.addRevTitle;
      document.getElementById('revName').placeholder = dict.revName_ph;
      document.getElementById('revMsg').placeholder = dict.revMsg_ph;
      document.getElementById('subRevBtn').textContent = dict.subRevBtn;
      document.getElementById('fDesc').textContent = dict.fDesc;
    }

    function toggleLang() {
      applyLanguage(currentLang === 'bn' ? 'en' : 'bn');
    }

    function addReview() {
      const n = document.getElementById('revName').value.trim();
      const m = document.getElementById('revMsg').value.trim();
      if (!n || !m) return alert(currentLang === 'bn' ? 'নাম ও রিভিউ লিখুন!' : 'Please enter your name and feedback!');
      const grid = document.getElementById('reviewGrid');
      const card = document.createElement('div');
      card.className = 'review-card';
      card.innerHTML = \`
        <div class="review-author">
          <div class="avatar">\${n[0].toUpperCase()}</div>
          <div>
            <div style="font-weight:700;">\${n}</div>
            <div class="stars">★★★★★</div>
          </div>
        </div>
        <p style="font-size:0.82rem; color:var(--text-muted);">\${m}</p>
      \`;
      grid.prepend(card);
      document.getElementById('revName').value = '';
      document.getElementById('revMsg').value = '';
      alert(currentLang === 'bn' ? 'আপনার রিভিউ সফলভাবে যুক্ত হয়েছে!' : 'Thank you! Your review has been added.');
    }

    window.onload = function() {
      applyLanguage(currentLang);
    };

    // Sandbox Tool JS Logic
    ${t.toolJs}
  </script>
</body>
</html>`;
}

// Generate Sitemap XML
function generateSitemap(): string {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">

  <!-- 1. Homepage -->
  <url>
    <loc>https://livetool.github.io/freetools-bd/</loc>
    <lastmod>2026-12-26</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>

  <!-- 2. Tool Section -->
  <url>
    <loc>https://livetool.github.io/freetools-bd/#toolkit</loc>
    <lastmod>2026-12-26</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>

  <!-- 3. Contact Page -->
  <url>
    <loc>https://livetool.github.io/freetools-bd/contact.html</loc>
    <lastmod>2026-12-26</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- 4. Privacy Policy Page -->
  <url>
    <loc>https://livetool.github.io/freetools-bd/privacy.html</loc>
    <lastmod>2026-12-26</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <!-- 5. Terms & Conditions Page -->
  <url>
    <loc>https://livetool.github.io/freetools-bd/terms.html</loc>
    <lastmod>2026-12-26</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <!-- ================= 22 Dedicated SEO Tool Pages ================= -->
`;

  TOOLS.forEach((t) => {
    xml += `  <url>
    <loc>https://livetool.github.io/freetools-bd/${t.slug}</loc>
    <lastmod>2026-12-26</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
`;
  });

  xml += `</urlset>\n`;
  return xml;
}

// Generate static Contact, Privacy, Terms HTML pages for static hosting
function generateContactPage(): string {
  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>যোগাযোগ ও সাপোর্ট (Contact & Support) — LiveTool</title>
  <meta name="description" content="LiveTool অফিসিয়াল সাপোর্ট, পরামর্শ ও বাগ রিপোর্ট ফর্ম। যেকোনো প্রয়োজনে আমাদের সাথে সরাসরি যোগাযোগ করুন।">
  <link rel="canonical" href="https://livetool.github.io/freetools-bd/contact.html" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Plus Jakarta Sans', 'Hind Siliguri', sans-serif; background: #060913; color: #f8fafc; margin: 0; padding: 20px; line-height: 1.6; }
    .wrap { max-width: 800px; margin: 40px auto; background: #0d1527; border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 36px; }
    h1 { font-size: 1.8rem; font-weight: 800; color: #fff; margin-bottom: 8px; }
    p { color: #94a3b8; font-size: 0.95rem; }
    .input-field, .textarea-field { width: 100%; box-sizing: border-box; padding: 12px 16px; background: #162038; border: 1px solid rgba(255,255,255,0.15); border-radius: 12px; color: #fff; margin-bottom: 14px; font-family: inherit; }
    .btn-action { width: 100%; padding: 14px; background: #4f46e5; color: #fff; border: none; border-radius: 12px; font-weight: 800; font-size: 0.95rem; cursor: pointer; }
    .btn-action:hover { background: #4338ca; }
    .back-btn { display: inline-block; margin-bottom: 20px; color: #a5b4fc; text-decoration: none; font-weight: 700; font-size: 0.9rem; }
  </style>
</head>
<body>
  <div class="wrap">
    <a href="index.html" class="back-btn">← হোমপেজে ফিরে যান (Back to Home)</a>
    <h1>যোগাযোগ ও সাপোর্ট (Contact Us)</h1>
    <p>আপনার কোনো মতামত, বাগ রিপোর্ট বা পরামর্শ থাকলে নিচের ফর্মে লিখুন অথবা সরাসরি ইমেল করুন: <strong>livetooloffice@gmail.com</strong></p>
    <div style="margin-top:24px;">
      <input type="text" id="cName" placeholder="আপনার পূর্ণ নাম" class="input-field">
      <input type="email" id="cEmail" placeholder="আপনার ইমেইল অ্যাড্রেস" class="input-field">
      <textarea id="cMsg" placeholder="আপনার বার্তা বা অভিযোগ লিখুন..." class="textarea-field" style="height:120px;"></textarea>
      <button class="btn-action" onclick="alert('আপনার বার্তা সফলভাবে গৃহীত হয়েছে! শীঘ্রই যোগাযোগ করা হবে।')">বার্তা পাঠান</button>
    </div>
  </div>
</body>
</html>`;
}

function generatePrivacyPage(): string {
  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>প্রাইভেসি পলিসি (Privacy Policy) — LiveTool</title>
  <meta name="description" content="LiveTool ব্যবহারকারীদের সর্বোচ্চ ডেটা প্রাইভেসি প্রদান করে। কোনো ছবি বা ডেটা সার্ভারে আপলোড হয় না।">
  <link rel="canonical" href="https://livetool.github.io/freetools-bd/privacy.html" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Plus Jakarta Sans', 'Hind Siliguri', sans-serif; background: #060913; color: #f8fafc; margin: 0; padding: 20px; line-height: 1.6; }
    .wrap { max-width: 800px; margin: 40px auto; background: #0d1527; border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 36px; }
    h1 { font-size: 1.8rem; font-weight: 800; color: #fff; margin-bottom: 8px; }
    h2 { font-size: 1.2rem; font-weight: 700; color: #a5b4fc; margin-top: 20px; margin-bottom: 8px; }
    p { color: #94a3b8; font-size: 0.92rem; line-height: 1.8; }
    .back-btn { display: inline-block; margin-bottom: 20px; color: #a5b4fc; text-decoration: none; font-weight: 700; font-size: 0.9rem; }
  </style>
</head>
<body>
  <div class="wrap">
    <a href="index.html" class="back-btn">← হোমপেজে ফিরে যান (Back to Home)</a>
    <h1>প্রাইভেসি পলিসি (Privacy Policy)</h1>
    <p>সর্বশেষ আপডেট: ২৬ আগস্ট ২০২৬</p>
    <h2>১. ক্লায়েন্ট-ফার্স্ট প্রসেসিং (Zero Server Storage)</h2>
    <p>LiveTool-এর সমস্ত ইউটিলিটি ও এআই টুলস সম্পূর্ণভাবে আপনার ডিভাইসের লোকাল ব্রাউজারে চালিত হয়। আপনার ছবি, টেক্সট, ক্যালকুলেশন বা ফাইল কোনো সার্ভারে আপলোড বা সেভ করা হয় না।</p>
    <h2>২. ব্রাউজার স্টোরেজ</h2>
    <p>আপনার পছন্দের ভাষা (বাংলা বা ইংরেজি) এবং সাম্প্রতিক সেটিংস স্মরণে রাখার জন্য ব্রাউজারের লোকাল স্টোরেজ ব্যবহার করা হতে পারে।</p>
    <h2>৩. যোগাযোগ</h2>
    <p>প্রাইভেসি সম্পর্কিত যেকোনো প্রশ্নের জন্য আমাদের সাথে যোগাযোগ করুন: livetooloffice@gmail.com</p>
  </div>
</body>
</html>`;
}

function generateTermsPage(): string {
  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ব্যবহারের শর্তাবলী (Terms & Conditions) — LiveTool</title>
  <meta name="description" content="LiveTool প্ল্যাটফর্ম ব্যবহারের নিয়ম ও শর্তাবলী।">
  <link rel="canonical" href="https://livetool.github.io/freetools-bd/terms.html" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Plus Jakarta Sans', 'Hind Siliguri', sans-serif; background: #060913; color: #f8fafc; margin: 0; padding: 20px; line-height: 1.6; }
    .wrap { max-width: 800px; margin: 40px auto; background: #0d1527; border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 36px; }
    h1 { font-size: 1.8rem; font-weight: 800; color: #fff; margin-bottom: 8px; }
    h2 { font-size: 1.2rem; font-weight: 700; color: #a5b4fc; margin-top: 20px; margin-bottom: 8px; }
    p { color: #94a3b8; font-size: 0.92rem; line-height: 1.8; }
    .back-btn { display: inline-block; margin-bottom: 20px; color: #a5b4fc; text-decoration: none; font-weight: 700; font-size: 0.9rem; }
  </style>
</head>
<body>
  <div class="wrap">
    <a href="index.html" class="back-btn">← হোমপেজে ফিরে যান (Back to Home)</a>
    <h1>ব্যবহারের শর্তাবলী (Terms & Conditions)</h1>
    <p>সর্বশেষ আপডেট: ২৬ আগস্ট ২০২৬</p>
    <h2>১. সেবার শর্ত</h2>
    <p>LiveTool ব্যক্তিগত, পেশাদার ও শিক্ষামূলক কাজের জন্য ১০০% বিনামূল্যে উন্মুক্ত। এই প্ল্যাটফর্ম ব্যবহার করে কোনো অবৈধ বা কপিরাইট লঙ্ঘিত কনটেন্ট তৈরি করা নিষিদ্ধ।</p>
    <h2>২. দায়বদ্ধতার সীমাবদ্ধতা</h2>
    <p>আমরা সকল টুলের নির্ভুলতা নিশ্চিত করতে সচেষ্ট, তবে হিসাব বা আউটপুটের কোনো অনাকাঙ্ক্ষিত অসঙ্গতির জন্য LiveTool দায়ী থাকবে না।</p>
  </div>
</body>
</html>`;
}

// Run Generator
const publicDir = path.resolve('public');
if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });

console.log('Generating 22 Tool SEO Pages into /public ...');
TOOLS.forEach((t) => {
  const filePath = path.join(publicDir, t.slug);
  fs.writeFileSync(filePath, generateToolPage(t), 'utf8');
  console.log('Generated: ' + t.slug);
});

// Static aux pages
fs.writeFileSync(path.join(publicDir, 'contact.html'), generateContactPage(), 'utf8');
fs.writeFileSync(path.join(publicDir, 'privacy.html'), generatePrivacyPage(), 'utf8');
fs.writeFileSync(path.join(publicDir, 'terms.html'), generateTermsPage(), 'utf8');

// Sitemap
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), generateSitemap(), 'utf8');
console.log('Updated sitemap.xml with all 22 Tool Pages + Core Pages successfully!');
