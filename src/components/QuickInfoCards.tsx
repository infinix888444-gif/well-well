import React from 'react';
import { Stethoscope, CalendarCheck2, HeartHandshake, Clock, ArrowUpRight } from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';

interface QuickInfoCardsProps {
  onBookAppointment: () => void;
  onViewTimings: () => void;
  onViewDoctor: () => void;
}

export const QuickInfoCards: React.FC<QuickInfoCardsProps> = ({
  onBookAppointment,
  onViewTimings,
  onViewDoctor
}) => {
  const cards = [
    {
      title: "Experienced Doctor",
      description: "Professional and trusted medical consultation with 16+ years of clinical excellence.",
      icon: Stethoscope,
      iconBg: "bg-blue-50 text-blue-600 border-blue-200",
      actionText: "View Profile",
      action: onViewDoctor,
    },
    {
      title: "Easy Appointment",
      description: "Book your appointment quickly and conveniently with instant digital confirmation.",
      icon: CalendarCheck2,
      iconBg: "bg-teal-50 text-teal-600 border-teal-200",
      actionText: "Book Now",
      action: onBookAppointment,
    },
    {
      title: "Patient Care",
      description: "Personalized attention, unhurried diagnosis, and compassionate healthcare for your family.",
      icon: HeartHandshake,
      iconBg: "bg-sky-50 text-sky-600 border-sky-200",
      actionText: "Learn More",
      action: onViewDoctor,
    },
    {
      title: "Convenient Timings",
      description: "Flexible morning & evening clinic timings with dedicated walk-in and weekend hours.",
      icon: Clock,
      iconBg: "bg-indigo-50 text-indigo-600 border-indigo-200",
      actionText: "Check Schedule",
      action: onViewTimings,
    }
  ];

  return (
    <section className="relative z-10 -mt-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              onClick={card.action}
              className="glass-card-hover rounded-3xl p-6 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${card.iconBg} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="p-1.5 rounded-full text-slate-400 group-hover:text-blue-600 group-hover:bg-white/80 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 mb-1.5 group-hover:text-blue-600 transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/60 flex items-center text-xs font-bold text-blue-600 group-hover:text-blue-700">
                <span>{card.actionText}</span>
                <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
