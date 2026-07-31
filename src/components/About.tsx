'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Target, Eye, Heart, Award, CheckCircle2 } from 'lucide-react';

const stats = [
  { value: 15, suffix: '+', label: 'Years of Excellence' },
  { value: 20, suffix: 'k+', label: 'Satisfied Patients' },
  { value: 50, suffix: '+', label: 'Expert Dentists' },
  { value: 99, suffix: '%', label: 'Patient Satisfaction' },
];

const milestones = [
  { year: '2009', title: 'Founded', desc: 'Started our journey in dental excellence' },
  { year: '2013', title: 'Expansion', desc: 'Opened our state-of-the-art facility' },
  { year: '2017', title: 'Innovation', desc: 'Introduced laser dentistry technology' },
  { year: '2021', title: 'Recognition', desc: 'Awarded Best Dental Clinic' },
  { year: '2024', title: 'Future', desc: 'Leading digital dentistry revolution' },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden bg-white">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-primary/5 to-transparent rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-accent/5 to-transparent rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

      <motion.div ref={containerRef} style={{ y, opacity }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Heart className="w-4 h-4" /> Our Story
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-dark leading-tight">
            Pioneering Excellence in{' '}
            <span className="gradient-text">Dental Care</span>
          </h2>
          <p className="mt-6 text-lg text-dark/60 max-w-2xl mx-auto">
            For over 15 years, we&apos;ve been transforming smiles and changing lives through 
            compassionate care and cutting-edge technology.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center mb-24">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image Container */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0">
              {/* Placeholder for clinic image - styled beautifully */}
              <div className="w-full h-full bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-50 flex items-center justify-center relative">
                {/* Decorative Elements */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10" />
                <div className="relative z-10 text-center p-8">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full gradient-primary flex items-center justify-center shadow-2xl shadow-primary/30 animate-pulse-glow">
                    <Award className="w-16 h-16 text-white" />
                  </div>
                  <p className="text-xl font-heading font-semibold text-dark/80">World-Class Facility</p>
                  <p className="text-sm text-dark/50 mt-2">State-of-the-art technology</p>
                </div>
                
                {/* Floating Badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: 'spring' }}
                  className="absolute bottom-6 right-6 px-5 py-3 glass-card rounded-2xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                      <span className="text-white font-bold text-lg">15+</span>
                    </div>
                    <div>
                      <p className="text-xs text-dark/50">Years</p>
                      <p className="text-sm font-semibold text-dark">Experience</p>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Border Glow */}
              <div className="absolute inset-0 rounded-3xl border border-white/50 shadow-2xl shadow-primary/10 pointer-events-none" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl gradient-luxury opacity-20 blur-xl" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl bg-accent/30 opacity-20 blur-xl" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-dark leading-snug">
                Where Art Meets Science in Every Smile
              </h3>
              <p className="text-dark/60 leading-relaxed">
                At LuxeDental, we believe that everyone deserves a smile that radiates confidence. 
                Founded on principles of excellence, innovation, and compassion, we&apos;ve grown into 
                one of the most trusted names in premium dental care.
              </p>
            </div>

            {/* Mission & Vision Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <motion.div
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/10 group hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-heading font-semibold text-dark mb-2">Our Mission</h4>
                <p className="text-sm text-dark/60">To provide exceptional dental care that transforms lives through advanced technology and personalized treatment.</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/10 group hover:border-accent/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-heading font-semibold text-dark mb-2">Our Vision</h4>
                <p className="text-sm text-dark/60">To be the global leader in accessible, innovative, and patient-centered dental healthcare.</p>
              </motion.div>
            </div>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {['FDA Approved Technology', 'Personalized Treatment Plans', 'Comfort First Approach', 'Comprehensive Care'].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-dark/70">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group p-8 rounded-3xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 text-center luxury-card"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                  className="text-4xl sm:text-5xl font-bold font-heading gradient-text block mb-2"
                >
                  {stat.value}{stat.suffix}
                </motion.span>
                <p className="text-sm text-dark/60 font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-2xl sm:text-3xl font-bold font-heading text-center text-dark mb-12">
            Our Journey of <span className="gradient-text">Excellence</span>
          </h3>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent hidden md:block" />
            
            <div className="space-y-8 md:space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col md:text-${index % 2 === 0 ? 'left' : 'right'}`}
                >
                  {/* Dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full gradient-primary z-10 shadow-lg shadow-primary/30" />
                  
                  {/* Content */}
                  <div className={`w-full md:w-5/12 pl-0 md:${index % 2 === 0 ? 'pr-12' : 'pl-12'} pl-8 md:pl-0`}>
                    <div className={`p-6 rounded-2xl ${index % 2 === 0 ? 'bg-gradient-to-r from-primary/5 to-transparent' : 'bg-gradient-to-l from-accent/5 to-transparent'} border border-gray-100 hover:border-primary/20 transition-all duration-300 luxury-card`}>
                      <span className="text-2xl font-bold font-heading gradient-text">{milestone.year}</span>
                      <h4 className="text-lg font-semibold text-dark mt-1">{milestone.title}</h4>
                      <p className="text-sm text-dark/60 mt-2">{milestone.desc}</p>
                    </div>
                  </div>
                  
                  {/* Spacer for alternate side */}
                  <div className="hidden md:block w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
