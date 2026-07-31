'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ZoomIn, X, ChevronLeft, ChevronRight,
  Sparkles, Smile
} from 'lucide-react';

interface GalleryItem {
  id: number;
  category: string;
  title: string;
}

const galleryItems: GalleryItem[] = [
  { id: 1, category: 'Smile Makeover', title: 'Complete Transformation' },
  { id: 2, category: 'Teeth Whitening', title: 'Brighter Smile' },
  { id: 3, category: 'Dental Implants', title: 'Natural Look' },
  { id: 4, category: 'Veneers', title: 'Hollywood Smile' },
  { id: 5, category: 'Orthodontics', title: 'Perfect Alignment' },
  { id: 6, category: 'Composite Bonding', title: 'Instant Results' },
];

const categories = ['All', 'Smile Makeover', 'Teeth Whitening', 'Veneers', 'Implants'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category.includes(activeCategory));

  return (
    <section id="gallery" className="relative py-24 lg:py-32 overflow-hidden bg-dark text-white">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-primary-light text-sm font-medium mb-6 border border-white/10">
            <Sparkles className="w-4 h-4" /> Our Results
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading leading-tight">
            Before & After{' '}
            <span className="gradient-text">Gallery</span>
          </h2>
          <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto">
            See the stunning transformations our patients have achieved with our expert care.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'gradient-primary text-white shadow-lg shadow-primary/25'
                  : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white border border-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedImage(item.id)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
              >
                {/* Placeholder Image */}
                <div className={`absolute inset-0 bg-gradient-to-br ${
                  item.id % 3 === 0 ? 'from-slate-700 to-slate-800' :
                  item.id % 3 === 1 ? 'from-blue-900 to-cyan-900' :
                  'from-purple-900 to-pink-900'
                }`}>
                  {/* Mock before/after visualization */}
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <div className="flex items-center gap-8 w-full">
                      <div className="flex-1 h-full rounded-xl bg-black/30 backdrop-blur-sm flex flex-col items-center justify-center border-l-4 border-red-400/50">
                        <span className="text-xs text-white/50 uppercase tracking-wider mb-2">Before</span>
                        <Smile className="w-16 h-16 text-white/20 rotate-180" />
                      </div>
                      <div className="text-2xl font-heading font-bold text-accent">→</div>
                      <div className="flex-1 h-full rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-sm flex flex-col items-center justify-center border-r-4 border-green-400/50">
                        <span className="text-xs text-white/50 uppercase tracking-wider mb-2">After</span>
                        <Smile className="w-16 h-16 text-accent/60" />
                      </div>
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: hoveredId === item.id ? 1 : 0,
                    }}
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-6"
                  >
                    <div>
                      <span className="inline-block px-3 py-1 text-xs font-medium text-primary-light bg-primary/20 rounded-full mb-2">
                        {item.category}
                      </span>
                      <h3 className="font-heading font-semibold text-white">{item.title}</h3>
                    </div>
                    
                    <ZoomIn className="absolute top-4 right-4 w-6 h-6 text-white/70" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center z-10"
            >
              <X className="w-6 h-6 text-white" />
            </motion.button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full aspect-video rounded-3xl overflow-hidden glass-dark"
            >
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                <div className="text-center">
                  <Sparkles className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                  <p className="text-white/60 text-lg">{galleryItems.find(i => i.id === selectedImage)?.title}</p>
                  <p className="text-white/40 text-sm mt-2">
                    {galleryItems.find(i => i.id === selectedImage)?.category}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
