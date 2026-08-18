import React, { useState } from 'react';
import { Star, CheckCircle2, Plus, X } from 'lucide-react';
import { CLINIC_DATA, Testimonial } from '../data/clinicData';

export const TestimonialsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Testimonial[]>(CLINIC_DATA.testimonials);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [newReview, setNewReview] = useState({
    name: '',
    location: '',
    rating: 5,
    treatment: CLINIC_DATA.services[0].title,
    comment: ''
  });
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;

    const created: Testimonial = {
      id: 'rev_' + Date.now(),
      name: newReview.name,
      location: newReview.location || 'Local Patient',
      rating: Number(newReview.rating),
      date: 'Just now',
      treatment: newReview.treatment,
      comment: newReview.comment,
      verified: true
    };

    setReviews([created, ...reviews]);
    setSubmittedMessage(true);
    setTimeout(() => {
      setSubmittedMessage(false);
      setIsModalOpen(false);
      setNewReview({
        name: '',
        location: '',
        rating: 5,
        treatment: CLINIC_DATA.services[0].title,
        comment: ''
      });
    }, 1200);
  };

  return (
    <section id="testimonials" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <span className="stat-badge-glass inline-flex items-center gap-1.5 mb-3">
              <Star className="w-3.5 h-3.5 fill-blue-600 text-blue-600" />
              <span>Verified Patient Feedback</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              What Our Patients Say
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Real experiences from families and patients who trust Well Well Clinic for their healthcare.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="btn-glass-outline flex items-center gap-2 text-xs"
          >
            <Plus className="w-4 h-4 text-blue-600" />
            <span>Share Your Experience</span>
          </button>
        </div>

        {/* Testimonials Frosted Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="glass-card-hover rounded-3xl p-6 flex flex-col justify-between"
            >
              <div>
                {/* Rating stars & verified badge */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-200 fill-slate-200'
                        }`}
                      />
                    ))}
                  </div>

                  {rev.verified && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                      <CheckCircle2 className="w-3 h-3 text-teal-600" />
                      Verified Patient
                    </span>
                  )}
                </div>

                {/* Treatment tag */}
                <span className="inline-block text-[10px] font-bold text-blue-700 bg-blue-50/80 px-2.5 py-0.5 rounded-full mb-3 border border-blue-200">
                  {rev.treatment}
                </span>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic mb-5">
                  "{rev.comment}"
                </p>
              </div>

              {/* Patient details bottom */}
              <div className="pt-3 border-t border-white/60 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 text-white font-bold flex items-center justify-center text-xs shadow-xs">
                    {rev.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 leading-tight">{rev.name}</h3>
                    <p className="text-[10px] text-slate-500">{rev.location}</p>
                  </div>
                </div>

                <span className="text-[10px] text-slate-400 font-medium">
                  {rev.date}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Share Review Frosted Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-200">
          <div 
            className="glass-card rounded-3xl max-w-lg w-full p-6 sm:p-8 animate-in zoom-in-95 duration-200 border-2 border-white/90 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/60 pb-3 mb-4">
              <h3 className="text-lg font-bold text-slate-900">Share Your Experience</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submittedMessage ? (
              <div className="text-center py-8">
                <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-slate-900">Thank you for your feedback!</h4>
                <p className="text-xs text-slate-600 mt-1">Your review has been added to our patient board.</p>
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maria Sanders"
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    className="w-full p-2.5 glass-input rounded-2xl text-sm focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Location / Area</label>
                    <input
                      type="text"
                      placeholder="e.g. Metro City"
                      value={newReview.location}
                      onChange={(e) => setNewReview({ ...newReview, location: e.target.value })}
                      className="w-full p-2.5 glass-input rounded-2xl text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Star Rating</label>
                    <select
                      value={newReview.rating}
                      onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                      className="w-full p-2.5 glass-input rounded-2xl text-sm font-medium focus:outline-none"
                    >
                      <option value="5">⭐⭐⭐⭐⭐ (5/5 Excellent)</option>
                      <option value="4">⭐⭐⭐⭐ (4/5 Very Good)</option>
                      <option value="3">⭐⭐⭐ (3/5 Good)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Service Consulted</label>
                  <select
                    value={newReview.treatment}
                    onChange={(e) => setNewReview({ ...newReview, treatment: e.target.value })}
                    className="w-full p-2.5 glass-input rounded-2xl text-sm focus:outline-none"
                  >
                    {CLINIC_DATA.services.map(s => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Your Review *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about the consultation and doctor guidance..."
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    className="w-full p-2.5 glass-input rounded-2xl text-sm focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="btn-glass-outline text-xs px-4 py-2"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-glass-primary text-xs px-6 py-2"
                  >
                    Post Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
