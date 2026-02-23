import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { images } from '@/assets/index';

/**
 * Footer Component
 * Main footer section with contact info, quick links, and services
 * Features:
 * - Company branding and social media links
 * - Quick navigation links
 * - Complete service listings
 * - Contact information (phone, email, address)
 * - Copyright and tagline
 */

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Wedding Photography', path: '/wedding-photography' },
  { name: 'Baby Portraits', path: '/baby-portraits' },
  { name: 'Scanning', path: '/scanning' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact Us', path: '/#contact' },
];

const services = [
  'Candid Photography',
  'Candid Videography',
  'Maternity Photoshoot',
  'Baby Photoshoot',
  'Naming Ceremony',
  'Product Photoshoot',
  'Profile Photography',
  'Puberty Ceremony',
];

export const Footer = () => {
  return (
    <footer className="bg-charcoal text-primary-foreground">
      {/* Main footer */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand - Logo and company description */}
          <div>
            <img src={images.logo} alt="Image Creator" className="h-16 w-auto rounded-lg mb-6" />
            <p className="text-primary-foreground/70 mb-6 leading-relaxed">
              Capturing precious moments since 1977. We specialize in candid photography, 
              maternity shoots, baby photoshoots, and all your memorable occasions.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/imagecreator.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all duration-300"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/imagecreator.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://wa.me/+919843766789"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all duration-300"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl font-semibold mb-6 text-gold">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-primary-foreground/70 hover:text-gold transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-xl font-semibold mb-6 text-gold">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-primary-foreground/70 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-xl font-semibold mb-6 text-gold">Contact Info</h4>
            <div className="space-y-4">
              <a
                href="tel:+919843766789"
                className="flex items-start gap-3 text-primary-foreground/70 hover:text-gold transition-colors"
              >
                <Phone size={20} className="mt-1 flex-shrink-0" />
                <span>+91 98437 66789 / 76048 74986</span>
              </a>
              <a
                href="mailto:imagecreator2015@gmail.com"
                className="flex items-start gap-3 text-primary-foreground/70 hover:text-gold transition-colors"
              >
                <Mail size={20} className="mt-1 flex-shrink-0" />
                <span>imagecreator2015@gmail.com</span>
              </a>
              <a
                href="https://goo.gl/maps/c9XxBjRa2EYK672y7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-primary-foreground/70 hover:text-gold transition-colors"
              >
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span>
                  No.23 Gomathi Puram,<br />
                  10th Main Road Extension,<br />
                  Gracia Street,<br />
                  Madurai – 625020
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Image Creator. All rights reserved.</p>
          <p>Capturing Moments Since 1977</p>
        </div>
      </div>
    </footer>
  );
};
