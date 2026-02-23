import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { images } from '@/assets/index';

/**
 * Gallery Page Component
 * Main gallery page with category containers
 * Clicking a container opens the dedicated category gallery
 */

const galleryCategories = [
  {
    name: 'Event',
    path: '/gallery/event',
    description: 'Celebrate the special occasions',
    count: 71,
    image: images.allEvents[0],
  },
  {
    name: 'Baby',
    path: '/gallery/baby',
    description: 'Beautiful moments of your little ones',
    count: 38,
    image: images.babyShoot[0],
  },
  {
    name: 'Candid',
    path: '/gallery/candid',
    description: 'Unscripted, genuine moments',
    count: 5,
    image: images.candid[0],
  },
  {
    name: 'Scanning',
    path: '/gallery/scanning',
    description: 'Digitized memories and documents',
    count: 16,
    image: images.outdoor[0],
  },
  {
    name: 'Outdoor',
    path: '/gallery/outdoor',
    description: 'Nature\'s beauty captured',
    count: 16,
    image: images.outdoor[0],
  },
];

export default function Gallery() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={images.babyShoot[0]}
            alt="Gallery Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/60 to-charcoal" />
        </div>
        <div className="relative z-10 container text-center text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold font-medium mb-4 tracking-wider uppercase">
              Our Portfolio
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              Gallery
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Explore our collection of beautiful moments captured over 47+ years of photography excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Categories */}
      <section className="py-20 bg-cream">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-gold font-medium mb-3 tracking-wider uppercase">
              Browse Our Collections
            </p>
            <h2 className="section-title">Gallery</h2>
            <div className="decorative-line mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {galleryCategories.map((category, index) => (
              <Link
                key={category.name}
                to={category.path}
                className="group"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer h-full"
                >
                  {/* Category Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent" />
                  </div>

                  {/* Category Info */}
                  <div className="bg-card p-6">
                    <h3 className="font-display text-2xl font-bold mb-2">
                      {category.name}
                    </h3>
                    <p className="text-muted-foreground mb-4 text-sm">
                      {category.description}
                    </p>
                    <span className="text-primary hover:text-gold transition-colors">
                      View →
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
