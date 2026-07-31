'use client';

import { motion } from 'framer-motion';
import {
  Microscope, Award, Heart, ScanLine, DollarSign,
  CalendarCheck, Shield, Users, Sparkles, Clock
} from 'lucide-react';

const features = [
  {
    icon: Microscope,
    title: 'Latest Equipment',
    description: 'State-of-the-art dental technology for precise and comfortable treatments.',
    span: 'md:col-span-2 md:row-span-2',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Award,
    title: 'Certified Doctors',
    description: 'Board-certified specialists with decades of combined experience.',
    span: '',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Heart,
    title: 'Pain-Free Treatment',
    description: 'Advanced anesthesia techniques ensuring your complete comfort.',
    span: '',
    gradient: 'from-rose-500 to-orange-500',
  },
  {
    icon: ScanLine,
    title: 'Digital X-Rays',
    description: 'Instant 3D imaging with minimal radiation exposure.',
    span: '',
    gradient: 'from-teal-500 to-emerald-500',
  },
  {
    icon: DollarSign,
    title: 'Affordable Plans',
    description: 'Flexible payment options and insurance coverage accepted.',
    span: '',
    gradient: 'from-amber-500 to-yellow-500',
  },
  {
    icon: CalendarCheck,
    title: 'Instant Booking',
    description: 'Book your appointment online in under 60 seconds.',
    span: 'sm:col-span-2',
    gradient: 'from-sky-500 to-blue-400',
  },
];

const stats = [
  { icon: Shield, value: '100%', label: 'Safe & Hygienic' },
  { icon: Users, value: '50+', label: 'Expert Specialists' },
  { icon: Clock, value: '< 5min', label: 'Average Wait' },
  { icon: Sparkles, value: '5★', label: 'Patient Rating' },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-24 lg:py-32 overflow-hidden bg-dark text-white">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white/5" />
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-primary-light text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" /> Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading leading-tight">
            The LuxeDental{' '}
            <span className="gradient-text">Difference</span>
          </h2>
          <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto">
            We combine cutting-edge technology with compassionate care to deliver an 
            unparalleled dental experience that sets new standards in healthcare.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`group relative p-6 lg:p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 backdrop-blur-sm transition-all duration-500 luxury-card ${feature.span} overflow-hidden`}
            >
              {/* Hover Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
                className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5`}
              >
                <feature.icon className="w-7 h-7 text-white" />
              </motion.div>

              {/* Content */}
              <h3 className={`text-xl font-heading font-semibold mb-3 ${index === 0 ? 'text-2xl' : ''}`}>
                {feature.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative Element */}
              <div className={`absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-br ${feature.gradient} opacity-5 blur-2xl group-hover:opacity-20 transition-opacity`} />
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="p-8 rounded-3xl bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border border-white/10"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <stat.icon className="w-5 h-5 text-primary-light" />
                </div>
                <div>
                  <span className="text-2xl font-bold font-heading">{stat.value}</span>
                  <p className="text-sm text-white/50">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
