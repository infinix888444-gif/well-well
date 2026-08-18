import React, { useState, useEffect } from 'react';
import { Clock, Calendar, AlertCircle, Phone, CheckCircle2, Sparkles } from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';
import { getClinicCurrentStatus } from '../utils/clinicUtils';

interface TimingsSectionProps {
  onBookAppointment: () => void;
}

export const TimingsSection: React.FC<TimingsSectionProps> = ({ onBookAppointment }) => {
  const [status, setStatus] = useState(getClinicCurrentStatus());
  const currentDayIndex = new Date().getDay();

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(getClinicCurrentStatus());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="timings" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="stat-badge-glass inline-flex items-center gap-1.5 mb-3">
            <Clock className="w-3.5 h-3.5" />
            <span>Working Hours & Schedule</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Clinic Timings & Doctor Availability
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Convenient morning and evening consulting hours designed to fit smoothly around your family and work schedule.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Weekly Schedule Glass Table */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/60">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">Weekly Consultation Schedule</h3>
                <p className="text-xs text-slate-500">Dr. Arvind R. Wellson Consultation Chamber</p>
              </div>
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                Mon – Sun
              </span>
            </div>

            {/* Table */}
            <div className="divide-y divide-white/60">
              {CLINIC_DATA.timings.map((t) => {
                const isToday = t.dayIndex === currentDayIndex;

                return (
                  <div
                    key={t.day}
                    className={`py-3.5 px-3 rounded-2xl transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                      isToday
                        ? 'bg-blue-100/70 border border-blue-200/80 shadow-xs font-semibold'
                        : 'hover:bg-white/40'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`text-sm ${isToday ? 'text-blue-900 font-extrabold' : 'text-slate-800 font-bold'}`}>
                        {t.day}
                      </span>
                      {isToday && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-600 text-white tracking-wide">
                          Today
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col sm:items-end text-xs text-slate-600">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-400 font-medium">Morning:</span>
                        <span className="font-bold text-slate-800">{t.morning}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-slate-400 font-medium">Evening:</span>
                        <span className="font-bold text-slate-800">{t.evening}</span>
                      </div>
                      {t.notes && (
                        <span className="text-[11px] text-amber-700 font-bold mt-0.5">
                          • {t.notes}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right Column: Live Status Glass Card & Guidelines */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Live Glass Panel */}
            <div className="glass-panel-dark text-white rounded-3xl p-6 sm:p-7 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Real-time Availability
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  status.isOpen ? 'bg-emerald-500 text-white' : 'bg-amber-400 text-slate-900'
                }`}>
                  {status.statusText}
                </span>
              </div>

              <h3 className="text-2xl font-extrabold tracking-tight mb-1">
                {status.isOpen ? "We're Open & Consulting" : "Clinic Currently Closed"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                {status.nextOpenInfo}
              </p>

              <div className="p-3.5 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10 text-xs space-y-1.5 mb-5">
                <div className="flex justify-between text-slate-300">
                  <span>Today's Hours:</span>
                  <span className="font-bold text-white">{status.todayScheduleText}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Doctor Status:</span>
                  <span className="font-bold text-emerald-300">In Chamber / Appointments Active</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  onClick={onBookAppointment}
                  className="w-full btn-glass-primary py-3.5 text-xs flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reserve Next Available Slot</span>
                </button>

                <a
                  href={`tel:${CLINIC_DATA.primaryPhone}`}
                  className="w-full py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold transition-all flex items-center justify-center gap-2 border border-white/10"
                >
                  <Phone className="w-3.5 h-3.5 text-teal-300" />
                  <span>Call Reception for Walk-in Token</span>
                </a>
              </div>
            </div>

            {/* Walk-in notice glass box */}
            <div className="glass-card rounded-3xl p-5 text-xs text-slate-600 space-y-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-bold">Walk-in Policy:</strong>
                  <span>Walk-ins are welcomed during all open hours. Scheduled appointments are prioritized first.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-bold">Emergency Priority:</strong>
                  <span>Immediate medical attention is given to acute respiratory distress or severe chest pain.</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
