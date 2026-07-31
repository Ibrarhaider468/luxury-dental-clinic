'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Share2, Globe, Mail, Star,
  ChevronLeft, ChevronRight
} from 'lucide-react';

const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Mitchell',
    specialty: 'Cosmetic Dentistry & Smile Design',
    experience: '18 years',
    education: 'Harvard School of Dental Medicine',
    rating: 4.9,
    reviews: 342,
    color: 'from-rose-400 to-pink-500',
  },
  {
    id: 2,
    name: 'Dr. James Chen',
    specialty: 'Oral Surgery & Dental Implants',
    experience: '15 years',
    education: 'UCLA School of Dentistry',
    rating: 4.95,
    reviews: 287,
    color: 'from-blue-400 to-cyan-500',
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    specialty: 'Orthodontics & Aligner Therapy',
    experience: '12 years',
    education: 'Columbia University College of Dentistry',
    rating: 4.85,
    reviews: 198,
    color: 'from-purple-400 to-violet-500',
  },
  {
    id: 4,
    name: 'Dr. Michael Park',
    specialty: 'Pediatric Dentistry',
    experience: '14 years',
    education: 'NYU College of Dentistry',
    rating: 4.92,
    reviews: 256,
    color: 'from-emerald-400 to-teal-500',
  },
];

export default function Doctors() {
  const [activeDoctor, setActiveDoctor] = useState<number | null>(null);

  return (
    <section id="doctors" className="relative py-24 lg:py-32 overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-l from-primary/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-r from-accent/5 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Star className="w-4 h-4" /> Our Specialists
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-dark leading-tight">
            Meet Our Expert{' '}
            <span className="gradient-text">Dentists</span>
          </h2>
          <p className="mt-6 text-lg text-dark/60 max-w-2xl mx-auto">
            World-class dental professionals dedicated to giving you the smile of your dreams 
            with care, precision, and artistry.
          </p>
        </motion.div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setActiveDoctor(doctor.id)}
              onMouseLeave={() => setActiveDoctor(null)}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 luxury-card">
                {/* Image Container */}
                <div className={`relative aspect-[4/5] bg-gradient-to-br ${doctor.color} p-[1px]`}>
                  <div className="w-full h-full rounded-[calc(1rem-1px)] bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 flex items-center justify-center relative overflow-hidden">
                    {/* Avatar Placeholder */}
                    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-white/80 to-white/40 shadow-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <span className="text-4xl font-heading font-bold text-dark/30">
                        {doctor.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>

                    {/* Hover Overlay */}
                    <AnimatePresence>
                      {activeDoctor === doctor.id && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6"
                        >
                          <div className="flex gap-3">
                            {[Share2, Globe, Mail].map((Icon, idx) => (
                              <motion.button
                                key={idx}
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ scale: 1.1 }}
                                className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-white" />
                              </motion.button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-heading font-semibold text-dark mb-1">
                    {doctor.name}
                  </h3>
                  <p className="text-sm text-primary font-medium mb-3">{doctor.specialty}</p>
                  
                  <div className="flex items-center gap-4 text-xs text-dark/50 pb-4 border-b border-gray-100">
                    <span>{doctor.experience} exp</span>
                    <span>•</span>
                    <span className="truncate">{doctor.education.split(' ')[0]}</span>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-dark text-sm">{doctor.rating}</span>
                      <span className="text-xs text-dark/40">({doctor.reviews})</span>
                    </div>
                    
                    <a
                      href="#booking"
                      className="text-sm font-medium text-primary hover:text-primary-dark transition-colors"
                    >
                      Book →
                    </a>
                  </div>
                </div>

                {/* Gradient Border on Hover */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${doctor.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
