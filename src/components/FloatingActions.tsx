import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, ArrowUp, X } from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';
import { buildWhatsAppBookingUrl } from '../utils/clinicUtils';

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showWhatsAppTooltip, setShowWhatsAppTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 350);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show tooltip briefly after 3 seconds on initial visit
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWhatsAppTooltip(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 no-print">
      
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="w-11 h-11 rounded-full glass-card text-slate-700 flex items-center justify-center hover:text-blue-600 active:scale-95 transition-all shadow-md cursor-pointer animate-in fade-in zoom-in-75 duration-200"
          aria-label="Scroll to top"
          title="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Call Button */}
      <a
        href={`tel:${CLINIC_DATA.primaryPhone}`}
        className="w-12 h-12 rounded-full btn-glass-primary flex items-center justify-center p-0 shadow-lg shadow-blue-500/30 group"
        aria-label="Call clinic directly"
        title={`Call ${CLINIC_DATA.primaryPhone}`}
      >
        <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
      </a>

      {/* Floating WhatsApp Action with Smart Tooltip */}
      <div className="relative flex items-center">
        {showWhatsAppTooltip && (
          <div className="absolute right-14 glass-panel-dark text-white text-xs py-2 px-3.5 rounded-2xl shadow-xl whitespace-nowrap flex items-center gap-2 animate-in fade-in slide-in-from-right-3 duration-200">
            <span className="font-semibold">Chat with Doctor Desk on WhatsApp</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowWhatsAppTooltip(false);
              }}
              className="text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <a
          href={buildWhatsAppBookingUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-13 h-13 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/30 flex items-center justify-center active:scale-95 transition-all group"
          aria-label="Chat on WhatsApp"
          title="Instant WhatsApp Assistance"
        >
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400 border-2 border-white"></span>
          </span>
          <MessageSquare className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </a>
      </div>

    </div>
  );
};
