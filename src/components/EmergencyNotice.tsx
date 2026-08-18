import React from 'react';
import { AlertTriangle, PhoneCall } from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';

export const EmergencyNotice: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">
      <div className="glass-card rounded-3xl p-4 sm:p-5 border-amber-200/80 bg-amber-50/50">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 border border-amber-200">
              <AlertTriangle className="w-5 h-5 text-amber-700" />
            </div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              <strong className="text-amber-900 font-bold">Important Medical Notice: </strong>
              For life-threatening emergencies, severe chest pain, or sudden shortness of breath, please call your national emergency line (<strong>911 / 112</strong>) or visit the nearest hospital immediately.
            </p>
          </div>

          <a
            href={`tel:${CLINIC_DATA.emergencyPhone}`}
            className="btn-glass-primary bg-rose-600 hover:bg-rose-700 whitespace-nowrap text-xs flex items-center gap-2 shrink-0"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Emergency Line: {CLINIC_DATA.emergencyPhone}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
