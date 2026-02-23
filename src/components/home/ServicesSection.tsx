import { motion } from 'framer-motion';
import { Camera, Baby, ScanLine, Heart, Sparkles, FileImage, Image, Film, Archive } from 'lucide-react';
import { images } from '@/assets/index';

/**
 * ServicesSection Component
 * Displays all service offerings in a detailed grid layout
 * Features:
 * - 9 different service types across 3 categories
 * - Each service has icon, title, and associated image
 * - Responsive grid that adapts from 2 columns to 6 columns
 * - Hover effects with icon scaling
 * - Staggered animations for smooth entrance
 */

const services = [
  { title: 'Candid Photography', image: images.candid[0], icon: Camera },
  { title: 'Candid Videography', image: images.candid[1], icon: Film },
  { title: 'Maternity Photoshoot', image: images.babyShoot[0], icon: Heart },
  { title: 'Baby Photoshoot', image: images.babyShoot[1], icon: Baby },
  { title: 'Naming Ceremony', image: images.allEvents[0], icon: Sparkles },
  { title: 'Product Photoshoot', image: images.outdoor[2], icon: Camera },
  { title: 'Profile Photography', image: images.outdoor[0], icon: Image },
  { title: 'Puberty Ceremony', image: images.allEvents[1], icon: Sparkles },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4 },
  },
};

export const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-medium mb-3 tracking-wider uppercase">
            The work of photography is to simplify reality
          </p>
          <h2 className="section-title">Our Services</h2>
          <div className="decorative-line mt-4" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className="group cursor-pointer"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl bg-muted card-hover">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-end p-4 text-center">
                    <div className="w-10 h-10 rounded-full bg-gold/20 backdrop-blur-sm flex items-center justify-center mb-2 group-hover:bg-gold group-hover:scale-110 transition-all duration-300">
                      <IconComponent size={18} className="text-primary-foreground group-hover:text-charcoal" />
                    </div>
                    <h3 className="font-medium text-primary-foreground text-sm leading-tight">
                      {service.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
