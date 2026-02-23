import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from "react-router-dom";
import { images } from '@/assets/index';

/**
 * HeroSection Component
 * Displays an auto-rotating carousel of service images with slide navigation
 * Features:
 * - Auto-rotate slides every 8 seconds
 * - Previous/Next buttons for manual navigation
 * - Dot indicators for slide selection
 * - Smooth transitions with framer-motion
 */

const slides = [
  {
    image: images.eventHero[0],
    title: 'From Darkroom Precision to Digital Perfection',
    subtitle: '45+ Years of Photography Excellence in Madurai',
    description: 'Crafting Visual Legacies Since 1977 — From analog mastery to cutting-edge digital imaging. Discover the evolution of our craft.',
  },
  {
    image: images.babyShoot[0],
    title: 'Baby Photography',
    subtitle: 'Precious moments, forever treasured',
    description: 'Carefully curated baby portraits crafted with patience, safety, and artistic warmth. Every frame tells a story of innocence and joy.',
  },
  {
    image: images.outdoor[0],
    title: 'Outdoor & Corporate Photography',
    subtitle: 'Natural beauty captured professionally',
    description: 'Professional natural-light photography for corporate profiles, product catalogs, and lifestyle imagery. 15+ years of specialized expertise.',
  },
];

export const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

const navigate = useNavigate();
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000); // 8 seconds for a more professional pace
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[85vh] min-h-[600px] overflow-hidden bg-charcoal">
      {/* Background layer - always visible to prevent white flash */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <motion.div
            key={index}
            initial={false}
            animate={{ 
              opacity: index === currentSlide ? 1 : 0,
              scale: index === currentSlide ? 1 : 1.1
            }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0"
            style={{ zIndex: index === currentSlide ? 1 : 0 }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
        <div className="hero-overlay absolute inset-0 z-10" />
      </div>

      {/* Content - z-20 to appear above overlay */}
      <div className="relative z-20 h-full flex items-center">
        <div className="container">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-2xl text-primary-foreground"
            >

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
                {slides[currentSlide].title}
              </h1>
              <p className="text-xl md:text-2xl font-display italic mb-4 text-primary-foreground/90">
                {slides[currentSlide].subtitle}
              </p>
              <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed">
                {slides[currentSlide].description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => window.open('https://wa.me/919843766789?text=Hi, I would like to book a consultation', '_blank')}
                  size="lg"
                  className="bg-gold text-charcoal hover:bg-gold/90 font-semibold px-8 btn-elegant"
                >
                  Book a Consultation
                </Button>
                <Button
                  onClick={() => navigate("/gallery")}
                  size="lg"
                  variant="outline"
                  className="border-gold text-gold hover:bg-gold hover:text-charcoal"
                >
                  View Our Portfolio
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation arrows - z-20 to appear above overlay */}
      <button
        onClick={prevSlide}
        className="absolute z-20 left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center text-primary-foreground hover:bg-gold hover:text-charcoal transition-all duration-300"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute z-20 right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center text-primary-foreground hover:bg-gold hover:text-charcoal transition-all duration-300"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide indicators - z-20 to appear above overlay */}
      <div className="absolute z-20 bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-gold w-8'
                : 'bg-primary-foreground/40 hover:bg-primary-foreground/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
