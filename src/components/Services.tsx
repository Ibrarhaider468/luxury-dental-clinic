'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Stethoscope, Sparkles, HeartPulse, ScanLine, CircleDot,
  Zap, SmilePlus, AlignVerticalDistributeStart,
  Gem, Clock, Baby
} from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: 'General Dentistry',
    description: 'Comprehensive exams, cleanings, fillings, and preventive care to maintain optimal oral health.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Sparkles,
    title: 'Cosmetic Dentistry',
    description: 'Veneers, bonding, and smile design treatments for a stunning transformation.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: HeartPulse,
    title: 'Dental Implants',
    description: 'Permanent tooth replacement solutions that look and function like natural teeth.',
    color: 'from-rose-500 to-orange-500',
  },
  {
    icon: AlignVerticalDistributeStart,
    title: 'Orthodontics',
    description: 'Clear aligners and braces options for perfectly aligned teeth at any age.',
    color: 'from-teal-500 to-emerald-500',
  },
  {
    icon: CircleDot,
    title: 'Root Canal Therapy',
    description: 'Pain-saving treatments using advanced techniques to preserve your natural teeth.',
    color: 'from-amber-500 to-yellow-500',
  },
  {
    icon: Zap,
    title: 'Teeth Whitening',
    description: 'Professional whitening systems for a brilliantly bright smile in just one visit.',
    color: 'from-sky-500 to-blue-400',
  },
  {
    icon: SmilePlus,
    title: 'Smile Makeover',
    description: 'Complete smile transformations combining multiple procedures for dramatic results.',
    color: 'from-violet-500 to-indigo-500',
  },
  {
    icon: ScanLine,
    title: 'Digital X-Rays & Diagnostics',
    description: 'Low-radiation digital imaging for accurate diagnosis and treatment planning.',
    color: 'from-cyan-500 to-teal-500',
  },
  {
    icon: Clock,
    title: 'Emergency Dental Care',
    description: '24/7 emergency services for dental trauma, severe pain, and urgent needs.',
    color: 'from-red-500 to-rose-500',
  },
  {
    icon: Baby,
    title: "Children's Dentistry",
    description: 'Gentle, fun dental experiences designed to help kids develop healthy habits early.',
    color: 'from-green-500 to-emerald-400',
  },
];

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="services" className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-white">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-[800px] h-[800px] -translate-y-1/2 bg-gradient-to-r from-primary/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-l from-accent/5 to-transparent rounded-full blur-3xl" />

      <div ref={containerRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <Gem className="w-4 h-4" /> Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-dark leading-tight">
            Comprehensive Dental{' '}
            <span className="gradient-text">Solutions</span>
          </h2>
          <p className="mt-6 text-lg text-dark/60 max-w-2xl mx-auto">
            From routine checkups to advanced cosmetic procedures, we offer a full spectrum 
            of world-class dental services tailored to your unique needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              <div className="relative h-full p-6 lg:p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 luxury-card overflow-hidden">
                {/* Hover Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Icon Container */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-lg`}
                >
                  <service.icon className="w-7 h-7 text-white" />
                  
                  {/* Glow Effect on Hover */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />
                </motion.div>

                {/* Content */}
                <h3 className="text-lg font-heading font-semibold text-dark mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-dark/60 leading-relaxed">
                  {service.description}
                </p>

                {/* Learn More Link */}
                <div className="mt-5 pt-5 border-t border-gray-100 group-hover:border-primary/20 transition-colors">
                  <a 
                    href="#booking" 
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300"
                  >
                    Learn More
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-dark/50 mb-6">Don&apos;t see what you need? Contact us for personalized care.</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 gradient-primary text-white font-semibold rounded-2xl hover:shadow-xl hover:shadow-primary/25 transition-all duration-300 magnetic-btn"
          >
            Consult With Us
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
