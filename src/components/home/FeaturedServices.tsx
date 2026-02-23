import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Camera, Baby, Landmark, FileText } from 'lucide-react';
import { images } from '@/assets/index';

/**
 * FeaturedServices Component
 * Displays the main service offerings in a grid layout
 * Features:
 * - Three featured service cards (Wedding, Baby, Scanning)
 * - Each card has image, title, description, and link to service page
 * - Hover effects with image zoom and overlay
 * - Staggered animation for card entrance
 */

// Array of featured services with details using new image assets
// Featured categories based on folder structure: Event, Baby Shoot, Outdoor
const featuredServices = [
  {
    title: 'Event Photography',
    description: 'From weddings to celebrations, we capture every precious moment. School events, dance events, and professional gatherings with artistic excellence.',
    image: images.eventHero[1],
    link: '/wedding-photography',
    icon: Camera,
  },
  {
    title: 'Baby Shoot Sessions',
    description: 'Newborns to birthday celebrations. We specialize in capturing precious baby moments beautifully and professionally, creating memories to treasure forever.',
    image: images.babyShoot[1],
    link: '/baby-portraits',
    icon: Baby,
  },
  {
    title: 'Outdoor Photography',
    description: 'Professional outdoor shoots including portraits, landscapes, and natural settings. Stunning imagery for all your outdoor photography needs with expert composition.',
    image: images.outdoor[0],
    link: '/outdoor-photography',
    icon: Landmark,
  },
  {
    title: 'Scanning',
    description: 'Professional document scanning and digitization services. Preserve your precious memories and important documents with high-quality archival scanning.',
    image: images.scanning,
    link: '/scanning',
    icon: FileText,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export const FeaturedServices = () => {
  return (
    <section className="py-20 bg-cream">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-medium mb-3 tracking-wider uppercase">What We Offer</p>
          <h2 className="section-title">Our Specializations</h2>
          <div className="decorative-line mt-4" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {featuredServices.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group"
            >
              <Link
                to={service.link}
                className="block relative overflow-hidden rounded-2xl bg-card shadow-elegant card-hover border border-border/50 hover:border-gold/30"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute top-4 right-4">
                  <div className="w-12 h-12 rounded-full bg-gold/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-gold group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-5 h-5 text-gold group-hover:text-charcoal" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-2xl font-semibold text-primary-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-primary-foreground/80 text-sm leading-relaxed mb-4 line-clamp-3">
                    {service.description}
                  </p>
                  <div className="inline-flex items-center gap-2 text-gold font-medium text-sm group-hover:gap-3 transition-all duration-300">
                    Explore More
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
