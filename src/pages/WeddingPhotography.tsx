import { motion } from 'framer-motion';
import { Check, Heart, Sparkles, Gift, Camera } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { images } from '@/assets/index';

const packages = [
  {
    name: 'Silver',
    price: '₹75,000',
    features: [
      '8 Hours Coverage',
      '2 Photographers',
      '300+ Edited Photos',
      'Online Gallery',
      'Pre-Wedding Consultation',
    ],
    popular: false,
  },
  {
    name: 'Gold',
    price: '₹1,25,000',
    features: [
      '12 Hours Coverage',
      '3 Photographers',
      '500+ Edited Photos',
      'Engagement Shoot',
      'Premium Album (40 pages)',
      'Drone Photography',
      'Same Day Edit Video',
    ],
    popular: true,
  },
  {
    name: 'Platinum',
    price: '₹2,00,000',
    features: [
      'Full Day Coverage',
      '4 Photographers + Videographer',
      '800+ Edited Photos',
      'Pre-Wedding Shoot',
      'Luxury Album (60 pages)',
      'Drone + Cinematic Video',
      '4K Wedding Film',
      'Parent Albums (2)',
    ],
    popular: false,
  },
];

const whyChooseUs = [
  {
    icon: Heart,
    title: 'Candid Moments',
    description: 'We specialize in capturing natural, emotional moments that tell your unique love story with authenticity and creativity.',
  },
  {
    icon: Sparkles,
    title: 'Creative Editing',
    description: 'Artistic post-processing with timeless appeal that enhances the beauty of every moment in your wedding story.',
  },
  {
    icon: Gift,
    title: 'Detailed Planning',
    description: 'Pre-wedding consultations to understand your vision and plan the perfect shot list for your special day.',
  },
  {
    icon: Camera,
    title: 'Professional Equipment',
    description: 'Latest cameras and lighting setup for stunning results in any lighting condition throughout your celebration.',
  },
];

const WeddingPhotography = () => {
  return (
    <Layout>
      {/* Hero section */}
      <section className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <img
          src={images.eventHero[0]}
          alt="Wedding Photography"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-primary-foreground px-4"
          >
            <p className="text-gold font-medium mb-4 tracking-wider uppercase">
              Capture Your Love Story
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Wedding Photography
            </h1>
            <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
              Every moment, every emotion, beautifully preserved forever. Let us tell your unique love story through our lens.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 bg-cream">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-semibold mb-6">
                Your Wedding Day, Beautifully Told
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Your wedding day is one of the most important moments of your life. We understand the pressure to capture every laugh, 
                every tear, and every magical second. Our experienced team of photographers combines technical expertise with an artistic 
                eye to deliver stunning images that tell the complete story of your celebration.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                From the intimate moments of preparation to the joyful celebration with loved ones, we're there to capture it all. Our 
                comprehensive packages include pre-wedding shoots, professional editing, beautiful albums, and more to ensure your memories 
                last a lifetime.
              </p>
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => window.open('https://formbuilder.ccavenue.com/live/ccavenue/image-creator', '_blank')}
              >
                Book Your Wedding
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src={images.eventHero[1]}
                alt="Wedding Photography"
                className="w-full rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-gold font-medium mb-3 tracking-wider uppercase">
              Why Choose Us
            </p>
            <h2 className="section-title">Our Wedding Photography Expertise</h2>
            <div className="decorative-line mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center p-6 rounded-2xl bg-card shadow-lg card-hover"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/20 flex items-center justify-center">
                    <IconComponent size={28} className="text-gold" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-gold font-medium mb-3 tracking-wider uppercase">
              Investment in Memories
            </p>
            <h2 className="text-4xl md:text-5xl font-display font-semibold mb-4">
              Our Packages
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Quality photography that captures the essence of your special day
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative rounded-2xl p-8 ${
                  pkg.popular
                    ? 'bg-gold text-charcoal scale-105 shadow-2xl'
                    : 'bg-primary-foreground/10 backdrop-blur-sm'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="font-display text-2xl font-semibold mb-2">{pkg.name}</h3>
                <p className="text-4xl font-display font-bold mb-6">{pkg.price}</p>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check size={18} className={pkg.popular ? 'text-primary' : 'text-gold'} />
                      <span className={pkg.popular ? 'text-charcoal/80' : 'text-primary-foreground/80'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${
                    pkg.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-gold text-charcoal hover:bg-gold/90'
                  }`}
                  onClick={() => window.open('https://formbuilder.ccavenue.com/live/ccavenue/image-creator', '_blank')}
                >
                  Book Now
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-cream">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-semibold mb-6">
              Ready to Capture Your Big Day?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Contact us today to discuss your wedding photography needs. Our team is here to answer all your questions 
              and help you plan the perfect photography experience for your wedding.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => window.open('https://formbuilder.ccavenue.com/live/ccavenue/image-creator', '_blank')}
              >
                Book a Consultation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                onClick={() => window.location.href = 'tel:+919843766789'}
              >
                Call Us: +91 98437 66789 / 76048 74986
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default WeddingPhotography;
