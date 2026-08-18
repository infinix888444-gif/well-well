import React from 'react';
import { X, Clock, DollarSign, CheckCircle2, AlertCircle, Calendar } from 'lucide-react';
import { ServiceItem } from '../data/clinicData';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceId: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onBookService,
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="glass-card rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 animate-in zoom-in-95 duration-200 border-2 border-white/80 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/60 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-700 px-3 py-0.5 rounded-full border border-teal-200">
                {service.category}
              </span>
              {service.popular && (
                <span className="text-xs font-bold bg-amber-50 text-amber-700 px-3 py-0.5 rounded-full border border-amber-200">
                  Most Requested
                </span>
              )}
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900">{service.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-white/60 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="py-5 space-y-5">
          
          {/* Metadata badges */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/80 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Session Duration</span>
                <span className="text-sm font-bold text-slate-800">{service.duration}</span>
              </div>
            </div>

            <div className="p-3.5 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/80 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Estimated Fee</span>
                <span className="text-sm font-bold text-slate-800">{service.feeEstimate}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-1.5">Overview & Scope</h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              {service.fullDescription}
            </p>
          </div>

          {/* Features Included */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-2">What is Included</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-white/60 backdrop-blur-sm p-3 rounded-2xl border border-white/80">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Preparation tips if any */}
          {service.preparationTips && service.preparationTips.length > 0 && (
            <div className="p-4 bg-teal-50/80 rounded-2xl border border-teal-100">
              <div className="flex items-center gap-1.5 text-xs font-bold text-teal-900 mb-2">
                <AlertCircle className="w-4 h-4 text-teal-600" />
                <span>Patient Preparation Instructions</span>
              </div>
              <ul className="space-y-1.5 text-xs text-teal-800 list-disc list-inside">
                {service.preparationTips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-white/60 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="btn-glass-outline text-xs px-5 py-2.5"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onBookService(service.id);
            }}
            className="btn-glass-primary text-xs px-6 py-2.5 flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book This Service</span>
          </button>
        </div>
      </div>
    </div>
  );
};
