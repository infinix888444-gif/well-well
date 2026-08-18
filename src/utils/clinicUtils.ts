import { CLINIC_DATA, AppointmentRecord } from '../data/clinicData';

/**
 * Computes whether the clinic is open right now based on local time
 */
export function getClinicCurrentStatus(): {
  isOpen: boolean;
  statusText: string;
  badgeClass: string;
  nextOpenInfo: string;
  todayScheduleText: string;
} {
  const now = new Date();
  const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday...
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTimeVal = currentHour * 60 + currentMinute;

  const todayConfig = CLINIC_DATA.timings.find(t => t.dayIndex === currentDay);

  if (!todayConfig || !todayConfig.isOpen) {
    return {
      isOpen: false,
      statusText: "Closed Today",
      badgeClass: "bg-rose-100 text-rose-800 border-rose-200",
      nextOpenInfo: "Opens tomorrow at 09:00 AM",
      todayScheduleText: "Closed (Emergency on-call only)"
    };
  }

  // Define hour ranges (in minutes from midnight)
  // Weekdays: 9:00 AM - 1:30 PM (540 - 810), 4:30 PM - 8:30 PM (990 - 1230)
  // Saturday: 9:30 AM - 2:00 PM (570 - 840), 5:00 PM - 7:30 PM (1020 - 1170)
  // Sunday: 10:00 AM - 1:00 PM (600 - 780)
  let morningStart = 9 * 60; // 540
  let morningEnd = 13 * 60 + 30; // 810
  let eveningStart = 16 * 60 + 30; // 990
  let eveningEnd = 20 * 60 + 30; // 1230

  if (currentDay === 6) {
    // Saturday
    morningStart = 9 * 60 + 30;
    morningEnd = 14 * 60;
    eveningStart = 17 * 60;
    eveningEnd = 19 * 60 + 30;
  } else if (currentDay === 0) {
    // Sunday
    morningStart = 10 * 60;
    morningEnd = 13 * 60;
    eveningStart = -1;
    eveningEnd = -1;
  }

  const isMorningSlot = currentTimeVal >= morningStart && currentTimeVal < morningEnd;
  const isEveningSlot = eveningStart > 0 && currentTimeVal >= eveningStart && currentTimeVal < eveningEnd;

  const isOpen = isMorningSlot || isEveningSlot;

  let nextOpenInfo = "";
  if (isOpen) {
    if (isMorningSlot) {
      nextOpenInfo = `Morning session until ${todayConfig.morning.split('–')[1]?.trim() || '01:30 PM'}`;
    } else {
      nextOpenInfo = `Evening session until ${todayConfig.evening.split('–')[1]?.trim() || '08:30 PM'}`;
    }
  } else {
    if (currentTimeVal < morningStart) {
      nextOpenInfo = `Opens today at ${todayConfig.morning.split('–')[0]?.trim() || '09:00 AM'}`;
    } else if (eveningStart > 0 && currentTimeVal < eveningStart) {
      nextOpenInfo = `Evening session opens at ${todayConfig.evening.split('–')[0]?.trim() || '04:30 PM'}`;
    } else {
      nextOpenInfo = "Closed for the day • Opens tomorrow morning";
    }
  }

  return {
    isOpen,
    statusText: isOpen ? "Clinic Open Now" : "Closed Right Now",
    badgeClass: isOpen 
      ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
      : "bg-amber-50 text-amber-800 border-amber-200",
    nextOpenInfo,
    todayScheduleText: `${todayConfig.morning} & ${todayConfig.evening}`
  };
}

const STORAGE_KEY = 'wellwell_patient_appointments_v1';

export function getSavedAppointments(): AppointmentRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.error("Error reading saved appointments:", err);
    return [];
  }
}

export function saveAppointmentRecord(appointment: AppointmentRecord): void {
  try {
    const current = getSavedAppointments();
    const updated = [appointment, ...current.filter(a => a.id !== appointment.id)];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error("Error saving appointment:", err);
  }
}

export function cancelAppointmentRecord(id: string): AppointmentRecord[] {
  try {
    const current = getSavedAppointments();
    const updated = current.map(a => a.id === id ? { ...a, status: 'Cancelled' as const } : a);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error("Error cancelling appointment:", err);
    return [];
  }
}

export function buildWhatsAppBookingUrl(appointment?: Partial<AppointmentRecord>): string {
  const phone = CLINIC_DATA.whatsappNumber.replace(/[^0-9]/g, '');
  let text = `Hello Well Well Clinic, I would like to book a consultation with ${CLINIC_DATA.doctor.name}.`;
  
  if (appointment && appointment.patientName) {
    text = `Hello Well Well Clinic!\n\n` +
      `I have booked an appointment.\n` +
      `• Patient Name: ${appointment.patientName}\n` +
      `• Booking ID: ${appointment.bookingCode || 'Pending'}\n` +
      `• Service: ${appointment.serviceName || 'General Consultation'}\n` +
      `• Date: ${appointment.appointmentDate}\n` +
      `• Time Slot: ${appointment.timeSlot}\n` +
      `• Phone: ${appointment.phone}\n\n` +
      `Please confirm my slot. Thank you!`;
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function generateCalendarLink(appointment: AppointmentRecord): string {
  // Format dates for Google Calendar (YYYYMMDDTHHMMSSZ)
  try {
    const [year, month, day] = appointment.appointmentDate.split('-').map(Number);
    // Rough time parse e.g. "10:30 AM"
    let [timePart, meridiem] = appointment.timeSlot.split(' ');
    let [hours, minutes] = timePart.split(':').map(Number);
    if (meridiem === 'PM' && hours < 12) hours += 12;
    if (meridiem === 'AM' && hours === 12) hours = 0;

    const startDate = new Date(year, month - 1, day, hours, minutes);
    const endDate = new Date(startDate.getTime() + 30 * 60000); // 30 mins

    const formatGDate = (d: Date) => d.toISOString().replace(/-|:|\.\d\d\d/g, "");

    const title = encodeURIComponent(`Doctor Appointment: ${appointment.serviceName} at Well Well Clinic`);
    const details = encodeURIComponent(
      `Appointment with ${CLINIC_DATA.doctor.name} (${CLINIC_DATA.doctor.specialization}).\n` +
      `Booking ID: ${appointment.bookingCode}\n` +
      `Clinic Phone: ${CLINIC_DATA.primaryPhone}\n` +
      `Address: ${CLINIC_DATA.address.fullAddress}`
    );
    const location = encodeURIComponent(CLINIC_DATA.address.fullAddress);

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${formatGDate(startDate)}/${formatGDate(endDate)}&details=${details}&location=${location}`;
  } catch (e) {
    return '#';
  }
}

export function downloadIcsFile(appointment: AppointmentRecord) {
  try {
    const [year, month, day] = appointment.appointmentDate.split('-').map(Number);
    let [timePart, meridiem] = appointment.timeSlot.split(' ');
    let [hours, minutes] = timePart.split(':').map(Number);
    if (meridiem === 'PM' && hours < 12) hours += 12;
    if (meridiem === 'AM' && hours === 12) hours = 0;

    const pad = (n: number) => (n < 10 ? '0' + n : n);
    const startStr = `${year}${pad(month)}${pad(day)}T${pad(hours)}${pad(minutes)}00`;
    const endH = hours + (minutes >= 30 ? 1 : 0);
    const endM = (minutes + 30) % 60;
    const endStr = `${year}${pad(month)}${pad(day)}T${pad(endH)}${pad(endM)}00`;

    const icsContent = 
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Well Well Clinic//Doctor Appointment//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
UID:${appointment.bookingCode}@wellwellclinic.com
DTSTAMP:${startStr}Z
DTSTART:${startStr}
DTEND:${endStr}
SUMMARY:Appointment with ${CLINIC_DATA.doctor.name} - ${appointment.serviceName}
DESCRIPTION:Well Well Clinic Appointment (ID: ${appointment.bookingCode})\\nPatient: ${appointment.patientName}\\nPhone: ${CLINIC_DATA.primaryPhone}
LOCATION:${CLINIC_DATA.address.fullAddress}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `WellWell-Appointment-${appointment.bookingCode}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  } catch (e) {
    console.error("Failed to generate ICS file:", e);
  }
}
