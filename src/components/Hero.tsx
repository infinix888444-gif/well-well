import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Phone, 
  Clock, 
  ShieldCheck, 
  Award, 
  CheckCircle, 
  HeartHandshake, 
  Star, 
  ArrowRight,
  Stethoscope,
  Activity,
  Sparkles
} from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';
import { getClinicCurrentStatus } from '../utils/clinicUtils';

interface HeroProps {
  onBookAppointment: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookAppointment }) => {
  const [status, setStatus] = useState(getClinicCurrentStatus());

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(getClinicCurrentStatus());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative overflow-hidden pt-6 pb-16 lg:pt-10 lg:pb-20">
      {/* Frosted ambient background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-stretch">
          
          {/* Left Column: Hero Glass Card */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="glass-card p-6 sm:p-10 rounded-3xl flex-1 flex flex-col justify-between relative overflow-hidden">
              
              {/* Background decorative watermark */}
              <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none transform translate-x-1/6 translate-y-1/6">
                <svg width="350" height="350" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z"/>
                </svg>
              </div>

              <div className="relative z-10 space-y-6">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="stat-badge-glass inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-700" />
                    <span>Trusted by 24,000+ Patients</span>
                  </span>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/70 backdrop-blur-md text-slate-700 border border-white/80">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span>4.9 / 5 Rating</span>
                  </div>
                </div>

                {/* Main Heading */}
                <div className="space-y-3">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                    Your Health,<br />
                    <span className="text-blue-600">Our Priority</span>
                  </h1>
                  <p className="text-base sm:text-lg text-slate-600 max-w-xl font-normal leading-relaxed">
                    "{CLINIC_DATA.subheading}"
                  </p>
                </div>

                {/* Doctor quick pill card */}
                <div className="p-3.5 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 shadow-xs flex items-center gap-3.5 max-w-lg">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-teal-400 text-white flex items-center justify-center font-bold text-base shrink-0 shadow-xs">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-bold text-slate-900 truncate">{CLINIC_DATA.doctor.name}</h2>
                      <span className="text-[10px] font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-full shrink-0">
                        {CLINIC_DATA.doctor.experienceYears}+ Yrs Exp
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 truncate">{CLINIC_DATA.doctor.specialization}</p>
                  </div>
                </div>

                {/* Pill CTA Buttons */}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    onClick={onBookAppointment}
                    className="btn-glass-primary text-base px-7 py-3.5 flex items-center justify-center gap-2.5 group"
                  >
                    <Calendar className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span>Book Appointment</span>
                    <ArrowRight className="w-4 h-4 text-blue-200 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <a
                    href={`tel:${CLINIC_DATA.primaryPhone}`}
                    className="btn-glass-outline text-base px-6 py-3.5 flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-blue-600" />
                    <span>Call Reception</span>
                  </a>
                </div>

                {/* Meta info bar */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/60 max-w-lg">
                  <div className="flex items-start gap-2.5 text-xs text-slate-600">
                    <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-800">Today's Timings:</span>
                      <p className="text-slate-500">{status.todayScheduleText}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-xs text-slate-600">
                    <ShieldCheck className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-800">Emergency Line:</span>
                      <p className="text-rose-600 font-bold">{CLINIC_DATA.emergencyPhone}</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Doctor Frame & Quick Status Cards */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            
            {/* Top Doctor Profile Card */}
            <div className="glass-card p-5 rounded-3xl flex items-center gap-4 shrink-0">
              <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-white shadow-md shrink-0">
                <img
                  src={CLINIC_DATA.doctor.avatarUrl}
                  alt={CLINIC_DATA.doctor.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-slate-900 truncate">{CLINIC_DATA.doctor.name}</h3>
                  <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                    Verified
                  </span>
                </div>
                <p className="text-xs text-blue-600 font-semibold">{CLINIC_DATA.doctor.title}</p>
                <p className="text-[11px] text-slate-500">{CLINIC_DATA.doctor.qualifications.split(',')[0]} • {CLINIC_DATA.doctor.experienceYears}+ Yrs Practice</p>
              </div>
            </div>

            {/* Middle Feature Image Card with Floating Badges */}
            <div className="glass-card p-4 rounded-3xl flex-1 relative overflow-hidden flex flex-col justify-end min-h-[260px]">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=900&auto=format&fit=crop"
                alt="Clinic Chamber"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent" />

              <div className="relative z-10 space-y-2">
                <div className="flex flex-wrap gap-2">
                  <div className="bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-800 flex items-center gap-1.5 shadow-sm border border-white/60">
                    <CheckCircle className="w-3.5 h-3.5 text-teal-600" />
                    <span>Zero Wait Appointments</span>
                  </div>
                  <div className="bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-800 flex items-center gap-1.5 shadow-sm border border-white/60">
                    <HeartHandshake className="w-3.5 h-3.5 text-rose-500" />
                    <span>Compassionate Care</span>
                  </div>
                </div>
                <p className="text-xs text-slate-200 font-medium">
                  Modern outpatient consultation chamber & on-site diagnostic center.
                </p>
              </div>
            </div>

            {/* Bottom Dark Glass Status Bar */}
            <div className="glass-panel-dark p-4 rounded-3xl text-white shrink-0">
              <div className="flex justify-between items-center text-xs">
                <div>
                  <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Opening Hours</p>
                  <p className="font-semibold text-white">Mon - Sat: 09:00 AM - 08:30 PM</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Status</p>
                  <p className="font-bold text-emerald-400 flex items-center justify-end gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>{status.isOpen ? '• Open Now' : '• Scheduled Slots'}</span>
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
