import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { images } from '@/assets/index';

/**
 * Header Component
 * Main navigation bar with logo, responsive menu, and contact info
 * Features:
 * - Sticky header that changes appearance on scroll
 * - Desktop and mobile responsive navigation
 * - Contact information in top bar
 * - Social media links
 * - Smooth scroll to section anchors
 */

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact Us', path: '/#contact' },
];

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleNavClick = (path: string) => {
    if (path.includes('#')) {
      const [pagePath, hash] = path.split('#');
      if (location.pathname === pagePath || pagePath === '/') {
        const element = document.getElementById(hash);
        element?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-2 hidden md:block">
        <div className="container flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+919843766789" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Phone size={14} />
              +91 98437 66789 / 76048 74986
            </a>
            <a href="mailto:imagecreator2015@gmail.com" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Mail size={14} />
              imagecreator2015@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.facebook.com/imagecreator.in/" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
              Facebook
            </a>
            <a href="https://www.instagram.com/imagecreator.in/" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
              Instagram
            </a>
            <a href="https://wa.me/+919843766789" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-background shadow-lg'
            : 'bg-background border-b border-border'
        }`}
      >
        <div className="container flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3 font-display font-bold text-2xl text-primary">
            <motion.img
              src={images.logo}
              alt="Image Creator"
              className="h-14 md:h-16 w-auto rounded-lg shadow-lg border-2 border-gold"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            />
            <span className="hidden md:inline">Image Creator</span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => handleNavClick(item.path)}
                className={`px-4 py-2 rounded-md font-medium text-sm transition-all duration-300 relative group ${
                  location.pathname === item.path
                    ? 'text-primary'
                    : 'text-foreground/80 hover:text-primary'
                }`}
              >
                {item.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-3/4" />
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-muted transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-background border-t"
            >
              <div className="container py-4 flex flex-col gap-2">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => handleNavClick(item.path)}
                      className="block px-4 py-3 rounded-md hover:bg-muted transition-colors font-medium"
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                <div className="mt-4 pt-4 border-t flex flex-col gap-2 text-sm text-muted-foreground">
                  <a href="tel:+919843766789" className="flex items-center gap-2">
                    <Phone size={14} />
                    +91 98437 66789 / 76048 74986
                  </a>
                  <a href="mailto:imagecreator2015@gmail.com" className="flex items-center gap-2">
                    <Mail size={14} />
                    imagecreator2015@gmail.com
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
