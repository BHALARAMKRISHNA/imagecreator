import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { images } from '@/assets/index';

interface GalleryImage {
  src: string;
  alt: string;
}

const categoryData: Record<string, { name: string; description: string; photos: GalleryImage[] }> = {
  event: {
    name: 'Event Photography',
    description: 'Celebrate the special occasions with our stunning event photography collection. From weddings to celebrations, we capture every precious moment.',
    photos: images.allEvents.map((src) => ({ src, alt: 'Event' })),
  },
  baby: {
    name: 'Baby Photography',
    description: 'Beautiful moments of your little ones. From newborns to milestones, we create lasting memories of childhood.',
    photos: images.babyShoot.map((src) => ({ src, alt: 'Baby' })),
  },
  candid: {
    name: 'Candid Photography',
    description: 'Unscripted, genuine moments that tell your story. Our candid photography captures authentic emotions and natural beauty.',
    photos: images.candid.map((src) => ({ src, alt: 'Candid' })),
  },
  scanning: {
    name: 'Scanning Services',
    description: 'Professional digitization and preservation of your precious memories. High-quality scanning for photos, documents, and negatives.',
    photos: images.outdoor.map((src) => ({ src, alt: 'Scanning' })),
  },
  outdoor: {
    name: 'Outdoor Photography',
    description: 'Nature\'s beauty captured through our lens. Stunning outdoor shots in natural light and scenic locations.',
    photos: images.outdoor.map((src) => ({ src, alt: 'Outdoor' })),
  },
};

const preloadImage = (src: string) => {
  const img = new Image();
  img.src = src;
};

export default function CategoryGallery() {
  const { category } = useParams<{ category: string }>();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const [heroLoaded, setHeroLoaded] = useState(false);

  const categoryKey = category?.toLowerCase() || '';
  const data = categoryData[categoryKey];

  useEffect(() => {
    window.scrollTo(0, 0);
    setHeroLoaded(false);
    if (data?.photos[0]) {
      preloadImage(data.photos[0].src);
    }
  }, [category, data]);

  useEffect(() => {
    if (selectedIndex === null || !data) return;

    const indicesToPreload = [selectedIndex];
    if (selectedIndex > 0) indicesToPreload.push(selectedIndex - 1);
    if (selectedIndex < data.photos.length - 1) indicesToPreload.push(selectedIndex + 1);

    indicesToPreload.forEach((idx) => {
      const src = data.photos[idx]?.src;
      if (src && !loadedImages.has(src)) {
        preloadImage(src);
      }
    });
  }, [selectedIndex, data, loadedImages]);

  if (!data) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-cream">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Category not found</h1>
            <Link to="/gallery" className="text-gold hover:underline">
              Back to Gallery
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const handlePrevious = () => {
    setSelectedIndex((prev) => (prev === null || prev === 0 ? data.photos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === null || prev === data.photos.length - 1 ? 0 : prev + 1));
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-charcoal">
        <div className={`absolute inset-0 transition-opacity duration-500 ${heroLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <img
            src={data.photos[0]?.src}
            alt={data.name}
            onLoad={() => setHeroLoaded(true)}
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
            <Link to="/gallery" className="text-gold hover:underline mb-4 inline-block">
              ← Back to Gallery
            </Link>
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              {data.name}
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              {data.description}
            </p>
            <p className="text-gold mt-6 font-medium">
              {data.photos.length} photos in this collection
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-cream">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.photos.map((photo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
                onClick={() => setSelectedIndex(index)}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-charcoal/95 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl max-h-[90vh] w-full h-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedIndex(null)}
                className="absolute top-4 right-4 z-10 bg-gold/80 hover:bg-gold p-2 rounded-full transition-colors"
              >
                <X size={24} className="text-charcoal" />
              </button>

              {/* Main Image */}
              <img
                src={data.photos[selectedIndex]?.src}
                alt="Gallery"
                className="w-full h-full object-contain"
              />

              {/* Navigation */}
              {data.photos.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevious();
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-gold/80 hover:bg-gold p-3 rounded-full transition-colors"
                  >
                    <ChevronLeft size={28} className="text-charcoal" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-gold/80 hover:bg-gold p-3 rounded-full transition-colors"
                  >
                    <ChevronRight size={28} className="text-charcoal" />
                  </button>

                  {/* Image Counter */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-charcoal/80 text-gold px-4 py-2 rounded-full">
                    {selectedIndex + 1} / {data.photos.length}
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
