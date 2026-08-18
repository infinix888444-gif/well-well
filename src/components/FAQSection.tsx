import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Search, MessageCircle } from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';
import { buildWhatsAppBookingUrl } from '../utils/clinicUtils';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState<string>('');
  const [selectedCat, setSelectedCat] = useState<string>('All');

  const categories = ['All', 'Appointments', 'Consultations', 'Payments & Insurance', 'General'];

  const filteredFaqs = CLINIC_DATA.faqs.filter(faq => {
    const matchCat = selectedCat === 'All' || faq.category === selectedCat;
    const matchSearch = faq.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
                        faq.answer.toLowerCase().includes(faqSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="stat-badge-glass inline-flex items-center gap-1.5 mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Find immediate answers regarding appointments, insurance, visiting procedures, and clinic services.
          </p>
        </div>

        {/* Search & Category Filter with Glass Styling */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-8">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search frequently asked questions..."
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              className="w-full pl-9.5 pr-4 py-2.5 glass-input rounded-full text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto p-1 glass-card rounded-full">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="glass-card rounded-3xl p-8 text-center text-xs text-slate-500">
              No matching questions found for "{faqSearch}". Please reach out directly on WhatsApp or call our desk.
            </div>
          ) : (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.id}
                  className={`glass-card rounded-2xl transition-all duration-200 overflow-hidden ${
                    isOpen ? 'border-blue-300 ring-2 ring-blue-100 shadow-md' : 'hover:border-white'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full py-4 px-5 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                      <span className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    <span className="p-1 rounded-full text-slate-400 shrink-0 bg-white/70">
                      {isOpen ? <ChevronUp className="w-4 h-4 text-blue-600" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-white/60 animate-in fade-in duration-200">
                      <p>{faq.answer}</p>
                      <span className="inline-block mt-3 text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                        Category: {faq.category}
                      </span>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Still have questions? Frosted Help Card */}
        <div className="mt-8 glass-card rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-base font-bold text-slate-900">Still have questions or specific concerns?</h4>
            <p className="text-xs text-slate-500 mt-0.5">Our clinic helpdesk is available during consulting hours to assist you.</p>
          </div>
          <a
            href={buildWhatsAppBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap btn-glass-primary bg-emerald-600 hover:bg-emerald-700 text-xs flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
