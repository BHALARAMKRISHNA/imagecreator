import { motion } from 'framer-motion';
import { Check, Camera, Clock, Palette, Star } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { images } from '@/assets/index';

const packages = [
  {
    name: 'Package 1',
    price: '₹5,000',
    features: [
      'Pictures: 40 nos',
      'Session: 90 minutes',
      'Themes: 1 to 3',
      'High-resolution images',
      'Online gallery access',
    ],
    popular: false,
  },
  {
    name: 'Package 2',
    price: '₹8,000',
    features: [
      'Pictures: 50 nos',
      'Session: 90 minutes',
      'Themes: 1 to 5',
      'Beach photography included',
      'High-resolution images',
      'Online gallery access',
    ],
    popular: true,
  },
  {
    name: 'Package 3',
    price: '₹15,000',
    features: [
      'Pictures: Unlimited',
      'Session: 120 minutes',
      'Themes: 1 to 7',
      'All locations included',
      'High-resolution images',
      'Online gallery access',
      'Premium editing',
    ],
    popular: false,
  },
];

const whyChooseUs = [
  {
    icon: Camera,
    title: 'High Quality Photos',
    description: 'Indulge in the artistry of capturing your little one\'s most precious moments with our high-quality baby photoshoots.',
  },
  {
    icon: Palette,
    title: 'Unique & Creative Themes',
    description: 'Transform ordinary moments into extraordinary memories with our unique and creative themes tailored for your baby\'s photoshoot.',
  },
  {
    icon: Star,
    title: 'Experienced Photographers',
    description: 'Capturing the innocence and joy of your little ones requires a skilled touch - our photographers excel at creating timeless moments.',
  },
  {
    icon: Clock,
    title: 'Professional Editing',
    description: 'Our expert editing team ensures every photo is perfected with professional color grading and retouching.',
  },
];

const BabyPhotoshoot = () => {
  return (
    <Layout>
      {/* Hero section */}
      <section className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <img
          src={images.babyShoot[0]}
          alt="Baby Photoshoot"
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
              Capturing Precious Moments
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Baby Photoshoot
            </h1>
            <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
              One click at a time, we capture the magic of your baby's early days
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
                A Picture-Perfect Start to Your Baby's Journey
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Capturing the essence of your little one's early days! Our professional baby photoshoot 
                sessions include a mix of outdoor and studio settings, expertly edited high-resolution 
                images, and a personalized online gallery for easy sharing and downloading.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                The cake-smashing moment captures the pure delight on chubby faces, surrounded by 
                colorful decorations. Giggles and crumbs become the stars of the show, frozen in time 
                as the camera clicks away. These snapshots immortalize the joy of early celebrations, 
                marking the beginning of a lifetime of cherished memories.
              </p>
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => window.open('https://formbuilder.ccavenue.com/live/ccavenue/image-creator', '_blank')}
              >
                Book Your Session
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src={images.babyShoot[1]}
                alt="Baby Photography"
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
            <h2 className="section-title">A Picture-Perfect Start</h2>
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
              Affordable Joy in Every Shot
            </p>
            <h2 className="text-4xl md:text-5xl font-display font-semibold mb-4">
              Our Packages
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Priceless memories, budget-friendly prices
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
              Book Your Big Day With Us
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Contact us today to schedule a session filled with joy and creativity. Our friendly team 
              is here to answer all your inquiries, discuss package options, and help you plan a 
              memorable experience.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => window.open('https://formbuilder.ccavenue.com/live/ccavenue/image-creator', '_blank')}
              >
                Book an Appointment Today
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

export default BabyPhotoshoot;
