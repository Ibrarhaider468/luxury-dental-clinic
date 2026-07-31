'use client';

import { motion } from 'framer-motion';
import {
  MapPin, Clock, Phone, Mail,
  MessageCircle, Camera, ThumbsUp,
  Globe
} from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['123 Luxury Dental Boulevard', 'Beverly Hills, CA 90210'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['(555) 123-4567', '(555) 987-6543 (Emergency)'],
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['hello@luxedental.com', 'appointments@luxedental.com'],
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Mon - Fri: 9:00 AM - 8:00 PM', 'Saturday: 10:00 AM - 4:00 PM'],
  },
];

const socialLinks = [
  { icon: Camera, href: '#', label: 'Instagram' },
  { icon: ThumbsUp, href: '#', label: 'Facebook' },
  { icon: Globe, href: '#', label: 'Twitter' },
  { icon: MessageCircle, href: '#', label: 'WhatsApp' },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-white to-slate-50">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-l from-primary/5 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <MapPin className="w-4 h-4" /> Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-dark leading-tight">
            Contact{' '}
            <span className="gradient-text">LuxeDental</span>
          </h2>
          <p className="mt-6 text-lg text-dark/60 max-w-2xl mx-auto">
            We&apos;d love to hear from you. Reach out to us through any of these channels 
            or visit our clinic for a consultation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map / Location */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {/* Map Placeholder */}
            <div className="relative rounded-3xl overflow-hidden aspect-square sm:aspect-video bg-gradient-to-br from-slate-200 via-blue-100 to-cyan-100 border border-gray-200">
              {/* Decorative Map Content */}
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-20 h-20 mx-auto mb-6 rounded-full gradient-primary shadow-xl shadow-primary/30 flex items-center justify-center relative"
                  >
                    <MapPin className="w-10 h-10 text-white" />
                    <div className="absolute -z-10 w-full h-full rounded-full gradient-primary animate-ping opacity-30" />
                  </motion.div>
                  <h3 className="font-heading font-semibold text-dark text-lg">LuxeDental Clinic</h3>
                  <p className="text-dark/50 text-sm mt-1">123 Luxury Dental Boulevard</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-white rounded-xl text-sm font-medium text-primary hover:bg-primary/5 transition-colors shadow-sm"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>

              {/* Grid overlay */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `linear-gradient(to right, #0EA5E9 1px, transparent 1px), linear-gradient(to bottom, #0EA5E9 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
              }} />
            </div>

            {/* Quick Contact Cards */}
            <div className="grid grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="font-heading font-semibold text-dark text-sm mb-1">{info.title}</h4>
                  {info.lines.map((line, i) => (
                    <p key={i} className={`text-xs ${i === 0 ? 'text-dark/70' : 'text-dark/50'}`}>{line}</p>
                  ))}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="p-8 md:p-10 rounded-3xl glass-card space-y-6">
              <div className="space-y-2">
                <h3 className="font-heading font-semibold text-xl text-dark">Send us a Message</h3>
                <p className="text-sm text-dark/50">Fill out the form and we&apos;ll get back to you within 24 hours.</p>
              </div>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-sm"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-sm"
                  />
                </div>

                <input
                  type="tel"
                  placeholder="Phone Number (Optional)"
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-sm"
                />

                <select className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all appearance-none text-sm text-dark/50 cursor-pointer">
                  <option value="">Select Subject</option>
                  <option>General Inquiry</option>
                  <option>Appointment Question</option>
                  <option>Insurance & Billing</option>
                  <option>Feedback</option>
                  <option>Other</option>
                </select>

                <textarea
                  rows={4}
                  placeholder="Your message..."
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all resize-none text-sm"
                />

                <button
                  type="submit"
                  className="w-full py-4 gradient-primary text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl transition-all magnetic-btn flex items-center justify-center gap-2"
                >
                  Send Message
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-between p-6 rounded-2xl bg-dark text-white">
              <span className="text-sm text-white/60">Follow us on social media</span>
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    whileHover={{ scale: 1.15, y: -2 }}
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <social.icon className="w-4 h-4 text-white" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
