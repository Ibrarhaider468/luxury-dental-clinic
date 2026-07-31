'use client';

import { motion } from 'framer-motion';
import { Check, Sparkles, Star, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    description: 'Essential dental care for routine needs',
    price: '79',
    period: 'visit',
    icon: Sparkles,
    color: 'from-gray-400 to-slate-500',
    features: [
      'Comprehensive Oral Exam',
      'Professional Cleaning',
      'Digital X-Rays (2)',
      'Oral Cancer Screening',
      'Basic Consultation',
      'Treatment Plan Discussion',
    ],
    popular: false,
  },
  {
    name: 'Premium',
    description: 'Complete care package for optimal health',
    price: '199',
    period: 'visit',
    icon: Star,
    color: 'from-primary to-accent',
    features: [
      'Everything in Basic',
      'Full Mouth X-Rays',
      'Teeth Whitening Session',
      'Fluoride Treatment',
      'Cosmetic Consultation',
      'Emergency Priority Access',
      'Follow-up Visit Included',
      'Digital Smile Preview',
    ],
    popular: true,
  },
  {
    name: 'Elite',
    description: 'Luxury experience with unlimited benefits',
    price: '399',
    period: 'month',
    icon: Zap,
    color: 'from-purple-500 to-pink-500',
    features: [
      'Everything in Premium',
      'Unlimited Cleanings/Year',
      'VIP Concierge Service',
      'Priority Scheduling',
      'Sedation Options Available',
      'Complimentary Amenities',
      'Family Discount 20%',
      'Annual Full Assessment',
      'Home Whitening Kit',
      '24/7 Doctor Hotline',
    ],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
      {/* Background */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-gradient-to-l from-primary/5 to-transparent rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium mb-6 border border-emerald-200">
            <Zap className="w-4 h-4" /> Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-dark leading-tight">
            Investment in Your{' '}
            <span className="gradient-text">Smile</span>
          </h2>
          <p className="mt-6 text-lg text-dark/60 max-w-2xl mx-auto">
            Choose the perfect plan for your dental needs. All plans include our 
            signature luxury experience.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className={`relative group rounded-3xl ${
                plan.popular 
                  ? 'bg-gradient-to-b from-primary to-primary-light shadow-2xl shadow-primary/25 scale-[1.05] lg:scale-110 z-10' 
                  : 'bg-white border border-gray-100 shadow-lg hover:shadow-xl'
              } overflow-hidden transition-all duration-500`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 py-2 text-center bg-white/20 backdrop-blur-sm">
                  <span className="text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-300 text-yellow-300" /> Most Popular
                  </span>
                </div>
              )}

              <div className={`p-8 ${plan.popular ? 'pt-14' : ''}`}>
                {/* Header */}
                <div className="mb-8">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4 shadow-lg`}
                  >
                    <plan.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  
                  <h3 className={`font-heading font-semibold text-2xl mb-2 ${plan.popular ? 'text-white' : 'text-dark'}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-sm ${plan.popular ? 'text-white/70' : 'text-dark/50'}`}>
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-8 pb-8 border-b border-current border-opacity-10">
                  <div className="flex items-baseline gap-1">
                    <span className={`text-5xl font-extrabold font-heading ${plan.popular ? 'text-white' : 'text-dark'}`}>
                      ${plan.price}
                    </span>
                    <span className={`text-base ${plan.popular ? 'text-white/70' : 'text-dark/40'}`}>
                      /{plan.period}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className={`flex items-start gap-3 ${plan.popular ? 'text-white/90' : 'text-dark/70'}`}>
                      <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.popular ? 'text-green-300' : 'text-accent'}`} />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.a
                  href="#booking"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className={`block w-full py-4 rounded-xl text-center font-semibold transition-all duration-300 magnetic-btn ${
                    plan.popular
                      ? 'bg-white text-primary hover:bg-gray-100 shadow-lg'
                      : plan.name === 'Elite'
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg'
                        : 'bg-dark text-white hover:bg-dark-light'
                  }`}
                >
                  Get Started
                </motion.a>
              </div>

              {/* Glow Effect on Hover */}
              {!plan.popular && (
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${plan.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`} />
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 text-dark/40"
        >
          All plans include a 30-day satisfaction guarantee. Insurance accepted.
        </motion.p>
      </div>
    </section>
  );
}
