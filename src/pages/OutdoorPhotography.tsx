import { motion } from 'framer-motion';
import { Check, Lightbulb, Leaf, Clock, Users } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { images } from '@/assets/index';

const packages = [
  {
    name: 'Starter',
    price: '₹15,000',
    features: [
      '2 Hours Coverage',
      '1 Photographer',
      '150+ Edited Photos',
      'Online Gallery',
      'Location Selection Consultation',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    price: '₹35,000',
    features: [
      '4 Hours Coverage',
      '2 Photographers',
      '300+ Edited Photos',
      'Multiple Locations',
      'Premium Album (20 pages)',
      'Professional Retouching',
      'Soft Copy Collection',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: '₹60,000',
    features: [
      'Full Day Coverage',
      '2 Photographers + Videographer',
      '500+ Edited Photos',
      'Unlimited Locations',
      'Luxury Album (40 pages)',
      '4K Video Highlights',
      'Drone Photography',
      'Professional Editing & Color Grading',
    ],
    popular: false,
  },
];

const whyChooseUs = [
  {
    icon: Lightbulb,
    title: 'Professional Lighting',
    description: 'Expert use of natural and studio lighting for perfect exposure and stunning results.',
  },
  {
    icon: Leaf,
    title: 'Natural Settings',
    description: 'Beautiful venues selected for optimal natural beauty and picturesque backgrounds.',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Golden hour and perfect timing captures that maximize natural light beauty.',
  },
  {
    icon: Users,
    title: 'Experienced Team',
    description: '47+ years of outdoor photography expertise capturing nature and people beautifully.',
  },
];

export default function OutdoorPhotography() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <img
          src={images.outdoor[0]}
          alt="Outdoor Photography"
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
              Nature's Beauty Captured
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Outdoor Photography
            </h1>
            <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
              Stunning portraits, landscapes, and natural light photography in beautiful outdoor settings. Professional photography that brings nature's beauty to life.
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
                Capturing Nature's Best Light
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Outdoor photography is an art form that combines technical expertise with creative vision. We specialize in capturing 
                stunning portraits and landscapes using natural light to create images that feel alive, vibrant, and timeless. Whether 
                it's golden hour portraits, scenic landscapes, or group photographs in beautiful locations, we bring out the best in every shot.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Our team carefully scouts locations to find the perfect natural backdrops. We work with natural light patterns, weather, 
                and seasons to create images that showcase both your beauty and nature's splendor. Every outdoor photoshoot is tailored 
                to your preferences and vision.
              </p>
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => window.open('https://formbuilder.ccavenue.com/live/ccavenue/image-creator', '_blank')}
              >
                Book Your Outdoor Session
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src={images.outdoor[1]}
                alt="Outdoor Photography"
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
            <h2 className="section-title">Our Outdoor Photography Expertise</h2>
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
              Investment
            </p>
            <h2 className="text-4xl md:text-5xl font-display font-semibold mb-4">
              Our Packages
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Capture nature's beauty at every budget level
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
              Ready to Capture Your Outdoor Moments?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Let's create stunning outdoor photography that showcases your beauty in natural light. Contact us for a personalized 
              consultation and location scouting to make your outdoor photoshoot unforgettable.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => window.open('https://formbuilder.ccavenue.com/live/ccavenue/image-creator', '_blank')}
              >
                Book Your Session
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
}
