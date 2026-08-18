import React, { useState, useEffect } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Download, 
  MessageSquare, 
  Printer, 
  CalendarCheck,
  Stethoscope
} from 'lucide-react';
import { CLINIC_DATA, ServiceItem, AppointmentRecord } from '../data/clinicData';
import { saveAppointmentRecord, buildWhatsAppBookingUrl, generateCalendarLink, downloadIcsFile } from '../utils/clinicUtils';

interface AppointmentSectionProps {
  preselectedServiceId?: string;
  onAppointmentBooked?: (record: AppointmentRecord) => void;
}

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({
  preselectedServiceId,
  onAppointmentBooked
}) => {
  // Form State
  const [formData, setFormData] = useState({
    patientName: '',
    phone: '',
    email: '',
    age: '',
    gender: 'Female',
    serviceId: preselectedServiceId || CLINIC_DATA.services[0].id,
    appointmentDate: new Date().toISOString().split('T')[0],
    timeSlot: '10:00 AM',
    healthConcern: '',
    consent: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<AppointmentRecord | null>(null);

  // Sync preselectedServiceId if passed from outside
  useEffect(() => {
    if (preselectedServiceId) {
      setFormData(prev => ({ ...prev, serviceId: preselectedServiceId }));
    }
  }, [preselectedServiceId]);

  const todayStr = new Date().toISOString().split('T')[0];

  const validateForm = () => {
    const errs: Record<string, string> = {};

    if (!formData.patientName.trim()) {
      errs.patientName = 'Please enter patient full name';
    } else if (formData.patientName.trim().length < 3) {
      errs.patientName = 'Name must be at least 3 characters';
    }

    const cleanPhone = formData.phone.replace(/[^0-9]/g, '');
    if (!formData.phone.trim()) {
      errs.phone = 'Please enter a valid mobile number';
    } else if (cleanPhone.length < 8) {
      errs.phone = 'Mobile number must be at least 8 digits';
    }

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }

    if (!formData.age || Number(formData.age) <= 0 || Number(formData.age) > 120) {
      errs.age = 'Please enter a valid age (1-120)';
    }

    if (!formData.appointmentDate) {
      errs.appointmentDate = 'Please select preferred date';
    }

    if (!formData.timeSlot) {
      errs.timeSlot = 'Please select an appointment time slot';
    }

    if (!formData.consent) {
      errs.consent = 'You must agree to be contacted regarding your appointment';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const selectedService = CLINIC_DATA.services.find(s => s.id === formData.serviceId) || CLINIC_DATA.services[0];
      const randomCodeSuffix = Math.floor(1000 + Math.random() * 9000);
      const bookingCode = `WW-${new Date().getFullYear()}-${randomCodeSuffix}`;

      const newRecord: AppointmentRecord = {
        id: 'apt_' + Date.now(),
        bookingCode,
        patientName: formData.patientName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || undefined,
        age: formData.age,
        gender: formData.gender,
        serviceId: selectedService.id,
        serviceName: selectedService.title,
        appointmentDate: formData.appointmentDate,
        timeSlot: formData.timeSlot,
        healthConcern: formData.healthConcern.trim() || undefined,
        status: 'Confirmed',
        createdAt: new Date().toISOString()
      };

      saveAppointmentRecord(newRecord);
      setConfirmedBooking(newRecord);
      setIsSubmitting(false);

      if (onAppointmentBooked) {
        onAppointmentBooked(newRecord);
      }
    }, 450);
  };

  const handlePrintSlip = () => {
    window.print();
  };

  const handleResetForm = () => {
    setConfirmedBooking(null);
    setFormData({
      patientName: '',
      phone: '',
      email: '',
      age: '',
      gender: 'Female',
      serviceId: CLINIC_DATA.services[0].id,
      appointmentDate: new Date().toISOString().split('T')[0],
      timeSlot: '10:00 AM',
      healthConcern: '',
      consent: true,
    });
    setErrors({});
  };

  return (
    <section id="appointment" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="stat-badge-glass inline-flex items-center gap-1.5 mb-3">
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Direct Scheduling</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Book Your Doctor Appointment
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Select your consultation time with Dr. Wellson. Receive instant digital confirmation and zero-wait priority.
          </p>
        </div>

        {/* If appointment is confirmed, show the Frosted Glass Confirmation Slip */}
        {confirmedBooking ? (
          <div className="max-w-2xl mx-auto glass-card rounded-3xl p-6 sm:p-10 border-2 border-white/90 shadow-2xl animate-in zoom-in-95 duration-300">
            
            {/* Header */}
            <div className="text-center pb-6 border-b border-white/60">
              <div className="w-16 h-16 bg-teal-100/80 text-teal-700 rounded-full flex items-center justify-center mx-auto mb-3 shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <span className="stat-badge-glass bg-teal-100 text-teal-800 border-teal-200 inline-block mb-2">
                Booking Confirmed
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900">
                Appointment Scheduled Successfully!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Your appointment slip has been generated and reserved on the clinic schedule.
              </p>
            </div>

            {/* Slip Box */}
            <div className="my-6 bg-white/60 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-white/80 space-y-4">
              
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/80 pb-3">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Booking Reference</span>
                  <div className="text-xl font-mono font-extrabold text-blue-600">{confirmedBooking.bookingCode}</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Status</span>
                  <div className="text-xs font-bold text-teal-800 bg-teal-100 px-3 py-1 rounded-full border border-teal-300">
                    Confirmed
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Patient Name</span>
                  <p className="text-sm font-bold text-slate-900">{confirmedBooking.patientName} ({confirmedBooking.age} yrs, {confirmedBooking.gender})</p>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Contact Phone</span>
                  <p className="text-sm font-bold text-slate-900">{confirmedBooking.phone}</p>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Date & Slot</span>
                  <p className="text-sm font-bold text-blue-700">{confirmedBooking.appointmentDate} at {confirmedBooking.timeSlot}</p>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Service Type</span>
                  <p className="text-sm font-bold text-slate-900">{confirmedBooking.serviceName}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/80 text-xs text-slate-600">
                <span className="font-bold text-slate-800">Attending Physician:</span> {CLINIC_DATA.doctor.name}
                <br />
                <span className="font-bold text-slate-800">Clinic Address:</span> {CLINIC_DATA.address.fullAddress}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={buildWhatsAppBookingUrl(confirmedBooking)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-primary py-3 text-xs flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send to WhatsApp</span>
                </a>

                <a
                  href={generateCalendarLink(confirmedBooking)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-primary py-3 text-xs flex items-center justify-center gap-2"
                >
                  <CalendarIcon className="w-4 h-4" />
                  <span>Add to Google Calendar</span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => downloadIcsFile(confirmedBooking)}
                  className="btn-glass-outline py-2.5 text-xs flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .ICS</span>
                </button>

                <button
                  onClick={handlePrintSlip}
                  className="btn-glass-outline py-2.5 text-xs flex items-center justify-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Slip</span>
                </button>
              </div>

              <button
                onClick={handleResetForm}
                className="w-full text-center py-2 text-xs font-bold text-slate-600 hover:text-blue-600 transition-colors pt-2 cursor-pointer"
              >
                + Book Another Appointment
              </button>
            </div>

          </div>
        ) : (
          /* Main Appointment Booking Form Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Side: Summary & Trust Badges */}
            <div className="lg:col-span-4 glass-card rounded-3xl p-6 sm:p-7 space-y-5">
              
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Appointment Guidelines</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Booking in advance guarantees prioritized consultation with zero lobby wait.
                </p>
              </div>

              <div className="space-y-3 text-xs text-slate-600">
                <div className="flex items-start gap-3 p-3.5 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/80">
                  <div className="service-icon-glass w-8 h-8 rounded-xl shrink-0 mt-0.5">
                    <Clock className="w-4 h-4 text-teal-600" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-bold">Consultation Duration:</strong>
                    <span>20 to 30 mins dedicated one-on-one session.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/80">
                  <div className="service-icon-glass w-8 h-8 rounded-xl shrink-0 mt-0.5">
                    <FileText className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-bold">Digital Prescriptions:</strong>
                    <span>Instant digital copy sent to your phone.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/80">
                  <div className="service-icon-glass w-8 h-8 rounded-xl shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-bold">Free 5-Day Review:</strong>
                    <span>Follow-up review within 5 days is complimentary.</span>
                  </div>
                </div>
              </div>

              {/* Need help calling? */}
              <div className="pt-3 border-t border-white/60">
                <p className="text-xs text-slate-500 mb-2">Prefer booking over a quick phone call?</p>
                <a
                  href={`tel:${CLINIC_DATA.primaryPhone}`}
                  className="w-full btn-glass-outline py-2.5 text-xs font-bold flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  <span>Call Reception ({CLINIC_DATA.primaryPhone})</span>
                </a>
              </div>

            </div>

            {/* Right Side: Interactive Booking Form */}
            <div className="lg:col-span-8 glass-card rounded-3xl p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Row 1: Patient Full Name & Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Patient Full Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="e.g. John Doe"
                        value={formData.patientName}
                        onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                        className={`w-full pl-10 pr-4 py-2.5 glass-input rounded-2xl text-sm text-slate-900 focus:outline-none ${
                          errors.patientName ? 'border-rose-300 ring-1 ring-rose-200' : ''
                        }`}
                      />
                    </div>
                    {errors.patientName && (
                      <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.patientName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Mobile Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        placeholder="e.g. +1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full pl-10 pr-4 py-2.5 glass-input rounded-2xl text-sm text-slate-900 focus:outline-none ${
                          errors.phone ? 'border-rose-300 ring-1 ring-rose-200' : ''
                        }`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Email, Age & Gender */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 glass-input rounded-2xl text-sm text-slate-900 focus:outline-none"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Age <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="120"
                      placeholder="e.g. 34"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className={`w-full px-4 py-2.5 glass-input rounded-2xl text-sm text-slate-900 focus:outline-none ${
                        errors.age ? 'border-rose-300 ring-1 ring-rose-200' : ''
                      }`}
                    />
                    {errors.age && (
                      <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.age}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Gender <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full px-3 py-2.5 glass-input rounded-2xl text-sm text-slate-900 focus:outline-none font-medium"
                    >
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other">Other / Prefer not to say</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Consultation Service Type */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    Select Consultation / Service <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Stethoscope className="w-4 h-4 text-blue-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      value={formData.serviceId}
                      onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 glass-input rounded-2xl text-sm text-slate-900 focus:outline-none font-medium"
                    >
                      {CLINIC_DATA.services.map(svc => (
                        <option key={svc.id} value={svc.id}>
                          {svc.title} ({svc.feeEstimate}) - {svc.duration}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 4: Preferred Date and Time Slots */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Preferred Date <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <CalendarIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="date"
                        min={todayStr}
                        value={formData.appointmentDate}
                        onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })}
                        className={`w-full pl-10 pr-4 py-2.5 glass-input rounded-2xl text-sm text-slate-900 focus:outline-none ${
                          errors.appointmentDate ? 'border-rose-300' : ''
                        }`}
                      />
                    </div>
                    {errors.appointmentDate && (
                      <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.appointmentDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Preferred Time Slot <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <select
                        value={formData.timeSlot}
                        onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 glass-input rounded-2xl text-sm text-slate-900 focus:outline-none font-medium"
                      >
                        <optgroup label="Morning Session (09:00 AM – 01:30 PM)">
                          {CLINIC_DATA.timeSlots.morning.map(slot => (
                            <option key={slot} value={slot}>{slot}</option>
                          ))}
                        </optgroup>
                        <optgroup label="Evening Session (04:30 PM – 08:30 PM)">
                          {CLINIC_DATA.timeSlots.evening.map(slot => (
                            <option key={slot} value={slot}>{slot}</option>
                          ))}
                        </optgroup>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Health Concern / Message */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    Short Message or Health Concern <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe your symptoms or reason for visit..."
                    value={formData.healthConcern}
                    onChange={(e) => setFormData({ ...formData, healthConcern: e.target.value })}
                    className="w-full p-3.5 glass-input rounded-2xl text-sm text-slate-900 focus:outline-none resize-none"
                  />
                </div>

                {/* Agreement Checkbox */}
                <div>
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-0.5 w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300 cursor-pointer"
                    />
                    <span className="text-xs text-slate-600 select-none">
                      I agree to be contacted via WhatsApp / SMS / Phone regarding my appointment confirmation and medical reminders.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-[11px] text-rose-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.consent}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-glass-primary py-4 text-base font-bold shadow-lg shadow-blue-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Scheduling Your Slot...</span>
                    </div>
                  ) : (
                    <>
                      <CalendarCheck className="w-5 h-5" />
                      <span>Confirm Booking</span>
                    </>
                  )}
                </button>

              </form>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
