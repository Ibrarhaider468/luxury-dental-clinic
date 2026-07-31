'use client';

import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import WhyChooseUs from '@/components/WhyChooseUs';
import Doctors from '@/components/Doctors';
import Testimonials from '@/components/Testimonials';
import Gallery from '@/components/Gallery';
import Process from '@/components/Process';
import Pricing from '@/components/Pricing';
import Booking from '@/components/Booking';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import LoadingScreen from '@/components/LoadingScreen';

// Custom cursor component
function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setPosition({ x: e.clientX, y: e.clientY });
    if (!isVisible) setIsVisible(true);
  }, [isVisible]);

  const handleMouseOver = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.tagName === 'A' || 
      target.tagName === 'BUTTON' ||
      target.closest('a') || 
      target.closest('button') ||
      target.dataset.cursor === 'pointer'
    ) {
      setIsHovering(true);
    } else {
      setIsHovering(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    
    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => setIsVisible(false));
    document.addEventListener('mouseenter', () => setIsVisible(true));

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [handleMouseMove, handleMouseOver]);

  // Only show on desktop
  if (typeof window !== 'undefined' && window.innerWidth < 1024) return null;

  return (
    <>
      {/* Cursor Dot */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 rounded-full gradient-primary pointer-events-none z-[9999] mix-blend-difference hidden lg:block"
        animate={{
          x: position.x - 6,
          y: position.y - 6,
          scale: isHovering ? 2 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      />
      
      {/* Cursor Ring */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-primary/50 pointer-events-none z-[9998] hidden lg:block"
        animate={{
          x: position.x - 20,
          y: position.y - 20,
          scale: isHovering ? 1.5 : 1,
          opacity: isVisible ? 0.5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.5 }}
      />

      {/* Glow effect following cursor */}
      {isHovering && (
        <motion.div
          className="fixed top-0 left-0 w-[200px] h-[200px] rounded-full bg-primary/5 pointer-events-none z-[9997] blur-3xl hidden lg:block"
          animate={{
            x: position.x - 100,
            y: position.y - 100,
            opacity: isHovering ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 100, damping: 15 }}
        />
      )}
    </>
  );
}

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  return (
    <>
      {/* Loading Screen */}
      <LoadingScreen onComplete={() => setLoadingComplete(true)} />
      
      {/* Custom Cursor (Desktop only) */}
      <CustomCursor />
      
      {/* Main Content */}
      <div style={{ opacity: loadingComplete ? 1 : 0 }} className="transition-opacity duration-500">
        {/* Navigation */}
        <Navbar />

        {/* Main Content Sections */}
        <main>
          <Hero />
          
          <About />
          
          <Services />
          
          <WhyChooseUs />
          
          <Doctors />
          
          <Testimonials />
          
          <Gallery />
          
          <Process />
          
          <Pricing />
          
          <Booking />
          
          <FAQ />
          
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating Action Buttons */}
        <FloatingButtons />

        {/* Cookie Consent Banner - Simple Implementation */}
        <CookieConsent />
      </div>
    </>
  );
}

// Cookie Consent Component
function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consented = localStorage.getItem('cookieConsent');
    if (!consented) {
      const timer = setTimeout(() => setIsVisible(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-24 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-40"
    >
      <div className="p-6 rounded-2xl glass-card shadow-xl border border-gray-100">
        <p className="text-sm text-dark/70 mb-4">
          We use cookies to enhance your browsing experience and analyze our traffic. 
          By clicking &ldquo;Accept All&rdquo;, you consent to our use of cookies.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => {
              localStorage.setItem('cookieConsent', 'accepted');
              setIsVisible(false);
            }}
            className="flex-1 py-2.5 px-4 gradient-primary text-white text-sm font-medium rounded-xl hover:shadow-lg transition-all"
          >
            Accept All
          </button>
          <button
            onClick={() => {
              localStorage.setItem('cookieConsent', 'declined');
              setIsVisible(false);
            }}
            className="py-2.5 px-4 text-sm font-medium text-dark/60 hover:text-dark border border-gray-200 rounded-xl transition-colors"
          >
            Decline
          </button>
        </div>
      </div>
    </motion.div>
  );
}
