import React from 'react';
import { X } from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';

interface PolicyModalProps {
  type: 'privacy' | 'terms' | 'rights' | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const contentMap = {
    privacy: {
      title: "Privacy & Patient Data Protection Policy",
      badge: "HIPAA & GDPR Compliant",
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <p>
            At <strong>{CLINIC_DATA.name}</strong>, maintaining patient confidentiality and securing medical health records is our paramount commitment.
          </p>
          <h4 className="text-sm font-bold text-slate-900">1. Information We Collect</h4>
          <p>
            We collect clinical details provided directly by you during appointment scheduling, in-person consultations, diagnostic tests, and phone/WhatsApp inquiries.
          </p>
          <h4 className="text-sm font-bold text-slate-900">2. How Your Health Data is Used</h4>
          <p>
            Your health records are strictly used for clinical diagnosis, prescribing suitable medications, scheduling follow-ups, and delivering digital reports. We do not sell or trade your health data.
          </p>
        </div>
      )
    },
    terms: {
      title: "Terms of Consultation & Service",
      badge: "Clinical Guidelines",
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <p>
            By booking a consultation at <strong>{CLINIC_DATA.name}</strong>, you agree to the following clinical guidelines:
          </p>
          <h4 className="text-sm font-bold text-slate-900">1. Appointment Scheduling & Punctuality</h4>
          <p>
            We recommend arriving 5-10 minutes before your scheduled appointment slot to ensure zero waiting time.
          </p>
          <h4 className="text-sm font-bold text-slate-900">2. Medical Consultation & Prescriptions</h4>
          <p>
            Prescriptions issued by Dr. Wellson are based on patient disclosures, physical examination, and diagnostic reports.
          </p>
        </div>
      )
    },
    rights: {
      title: "Emergency Guide & Patient Charter",
      badge: "Quality Care Charter",
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <h4 className="text-sm font-bold text-slate-900">Emergency Protocol:</h4>
          <p>
            In case of acute life-threatening trauma, stroke symptoms, or severe cardiac arrest, immediately call <strong>911 / 112</strong> or proceed directly to an emergency department.
          </p>
          <h4 className="text-sm font-bold text-slate-900">Patient Rights:</h4>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Right to respectful, considerate, and unhurried medical care.</li>
            <li>Right to clear explanations of your health diagnosis and treatment options.</li>
            <li>Right to absolute confidentiality of medical records.</li>
          </ul>
        </div>
      )
    }
  };

  const activeContent = contentMap[type];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="glass-card rounded-3xl max-w-xl w-full max-h-[85vh] overflow-y-auto border-2 border-white/90 shadow-2xl p-6 sm:p-8 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-white/60 pb-4 mb-4">
          <div>
            <span className="stat-badge-glass text-[10px] inline-block mb-1">
              {activeContent.badge}
            </span>
            <h3 className="text-xl font-bold text-slate-900 mt-1">{activeContent.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-2">
          {activeContent.body}
        </div>

        <div className="pt-4 border-t border-white/60 flex justify-end mt-4">
          <button
            onClick={onClose}
            className="btn-glass-primary text-xs px-5 py-2.5"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
