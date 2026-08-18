/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { QuickInfoCards } from './components/QuickInfoCards';
import { AboutDoctor } from './components/AboutDoctor';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AppointmentSection } from './components/AppointmentSection';
import { TimingsSection } from './components/TimingsSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { EmergencyNotice } from './components/EmergencyNotice';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { MyAppointmentsModal } from './components/MyAppointmentsModal';
import { AppointmentRecord } from './data/clinicData';

export default function App() {
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string | undefined>();
  const [isMyAppointmentsOpen, setIsMyAppointmentsOpen] = useState(false);

  const handleScrollToBooking = (serviceId?: string) => {
    if (serviceId) {
      setSelectedServiceForBooking(serviceId);
    }
    const aptEl = document.getElementById('appointment');
    if (aptEl) {
      aptEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToTimings = () => {
    const el = document.getElementById('timings');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToDoctor = () => {
    const el = document.getElementById('about-doctor');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-blue-600 selection:text-white relative">
      
      {/* Sticky Header */}
      <Header
        onOpenBooking={() => handleScrollToBooking()}
        onOpenMyAppointments={() => setIsMyAppointmentsOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero
          onBookAppointment={() => handleScrollToBooking()}
        />

        {/* 2. Quick Info Cards */}
        <QuickInfoCards
          onBookAppointment={() => handleScrollToBooking()}
          onViewTimings={handleScrollToTimings}
          onViewDoctor={handleScrollToDoctor}
        />

        {/* 3. About the Doctor Section */}
        <AboutDoctor
          onBookConsultation={() => handleScrollToBooking()}
        />

        {/* 4. Medical Services Section */}
        <ServicesSection
          onBookService={(serviceId) => handleScrollToBooking(serviceId)}
        />

        {/* 5. Why Choose Us Section */}
        <WhyChooseUs />

        {/* 6. Interactive Appointment Booking Section */}
        <AppointmentSection
          preselectedServiceId={selectedServiceForBooking}
        />

        {/* 7. Clinic Timings & Schedule */}
        <TimingsSection
          onBookAppointment={() => handleScrollToBooking()}
        />

        {/* 8. Modern Clinic Gallery */}
        <GallerySection />

        {/* 9. Patient Testimonials */}
        <TestimonialsSection />

        {/* 10. FAQ Section */}
        <FAQSection />

        {/* 11. Location & Contact Section */}
        <ContactSection />

        {/* 12. Emergency Medical Disclaimer */}
        <EmergencyNotice />
      </main>

      {/* Professional Footer */}
      <Footer
        onOpenBooking={() => handleScrollToBooking()}
        onOpenMyAppointments={() => setIsMyAppointmentsOpen(true)}
      />

      {/* Floating Utilities */}
      <FloatingActions />

      {/* My Appointments Drawer/Modal */}
      <MyAppointmentsModal
        isOpen={isMyAppointmentsOpen}
        onClose={() => setIsMyAppointmentsOpen(false)}
        onBookNew={() => {
          setIsMyAppointmentsOpen(false);
          handleScrollToBooking();
        }}
      />

    </div>
  );
}
