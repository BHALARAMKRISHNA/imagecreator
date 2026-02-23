import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { images } from '@/assets/index';

/**
 * HappeningsSection Component
 * Displays Instagram feed preview with post engagement metrics
 * Features:
 * - Instagram profile card with follower/post counts
 * - Grid of Instagram post images
 * - Hover overlay showing engagement (likes)
 * - Link to Instagram profile
 */

// Sample Instagram posts with images and engagement metrics - 12 posts
// Using folder-based categories: Event, Baby Shoot, Outdoor, Candid
const instagramPosts = [
  { image: images.eventHero[0], category: 'Event', likes: 234 },
  { image: images.babyShoot[0], category: 'Baby Shoot', likes: 189 },
  { image: images.babyBday[0], category: 'Baby Shoot', likes: 312 },
  { image: images.candid[0], category: 'Candid', likes: 156 },
  { image: images.outdoor[0], category: 'Outdoor', likes: 278 },
  { image: images.schoolEvent[0], category: 'Event', likes: 201 },
  { image: images.danceEvent[0], category: 'Event', likes: 345 },
  { image: images.babyShoot[1], category: 'Baby Shoot', likes: 267 },
  { image: images.allEvents[0], category: 'Event', likes: 298 },
  { image: images.outdoor[1], category: 'Outdoor', likes: 213 },
  { image: images.babyBday[1], category: 'Baby Shoot', likes: 289 },
  { image: images.schoolEvent[1], category: 'Event', likes: 224 },
];

export const HappeningsSection = () => {
  return (
    <section id="happenings" className="py-20 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold font-medium mb-3 tracking-wider uppercase">
            Our lens capture your moments in all their flavor and fancies
          </p>
          <h2 className="section-title">Happenings</h2>
          <div className="decorative-line mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Instagram embed placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="bg-card rounded-2xl shadow-lg p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 p-0.5">
                <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                  <Instagram size={40} className="text-primary" />
                </div>
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">@imagecreator.in</h3>
              <div className="flex justify-center gap-8 mb-6 text-sm">
                <div>
                  <p className="font-semibold text-foreground">218</p>
                  <p className="text-muted-foreground">Posts</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">166</p>
                  <p className="text-muted-foreground">Followers</p>
                </div>
              </div>
              <a
                href="https://www.instagram.com/imagecreator.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-primary-foreground font-medium hover:opacity-90 transition-opacity"
              >
                <Instagram size={18} />
                Follow Us
              </a>
            </div>
          </motion.div>

          {/* Instagram grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="grid grid-cols-3 gap-3">
              {instagramPosts.map((post, index) => (
                <a
                  key={index}
                  href="https://www.instagram.com/imagecreator.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-square overflow-hidden rounded-xl"
                >
                  <img
                    src={post.image}
                    alt={`Instagram post ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-primary-foreground text-center">
                      <Instagram size={24} className="mx-auto mb-2" />
                      <p className="text-sm font-medium">{post.likes} likes</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
