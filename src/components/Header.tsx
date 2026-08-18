import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Clock, 
  Calendar, 
  Menu, 
  X, 
  Heart, 
  MapPin, 
  Activity,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';
import { getClinicCurrentStatus, getSavedAppointments } from '../utils/clinicUtils';

interface HeaderProps {
  onOpenBooking: (serviceId?: string) => void;
  onOpenMyAppointments: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking, onOpenMyAppointments }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [status, setStatus] = useState(getClinicCurrentStatus());
  const [savedCount, setSavedCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateStats = () => {
      setStatus(getClinicCurrentStatus());
      const apps = getSavedAppointments();
      setSavedCount(apps.filter(a => a.status === 'Confirmed').length);
    };

    updateStats();
    const interval = setInterval(updateStats, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about-doctor' },
    { label: 'Services', href: '#services' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Timings', href: '#timings' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-2 sm:pt-3 transition-all duration-200">
      {/* Top Floating Glass Announcement Bar */}
      <div className="max-w-7xl mx-auto mb-2 glass-card rounded-2xl sm:rounded-full py-1.5 px-4 text-xs text-slate-600 font-medium">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                status.isOpen ? 'bg-emerald-100/80 text-emerald-800 border border-emerald-300/60' : 'bg-amber-100/80 text-amber-800 border border-amber-300/60'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
                {status.isOpen ? 'Clinic Open Now' : 'Closed Right Now'}
              </span>
              <span className="text-slate-400 hidden sm:inline">•</span>
              <span className="text-slate-600 font-medium hidden sm:inline">{status.nextOpenInfo}</span>
            </div>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
              <span>742 Evergreen Medical Blvd (Suite 402)</span>
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto sm:ml-0">
            <a 
              href={`tel:${CLINIC_DATA.primaryPhone}`} 
              className="flex items-center gap-1.5 text-slate-700 hover:text-blue-600 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-xs">Call: <strong className="text-slate-900 font-bold">{CLINIC_DATA.primaryPhone}</strong></span>
            </a>

            {savedCount > 0 && (
              <button
                onClick={onOpenMyAppointments}
                className="flex items-center gap-1.5 bg-blue-100/80 hover:bg-blue-200/80 text-blue-800 px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-blue-200 transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-3 h-3 text-blue-600" />
                <span>My Appointments ({savedCount})</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Glass Navigation Bar */}
      <nav className={`max-w-7xl mx-auto glass-card rounded-2xl sm:rounded-3xl px-4 sm:px-6 lg:px-8 transition-all duration-300 ${
        isScrolled ? 'py-3 shadow-lg shadow-blue-900/5' : 'py-3.5'
      }`}>
        <div className="flex items-center justify-between">
          {/* Logo & Clinic Name */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-teal-400 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200 font-bold text-xl">
              W
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl text-blue-900 tracking-tight leading-none italic group-hover:text-blue-600 transition-colors">
                  WELL WELL
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-50 text-teal-700 px-1.5 py-0.5 rounded-full border border-teal-200">
                  Clinic
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium tracking-tight mt-0.5">
                Compassionate Family Care
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3.5 py-1.5 text-sm font-semibold text-slate-600 hover:text-blue-600 hover:bg-white/60 rounded-full transition-all whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA actions */}
          <div className="hidden md:flex items-center gap-3">
            {savedCount > 0 && (
              <button
                onClick={onOpenMyAppointments}
                className="p-2 text-slate-600 hover:text-blue-600 bg-white/50 hover:bg-white rounded-full text-xs font-bold flex items-center gap-1.5 border border-white/80 transition-all cursor-pointer"
                title="View your booked appointments"
              >
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>My Appointments</span>
                <span className="bg-blue-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {savedCount}
                </span>
              </button>
            )}

            <button
              onClick={() => onOpenBooking()}
              className="btn-glass-primary flex items-center gap-2 text-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => onOpenBooking()}
              className="btn-glass-primary px-3 py-1.5 text-xs flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-white/80 hover:text-slate-900 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu overlay */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-white/60 pb-2 animate-in slide-in-from-top duration-200">
            <div className="flex flex-col space-y-1 mb-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 hover:bg-white/60 rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-white/60 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full btn-glass-primary py-3 text-sm flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Doctor Appointment</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${CLINIC_DATA.primaryPhone}`}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-white/60 hover:bg-white text-slate-800 rounded-full text-xs font-bold border border-white/80 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  <span>Call Reception</span>
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenMyAppointments();
                  }}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-teal-50/80 hover:bg-teal-100/80 text-teal-800 rounded-full text-xs font-bold border border-teal-200 transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5 text-teal-600" />
                  <span>My Appointments ({savedCount})</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
