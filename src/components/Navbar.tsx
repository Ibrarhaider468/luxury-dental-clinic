'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Phone, ChevronDown, Sparkles,
  Star, UserPlus
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { 
    name: 'Services', 
    href: '#services',
    submenu: [
      'General Dentistry',
      'Cosmetic Dentistry',
      'Dental Implants',
      'Orthodontics',
      'Teeth Whitening',
      'Emergency Care'
    ]
  },
  { name: 'Doctors', href: '#doctors' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled 
            ? "py-3 shadow-lg shadow-primary/5" 
            : "py-5"
        )}
      >
        <div className={cn(
          "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 rounded-2xl mx-4",
          isScrolled ? "glass" : ""
        )}>
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <motion.a 
              href="#home"
              className="flex items-center gap-2 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-primary/30 group-hover:shadow-xl group-hover:shadow-primary/40 transition-all duration-300">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold font-heading tracking-tight text-dark">
                  Luxe<span className="gradient-text">Dental</span>
                </span>
              </div>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div 
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.submenu && setActiveSubmenu(link.name)}
                  onMouseLeave={() => setActiveSubmenu(null)}
                >
                  <a
                    href={link.href}
                    className="flex items-center gap-1 px-4 py-2.5 text-sm font-medium text-dark/70 hover:text-primary transition-colors duration-300 rounded-xl hover:bg-primary/5"
                  >
                    {link.name}
                    {link.submenu && (
                      <ChevronDown className={cn(
                        "w-3.5 h-3.5 transition-transform duration-300",
                        activeSubmenu === link.name && "rotate-180"
                      )} />
                    )}
                  </a>

                  {/* Mega Menu Dropdown */}
                  <AnimatePresence>
                    {link.submenu && activeSubmenu === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-64 p-4 rounded-2xl glass-card shadow-2xl"
                      >
                        <div className="grid gap-1">
                          {link.submenu?.map((item, idx) => (
                            <a
                              key={idx}
                              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                              className="px-4 py-3 text-sm text-dark/70 hover:text-primary hover:bg-primary/5 rounded-xl transition-colors flex items-center gap-3"
                            >
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                                <Star className="w-3.5 h-3.5 text-primary" />
                              </div>
                              {item}
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <motion.a
                href="tel:+15551234567"
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-dark/70 hover:text-primary transition-colors"
                whileHover={{ scale: 1.02 }}
              >
                <Phone className="w-4 h-4" />
                (555) 123-4567
              </motion.a>
              
              <motion.a
                href="#booking"
                className="group relative px-6 py-2.5 gradient-primary text-white text-sm font-semibold rounded-xl overflow-hidden magnetic-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <UserPlus className="w-4 h-4" />
                  Book Appointment
                </span>
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsMobileOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 bottom-0 w-80 bg-white shadow-2xl"
            >
              <div className="p-6 pt-20 space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="block px-4 py-3 text-base font-medium text-dark/80 hover:text-primary hover:bg-primary/5 rounded-xl transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                
                <div className="pt-6 space-y-3 border-t mt-6">
                  <a
                    href="#booking"
                    onClick={() => setIsMobileOpen(false)}
                    className="block w-full py-3 gradient-primary text-white text-center font-semibold rounded-xl"
                  >
                    Book Appointment
                  </a>
                  <a
                    href="tel:+15551234567"
                    className="block w-full py-3 border border-gray-200 text-dark/70 text-center font-medium rounded-xl"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
