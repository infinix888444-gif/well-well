import React from 'react';
import { 
  Award, 
  GraduationCap, 
  Calendar, 
  Languages, 
  ShieldCheck, 
  Stethoscope, 
  Quote
} from 'lucide-react';
import { CLINIC_DATA } from '../data/clinicData';

interface AboutDoctorProps {
  onBookConsultation: () => void;
}

export const AboutDoctor: React.FC<AboutDoctorProps> = ({ onBookConsultation }) => {
  const doc = CLINIC_DATA.doctor;

  return (
    <section id="about-doctor" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="stat-badge-glass inline-flex items-center gap-1.5 mb-3">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Meet Your Physician</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Dedicated to Compassionate & Expert Care
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Meet our senior medical consultant who places your long-term health and well-being at the heart of every decision.
          </p>
        </div>

        {/* Main Glass Card for Doctor */}
        <div className="glass-card rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Doctor Image & Quick Stats */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm">
                <div className="relative rounded-3xl overflow-hidden bg-white/40 border-2 border-white shadow-lg">
                  <img
                    src={doc.avatarUrl}
                    alt={doc.name}
                    className="w-full aspect-[4/5] object-cover object-top"
                    loading="lazy"
                  />
                  
                  {/* Verified badge */}
                  <div className="absolute top-4 right-4 bg-white/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/80 shadow-xs flex items-center gap-1.5 text-xs font-bold text-slate-800">
                    <ShieldCheck className="w-4 h-4 text-blue-600" />
                    <span>Verified Specialist</span>
                  </div>
                </div>

                {/* Registration and Council glass banner under photo */}
                <div className="mt-4 p-4 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 text-xs text-slate-600 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-700">Reg. Number:</span>
                    <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                      {doc.registrationNumber}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2 pt-1 border-t border-white/60">
                    <span className="font-semibold text-slate-700 shrink-0">Medical Board:</span>
                    <span className="text-right text-slate-600">{doc.council}</span>
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-white/60">
                    <span className="font-semibold text-slate-700 flex items-center gap-1">
                      <Languages className="w-3.5 h-3.5 text-slate-500" />
                      <span>Languages:</span>
                    </span>
                    <span className="text-slate-700 font-bold">{doc.languages.join(', ')}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Doctor Bio & Details */}
            <div className="lg:col-span-7 flex flex-col space-y-5">
              
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{doc.name}</h3>
                <p className="text-sm sm:text-base text-blue-600 font-semibold mt-0.5">{doc.title}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">
                    {doc.qualifications}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200">
                    {doc.specialization}
                  </span>
                </div>
              </div>

              {/* Introduction paragraphs */}
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {doc.about}
              </p>

              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                "Dr. Wellson is a dedicated and experienced healthcare professional committed to providing high-quality medical care. With years of experience and a patient-first approach, the doctor focuses on accurate diagnosis, effective treatment, and compassionate care."
              </p>

              {/* Philosophy quote in glass container */}
              <div className="p-4 bg-teal-50/70 backdrop-blur-md rounded-2xl border border-teal-100 flex items-start gap-3">
                <Quote className="w-6 h-6 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs sm:text-sm italic text-slate-700 leading-relaxed font-medium">
                    "{doc.philosophy}"
                  </p>
                  <span className="text-xs font-bold text-teal-900 mt-1 block">
                    — {doc.name}, Medical Director
                  </span>
                </div>
              </div>

              {/* Education glass chips */}
              <div className="space-y-2 pt-1">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Education & Credentials
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {doc.education.map((edu, idx) => (
                    <div key={idx} className="p-3 bg-white/60 rounded-2xl border border-white/80 flex items-start gap-2.5 text-xs">
                      <GraduationCap className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900 block font-bold">{edu.degree}</strong>
                        <span className="text-slate-500">{edu.institution} ({edu.year})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  onClick={onBookConsultation}
                  className="btn-glass-primary text-sm flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Consultation with Dr. Wellson</span>
                </button>

                <a
                  href="#services"
                  className="btn-glass-outline text-sm"
                >
                  Explore Medical Services
                </a>
              </div>

            </div>

          </div>
        </div>

        {/* 4 Frosted Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-6">
          {doc.stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card-hover rounded-3xl p-5 text-center"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-blue-600 tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-800 mt-1">
                {stat.label}
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
