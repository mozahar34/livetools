import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DirectChannels } from './components/DirectChannels';
import { CategoryPicker } from './components/CategoryPicker';
import { ContactForm } from './components/ContactForm';
import { FaqSection } from './components/FaqSection';
import { LiveStatusWidget } from './components/LiveStatusWidget';
import { FeedbackBoard } from './components/FeedbackBoard';
import { SuccessModal } from './components/SuccessModal';
import { Footer } from './components/Footer';
import { ToolsPage } from './components/pages/ToolsPage';
import { ReviewsPage } from './components/pages/ReviewsPage';
import { PrivacyPage } from './components/pages/PrivacyPage';
import { TermsPage } from './components/pages/TermsPage';
import { Language, ContactCategory, ContactFormData, PageView } from './types';
import { SUPPORT_EMAIL } from './data/mockData';
import { Check } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>('bn');
  const [activePage, setActivePage] = useState<PageView>('tools');
  const [selectedCategory, setSelectedCategory] = useState<ContactCategory>('bug');
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null);
  const [ticketId, setTicketId] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleDirectEmailCopy = () => {
    navigator.clipboard.writeText(SUPPORT_EMAIL);
    showToast(lang === 'bn' ? 'ইমেল কপি হয়েছে: ' + SUPPORT_EMAIL : 'Email copied: ' + SUPPORT_EMAIL);
  };

  const handleSubmitSuccess = (data: ContactFormData) => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newId = `LT-2026-${randomNum}`;
    setTicketId(newId);
    setSubmittedData(data);
  };

  const handleSuggestClick = () => {
    setSelectedCategory('suggestion');
    const formElem = document.getElementById('contact-form-section');
    if (formElem) {
      formElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col justify-between selection:bg-indigo-600 selection:text-white font-sans antialiased">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-2xl bg-slate-900 text-white shadow-2xl text-xs sm:text-sm animate-in fade-in slide-in-from-bottom-4">
          <Check className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Main Navigation Header */}
      <Header
        lang={lang}
        activePage={activePage}
        onNavigate={setActivePage}
        onLanguageChange={setLang}
        onDirectEmailClick={handleDirectEmailCopy}
      />

      <main id="main-content" className="flex-1">
        {/* Page Switcher */}
        {activePage === 'tools' && (
          <ToolsPage
            lang={lang}
            onSelectContact={() => {
              setActivePage('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activePage === 'reviews' && (
          <ReviewsPage
            lang={lang}
            onSelectContact={() => {
              setActivePage('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activePage === 'contact' && (
          <div>
            <HeroSection lang={lang} />
            <DirectChannels
              lang={lang}
              onSelectCategory={(cat) => setSelectedCategory(cat)}
            />
            <CategoryPicker
              lang={lang}
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => setSelectedCategory(cat)}
            />
            <ContactForm
              lang={lang}
              selectedCategory={selectedCategory}
              onCategoryChange={(cat) => setSelectedCategory(cat)}
              onSubmitSuccess={handleSubmitSuccess}
            />
            <FaqSection lang={lang} />
            <FeedbackBoard
              lang={lang}
              onSuggestClick={handleSuggestClick}
            />
            <LiveStatusWidget lang={lang} />
          </div>
        )}

        {activePage === 'privacy' && <PrivacyPage lang={lang} />}

        {activePage === 'terms' && <TermsPage lang={lang} />}
      </main>

      {/* Footer */}
      <Footer lang={lang} onNavigate={setActivePage} />

      {/* Submission Success Modal */}
      {submittedData && ticketId && (
        <SuccessModal
          lang={lang}
          ticketId={ticketId}
          data={submittedData}
          onClose={() => setSubmittedData(null)}
        />
      )}
    </div>
  );
}
