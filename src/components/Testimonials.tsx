'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Amanda Thompson',
    role: 'Business Executive',
    avatar: 'AT',
    rating: 5,
    text: 'LuxeDental transformed my smile completely! The team is incredibly professional and made me feel at ease from day one. My confidence has skyrocketed. Best decision I ever made!',
    treatment: 'Full Smile Makeover',
    delay: 0,
  },
  {
    id: 2,
    name: 'Robert Martinez',
    role: 'Software Engineer',
    avatar: 'RM',
    rating: 5,
    text: 'I was terrified of dentists, but Dr. Chen changed my perception completely. The pain-free implant procedure was like magic. I can eat anything now without worry.',
    treatment: 'Dental Implants',
    delay: 1,
  },
  {
    id: 3,
    name: 'Jennifer Lee',
    role: 'Marketing Director',
    avatar: 'JL',
    rating: 5,
    text: 'The attention to detail at LuxeDental is unmatched. From the luxurious waiting area to the state-of-the-art equipment, every aspect of my experience was exceptional.',
    treatment: 'Teeth Whitening',
    delay: 2,
  },
  {
    id: 4,
    name: 'David Wilson',
    role: 'Fitness Trainer',
    avatar: 'DW',
    rating: 5,
    text: 'My kids actually look forward to their dental visits now! Dr. Park is amazing with children. The clinic environment is so welcoming that my family loves coming here.',
    treatment: "Children's Dentistry",
    delay: 3,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevSlide = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
  };

  return (
    <section id="testimonials" className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-white">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-50 text-yellow-700 text-sm font-medium mb-6 border border-yellow-200">
            <Star className="w-4 h-4 fill-yellow-400" /> Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-dark leading-tight">
            What Our Patients{' '}
            <span className="gradient-text">Say About Us</span>
          </h2>
          <p className="mt-6 text-lg text-dark/60 max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Hear from our thousands of happy patients 
            who have experienced the LuxeDental difference.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="overflow-hidden rounded-3xl glass-card p-8 md:p-12 min-h-[320px] flex items-center justify-center relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                  scale: { duration: 0.3 },
                }}
                className="absolute inset-8 md:12 flex flex-col items-center text-center"
              >
                {/* Quote Icon */}
                <Quote className="w-10 h-10 text-primary/20 mb-6" />

                {/* Review Text */}
                <p className="text-lg md:text-xl text-dark/80 leading-relaxed mb-8 max-w-2xl italic">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Patient Info */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold">{testimonials[current].avatar}</span>
                  </div>
                  <div className="text-left">
                    <h4 className="font-heading font-semibold text-dark">
                      {testimonials[current].name}
                    </h4>
                    <p className="text-sm text-dark/50">{testimonials[current].role}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 text-xs font-medium text-primary bg-primary/10 rounded-full">
                      {testimonials[current].treatment}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-card shadow-lg flex items-center justify-center hover:bg-white hover:shadow-xl transition-all -translate-x-1/2 sm:-translate-x-16 z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 text-dark" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-card shadow-lg flex items-center justify-center hover:bg-white hover:shadow-xl transition-all translate-x-1/2 sm:translate-x-16 z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 text-dark" />
          </button>

          {/* Dots */}
          <div className="flex justify-center mt-8 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > current ? 1 : -1);
                  setCurrent(index);
                }}
                className={`transition-all duration-300 rounded-full ${
                  index === current 
                    ? 'w-8 h-3 gradient-primary' 
                    : 'w-3 h-3 bg-gray-200 hover:bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
