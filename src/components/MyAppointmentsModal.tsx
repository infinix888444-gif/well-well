import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Phone, Trash2, Printer, Download, MessageSquare, AlertCircle, CheckCircle2 } from 'lucide-react';
import { AppointmentRecord, CLINIC_DATA } from '../data/clinicData';
import { getSavedAppointments, cancelAppointmentRecord, buildWhatsAppBookingUrl, downloadIcsFile } from '../utils/clinicUtils';

interface MyAppointmentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookNew: () => void;
}

export const MyAppointmentsModal: React.FC<MyAppointmentsModalProps> = ({
  isOpen,
  onClose,
  onBookNew
}) => {
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);

  useEffect(() => {
    if (isOpen) {
      setAppointments(getSavedAppointments());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCancel = (id: string) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      const updated = cancelAppointmentRecord(id);
      setAppointments(updated);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="glass-card rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 animate-in zoom-in-95 duration-200 border-2 border-white/80 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/60 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">My Appointments</h3>
              <p className="text-xs text-slate-500">Your scheduled visits at Well Well Clinic</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-white/60 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of appointments */}
        <div className="py-6 space-y-4">
          {appointments.length === 0 ? (
            <div className="text-center py-10 bg-white/50 backdrop-blur-sm rounded-3xl border border-white/80 p-6">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-400 flex items-center justify-center mx-auto mb-3">
                <Calendar className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-slate-800">No appointments scheduled</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                You do not have any active appointments saved on this device. Book your consultation in just a few clicks.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onBookNew();
                }}
                className="mt-4 btn-glass-primary text-xs flex items-center gap-2 mx-auto"
              >
                <Calendar className="w-4 h-4" />
                <span>Book First Appointment</span>
              </button>
            </div>
          ) : (
            appointments.map((apt) => (
              <div
                key={apt.id}
                className={`p-5 rounded-3xl border transition-all ${
                  apt.status === 'Cancelled'
                    ? 'bg-white/30 border-white/40 opacity-70'
                    : 'bg-white/70 backdrop-blur-md border-white/90 shadow-sm'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      ID: {apt.bookingCode}
                    </span>
                    <h4 className="text-base font-bold text-slate-900">{apt.serviceName}</h4>
                    <p className="text-xs text-slate-500">Patient: {apt.patientName} ({apt.age} yrs, {apt.gender})</p>
                  </div>

                  <span className={`px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                    apt.status === 'Confirmed'
                      ? 'bg-teal-100 text-teal-800 border border-teal-200'
                      : 'bg-rose-100 text-rose-700 border border-rose-200'
                  }`}>
                    {apt.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 bg-white/60 p-3 rounded-2xl mb-4 border border-white/60">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-blue-600" />
                    <span><strong>Date:</strong> {apt.appointmentDate}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                    <span><strong>Slot:</strong> {apt.timeSlot}</span>
                  </div>
                </div>

                {apt.healthConcern && (
                  <p className="text-xs text-slate-500 italic mb-3">
                    Note: "{apt.healthConcern}"
                  </p>
                )}

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/60">
                  <div className="flex items-center gap-2">
                    <a
                      href={buildWhatsAppBookingUrl(apt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-teal-50 text-teal-700 hover:bg-teal-100 rounded-full text-xs font-bold flex items-center gap-1 transition-colors border border-teal-200"
                    >
                      <MessageSquare className="w-3 h-3" />
                      <span>WhatsApp Confirmation</span>
                    </a>

                    <button
                      onClick={() => downloadIcsFile(apt)}
                      className="px-3 py-1.5 bg-white/80 hover:bg-white text-slate-700 rounded-full text-xs font-bold flex items-center gap-1 transition-colors border border-white"
                    >
                      <Download className="w-3 h-3" />
                      <span>Calendar</span>
                    </button>
                  </div>

                  {apt.status === 'Confirmed' && (
                    <button
                      onClick={() => handleCancel(apt.id)}
                      className="text-xs text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Cancel Slot</span>
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-white/60 flex items-center justify-between">
          <button
            onClick={() => {
              onClose();
              onBookNew();
            }}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            + Book Another Appointment
          </button>
          <button
            onClick={onClose}
            className="btn-glass-outline text-xs px-5 py-2"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
