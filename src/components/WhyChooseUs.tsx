import React from 'react';
import { 
  Award, 
  Clock, 
  Sparkles, 
  HeartHandshake, 
  BadgePercent, 
  FileCheck, 
  Cpu, 
  MessageCircle,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';

const iconMap: Record<string, React.ElementType> = {
  Award,
  Clock,
  Sparkles,
  HeartHandshake,
  BadgePercent,
  FileCheck,
  Cpu,
  MessageCircle
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="stat-badge-glass inline-flex items-center gap-1.5 mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>The Well Well Standard</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Patients Choose Well Well Clinic
          </h2>
          <p className="mt-2 text-base text-slate-600">
            We blend clinical rigor with genuine compassion so you always feel heard, respected, and thoroughly cared for.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CLINIC_DATA.whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.iconName] || Award;
            return (
              <div
                key={index}
                className="glass-card-hover rounded-3xl p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/60 flex items-center gap-1 text-[11px] font-bold text-teal-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>Clinical Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Hygiene and Quality Banner with Frosted Glass styling */}
        <div className="mt-10 glass-panel-dark rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-300 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Strict Infection Prevention & Zero Wait Policy</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">Need a consultation today?</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Walk-ins are welcomed, and pre-booking guarantees prompt direct consultation with Dr. Wellson.
            </p>
          </div>

          <a
            href="#appointment"
            className="btn-glass-primary whitespace-nowrap px-7 py-3.5 text-sm shrink-0"
          >
            Check Slot Availability
          </a>
        </div>

      </div>
    </section>
  );
};
