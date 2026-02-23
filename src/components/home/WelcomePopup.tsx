import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Baby, ScanLine } from 'lucide-react';
import { Link } from 'react-router-dom';
import { images } from '@/assets/index';

/**
 * WelcomePopup Component
 * Displays a welcome modal on initial page load
 * Features:
 * - Auto-dismisses after 3 seconds
 * - Shows main service categories with images
 * - Progress bar indicating time until auto-close
 * - Smooth animations with spring transitions
 * - Clickable service cards that link to service pages
 */

// Main service categories displayed in welcome popup
// Categories based on folder structure: Event, Baby Shoot, Outdoor
const categories = [
  {
    title: 'Event Photography',
    description: 'Weddings, celebrations, school events, and more',
    icon: Camera,
    image: images.eventHero[0],
    link: '/wedding-photography',
  },
  {
    title: 'Baby Shoot Sessions',
    description: 'Newborns, birthdays, and precious moments',
    icon: Baby,
    image: images.babyShoot[0],
    link: '/baby-portraits',
  },
  {
    title: 'Outdoor Photography',
    description: 'Portraits, landscapes, and natural settings',
    icon: ScanLine,
    image: images.outdoor[0],
    link: '/scanning',
  },
];

export const WelcomePopup = () => {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-charcoal/80 backdrop-blur-md"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -20 }}
            transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }}
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Progress bar */}
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 3, ease: 'linear' }}
              className="absolute -top-2 left-0 right-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold origin-left rounded-full"
            />
            
            <div className="text-center mb-8">
              <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-2"
              >
                Welcome to PixelForge
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-gold font-semibold mb-2"
              >
                Our Specializations
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-primary-foreground/70"
              >
                Discover our expertise in professional photography services
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {categories.map((category, index) => {
                const IconComponent = category.icon;
                return (
                  <motion.div
                    key={category.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                  >
                    <Link
                      to={category.link}
                      className="group block"
                      onClick={() => setIsOpen(false)}
                    >
                      <div className="relative overflow-hidden rounded-2xl bg-card/10 backdrop-blur-sm border border-primary-foreground/20 hover:border-gold/50 transition-all duration-500 hover:shadow-2xl hover:shadow-gold/20">
                        <div className="aspect-[3/4] overflow-hidden">
                          <img
                            src={category.image}
                            alt={category.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-5 text-center">
                          <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gold/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-gold group-hover:scale-110 transition-all duration-300">
                            <IconComponent className="w-6 h-6 text-gold group-hover:text-charcoal" />
                          </div>
                          <h3 className="font-display text-lg font-semibold text-primary-foreground mb-1">
                            {category.title}
                          </h3>
                          <p className="text-sm text-primary-foreground/70">
                            {category.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-center text-primary-foreground/50 text-sm mt-6"
            >
              Click anywhere to continue browsing
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
