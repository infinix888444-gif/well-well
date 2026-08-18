import React, { useState } from 'react';
import { 
  Heart, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar,
  Sparkles
} from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';
import { PolicyModal } from './PolicyModal';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenMyAppointments: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenMyAppointments }) => {
  const [policyType, setPolicyType] = useState<'privacy' | 'terms' | 'rights' | null>(null);

  return (
    <footer className="mt-12 pt-12 pb-10 border-t border-white/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Frosted Card */}
        <div className="glass-panel-dark text-slate-300 rounded-3xl p-8 sm:p-12 shadow-2xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            
            {/* Col 1: Brand & Registration */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-teal-400 flex items-center justify-center text-white font-bold text-xl shadow-md">
                  W
                </div>
                <div>
                  <span className="font-extrabold text-xl text-white tracking-tight italic">
                    WELL WELL
                  </span>
                  <p className="text-[11px] text-teal-300 font-medium">Healthcare & Consultation</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
                Providing trusted, evidence-based, and compassionate medical care for patients and families across Metro City.
              </p>

              <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10 text-xs space-y-1">
                <div className="flex justify-between text-slate-300">
                  <span>Medical Director:</span>
                  <span className="text-white font-bold">{CLINIC_DATA.doctor.name}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Registration ID:</span>
                  <span className="font-mono text-teal-300">{CLINIC_DATA.doctor.registrationNumber}</span>
                </div>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Navigation
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#about-doctor" className="hover:text-white transition-colors">About Doctor</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Medical Services</a></li>
                <li><a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a></li>
                <li><a href="#timings" className="hover:text-white transition-colors">Clinic Timings</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Facility Tour</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">Patient Reviews</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQs</a></li>
              </ul>
            </div>

            {/* Col 3: Specialties */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Specialties
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                {CLINIC_DATA.services.slice(0, 6).map((s) => (
                  <li key={s.id}>
                    <a href="#services" className="hover:text-teal-300 transition-colors flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-teal-400" />
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Contact */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Clinic Contact
              </h4>
              <div className="space-y-2 text-xs text-slate-400">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                  <span>{CLINIC_DATA.address.street}, {CLINIC_DATA.address.city}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <a href={`tel:${CLINIC_DATA.primaryPhone}`} className="hover:text-white">{CLINIC_DATA.primaryPhone}</a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <a href={`mailto:${CLINIC_DATA.email}`} className="hover:text-white">{CLINIC_DATA.email}</a>
                </div>
              </div>

              {/* Social links */}
              <div className="pt-2">
                <span className="text-[11px] text-slate-500 block mb-2 font-medium">Follow Clinic Updates</span>
                <div className="flex items-center gap-2">
                  <a
                    href={CLINIC_DATA.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
                  >
                    FB
                  </a>
                  <a
                    href={CLINIC_DATA.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-pink-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
                  >
                    IG
                  </a>
                  <a
                    href={CLINIC_DATA.socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-rose-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
                  >
                    YT
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Bottom Bar: Copyright & Legal */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>© 2026 {CLINIC_DATA.name}. 742 Evergreen Medical Blvd.</p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setPolicyType('privacy')}
                className="hover:text-teal-300 transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span>•</span>
              <button
                onClick={() => setPolicyType('terms')}
                className="hover:text-teal-300 transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
              <span>•</span>
              <button
                onClick={() => setPolicyType('rights')}
                className="hover:text-teal-300 transition-colors cursor-pointer"
              >
                Emergency Guide
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Policy Modal */}
      <PolicyModal type={policyType} onClose={() => setPolicyType(null)} />
    </footer>
  );
};
