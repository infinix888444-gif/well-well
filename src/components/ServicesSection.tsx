import React, { useState } from 'react';
import { 
  Stethoscope, 
  Activity, 
  HeartPulse, 
  Thermometer, 
  ShieldCheck, 
  Baby, 
  UserCheck, 
  Users, 
  Microscope, 
  Bandage,
  Search,
  ArrowRight,
  Sparkles,
  Check
} from 'lucide-react';
import { CLINIC_DATA, ServiceItem } from '../data/clinicData';
import { ServiceDetailModal } from './ServiceDetailModal';

const iconMap: Record<string, React.ElementType> = {
  Stethoscope,
  Activity,
  HeartPulse,
  Thermometer,
  ShieldCheck,
  Baby,
  UserCheck,
  Users,
  Microscope,
  Bandage
};

interface ServicesSectionProps {
  onBookService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onBookService }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const categories = ['All', 'General', 'Chronic Care', 'Preventive', 'Family Care', 'Diagnostics'];

  const filteredServices = CLINIC_DATA.services.filter(s => {
    const matchesCat = selectedCategory === 'All' || s.category === selectedCategory;
    const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="services" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="stat-badge-glass inline-flex items-center gap-1.5 mb-3">
            <Activity className="w-3.5 h-3.5" />
            <span>Comprehensive Healthcare</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Medical Services & Specializations
          </h2>
          <p className="mt-2 text-base text-slate-600">
            From routine general consultations to chronic metabolic management, we offer personalized patient care.
          </p>
        </div>

        {/* Filter and Search Bar with Frosted Glass styling */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 glass-card rounded-full w-full md:w-auto overflow-x-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Glass Search input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search medical service..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9.5 pr-4 py-2 glass-input rounded-full text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="glass-card rounded-3xl p-12 text-center max-w-md mx-auto">
            <p className="text-sm font-bold text-slate-800">No medical services found</p>
            <p className="text-xs text-slate-500 mt-1">Try searching with another keyword or reset the category filter.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 btn-glass-outline text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map(service => {
              const IconComponent = iconMap[service.iconName] || Stethoscope;

              return (
                <div
                  key={service.id}
                  className="glass-card-hover rounded-3xl p-6 flex flex-col justify-between group"
                >
                  <div>
                    {/* Card Top: Icon and Badge */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="service-icon-glass group-hover:scale-105 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      
                      <div className="flex items-center gap-1.5">
                        {service.popular && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-0.5 rounded-full">
                            <Sparkles className="w-2.5 h-2.5" />
                            Popular
                          </span>
                        )}
                        <span className="text-[11px] font-bold text-slate-600 bg-white/70 backdrop-blur-sm border border-white/80 px-2.5 py-0.5 rounded-full">
                          {service.category}
                        </span>
                      </div>
                    </div>

                    {/* Title & Short Description */}
                    <h3 className="text-lg font-bold text-slate-900 mb-1.5 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {service.shortDescription}
                    </p>

                    {/* Key features */}
                    <div className="space-y-1.5 mb-5">
                      {service.features.slice(0, 2).map((feat, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-xs text-slate-600">
                          <Check className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom: Duration, Price, and Actions */}
                  <div className="pt-4 border-t border-white/60 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">{service.duration}</span>
                      <span className="text-xs font-extrabold text-blue-900">{service.feeEstimate}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setActiveModalService(service)}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-blue-600 hover:bg-white/80 transition-all cursor-pointer"
                      >
                        Learn More
                      </button>
                      <button
                        onClick={() => onBookService(service.id)}
                        className="btn-glass-primary px-3.5 py-1.5 text-xs flex items-center gap-1"
                      >
                        <span>Book</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Detail Modal */}
      <ServiceDetailModal
        service={activeModalService}
        onClose={() => setActiveModalService(null)}
        onBookService={onBookService}
      />
    </section>
  );
};
