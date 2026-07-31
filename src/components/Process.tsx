'use client';

import { motion } from 'framer-motion';
import {
  ClipboardCheck, Search, Scissors, HeartPulse, CalendarCheck
} from 'lucide-react';

const steps = [
  {
    icon: ClipboardCheck,
    step: '01',
    title: 'Consultation',
    description: 'Schedule your free initial consultation. We listen to your concerns and discuss your smile goals.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Search,
    step: '02',
    title: 'Diagnosis',
    description: 'Advanced 3D scanning and digital X-rays for precise treatment planning tailored to you.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Scissors,
    step: '03',
    title: 'Treatment',
    description: 'Expert dental care using state-of-the-art technology in our luxurious, comfortable environment.',
    color: 'from-rose-500 to-orange-500',
  },
  {
    icon: HeartPulse,
    step: '04',
    title: 'Recovery & Care',
    description: 'Comprehensive aftercare support with personalized follow-ups to ensure optimal healing.',
    color: 'from-teal-500 to-emerald-500',
  },
  {
    icon: CalendarCheck,
    step: '05',
    title: 'Follow-Up',
    description: 'Regular check-ins and maintenance appointments to keep your smile beautiful forever.',
    color: 'from-amber-500 to-yellow-500',
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-24 lg:py-32 overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-r from-primary/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-l from-accent/5 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <ClipboardCheck className="w-4 h-4" /> Our Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-dark leading-tight">
            Your Journey to a{' '}
            <span className="gradient-text">Perfect Smile</span>
          </h2>
          <p className="mt-6 text-lg text-dark/60 max-w-2xl mx-auto">
            We&apos;ve streamlined every step of your dental journey for maximum comfort 
            and minimum hassle.
          </p>
        </motion.div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Timeline Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full -translate-y-1/2" />
          
          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className="relative z-10 flex flex-col items-center text-center p-6 lg:p-4">
                  {/* Step Number */}
                  <span className="text-xs font-heading font-bold text-primary/30 absolute top-4 left-6 lg:left-auto lg:right-auto">{step.step}</span>

                  {/* Icon Container */}
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className={`relative w-20 h-20 lg:w-16 lg:h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 lg:mb-4 shadow-lg shadow-primary/10 group-hover:shadow-xl group-hover:shadow-primary/20 transition-all duration-300`}
                  >
                    <step.icon className="w-8 h-8 lg:w-7 lg:h-7 text-white" />
                    
                    {/* Pulse Effect on Hover */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} animate-ping opacity-20`} style={{ animationDuration: '3s' }} />
                  </motion.div>

                  {/* Content */}
                  <h3 className="font-heading font-semibold text-dark text-lg mb-2 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-dark/50 leading-relaxed hidden sm:block">
                    {step.description}
                  </p>

                  {/* Connector (mobile) */}
                  {index < steps.length - 1 && (
                    <div className="block lg:hidden mt-6">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="mx-auto text-gray-200">
                        <path d="M12 4V20M12 20L18 14M12 20L6 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <a
            href="#booking"
            className="inline-flex items-center gap-3 px-10 py-5 gradient-primary text-white font-semibold text-lg rounded-2xl shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 magnetic-btn"
          >
            Start Your Journey Today
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
