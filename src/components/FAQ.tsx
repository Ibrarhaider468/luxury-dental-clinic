'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'What should I expect during my first visit?',
    answer: 'Your first visit includes a comprehensive oral examination, digital X-rays, and a thorough discussion of your dental history and goals. We\'ll also provide a personalized treatment plan and answer any questions you may have about your oral health. The entire process typically takes 60-90 minutes.',
  },
  {
    question: 'Do you accept dental insurance?',
    answer: 'Yes! We accept most major dental insurance plans including Delta Dental, Cigna, Aetna, MetLife, and many more. Our team will help you maximize your benefits and file claims on your behalf. We also offer flexible payment plans for uninsured patients.',
  },
  {
    question: 'Is teeth whitening safe for my enamel?',
    answer: 'Absolutely! Our professional whitening treatments are completely safe when performed by trained professionals. We use FDA-approved products that have been clinically proven to be safe for tooth enamel. Unlike over-the-counter options, our in-office treatment is carefully monitored for optimal results without sensitivity.',
  },
  {
    question: 'How long do dental implants last?',
    answer: 'With proper care and maintenance, dental implants can last a lifetime. The implant post (titanium screw) is designed to fuse with your jawbone permanently. The crown on top may need replacement after 10-15 years due to normal wear. Regular checkups and good oral hygiene are key to longevity.',
  },
  {
    question: 'What if I have dental anxiety?',
    answer: 'We understand dental anxiety is very common, which is why we\'ve created a calming environment specifically designed to ease nervous patients. We offer various sedation options including nitrous oxide (laughing gas), oral sedation, and IV sedation. Our team is specially trained in gentle dentistry techniques.',
  },
  {
    question: 'How often should I visit the dentist?',
    answer: 'We recommend visiting every 6 months for routine cleanings and check-ups. However, some patients may benefit from more frequent visits depending on their oral health needs. Patients with gum disease, those who smoke, or those with certain medical conditions may need visits every 3-4 months.',
  },
  {
    question: 'Do you offer emergency dental services?',
    answer: 'Yes, we provide 24/7 emergency dental care for existing patients and accommodate same-day appointments for new patients whenever possible. Whether it\'s severe toothache, knocked-out tooth, or broken restoration, call our emergency line immediately at (555) 123-4567.',
  },
  {
    question: "What's the difference between veneers and crowns?",
    answer: 'Veneers are thin porcelain shells that cover only the front surface of your teeth, ideal for cosmetic improvements like discoloration or minor misalignment. Crowns cover the entire tooth and are recommended for damaged or weakened teeth that need structural support. During your consultation, we\'ll help determine the best option for you.',
  },
];

function FAQItem({ faq, isOpen, onClick }: { faq: typeof faqs[0]; isOpen: boolean; onClick: () => void }) {
  return (
    <motion.div
      className="rounded-2xl border bg-white overflow-hidden transition-all duration-300"
      style={{
        borderColor: isOpen ? 'rgba(14, 165, 233, 0.3)' : '#f1f5f9',
        boxShadow: isOpen ? '0 4px 20px rgba(14, 165, 233, 0.1)' : '0 1px 3px rgba(0,0,0,0.05)',
      }}
    >
      <button
        onClick={onClick}
        className="w-full px-6 py-5 flex items-center justify-between text-left"
        aria-expanded={isOpen}
      >
        <span className={`font-heading font-semibold pr-8 transition-colors ${isOpen ? 'text-primary' : 'text-dark'}`}>
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
        >
          <ChevronDown className={`w-4 h-4 transition-colors ${isOpen ? 'text-primary' : 'text-dark/40'}`} />
        </motion.div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 pt-0">
              <div className="pt-4 border-t border-gray-100">
                <p className="text-dark/60 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative py-24 lg:py-32 overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-t from-primary/5 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <HelpCircle className="w-4 h-4" /> FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-dark leading-tight">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="mt-6 text-lg text-dark/60 max-w-2xl mx-auto">
            Find answers to common questions about our services, procedures, 
            and what to expect during your visit.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <FAQItem
                faq={faq}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            </motion.div>
          ))}
        </div>

        {/* Still Have Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center p-8 rounded-3xl bg-gradient-to-r from-slate-50 via-blue-50/30 to-cyan-50/20 border border-gray-100"
        >
          <h3 className="font-heading font-semibold text-lg text-dark mb-2">
            Still have questions?
          </h3>
          <p className="text-dark/50 mb-6">
            Can&apos;t find what you&apos;re looking for? Reach out to our friendly team.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 gradient-primary text-white font-medium rounded-xl hover:shadow-lg transition-all magnetic-btn"
          >
            Contact Us
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
