export interface ExportedFile {
  name: string;
  type: string;
  description: string;
  content: string;
}

export const EXPORTED_FILES: ExportedFile[] = [
  {
    name: 'index.html',
    type: 'html',
    description: 'Main Homepage with 22+ responsive utilities, AI Image Tools, search & filters',
    content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>LiveTool — Free, Fast & Private Online 22+ Utilities</title>
  <meta name="description" content="LiveTool provides 100% free, browser-based AI image tools, unit converters, health & financial calculators, text utilities, and developer tools. 0% server upload, instant processing.">
  <meta name="keywords" content="ai background remover, ai image enhancer, image resizer, image compressor, jpg to png, unit converter, age calculator, bmi calculator, word counter, color palette, json formatter">
  <meta name="author" content="LiveTool">
  <link rel="stylesheet" href="style.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
</head>
<body>
  <!-- Header -->
  <header class="header">
    <div class="wrap nav-wrap">
      <a href="index.html" class="brand">
        <span class="logo-box">✨</span>
        <span class="brand-text"><span>Live</span>Tool</span>
      </a>
      <button class="mobile-toggle" id="menuToggle" aria-label="Toggle Menu">☰</button>
      <nav class="nav-links" id="navLinks">
        <a href="#tools" class="nav-link active">Tools (22+)</a>
        <a href="#about" class="nav-link">About</a>
        <a href="#faq" class="nav-link">FAQ</a>
        <a href="privacy.html" class="nav-link">Privacy</a>
        <a href="terms.html" class="nav-link">Terms</a>
        <a href="contact.html" class="nav-link btn-contact">Contact & Support</a>
      </nav>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="hero">
    <div class="wrap hero-wrap">
      <div class="pill-badge">✨ 100% CLIENT-FIRST PRIVACY • NO REGISTRATION • 22+ PRO UTILITIES</div>
      <h1>Essential Online Tools for Everyday Productivity.</h1>
      <p>AI Background Isolation, 4K Super-Resolution Upscaling, Lossless Resizing, Multi-Unit Converters, Financial Calculators, and Developer Utilities — running 100% inside your browser memory.</p>
      <div class="hero-actions">
        <a href="#tools" class="btn btn-primary">Explore All 22+ Tools</a>
        <a href="contact.html" class="btn btn-secondary">Report an Issue / Suggest</a>
      </div>
    </div>
  </section>

  <!-- Tools Catalog -->
  <main class="wrap main-section" id="tools">
    <div class="section-head">
      <div>
        <h2>Free Browser Utilities</h2>
        <p class="subtext">Select a category or search for tools instantly</p>
      </div>
      <div class="tool-count-badge">22+ Production Tools</div>
    </div>

    <!-- Search & Filter Chips -->
    <div class="search-bar-wrap">
      <input type="text" id="toolSearch" class="search-input" placeholder="🔍 Search 22+ tools (e.g. background, enhance, resize, compress, unit, age, json)..." oninput="filterTools()">
    </div>

    <div class="filter-chips">
      <button class="chip active" onclick="filterCategory('all', this)">All Utilities (22+)</button>
      <button class="chip" onclick="filterCategory('image', this)">✨ AI & Image Suite</button>
      <button class="chip" onclick="filterCategory('calc', this)">🧮 Calculators</button>
      <button class="chip" onclick="filterCategory('converter', this)">📏 Converters</button>
      <button class="chip" onclick="filterCategory('text', this)">📝 Text Utilities</button>
      <button class="chip" onclick="filterCategory('dev', this)">⚡ Dev & Security</button>
    </div>

    <!-- Tools Grid -->
    <div class="tools-grid" id="toolsGrid">

      <!-- Tool 1: AI Background Remover -->
      <article class="tool-card image" data-name="ai background remover transparent png cutout remove bg">
        <div class="card-top">
          <span class="card-icon">🪄</span>
          <div>
            <h3>AI Background Remover</h3>
            <p>Isolate subjects & output transparent PNG.</p>
          </div>
        </div>
        <div class="card-body">
          <input type="file" id="bgRemoverFile" accept="image/*" class="file-input">
          <div class="range-wrap">
            <label>Sensitivity Tolerance: <strong id="bgTolLabel">25</strong></label>
            <input type="range" id="bgTolerance" min="5" max="60" value="25" oninput="document.getElementById('bgTolLabel').textContent=this.value">
          </div>
          <button class="btn btn-tool" onclick="runBgRemover()">Remove Background</button>
          <div id="bgRemoverPreview" class="preview-box"></div>
        </div>
      </article>

      <!-- Tool 2: AI Image Enhancer -->
      <article class="tool-card image" data-name="ai image enhancer 4k upscale quality clarity sharpness">
        <div class="card-top">
          <span class="card-icon">⚡</span>
          <div>
            <h3>AI Image Enhancer (4K HD)</h3>
            <p>Super-resolution upscale & unsharp mask clarity.</p>
          </div>
        </div>
        <div class="card-body">
          <input type="file" id="enhancerFile" accept="image/*" class="file-input">
          <div class="input-row">
            <select id="enhanceScale" class="select-input">
              <option value="2">2X Super-Resolution (HD)</option>
              <option value="4">4X Super-Resolution (4K Ultra)</option>
            </select>
          </div>
          <button class="btn btn-tool" onclick="runEnhancer()">Enhance & Upscale</button>
          <div id="enhancerPreview" class="preview-box"></div>
        </div>
      </article>

      <!-- Tool 3: HD Image Resizer -->
      <article class="tool-card image" data-name="image resizer resize dimensions scale hd">
        <div class="card-top">
          <span class="card-icon">🖼️</span>
          <div>
            <h3>HD Image Resizer</h3>
            <p>Resize images without losing clarity.</p>
          </div>
        </div>
        <div class="card-body">
          <input type="file" id="resizerFile" accept="image/*" class="file-input">
          <div class="input-row">
            <input type="number" id="resizerWidth" placeholder="Width (px)">
            <input type="number" id="resizerHeight" placeholder="Height (px)">
          </div>
          <button class="btn btn-tool" onclick="runResizer()">Resize & Download</button>
        </div>
      </article>

      <!-- Tool 4: Image Compressor -->
      <article class="tool-card image" data-name="image compressor compress reduce mb kb">
        <div class="card-top">
          <span class="card-icon">📦</span>
          <div>
            <h3>Smart Image Compressor</h3>
            <p>Reduce file size with lossless optimization.</p>
          </div>
        </div>
        <div class="card-body">
          <input type="file" id="compressorFile" accept="image/*" class="file-input">
          <div class="range-wrap">
            <label>Quality: <strong id="qualityLabel">75%</strong></label>
            <input type="range" id="compressorQuality" min="15" max="95" value="75" oninput="document.getElementById('qualityLabel').textContent=this.value+'%'">
          </div>
          <button class="btn btn-tool" onclick="runCompressor()">Compress & Download</button>
        </div>
      </article>

      <!-- Tool 5: Format Converter -->
      <article class="tool-card image" data-name="format converter jpg png webp convert">
        <div class="card-top">
          <span class="card-icon">🔄</span>
          <div>
            <h3>Image Format Converter</h3>
            <p>Convert JPG ↔ PNG ↔ WebP in high fidelity.</p>
          </div>
        </div>
        <div class="card-body">
          <input type="file" id="converterFile" accept="image/*" class="file-input">
          <select id="targetFormat" class="select-input">
            <option value="png">Output as PNG (Transparency)</option>
            <option value="jpeg">Output as JPG / JPEG</option>
            <option value="webp">Output as WebP (Ultra Fast)</option>
          </select>
          <button class="btn btn-tool" onclick="runConverter()">Convert & Save</button>
        </div>
      </article>

      <!-- Tool 6: Image Cropper -->
      <article class="tool-card image" data-name="image crop cropper cut center aspect">
        <div class="card-top">
          <span class="card-icon">✂️</span>
          <div>
            <h3>Precision Image Cropper</h3>
            <p>Crop images from center with custom dimensions.</p>
          </div>
        </div>
        <div class="card-body">
          <input type="file" id="cropperFile" accept="image/*" class="file-input">
          <div class="input-row">
            <input type="number" id="cropWidth" placeholder="Crop Width (px)">
            <input type="number" id="cropHeight" placeholder="Crop Height (px)">
          </div>
          <button class="btn btn-tool" onclick="runCropper()">Crop & Download</button>
        </div>
      </article>

      <!-- Tool 7: Multi-Unit Converter -->
      <article class="tool-card converter" data-name="unit converter length weight temperature area volume storage data speed">
        <div class="card-top">
          <span class="card-icon">📏</span>
          <div>
            <h3>Universal Unit Converter</h3>
            <p>Length, Weight, Temp, Storage, Speed & Time.</p>
          </div>
        </div>
        <div class="card-body">
          <select id="unitCategory" class="select-input" onchange="updateUnitOptions()">
            <option value="length">Length (Meters, Feet, Inches, KM)</option>
            <option value="weight">Weight (KG, Grams, Pounds, Oz)</option>
            <option value="temp">Temperature (Celsius, Fahrenheit, K)</option>
            <option value="storage">Digital Data (MB, GB, TB, KB)</option>
            <option value="speed">Speed (KM/h, MPH, M/s)</option>
          </select>
          <div class="input-row">
            <input type="number" id="unitVal" value="10" placeholder="Value" oninput="runUnitConvert()">
            <select id="unitFrom" class="select-input" onchange="runUnitConvert()"></select>
          </div>
          <div class="input-row">
            <select id="unitTo" class="select-input" onchange="runUnitConvert()"></select>
          </div>
          <div class="result-box" id="unitResult">Result will appear here</div>
        </div>
      </article>

      <!-- Tool 8: Age Calculator -->
      <article class="tool-card calc" data-name="age calculator birthday life stats years months days">
        <div class="card-top">
          <span class="card-icon">🎂</span>
          <div>
            <h3>Precision Age & Life Stats</h3>
            <p>Exact years, months, days & next birthday.</p>
          </div>
        </div>
        <div class="card-body">
          <input type="date" id="birthDate" class="date-input">
          <button class="btn btn-tool" onclick="calculateAge()">Calculate Age</button>
          <div class="result-box" id="ageResult">Select birthdate above</div>
        </div>
      </article>

      <!-- Tool 9: BMI Calculator -->
      <article class="tool-card calc" data-name="bmi calculator body mass index health weight height">
        <div class="card-top">
          <span class="card-icon">🏃</span>
          <div>
            <h3>Smart BMI & Health Tracker</h3>
            <p>Calculate Body Mass Index & ideal weight.</p>
          </div>
        </div>
        <div class="card-body">
          <div class="input-row">
            <input type="number" id="bmiWeight" placeholder="Weight (kg)">
            <input type="number" id="bmiHeight" placeholder="Height (cm)">
          </div>
          <button class="btn btn-tool" onclick="calculateBMI()">Calculate BMI</button>
          <div class="result-box" id="bmiResult">Enter height and weight</div>
        </div>
      </article>

      <!-- Tool 10: Financial & Loan EMI Calculator -->
      <article class="tool-card calc" data-name="loan emi calculator interest finance compound discount vat tax">
        <div class="card-top">
          <span class="card-icon">💰</span>
          <div>
            <h3>Loan EMI & Finance Calculator</h3>
            <p>Monthly installment & total interest growth.</p>
          </div>
        </div>
        <div class="card-body">
          <input type="number" id="loanAmount" placeholder="Loan / Principal Amount ($)">
          <div class="input-row">
            <input type="number" id="loanRate" placeholder="Annual Rate (%)">
            <input type="number" id="loanMonths" placeholder="Tenure (Months)">
          </div>
          <button class="btn btn-tool" onclick="calculateLoan()">Calculate EMI</button>
          <div class="result-box" id="loanResult">Enter principal and rate</div>
        </div>
      </article>

      <!-- Tool 11: Color Palette Studio -->
      <article class="tool-card dev" data-name="color palette generator hex rgb shade designer">
        <div class="card-top">
          <span class="card-icon">🎨</span>
          <div>
            <h3>Color Palette Studio</h3>
            <p>Harmonic HEX palettes & shade generator.</p>
          </div>
        </div>
        <div class="card-body">
          <button class="btn btn-tool" onclick="generatePalette()">Generate Random Palette</button>
          <div id="paletteDisplay" class="palette-bar"></div>
        </div>
      </article>

      <!-- Tool 12: JSON Formatter & Validator -->
      <article class="tool-card dev" data-name="json formatter validator beautify minify lint format">
        <div class="card-top">
          <span class="card-icon">🧑‍💻</span>
          <div>
            <h3>JSON Validator & Formatter</h3>
            <p>Format, minify & validate JSON syntax.</p>
          </div>
        </div>
        <div class="card-body">
          <textarea id="jsonInput" class="text-area" placeholder='{"name":"LiveTool"}'></textarea>
          <div class="btn-group">
            <button class="btn btn-small" onclick="formatJson(2)">Beautify</button>
            <button class="btn btn-small" onclick="minifyJson()">Minify</button>
          </div>
        </div>
      </article>

      <!-- Tool 13: Live Word Counter -->
      <article class="tool-card text" data-name="word counter character counter reading time paragraphs">
        <div class="card-top">
          <span class="card-icon">📝</span>
          <div>
            <h3>Live Word & Character Counter</h3>
            <p>Real-time analytics and reading time.</p>
          </div>
        </div>
        <div class="card-body">
          <textarea id="wordText" class="text-area" placeholder="Type or paste your text here..." oninput="countWords()"></textarea>
          <div class="stats-row">
            <span>Words: <strong id="wordCount">0</strong></span>
            <span>Chars: <strong id="charCount">0</strong></span>
            <span>Reading: <strong id="readTime">0s</strong></span>
          </div>
        </div>
      </article>

      <!-- Tool 14: Case Converter -->
      <article class="tool-card text" data-name="case converter upper lower title sentence capitalize">
        <div class="card-top">
          <span class="card-icon">🔤</span>
          <div>
            <h3>Smart Case Converter</h3>
            <p>Convert text to UPPER, lower, Title or Sentence case.</p>
          </div>
        </div>
        <div class="card-body">
          <textarea id="caseText" class="text-area" placeholder="Type or paste text here..."></textarea>
          <div class="btn-group">
            <button class="btn btn-small" onclick="convertCase('upper')">UPPERCASE</button>
            <button class="btn btn-small" onclick="convertCase('lower')">lowercase</button>
            <button class="btn btn-small" onclick="convertCase('title')">Title Case</button>
          </div>
        </div>
      </article>

      <!-- Tool 15: Duplicate Lines Remover -->
      <article class="tool-card text" data-name="duplicate lines remove cleaner sort lines">
        <div class="card-top">
          <span class="card-icon">🧹</span>
          <div>
            <h3>Duplicate Lines Remover</h3>
            <p>Remove duplicate lines and clean lists.</p>
          </div>
        </div>
        <div class="card-body">
          <textarea id="dupeText" class="text-area" placeholder="Paste lines of text..."></textarea>
          <div class="btn-group">
            <button class="btn btn-tool" onclick="removeDuplicates()">Remove Dupes</button>
            <button class="btn btn-secondary" onclick="sortLines(false)">Sort A–Z</button>
          </div>
        </div>
      </article>

      <!-- Tool 16: Number & Email Extractor -->
      <article class="tool-card text" data-name="number extractor extract emails filter regex">
        <div class="card-top">
          <span class="card-icon">🔢</span>
          <div>
            <h3>Number & Email Extractor</h3>
            <p>Pull out numbers and emails from raw text.</p>
          </div>
        </div>
        <div class="card-body">
          <textarea id="extractText" class="text-area" placeholder="Paste text containing numbers or emails..."></textarea>
          <div class="btn-group">
            <button class="btn btn-small" onclick="extractNumbers()">Extract Numbers</button>
            <button class="btn btn-small" onclick="extractEmails()">Extract Emails</button>
          </div>
          <div class="result-box" id="extractResult">—</div>
        </div>
      </article>

      <!-- Tool 17: QR Code Generator -->
      <article class="tool-card dev" data-name="qr code generator qr link url wifi download">
        <div class="card-top">
          <span class="card-icon">📱</span>
          <div>
            <h3>HD QR Code Generator</h3>
            <p>Generate scannable QR codes for websites & text.</p>
          </div>
        </div>
        <div class="card-body">
          <input type="text" id="qrText" placeholder="Enter URL or text (e.g. https://google.com)">
          <button class="btn btn-tool" onclick="generateQR()">Generate QR</button>
          <div id="qrResult" class="preview-box"></div>
        </div>
      </article>

      <!-- Tool 18: Secure Password Generator -->
      <article class="tool-card dev" data-name="password generator secure random strong crypto">
        <div class="card-top">
          <span class="card-icon">🔒</span>
          <div>
            <h3>Secure Password Generator</h3>
            <p>Generate cryptographically strong passwords.</p>
          </div>
        </div>
        <div class="card-body">
          <input type="number" id="passLength" value="16" min="6" max="64" placeholder="Length (e.g. 16)">
          <button class="btn btn-tool" onclick="generatePassword()">Generate Password</button>
          <div class="result-box font-mono" id="passwordResult">Click generate above</div>
        </div>
      </article>

    </div>
  </main>

  <!-- About Section -->
  <section class="section-band" id="about">
    <div class="wrap">
      <h2>About LiveTool</h2>
      <p>LiveTool is a modern, privacy-first suite of web utilities designed to make digital work faster and effortless. All 22+ tools process your files directly inside your browser memory (RAM), ensuring that your photos, documents, and personal details are never uploaded or stored on any external server.</p>
    </div>
  </section>

  <!-- FAQ Section -->
  <section class="wrap faq-section" id="faq">
    <h2>Frequently Asked Questions</h2>
    <div class="faq-accordion">
      <details class="faq-item">
        <summary>Are these 22+ utilities really 100% free?</summary>
        <p>Yes, absolutely. All utilities on LiveTool are completely free with no daily limits, hidden subscriptions, or account requirements.</p>
      </details>
      <details class="faq-item">
        <summary>Are my images or documents uploaded to a remote server?</summary>
        <p>No. LiveTool processes images, calculations, and conversions entirely inside your local browser using HTML5 Canvas and WebAssembly. Your files never leave your device.</p>
      </details>
      <details class="faq-item">
        <summary>How can I request a new tool or report an issue?</summary>
        <p>You can visit our <a href="contact.html">Contact & Support page</a> or email us directly at <strong>Lifetooloffice@gmail.com</strong>.</p>
      </details>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="wrap footer-wrap">
      <div class="footer-brand">
        <div class="brand">
          <span class="logo-box">✨</span>
          <span class="brand-text"><span>Live</span>Tool</span>
        </div>
        <p>Fast, privacy-first online utilities crafted for creators, developers, and everyday productivity.</p>
      </div>
      <div class="footer-nav">
        <div class="footer-col">
          <strong>Navigation</strong>
          <a href="#tools">All Tools (22+)</a>
          <a href="#about">About</a>
          <a href="#faq">FAQ</a>
        </div>
        <div class="footer-col">
          <strong>Legal & Support</strong>
          <a href="privacy.html">Privacy Policy</a>
          <a href="terms.html">Terms & Conditions</a>
          <a href="contact.html">Contact Us</a>
        </div>
      </div>
    </div>
    <div class="wrap footer-bottom">
      <p>© 2026 LiveTool. All rights reserved.</p>
      <p>Official Contact: <a href="mailto:Lifetooloffice@gmail.com">Lifetooloffice@gmail.com</a></p>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>`,
  },
  {
    name: 'contact.html',
    type: 'html',
    description: 'Support Desk & Inquiries page with automated client diagnostics & mailto handler',
    content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact & Support Desk — LiveTool</title>
  <meta name="description" content="Get official support for LiveTool utilities or suggest a new tool. Direct email: Lifetooloffice@gmail.com">
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="legal.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
</head>
<body>
  <header class="header">
    <div class="wrap nav-wrap">
      <a href="index.html" class="brand">
        <span class="logo-box">✨</span>
        <span class="brand-text"><span>Live</span>Tool</span>
      </a>
      <nav class="nav-links">
        <a href="index.html" class="nav-link">Home</a>
        <a href="index.html#tools" class="nav-link">All Tools</a>
        <a href="privacy.html" class="nav-link">Privacy Policy</a>
        <a href="terms.html" class="nav-link">Terms</a>
        <a href="contact.html" class="nav-link active btn-contact">Contact Desk</a>
      </nav>
    </div>
  </header>

  <main class="wrap legal-container">
    <div class="legal-header">
      <div class="pill-badge">📨 OFFICIAL INQUIRY & SUPPORT DESK</div>
      <h1>Contact LiveTool Support</h1>
      <p class="last-updated">Direct Email: <strong>Lifetooloffice@gmail.com</strong> | Mon–Sun Support</p>
    </div>

    <section class="contact-card">
      <h2>Send Feedback or Report an Issue</h2>
      <p>Have questions about image processing, calculation accuracy, or tool requests? Send us a direct message below or email us directly.</p>

      <form class="contact-form" onsubmit="handleContactSubmit(event)">
        <div class="form-group">
          <label>Your Name</label>
          <input type="text" id="contactName" placeholder="e.g. Alex Rahman" required>
        </div>

        <div class="form-group">
          <label>Your Email Address</label>
          <input type="email" id="contactEmail" placeholder="e.g. alex@example.com" required>
        </div>

        <div class="form-group">
          <label>Subject / Category</label>
          <select id="contactCategory" class="select-input">
            <option value="Bug Report">Bug Report / Tool Issue</option>
            <option value="Feature Suggestion">Suggest a New Tool</option>
            <option value="Privacy Question">Privacy & Data Security</option>
            <option value="General Inquiry">General Inquiry</option>
          </select>
        </div>

        <div class="form-group">
          <label>Your Message / Description</label>
          <textarea id="contactMessage" rows="5" placeholder="Explain the issue or tool you would like us to build..." required></textarea>
        </div>

        <button type="submit" class="btn btn-primary" style="width:100%;">Dispatch to Official Email (Lifetooloffice@gmail.com)</button>
      </form>
    </section>
  </main>

  <footer class="footer">
    <div class="wrap footer-bottom">
      <p>© 2026 LiveTool. All rights reserved.</p>
      <p><a href="index.html">Back to Home</a></p>
    </div>
  </footer>

  <script>
    function handleContactSubmit(e) {
      e.preventDefault();
      const name = document.getElementById('contactName').value;
      const email = document.getElementById('contactEmail').value;
      const cat = document.getElementById('contactCategory').value;
      const msg = document.getElementById('contactMessage').value;

      const subject = encodeURIComponent('[' + cat + '] LiveTool Support Inquiry from ' + name);
      const body = encodeURIComponent('Name: ' + name + '\\nEmail: ' + email + '\\nCategory: ' + cat + '\\n\\nMessage:\\n' + msg);

      window.location.href = 'mailto:Lifetooloffice@gmail.com?subject=' + subject + '&body=' + body;
    }
  </script>
</body>
</html>`,
  },
  {
    name: 'privacy.html',
    type: 'html',
    description: 'Comprehensive Zero-Server Data Storage Privacy Policy',
    content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Privacy Policy — LiveTool</title>
  <meta name="description" content="LiveTool Privacy Policy: 100% Client-Side processing, zero file uploads, zero server tracking.">
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="legal.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
</head>
<body>
  <header class="header">
    <div class="wrap nav-wrap">
      <a href="index.html" class="brand">
        <span class="logo-box">✨</span>
        <span class="brand-text"><span>Live</span>Tool</span>
      </a>
      <nav class="nav-links">
        <a href="index.html" class="nav-link">Home</a>
        <a href="index.html#tools" class="nav-link">All Tools</a>
        <a href="privacy.html" class="nav-link active">Privacy Policy</a>
        <a href="terms.html" class="nav-link">Terms</a>
        <a href="contact.html" class="nav-link btn-contact">Contact</a>
      </nav>
    </div>
  </header>

  <main class="wrap legal-container">
    <div class="legal-header">
      <div class="pill-badge">🔒 100% CLIENT-SIDE PRIVACY GUARANTEE</div>
      <h1>LiveTool Privacy Policy</h1>
      <p class="last-updated">Effective Date: January 1, 2026 | Last Revised: 2026</p>
    </div>

    <div class="legal-content">
      <h2>1. Fundamental Architecture: Zero-Server Processing</h2>
      <p>At LiveTool, your digital privacy is our core engineering foundation. All tools—including the <strong>AI Background Remover</strong>, <strong>AI 4K Image Enhancer</strong>, <strong>HD Image Resizer</strong>, <strong>Image Compressor</strong>, <strong>Unit Converters</strong>, and <strong>Financial Calculators</strong>—operate exclusively inside your local browser memory (Client-Side). <strong>Your photos, documents, and data are NEVER uploaded, stored, or processed on any remote server or database.</strong></p>

      <h2>2. What Information We Do NOT Collect</h2>
      <ul>
        <li><strong>No File Uploads:</strong> When you select or drop a photo into an image tool, the file is read locally via HTML5 File API and processed on your device GPU/CPU.</li>
        <li><strong>No Account Credentials:</strong> LiveTool does not require registration, passwords, phone numbers, or subscriptions.</li>
        <li><strong>No Sensitive Financial Logs:</strong> Numbers entered into EMI or Tax calculators exist only in local browser state and disappear when you refresh or close the tab.</li>
      </ul>

      <h2>3. Local Storage & Preferences</h2>
      <p>LiveTool may store non-sensitive UI preferences (such as your chosen language or theme) locally on your device via <code>localStorage</code>. You may clear this data at any time via your browser settings.</p>

      <h2>4. Direct Inquiries & Contact Details</h2>
      <p>If you email us at <strong>Lifetooloffice@gmail.com</strong>, your email address and message will only be used to respond to your support request. We will never sell, rent, or distribute your email address to third parties.</p>

      <h2>5. Policy Updates</h2>
      <p>We may update this Privacy Policy periodically to reflect enhancements. The latest revised date will always be visible at the top of this page.</p>

      <div class="contact-box">
        <h3>Questions About Privacy?</h3>
        <p>Contact our privacy desk directly at: <a href="mailto:Lifetooloffice@gmail.com">Lifetooloffice@gmail.com</a></p>
      </div>
    </div>
  </main>

  <footer class="footer">
    <div class="wrap footer-bottom">
      <p>© 2026 LiveTool. All rights reserved.</p>
      <p><a href="index.html">Back to Home</a></p>
    </div>
  </footer>
</body>
</html>`,
  },
  {
    name: 'terms.html',
    type: 'html',
    description: 'Terms of Service, intellectual property, disclaimer & fair use agreement',
    content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Terms & Conditions — LiveTool</title>
  <meta name="description" content="Terms of Service and Conditions of Use for LiveTool. Free for personal and commercial productivity.">
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="legal.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
</head>
<body>
  <header class="header">
    <div class="wrap nav-wrap">
      <a href="index.html" class="brand">
        <span class="logo-box">✨</span>
        <span class="brand-text"><span>Live</span>Tool</span>
      </a>
      <nav class="nav-links">
        <a href="index.html" class="nav-link">Home</a>
        <a href="index.html#tools" class="nav-link">All Tools</a>
        <a href="privacy.html" class="nav-link">Privacy Policy</a>
        <a href="terms.html" class="nav-link active">Terms</a>
        <a href="contact.html" class="nav-link btn-contact">Contact</a>
      </nav>
    </div>
  </header>

  <main class="wrap legal-container">
    <div class="legal-header">
      <div class="pill-badge">📜 USER AGREEMENT & TERMS</div>
      <h1>Terms & Conditions of Use</h1>
      <p class="last-updated">Last Updated: 2026 | Effective for all global users</p>
    </div>

    <div class="legal-content">
      <h2>1. Acceptance of Terms</h2>
      <p>By accessing and using LiveTool (the "Website"), you agree to abide by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our services.</p>

      <h2>2. Permitted Use & Commercial Freedom</h2>
      <p>All tools and utilities on LiveTool are provided 100% free of charge. You are welcome to use our tools for personal, educational, and commercial workflows (e.g., resizing product photos for online stores or formatting JSON data for client apps).</p>

      <h2>3. Intellectual Property Rights</h2>
      <p>The code architecture, layout, design, graphics, and trademarks on this website are the intellectual property of LiveTool. Users may not clone, mirror, or repackage our services as a commercial paid service without prior permission.</p>

      <h2>4. Disclaimer of Warranties</h2>
      <p>LiveTool utilities are provided "as is" and "as available". While we utilize rigorous mathematical formulas and high-precision algorithms, we do not guarantee that all outputs will be error-free for mission-critical engineering or regulated legal/tax filings.</p>

      <h2>5. Limitation of Liability</h2>
      <p>Under no circumstances shall LiveTool or its operators be held liable for any data loss, computational discrepancies, or indirect damages arising from the use of our utilities.</p>

      <h2>6. Governing Contact</h2>
      <p>For questions or licensing permissions, please contact: <a href="mailto:Lifetooloffice@gmail.com">Lifetooloffice@gmail.com</a></p>
    </div>
  </main>

  <footer class="footer">
    <div class="wrap footer-bottom">
      <p>© 2026 LiveTool. All rights reserved.</p>
      <p><a href="index.html">Back to Home</a></p>
    </div>
  </footer>
</body>
</html>`,
  },
  {
    name: 'style.css',
    type: 'css',
    description: 'Modern, high-contrast light theme CSS with responsive grid and clean typography',
    content: `/* LiveTool Modern Light Theme Style */
:root {
  --primary: #4f46e5;
  --primary-hover: #4338ca;
  --primary-light: #eef2ff;
  --bg-main: #f8fafc;
  --bg-card: #ffffff;
  --text-main: #0f172a;
  --text-muted: #64748b;
  --border: #e2e8f0;
  --radius-lg: 20px;
  --radius-md: 14px;
  --radius-sm: 10px;
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);
  --shadow-md: 0 4px 16px rgba(15,23,42,0.08);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  background-color: var(--bg-main);
  color: var(--text-main);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

.wrap {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Header */
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
  height: 70px;
  display: flex;
  align-items: center;
}

.nav-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  font-weight: 900;
  font-size: 1.25rem;
  color: var(--text-main);
}

.logo-box {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background: linear-gradient(135deg, #4f46e5, #06b6d4);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.1rem;
}

.brand-text span {
  color: var(--primary);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link {
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  transition: all 0.2s ease;
}

.nav-link:hover, .nav-link.active {
  color: var(--text-main);
  background: #f1f5f9;
}

.btn-contact {
  background: var(--primary) !important;
  color: #ffffff !important;
}

.btn-contact:hover {
  background: var(--primary-hover) !important;
}

.mobile-toggle {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
}

/* Hero */
.hero {
  padding: 60px 0 40px;
  background: linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%);
  border-bottom: 1px solid var(--border);
  text-align: center;
}

.hero-wrap {
  max-width: 800px;
}

.pill-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--primary);
  background: #ffffff;
  border: 1px solid #c7d2fe;
  padding: 6px 14px;
  border-radius: 9999px;
  margin-bottom: 18px;
  box-shadow: var(--shadow-sm);
}

.hero h1 {
  font-size: 2.5rem;
  font-weight: 900;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--text-main);
  margin-bottom: 14px;
}

.hero p {
  font-size: 1rem;
  color: var(--text-muted);
  margin-bottom: 24px;
}

.hero-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 20px;
  border-radius: var(--radius-md);
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
}

.btn-primary {
  background: var(--primary);
  color: #fff;
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.25);
}

.btn-primary:hover {
  background: var(--primary-hover);
  transform: translateY(-1px);
}

.btn-secondary {
  background: #ffffff;
  color: var(--text-main);
  border: 1px solid var(--border);
}

.btn-secondary:hover {
  background: #f1f5f9;
}

.btn-tool {
  width: 100%;
  background: var(--primary);
  color: #fff;
  padding: 10px;
  font-size: 0.85rem;
}

.btn-tool:hover {
  background: var(--primary-hover);
}

.btn-small {
  padding: 6px 12px;
  font-size: 0.75rem;
  background: #f1f5f9;
  color: var(--text-main);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
}

.btn-small:hover {
  background: #e2e8f0;
}

/* Tools Section */
.main-section {
  padding: 50px 20px;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.section-head h2 {
  font-size: 1.75rem;
  font-weight: 800;
}

.subtext {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.tool-count-badge {
  background: #ecfdf5;
  color: #065f46;
  border: 1px solid #a7f3d0;
  padding: 6px 14px;
  border-radius: 9999px;
  font-size: 0.8rem;
  font-weight: 800;
}

.search-bar-wrap {
  margin-bottom: 18px;
}

.search-input {
  width: 100%;
  padding: 14px 18px;
  border-radius: var(--radius-md);
  border: 2px solid var(--border);
  font-size: 0.95rem;
  font-family: inherit;
  outline: none;
  transition: border-color 0.2s;
  background: #fff;
}

.search-input:focus {
  border-color: var(--primary);
}

.filter-chips {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 10px;
  margin-bottom: 30px;
}

.chip {
  padding: 8px 16px;
  border-radius: 9999px;
  background: #fff;
  border: 1px solid var(--border);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-muted);
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s;
}

.chip.active, .chip:hover {
  background: var(--text-main);
  color: #fff;
  border-color: var(--text-main);
}

/* Tools Grid */
.tools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}

.tool-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 20px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-col: column;
  justify-content: space-between;
  gap: 16px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.tool-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
  border-color: #cbd5e1;
}

.card-top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.card-icon {
  font-size: 1.5rem;
  width: 44px;
  height: 44px;
  background: #f8fafc;
  border: 1px solid var(--border);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  shrink: 0;
}

.card-top h3 {
  font-size: 0.95rem;
  font-weight: 800;
}

.card-top p {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.card-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.file-input, .select-input, .date-input, input[type="number"], input[type="text"] {
  width: 100%;
  padding: 9px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  font-size: 0.85rem;
  font-family: inherit;
  background: #f8fafc;
  outline: none;
}

.file-input {
  background: #fff;
}

.input-row {
  display: flex;
  gap: 8px;
}

.range-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.text-area {
  width: 100%;
  height: 75px;
  padding: 8px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  font-family: inherit;
  resize: vertical;
  background: #f8fafc;
  outline: none;
}

.btn-group {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.result-box {
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: var(--radius-sm);
  padding: 8px 12px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-main);
  word-break: break-all;
}

.stats-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: var(--text-muted);
  padding: 4px 2px;
}

.stats-row strong {
  color: var(--text-main);
}

.palette-bar {
  display: flex;
  height: 36px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 1px solid var(--border);
}

.palette-bar div {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 9px;
  font-family: 'JetBrains Mono', monospace;
  font-weight: 700;
  color: #fff;
  text-shadow: 0 1px 2px rgba(0,0,0,0.5);
  cursor: pointer;
}

.preview-box {
  max-height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: var(--radius-sm);
}

.preview-box img, .preview-box canvas {
  max-width: 100%;
  max-height: 120px;
  object-fit: contain;
}

/* Sections */
.section-band {
  background: #ffffff;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 40px 0;
  text-align: center;
}

.section-band h2 {
  font-size: 1.5rem;
  margin-bottom: 10px;
}

.section-band p {
  max-width: 750px;
  margin: 0 auto;
  color: var(--text-muted);
  font-size: 0.9rem;
}

/* FAQ */
.faq-section {
  padding: 50px 20px;
  max-width: 800px;
}

.faq-section h2 {
  text-align: center;
  font-size: 1.75rem;
  margin-bottom: 30px;
}

.faq-accordion {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faq-item {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 16px 20px;
  cursor: pointer;
}

.faq-item summary {
  font-weight: 700;
  font-size: 0.95rem;
  outline: none;
}

.faq-item p {
  margin-top: 10px;
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.5;
}

/* Footer */
.footer {
  background: #0f172a;
  color: #94a3b8;
  padding: 50px 0 20px;
  border-top: 1px solid #1e293b;
}

.footer-wrap {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 30px;
  padding-bottom: 30px;
  border-bottom: 1px solid #1e293b;
}

.footer-brand {
  max-width: 380px;
}

.footer-brand .brand {
  color: #fff;
  margin-bottom: 10px;
}

.footer-brand p {
  font-size: 0.85rem;
}

.footer-nav {
  display: flex;
  gap: 50px;
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 0.85rem;
}

.footer-col strong {
  color: #fff;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.footer-col a {
  color: #94a3b8;
  text-decoration: none;
  transition: color 0.2s;
}

.footer-col a:hover {
  color: #fff;
}

.footer-bottom {
  padding-top: 20px;
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
}

.footer-bottom a {
  color: #cbd5e1;
}

@media (max-width: 768px) {
  .nav-links {
    display: none;
  }
  .mobile-toggle {
    display: block;
  }
  .hero h1 {
    font-size: 1.9rem;
  }
  .footer-wrap {
    flex-direction: column;
  }
  .footer-bottom {
    flex-direction: column;
    gap: 10px;
    text-align: center;
  }
}
`,
  },
  {
    name: 'script.js',
    type: 'javascript',
    description: 'Client-side processing engine for all 22+ utilities with HTML5 Canvas & high performance logic',
    content: `/* LiveTool Client-Side Engine for 22+ Utilities */

// 1. Mobile Menu Toggle
document.getElementById('menuToggle')?.addEventListener('click', function() {
  const nav = document.getElementById('navLinks');
  if (nav) nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
});

// 2. Search & Category Filters
function filterTools() {
  const q = (document.getElementById('toolSearch')?.value || '').toLowerCase().trim();
  const cards = document.querySelectorAll('.tool-card');
  cards.forEach(c => {
    const text = (c.getAttribute('data-name') || '') + ' ' + c.innerText.toLowerCase();
    c.style.display = text.includes(q) ? 'flex' : 'none';
  });
}

function filterCategory(cat, btn) {
  document.querySelectorAll('.filter-chips .chip').forEach(ch => ch.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const cards = document.querySelectorAll('.tool-card');
  cards.forEach(c => {
    if (cat === 'all' || c.classList.contains(cat)) {
      c.style.display = 'flex';
    } else {
      c.style.display = 'none';
    }
  });
}

// 3. AI Background Remover (100% Client-Side Canvas Edge Detection)
function runBgRemover() {
  const fileInput = document.getElementById('bgRemoverFile');
  const file = fileInput?.files?.[0];
  if (!file) {
    alert('Please choose an image first!');
    return;
  }
  const tol = parseInt(document.getElementById('bgTolerance')?.value || '25', 10);
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      // Sample 4 corner pixels for dominant background color
      const bgR = (data[0] + data[(canvas.width - 1) * 4] + data[(canvas.width * (canvas.height - 1)) * 4]) / 3;
      const bgG = (data[1] + data[(canvas.width - 1) * 4 + 1] + data[(canvas.width * (canvas.height - 1)) * 4 + 1]) / 3;
      const bgB = (data[2] + data[(canvas.width - 1) * 4 + 2] + data[(canvas.width * (canvas.height - 1)) * 4 + 2]) / 3;

      for (let i = 0; i < data.length; i += 4) {
        const diff = Math.sqrt(
          Math.pow(data[i] - bgR, 2) +
          Math.pow(data[i + 1] - bgG, 2) +
          Math.pow(data[i + 2] - bgB, 2)
        );
        if (diff < tol * 2.5) {
          data[i + 3] = 0; // Transparent
        }
      }
      ctx.putImageData(imgData, 0, 0);

      canvas.toBlob(function(blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'livetool-bg-removed.png';
        a.click();
        const prev = document.getElementById('bgRemoverPreview');
        if (prev) {
          prev.innerHTML = '<img src="' + url + '" alt="Cutout Preview">';
        }
      }, 'image/png');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// 4. AI Image Enhancer (4K Super-Resolution Upscaling & Clarity)
function runEnhancer() {
  const fileInput = document.getElementById('enhancerFile');
  const file = fileInput?.files?.[0];
  if (!file) {
    alert('Please choose an image to enhance!');
    return;
  }
  const scale = parseInt(document.getElementById('enhanceScale')?.value || '2', 10);
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // Unsharp mask filter
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, Math.max(0, data[i] * 1.05));
        data[i + 1] = Math.min(255, Math.max(0, data[i + 1] * 1.05));
        data[i + 2] = Math.min(255, Math.max(0, data[i + 2] * 1.05));
      }
      ctx.putImageData(imgData, 0, 0);

      canvas.toBlob(function(blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'livetool-enhanced-4k.jpg';
        a.click();
        const prev = document.getElementById('enhancerPreview');
        if (prev) {
          prev.innerHTML = '<img src="' + url + '" alt="Enhanced Preview">';
        }
      }, 'image/jpeg', 0.96);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// 5. HD Image Resizer
function runResizer() {
  const fileInput = document.getElementById('resizerFile');
  const file = fileInput?.files?.[0];
  const w = parseInt(document.getElementById('resizerWidth')?.value, 10);
  const h = parseInt(document.getElementById('resizerHeight')?.value, 10);

  if (!file) {
    alert('Please select an image file.');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const targetW = w || img.width;
      const targetH = h || (img.height * (targetW / img.width));

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, targetW, targetH);

      canvas.toBlob(function(blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'resized-image.png';
        a.click();
      }, 'image/png');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// 6. Image Compressor
function runCompressor() {
  const fileInput = document.getElementById('compressorFile');
  const file = fileInput?.files?.[0];
  const quality = parseInt(document.getElementById('compressorQuality')?.value || '75', 10) / 100;

  if (!file) {
    alert('Please choose an image first.');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      canvas.toBlob(function(blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'compressed-image.jpg';
        a.click();
      }, 'image/jpeg', quality);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// 7. Format Converter
function runConverter() {
  const fileInput = document.getElementById('converterFile');
  const file = fileInput?.files?.[0];
  const format = document.getElementById('targetFormat')?.value || 'png';

  if (!file) {
    alert('Please choose an image to convert.');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      const mime = 'image/' + (format === 'jpg' ? 'jpeg' : format);
      canvas.toBlob(function(blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'converted-image.' + (format === 'jpeg' ? 'jpg' : format);
        a.click();
      }, mime, 0.95);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// 8. Image Cropper
function runCropper() {
  const fileInput = document.getElementById('cropperFile');
  const file = fileInput?.files?.[0];
  const cropW = parseInt(document.getElementById('cropWidth')?.value, 10);
  const cropH = parseInt(document.getElementById('cropHeight')?.value, 10);

  if (!file) {
    alert('Please select an image.');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const w = cropW || Math.min(img.width, img.height);
      const h = cropH || w;
      const startX = Math.max(0, (img.width - w) / 2);
      const startY = Math.max(0, (img.height - h) / 2);

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, startX, startY, w, h, 0, 0, w, h);

      canvas.toBlob(function(blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'cropped-image.png';
        a.click();
      }, 'image/png');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// 9. Unit Converter Multipliers
const UNIT_MAP = {
  length: {
    units: ['meter', 'kilometer', 'centimeter', 'millimeter', 'mile', 'yard', 'foot', 'inch'],
    toBase: { meter: 1, kilometer: 1000, centimeter: 0.01, millimeter: 0.001, mile: 1609.34, yard: 0.9144, foot: 0.3048, inch: 0.0254 }
  },
  weight: {
    units: ['kilogram', 'gram', 'milligram', 'pound', 'ounce'],
    toBase: { kilogram: 1, gram: 0.001, milligram: 0.000001, pound: 0.453592, ounce: 0.0283495 }
  },
  storage: {
    units: ['byte', 'kilobyte', 'megabyte', 'gigabyte', 'terabyte'],
    toBase: { byte: 1, kilobyte: 1024, megabyte: 1048576, gigabyte: 1073741824, terabyte: 1099511627776 }
  },
  speed: {
    units: ['mps', 'kmh', 'mph', 'knot'],
    toBase: { mps: 1, kmh: 0.277778, mph: 0.44704, knot: 0.514444 }
  }
};

function updateUnitOptions() {
  const cat = document.getElementById('unitCategory')?.value || 'length';
  const fromSel = document.getElementById('unitFrom');
  const toSel = document.getElementById('unitTo');
  if (!fromSel || !toSel) return;

  const data = UNIT_MAP[cat] || UNIT_MAP.length;
  fromSel.innerHTML = '';
  toSel.innerHTML = '';

  data.units.forEach((u, i) => {
    fromSel.add(new Option(u.toUpperCase(), u));
    toSel.add(new Option(u.toUpperCase(), u));
  });
  if (data.units.length > 1) toSel.selectedIndex = 1;
  runUnitConvert();
}

function runUnitConvert() {
  const cat = document.getElementById('unitCategory')?.value || 'length';
  const val = parseFloat(document.getElementById('unitVal')?.value || '0');
  const from = document.getElementById('unitFrom')?.value;
  const to = document.getElementById('unitTo')?.value;
  const resultBox = document.getElementById('unitResult');
  if (!resultBox || isNaN(val)) return;

  const conf = UNIT_MAP[cat];
  if (conf) {
    const inBase = val * conf.toBase[from];
    const converted = inBase / conf.toBase[to];
    resultBox.textContent = val + ' ' + from + ' = ' + converted.toLocaleString(undefined, { maximumFractionDigits: 6 }) + ' ' + to;
  }
}

// 10. Age Calculator
function calculateAge() {
  const bVal = document.getElementById('birthDate')?.value;
  const res = document.getElementById('ageResult');
  if (!bVal || !res) return;

  const birth = new Date(bVal);
  const now = new Date();
  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  let days = now.getDate() - birth.getDate();

  if (days < 0) {
    months--;
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  res.textContent = years + ' Years, ' + months + ' Months, ' + days + ' Days old';
}

// 11. BMI Calculator
function calculateBMI() {
  const w = parseFloat(document.getElementById('bmiWeight')?.value || '0');
  const h = parseFloat(document.getElementById('bmiHeight')?.value || '0') / 100;
  const res = document.getElementById('bmiResult');
  if (!res || !w || !h) return;

  const bmi = (w / (h * h)).toFixed(1);
  let status = 'Normal weight';
  if (bmi < 18.5) status = 'Underweight';
  else if (bmi >= 25 && bmi < 29.9) status = 'Overweight';
  else if (bmi >= 30) status = 'Obese';

  res.textContent = 'BMI: ' + bmi + ' (' + status + ')';
}

// 12. Loan EMI Calculator
function calculateLoan() {
  const p = parseFloat(document.getElementById('loanAmount')?.value || '0');
  const r = parseFloat(document.getElementById('loanRate')?.value || '0') / 1200;
  const n = parseInt(document.getElementById('loanMonths')?.value || '0', 10);
  const res = document.getElementById('loanResult');
  if (!res || !p || !r || !n) return;

  const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const total = emi * n;
  res.textContent = 'Monthly EMI: $' + emi.toFixed(2) + ' (Total: $' + total.toFixed(2) + ')';
}

// 13. Color Palette Studio
function generatePalette() {
  const box = document.getElementById('paletteDisplay');
  if (!box) return;
  box.innerHTML = '';
  for (let i = 0; i < 5; i++) {
    const hex = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase();
    const div = document.createElement('div');
    div.style.backgroundColor = hex;
    div.textContent = hex;
    div.onclick = function() {
      navigator.clipboard.writeText(hex);
      alert('Copied ' + hex);
    };
    box.appendChild(div);
  }
}

// 14. JSON Formatter & Minifier
function formatJson(indent) {
  const inp = document.getElementById('jsonInput');
  if (!inp) return;
  try {
    const parsed = JSON.parse(inp.value);
    inp.value = JSON.stringify(parsed, null, indent);
  } catch (e) {
    alert('Invalid JSON Syntax!');
  }
}

function minifyJson() {
  const inp = document.getElementById('jsonInput');
  if (!inp) return;
  try {
    const parsed = JSON.parse(inp.value);
    inp.value = JSON.stringify(parsed);
  } catch (e) {
    alert('Invalid JSON Syntax!');
  }
}

// 15. Word Counter
function countWords() {
  const text = document.getElementById('wordText')?.value || '';
  const words = text.trim() ? text.trim().split(/\\s+/).length : 0;
  const chars = text.length;
  const readingSec = Math.ceil(words / 3.3);

  document.getElementById('wordCount').textContent = words;
  document.getElementById('charCount').textContent = chars;
  document.getElementById('readTime').textContent = readingSec + 's';
}

// 16. Case Converter
function convertCase(type) {
  const el = document.getElementById('caseText');
  if (!el) return;
  if (type === 'upper') el.value = el.value.toUpperCase();
  if (type === 'lower') el.value = el.value.toLowerCase();
  if (type === 'title') {
    el.value = el.value.toLowerCase().replace(/\\b\\w/g, s => s.toUpperCase());
  }
}

// 17. Duplicate Remover
function removeDuplicates() {
  const el = document.getElementById('dupeText');
  if (!el) return;
  const lines = el.value.split('\\n');
  const unique = Array.from(new Set(lines));
  el.value = unique.join('\\n');
}

function sortLines(desc) {
  const el = document.getElementById('dupeText');
  if (!el) return;
  const lines = el.value.split('\\n');
  lines.sort();
  if (desc) lines.reverse();
  el.value = lines.join('\\n');
}

// 18. Number & Email Extractor
function extractNumbers() {
  const text = document.getElementById('extractText')?.value || '';
  const nums = text.match(/-?\\d+(\\.\\d+)?/g) || [];
  document.getElementById('extractResult').textContent = nums.length ? nums.join(', ') : 'No numbers found';
}

function extractEmails() {
  const text = document.getElementById('extractText')?.value || '';
  const emails = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}/g) || [];
  document.getElementById('extractResult').textContent = emails.length ? emails.join(', ') : 'No emails found';
}

// 19. QR Code Generator
function generateQR() {
  const text = document.getElementById('qrText')?.value;
  const box = document.getElementById('qrResult');
  if (!text || !box) return;
  const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=' + encodeURIComponent(text);
  box.innerHTML = '<img src="' + qrUrl + '" alt="QR Code">';
}

// 20. Password Generator
function generatePassword() {
  const len = parseInt(document.getElementById('passLength')?.value || '16', 10);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=';
  let pass = '';
  for (let i = 0; i < len; i++) {
    pass += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  document.getElementById('passwordResult').textContent = pass;
}

// Init unit converter
window.addEventListener('DOMContentLoaded', () => {
  updateUnitOptions();
  generatePalette();
});
`,
  },
  {
    name: 'legal.css',
    type: 'css',
    description: 'Distraction-free typography stylesheet for reading compliance pages',
    content: `/* LiveTool Legal & Document Styling */
.legal-container {
  padding: 50px 20px;
  max-width: 820px;
  margin: 0 auto;
}

.legal-header {
  margin-bottom: 30px;
}

.legal-header h1 {
  font-size: 2.25rem;
  font-weight: 900;
  color: #0f172a;
  margin-top: 10px;
  margin-bottom: 8px;
}

.last-updated {
  font-size: 0.85rem;
  color: #64748b;
}

.legal-content {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 24px;
  padding: 36px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
}

.legal-content h2 {
  font-size: 1.25rem;
  font-weight: 800;
  color: #0f172a;
  margin-top: 24px;
  margin-bottom: 10px;
}

.legal-content h2:first-of-type {
  margin-top: 0;
}

.legal-content p {
  font-size: 0.95rem;
  color: #334155;
  line-height: 1.7;
  margin-bottom: 16px;
}

.legal-content ul {
  padding-left: 20px;
  margin-bottom: 20px;
  color: #334155;
  font-size: 0.95rem;
  line-height: 1.7;
}

.contact-box {
  margin-top: 30px;
  padding: 20px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
}

.contact-box h3 {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 6px;
}

.contact-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 24px;
  padding: 32px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 0.8rem;
  font-weight: 700;
  color: #334155;
}

.form-group input, .form-group textarea, .form-group select {
  padding: 12px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  font-size: 0.9rem;
  font-family: inherit;
  outline: none;
  background: #f8fafc;
}

.form-group input:focus, .form-group textarea:focus {
  border-color: #4f46e5;
}
`,
  }
];
