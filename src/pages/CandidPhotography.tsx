import { motion } from 'framer-motion';
import { Check, Sparkles, Heart, Camera, Zap } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { images } from '@/assets/index';

const packages = [
  {
    name: 'Basic Coverage',
    price: '₹8,000',
    features: [
      '2 Hours Coverage',
      '1 Photographer',
      '150+ Edited Photos',
      'Online Gallery Access',
      'Standard Editing',
    ],
    popular: false,
  },
  {
    name: 'Professional Package',
    price: '₹15,000',
    features: [
      '4 Hours Coverage',
      '2 Photographers',
      '300+ Edited Photos',
      'Premium Album (20 pages)',
      'Professional Retouching',
      'Multiple Location Shoot',
      'Soft Copy Collection',
    ],
    popular: true,
  },
  {
    name: 'Premium All-Day',
    price: '₹28,000',
    features: [
      'Full Day Coverage (8 hours)',
      '2 Photographers',
      '500+ Edited Photos',
      'Luxury Album (40 pages)',
      'Advanced Editing & Color Grading',
      'Multiple Locations',
      '4K Video Highlights',
    ],
    popular: false,
  },
];

const whyChooseUs = [
  {
    icon: Sparkles,
    title: 'Candid Moments',
    description: 'We specialize in capturing natural, unscripted moments that tell the real story of your special occasions.',
  },
  {
    icon: Heart,
    title: 'Emotional Authenticity',
    description: 'Raw emotions and genuine expressions that reveal the true essence of the moment and people.',
  },
  {
    icon: Camera,
    title: 'Professional Equipment',
    description: 'Latest cameras and lenses that capture stunning details in any lighting condition.',
  },
  {
    icon: Zap,
    title: 'Quick Turnaround',
    description: 'Fast editing and delivery without compromising on quality and attention to detail.',
  },
];

const CandidPhotography = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <img
          src={images.candid[0]}
          alt="Candid Photography"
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
              Capturing Real Moments
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Candid Photography
            </h1>
            <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
              Unscripted, genuine, and beautifully authentic moments captured with a professional touch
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
                Real Moments, Real Emotions
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                The best moments are the ones that happen naturally, when people forget about the camera and just live their lives. 
                Our candid photography approach focuses on capturing these genuine, unscripted moments that tell the true story of your 
                occasions – whether it's a celebration, gathering, or special event.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                We blend into the background, staying alert for those magical moments when true emotions shine through. From stolen glances 
                to genuine laughter, our photographers are trained to capture the authentic essence of every moment, delivering photographs 
                that feel alive and timeless.
              </p>
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => window.open('https://formbuilder.ccavenue.com/live/ccavenue/image-creator', '_blank')}
              >
                Book Your Candid Session
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src={images.candid[1]}
                alt="Candid Photography"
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
            <h2 className="section-title">Our Candid Photography Expertise</h2>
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
              Investment in Authenticity
            </p>
            <h2 className="text-4xl md:text-5xl font-display font-semibold mb-4">
              Our Packages
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Capture authentic moments at every budget level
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
              Ready to Capture Real Moments?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Let us document your special occasions with authenticity and creativity. Contact us today to discuss your 
              candid photography needs and find the perfect package for your event.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => window.open('https://formbuilder.ccavenue.com/live/ccavenue/image-creator', '_blank')}
              >
                Book a Session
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

export default CandidPhotography;
