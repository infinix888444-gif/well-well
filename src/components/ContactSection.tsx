import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  Navigation, 
  CheckCircle2, 
  Copy, 
  ExternalLink,
  Car,
  Train
} from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';
import { buildWhatsAppBookingUrl } from '../utils/clinicUtils';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(CLINIC_DATA.address.fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="stat-badge-glass inline-flex items-center gap-1.5 mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Clinic Location & Contact</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Get in Touch With Well Well Clinic
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Conveniently situated in Metro City with accessible parking, ground-floor wheelchair ramp, and direct metro transit access.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: Contact Cards & Action Buttons */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            
            {/* Primary Details Glass Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-7 space-y-5">
              
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-600">
                  Primary Healthcare Facility
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                  {CLINIC_DATA.name}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Attending Physician: {CLINIC_DATA.doctor.name} ({CLINIC_DATA.doctor.specialization})
                </p>
              </div>

              {/* Address with copy button */}
              <div className="flex items-start gap-3.5 text-xs text-slate-700 p-3.5 bg-white/70 backdrop-blur-sm rounded-2xl border border-white/80">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <strong className="block text-slate-900 mb-0.5">Clinic Address:</strong>
                  <p className="leading-relaxed text-slate-600">{CLINIC_DATA.address.fullAddress}</p>
                  <p className="text-[11px] text-teal-700 mt-1 font-semibold">Landmark: {CLINIC_DATA.address.landmark}</p>
                  
                  <button
                    onClick={handleCopyAddress}
                    className="mt-2 text-[11px] text-slate-500 hover:text-blue-600 flex items-center gap-1 font-medium transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                        <span className="text-teal-700 font-bold">Address Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Full Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone & WhatsApp & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                
                <a
                  href={`tel:${CLINIC_DATA.primaryPhone}`}
                  className="p-3 bg-white/70 hover:bg-white rounded-2xl border border-white/80 flex items-center gap-3 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Phone Desk</span>
                    <span className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {CLINIC_DATA.primaryPhone}
                    </span>
                  </div>
                </a>

                <a
                  href={buildWhatsAppBookingUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/70 hover:bg-white rounded-2xl border border-white/80 flex items-center gap-3 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">WhatsApp Chat</span>
                    <span className="text-xs font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                      Chat with Clinic
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${CLINIC_DATA.email}`}
                  className="p-3 bg-white/70 hover:bg-white rounded-2xl border border-white/80 flex items-center gap-3 transition-colors col-span-1 sm:col-span-2 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center group-hover:bg-slate-800 group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Email Inquiries</span>
                    <span className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {CLINIC_DATA.email}
                    </span>
                  </div>
                </a>

              </div>

              {/* Action Buttons Row */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <a
                  href={`tel:${CLINIC_DATA.primaryPhone}`}
                  className="btn-glass-primary py-3 px-3 text-xs flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>

                <a
                  href={buildWhatsAppBookingUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-primary py-3 px-3 text-xs flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={CLINIC_DATA.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-outline py-3 px-3 text-xs flex items-center justify-center gap-1.5 border-slate-700 text-slate-800 hover:bg-slate-900 hover:text-white"
                >
                  <Navigation className="w-3.5 h-3.5 text-blue-600" />
                  <span>Directions</span>
                </a>
              </div>

            </div>

            {/* Transit and Parking Info */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 glass-card rounded-2xl flex items-start gap-2.5">
                <Car className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-800 block">Free Parking:</strong>
                  <span className="text-slate-500">Dedicated basement patient parking with elevator.</span>
                </div>
              </div>

              <div className="p-3.5 glass-card rounded-2xl flex items-start gap-2.5">
                <Train className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-800 block">Metro Access:</strong>
                  <span className="text-slate-500">City Central Station (Gate 3), 2 min walk.</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Embed with Frosted styling */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative w-full h-full min-h-[380px] sm:min-h-[460px] rounded-3xl overflow-hidden glass-card shadow-lg flex flex-col">
              
              {/* Maps Header Bar */}
              <div className="p-4 bg-white/80 backdrop-blur-md border-b border-white/60 flex items-center justify-between z-10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-600 animate-pulse" />
                  <span className="text-xs font-bold text-slate-800">Well Well Clinic on Map</span>
                </div>

                <a
                  href={CLINIC_DATA.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Map embed iframe */}
              <div className="flex-1 w-full relative">
                <iframe
                  title="Well Well Clinic Location Map"
                  src="https://maps.google.com/maps?q=742+Evergreen+Medical+Blvd+Metro+City&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 absolute inset-0"
                  allowFullScreen
                  loading="lazy"
                />
              </div>

              {/* Map bottom overlay info */}
              <div className="p-3.5 bg-white/85 backdrop-blur-md border-t border-white/60 text-xs text-slate-600 flex items-center justify-between">
                <span>📍 {CLINIC_DATA.address.street}</span>
                <span className="font-semibold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                  Wheelchair Accessible
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
