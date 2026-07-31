'use client';

import { motion } from 'framer-motion';
import {
  Sparkles, MapPin, Phone, Mail,
  ArrowRight, Heart
} from 'lucide-react';

const footerLinks = {
  services: [
    'General Dentistry',
    'Cosmetic Dentistry',
    'Dental Implants',
    'Orthodontics',
    'Teeth Whitening',
    'Emergency Care',
  ],
  company: [
    'About Us',
    'Our Team',
    'Careers',
    'Blog & News',
    'Press',
    'Contact',
  ],
  support: [
    'Help Center',
    'Privacy Policy',
    'Terms of Service',
    'Insurance Info',
    'Patient Forms',
    'Accessibility',
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-dark text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[300px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[200px] rounded-full bg-accent/10 blur-3xl" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="py-16 border-b border-white/10"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-heading font-bold text-2xl sm:text-3xl mb-3">
              Stay Updated with <span className="gradient-text">Dental Tips</span>
            </h3>
            <p className="text-white/50 mb-8">
              Subscribe to our newsletter for exclusive offers, dental health tips, 
              and the latest in dental innovation.
            </p>
            
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-primary focus:bg-white/15 transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="px-8 py-4 gradient-primary text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl transition-all flex items-center justify-center gap-2 magnetic-btn"
              >
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </form>

            <p className="text-xs text-white/30 mt-4">
              No spam. Unsubscribe anytime. Read our{' '}
              <a href="#" className="text-primary-light hover:underline">Privacy Policy</a>.
            </p>
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-2 space-y-6">
            <a href="#home" className="inline-flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-heading tracking-tight">
                Luxe<span className="text-primary-light">Dental</span>
              </span>
            </a>
            
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Crafting perfect smiles with modern dentistry. Experience world-class 
              dental care at our state-of-the-art facility.
            </p>

            <div className="space-y-3 pt-2">
              <a href="#" className="flex items-center gap-3 text-sm text-white/50 hover:text-primary-light transition-colors">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                123 Luxury Dental Blvd, Beverly Hills, CA
              </a>
              <a href="tel:+15551234567" className="flex items-center gap-3 text-sm text-white/50 hover:text-primary-light transition-colors">
                <Phone className="w-4 h-4 flex-shrink-0" />
                (555) 123-4567
              </a>
              <a href="mailto:hello@luxedental.com" className="flex items-center gap-3 text-sm text-white/50 hover:text-primary-light transition-colors">
                <Mail className="w-4 h-4 flex-shrink-0" />
                hello@luxedental.com
              </a>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-heading font-semibold mb-5">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link}>
                  <a 
                    href="#services" 
                    className="text-sm text-white/50 hover:text-primary-light transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-heading font-semibold mb-5">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-sm text-white/50 hover:text-primary-light transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-heading font-semibold mb-5">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-sm text-white/50 hover:text-primary-light transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30 flex items-center gap-1">
            © {new Date().getFullYear()} LuxeDental. Made with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> for perfect smiles.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">Terms</a>
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
