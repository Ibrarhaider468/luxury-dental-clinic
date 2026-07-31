'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { 
  ArrowRight, Play, CalendarCheck, Sparkles,
  Users, Award, Clock, Shield
} from 'lucide-react';
import dynamic from 'next/dynamic';

const ThreeTooth = dynamic(() => import('./ThreeTooth'), { ssr: false });

const stats = [
  { icon: Clock, value: '15+', label: 'Years Experience' },
  { icon: Users, value: '20k+', label: 'Happy Patients' },
  { icon: Award, value: '98%', label: 'Success Rate' },
  { icon: Shield, value: '24/7', label: 'Emergency Care' },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const bgX = useTransform(mouseX, [-0.5, 0.5], [-20, 20]);
  const bgY = useTransform(mouseY, [-0.5, 0.5], [-20, 20]);

  return (
    <section 
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50/30"
    >
      {/* Animated Background Elements */}
      <motion.div 
        style={{ x: bgX, y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Gradient Orbs */}
        <div className="absolute top-20 right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-primary/15 to-accent/10 blur-3xl animate-morph" />
        <div className="absolute bottom-20 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-l from-primary/10 to-cyan-300/10 blur-3xl animate-float-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-blue-100/30 via-transparent to-teal-100/20 blur-3xl animate-scale-pulse" />
        
        {/* Floating Elements */}
        <motion.div 
          className="absolute top-32 left-20 w-4 h-4 rounded-full bg-primary/40 animate-float"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div 
          className="absolute top-48 right-32 w-6 h-6 rounded-full bg-accent/30 animate-float-delayed"
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-40 left-1/3 w-3 h-3 rounded-full bg-primary-light/50 animate-float-slow"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgb(14, 165, 233) 1px, transparent 0)`,
          backgroundSize: '60px 60px'
        }} />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card border border-primary/20 mx-auto lg:mx-0"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-dark/80">
                Award-Winning Dental Care
              </span>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-extrabold font-heading leading-[1.05] tracking-tight">
                Crafting{' '}
                <span className="gradient-text relative">
                  Perfect Smiles
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                    <path d="M2 8C50 2 150 2 198 8" stroke="url(#grad)" strokeWidth="4" strokeLinecap="round"/>
                    <defs><linearGradient id="grad"><stop stopColor="#0EA5E9"/><stop offset="1" stopColor="#14B8A6"/></linearGradient></defs>
                  </svg>
                </span>{' '}
                With Modern Dentistry
              </h1>
            </motion.div>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg sm:text-xl text-dark/60 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Premium dental care powered by advanced technology and experienced specialists. 
              Your journey to a radiant smile starts here.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#booking"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 gradient-primary text-white font-semibold text-lg rounded-2xl overflow-hidden shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 magnetic-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <CalendarCheck className="w-5 h-5 relative z-10" />
                <span className="relative z-10">Book Appointment</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <motion.a
                href="#services"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-dark font-semibold text-lg rounded-2xl border-2 border-gray-100 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Play className="w-5 h-5 text-primary" />
                <span>Explore Services</span>
              </motion.a>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-gray-100 mt-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                  className="text-center lg:text-left group p-4 rounded-2xl hover:bg-white hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-default"
                >
                  <stat.icon className="w-5 h-5 text-primary mx-auto lg:mx-0 mb-2 group-hover:scale-110 transition-transform" />
                  <div className="text-2xl sm:text-3xl font-bold font-heading text-dark">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-dark/50">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - 3D Tooth */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative h-[450px] sm:h-[550px] lg:h-[650px]"
          >
            {/* Glow Ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[350px] h-[350px] sm:w-[420px] sm:w-[420px] lg:w-[500px] lg:h-[500px] rounded-full bg-gradient-to-br from-primary/20 via-primary/10 to-accent/20 blur-3xl animate-pulse-glow" />
            </div>

            {/* Glass Container */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] lg:w-[440px] lg:h-[440px] rounded-[3rem] glass-card rotate-3 hover:rotate-0 transition-transform duration-700 flex items-center justify-center">
                <ThreeTooth className="w-[280px] h-[280px] sm:w-[340px] sm:h-[340px]" />
              </div>
            </div>

            {/* Floating Icons around the tooth */}
            <motion.div 
              className="absolute top-10 right-10 sm:top-16 sm:right-16 w-14 h-14 rounded-2xl glass-card shadow-lg flex items-center justify-center animate-float"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Award className="w-6 h-6 text-yellow-500" />
            </motion.div>

            <motion.div 
              className="absolute bottom-20 left-5 sm:left-10 w-14 h-14 rounded-2xl glass-card shadow-lg flex items-center justify-center animate-float-delayed"
              whileHover={{ scale: 1.1, rotate: -5 }}
            >
              <Shield className="w-6 h-6 text-primary" />
            </motion.div>

            <motion.div 
              className="absolute top-1/3 left-0 sm:-left-4 w-12 h-12 rounded-xl glass-card shadow-lg flex items-center justify-center animate-float-slow"
              whileHover={{ scale: 1.1 }}
            >
              <Sparkles className="w-5 h-5 text-accent" />
            </motion.div>

            <motion.div 
              className="absolute bottom-32 right-0 sm:right-5 w-12 h-12 rounded-xl glass-card shadow-lg flex items-center justify-center animate-float"
              whileHover={{ scale: 1.1 }}
            >
              <Users className="w-5 h-5 text-primary-light" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-dark/40 uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-dark/20 flex justify-center pt-2"
        >
          <div className="w-1.5 h-3 rounded-full bg-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
