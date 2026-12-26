import React, { useState, useEffect, useRef } from 'react';
import {
  Send,
  Paperclip,
  X,
  AlertCircle,
  ChevronDown,
  Search,
  Shield,
  FileText,
} from 'lucide-react';
import { Language, ContactCategory, PriorityLevel, ContactFormData } from '../types';
import { TRANSLATIONS, AVAILABLE_TOOLS, SUPPORT_EMAIL } from '../data/mockData';

interface ContactFormProps {
  lang: Language;
  selectedCategory: ContactCategory;
  onCategoryChange: (cat: ContactCategory) => void;
  onSubmitSuccess: (data: ContactFormData) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  lang,
  selectedCategory,
  onCategoryChange,
  onSubmitSuccess,
}) => {
  const t = TRANSLATIONS[lang];

  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    category: selectedCategory,
    relatedTool: '',
    subject: '',
    priority: 'normal',
    message: '',
    includeDiagnostics: true,
    attachments: [],
  });

  const [toolSearch, setToolSearch] = useState('');
  const [isToolDropdownOpen, setIsToolDropdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [clientSpecs, setClientSpecs] = useState<{
    browser: string;
    os: string;
    screen: string;
    timeZone: string;
  }>({
    browser: 'Detecting...',
    os: 'Detecting...',
    screen: 'Detecting...',
    timeZone: 'Detecting...',
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, category: selectedCategory }));
  }, [selectedCategory]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const ua = navigator.userAgent;
      let browserName = 'Browser';
      if (ua.includes('Firefox')) browserName = 'Firefox';
      else if (ua.includes('Edg')) browserName = 'Microsoft Edge';
      else if (ua.includes('Chrome')) browserName = 'Chrome';
      else if (ua.includes('Safari')) browserName = 'Safari';

      let osName = 'Desktop';
      if (ua.includes('Win')) osName = 'Windows';
      else if (ua.includes('Mac')) osName = 'macOS';
      else if (ua.includes('Linux')) osName = 'Linux';
      else if (ua.includes('Android')) osName = 'Android';
      else if (ua.includes('iPhone') || ua.includes('iPad')) osName = 'iOS';

      setClientSpecs({
        browser: browserName,
        os: osName,
        screen: `${window.screen?.width || 0}x${window.screen?.height || 0}`,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
      });
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsToolDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (
    field: keyof ContactFormData,
    value: string | boolean | ContactCategory | PriorityLevel
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleFileUpload = (files: FileList | null) => {
    if (!files) return;
    const newAttachments: { name: string; size: number; type: string; previewUrl?: string }[] = [];

    Array.from(files).forEach((file) => {
      if (file.size > 10 * 1024 * 1024) {
        alert(`File "${file.name}" exceeds 10MB limit.`);
        return;
      }

      let previewUrl: string | undefined;
      if (file.type.startsWith('image/')) {
        previewUrl = URL.createObjectURL(file);
      }

      newAttachments.push({
        name: file.name,
        size: file.size,
        type: file.type,
        previewUrl,
      });
    });

    setFormData((prev) => ({
      ...prev,
      attachments: [...prev.attachments, ...newAttachments].slice(0, 5),
    }));
  };

  const removeAttachment = (index: number) => {
    setFormData((prev) => {
      const updated = [...prev.attachments];
      if (updated[index]?.previewUrl) {
        URL.revokeObjectURL(updated[index].previewUrl!);
      }
      updated.splice(index, 1);
      return { ...prev, attachments: updated };
    });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = lang === 'bn' ? 'দয়া করে আপনার নাম লিখুন' : 'Please enter your name';
    }

    if (!formData.email.trim()) {
      newErrors.email = lang === 'bn' ? 'ইমেল অ্যাড্রেস আবশ্যক' : 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email =
        lang === 'bn' ? 'সঠিক ইমেল অ্যাড্রেস দিন' : 'Please provide a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject =
        lang === 'bn' ? 'একটি সংক্ষিপ্ত বিষয় লিখুন' : 'Please provide a subject line';
    }

    if (!formData.message.trim()) {
      newErrors.message =
        lang === 'bn' ? 'আপনার বিস্তারিত বার্তা লিখুন' : 'Please enter your message details';
    } else if (formData.message.trim().length < 10) {
      newErrors.message =
        lang === 'bn'
          ? 'বার্তাটি কমপক্ষে ১০ অক্ষরের হতে হবে'
          : 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      const firstError = document.querySelector('.input-error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      onSubmitSuccess(formData);
    }, 800);
  };

  const filteredTools = AVAILABLE_TOOLS.filter((t) =>
    t.name.toLowerCase().includes(toolSearch.toLowerCase()) ||
    t.category.toLowerCase().includes(toolSearch.toLowerCase())
  );

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <section id="contact-form-section" className="max-w-4xl mx-auto px-4 sm:px-6 mb-16 scroll-mt-20">
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm relative">
        {/* Top Header */}
        <div className="border-b border-slate-100 pb-6 mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Send className="w-5 h-5 text-indigo-600" />
                <span>{t.formHeader}</span>
              </h2>
              <p className="text-sm text-slate-500 mt-1">{t.formSubtitle}</p>
            </div>

            {/* Recipient Indicator */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span className="text-slate-400">To:</span>
              <strong className="text-slate-900 font-mono">{SUPPORT_EMAIL}</strong>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Row 1: Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="fullName"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
              >
                {t.fullNameLabel} <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                placeholder={t.fullNamePlaceholder}
                className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                  errors.fullName ? 'border-rose-500 ring-1 ring-rose-500/50 input-error' : 'border-slate-200 focus:border-indigo-500'
                }`}
              />
              {errors.fullName && (
                <p className="text-xs text-rose-500 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
              >
                {t.emailLabel} <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder={t.emailPlaceholder}
                className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                  errors.email ? 'border-rose-500 ring-1 ring-rose-500/50 input-error' : 'border-slate-200 focus:border-indigo-500'
                }`}
              />
              {errors.email && (
                <p className="text-xs text-rose-500 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          {/* Row 2: Category & Related Tool */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="category"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
              >
                {t.categoryLabel}
              </label>
              <div className="relative">
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => {
                    const val = e.target.value as ContactCategory;
                    handleInputChange('category', val);
                    onCategoryChange(val);
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="bug">{t.catBug}</option>
                  <option value="suggestion">{t.catSuggestion}</option>
                  <option value="partnership">{t.catPartnership}</option>
                  <option value="support">{t.catSupport}</option>
                  <option value="other">{t.catOther}</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Tool Picker */}
            <div className="relative" ref={dropdownRef}>
              <label
                htmlFor="tool-picker"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
              >
                {t.toolLabel}
              </label>
              <div
                onClick={() => setIsToolDropdownOpen(!isToolDropdownOpen)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 flex items-center justify-between cursor-pointer hover:border-slate-300 focus:bg-white transition-colors"
                id="tool-picker"
              >
                <span className={formData.relatedTool ? 'text-slate-900 font-medium' : 'text-slate-400'}>
                  {formData.relatedTool || t.toolPlaceholder}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    isToolDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </div>

              {isToolDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 p-2 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 max-h-64 overflow-y-auto">
                  <div className="relative mb-2">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search tool name..."
                      value={toolSearch}
                      onChange={(e) => setToolSearch(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        handleInputChange('relatedTool', '');
                        setIsToolDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-500 hover:bg-slate-50 transition-colors"
                    >
                      -- None / General Inquiries --
                    </button>
                    {filteredTools.map((tool) => (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => {
                          handleInputChange('relatedTool', tool.name);
                          setIsToolDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                          formData.relatedTool === tool.name
                            ? 'bg-indigo-50 text-indigo-700 font-bold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{tool.name}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600">
                          {tool.category}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Row 3: Subject & Priority */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="sm:col-span-2">
              <label
                htmlFor="subject"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
              >
                {t.subjectLabel} <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="subject"
                value={formData.subject}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                placeholder={t.subjectPlaceholder}
                className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                  errors.subject ? 'border-rose-500 ring-1 ring-rose-500/50 input-error' : 'border-slate-200 focus:border-indigo-500'
                }`}
              />
              {errors.subject && (
                <p className="text-xs text-rose-500 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="priority"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
              >
                {t.priorityLabel}
              </label>
              <div className="relative">
                <select
                  id="priority"
                  value={formData.priority}
                  onChange={(e) => handleInputChange('priority', e.target.value as PriorityLevel)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all appearance-none cursor-pointer"
                >
                  <option value="normal">{t.priorityNormal}</option>
                  <option value="high">{t.priorityHigh}</option>
                  <option value="urgent">{t.priorityUrgent}</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Row 4: Message Body */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="message"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                {t.messageLabel} <span className="text-rose-500">*</span>
              </label>
              <span className="text-[11px] text-slate-400">
                {formData.message.length} {t.charCount}
              </span>
            </div>
            <textarea
              id="message"
              rows={5}
              value={formData.message}
              onChange={(e) => handleInputChange('message', e.target.value)}
              placeholder={t.messagePlaceholder}
              className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-y ${
                errors.message ? 'border-rose-500 ring-1 ring-rose-500/50 input-error' : 'border-slate-200 focus:border-indigo-500'
              }`}
            />
            {errors.message && (
              <p className="text-xs text-rose-500 mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.message}
              </p>
            )}
          </div>

          {/* Row 5: Attachments Dropzone */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              {t.attachmentLabel}
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFileUpload(e.dataTransfer.files);
              }}
              className="border-2 border-dashed border-slate-200 hover:border-indigo-400 bg-slate-50/70 hover:bg-white rounded-2xl p-5 text-center cursor-pointer transition-all group"
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,.pdf,.txt,.json,.log"
                onChange={(e) => handleFileUpload(e.target.files)}
                className="hidden"
              />
              <Paperclip className="w-5 h-5 mx-auto text-slate-400 group-hover:text-indigo-600 transition-colors mb-2" />
              <p className="text-xs text-slate-600 group-hover:text-slate-900 font-medium">
                {t.attachmentDrop}
              </p>
            </div>

            {formData.attachments.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {formData.attachments.map((file, idx) => (
                  <div
                    key={idx}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 shadow-xs"
                  >
                    {file.previewUrl ? (
                      <img
                        src={file.previewUrl}
                        alt={file.name}
                        className="w-5 h-5 object-cover rounded"
                      />
                    ) : (
                      <FileText className="w-4 h-4 text-indigo-600" />
                    )}
                    <span className="max-w-[140px] truncate font-medium">{file.name}</span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      ({formatFileSize(file.size)})
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeAttachment(idx);
                      }}
                      className="text-slate-400 hover:text-rose-600 p-0.5 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Row 6: Diagnostics Auto-detection */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.includeDiagnostics}
                onChange={(e) => handleInputChange('includeDiagnostics', e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <div className="text-xs">
                <span className="font-bold text-slate-800">
                  {t.includeDiagnosticsLabel}
                </span>
                {formData.includeDiagnostics && (
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-slate-600 font-mono">
                    <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                      🌐 {clientSpecs.browser}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                      💻 {clientSpecs.os}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                      🖥️ {clientSpecs.screen}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                      ⏱️ {clientSpecs.timeZone}
                    </span>
                  </div>
                )}
              </div>
            </label>
          </div>

          {/* Submit Action & Guarantee */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
              <Shield className="w-4 h-4 text-emerald-600" />
              <span>{t.securityGuarantee}</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              id="submit-contact-form-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-sm bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200 transition-all hover:scale-[1.01] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>{t.submittingButton}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{t.submitButton}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
