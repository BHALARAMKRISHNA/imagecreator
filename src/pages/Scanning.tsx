import { motion } from 'framer-motion';
import { Check, ScanLine, FileImage, Film, Shield, Zap, Clock } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { images } from '@/assets/index';

const packages = [
  {
    name: 'Basic Scanning',
    price: '₹99',
    features: [
      'Document Scanning (per page)',
      'Up to 600 DPI',
      'Digital Format Delivery',
      'Standard Processing',
      'Quick Turnaround (24-48 hrs)',
    ],
    popular: false,
  },
  {
    name: 'Premium Restoration',
    price: '₹499',
    features: [
      'Photo Restoration (per photo)',
      'Color Correction',
      'Damage Repair',
      'Digital Enhancement',
      'Before & After Comparison',
      'High-Resolution Output',
    ],
    popular: true,
  },
  {
    name: 'Complete Archiving',
    price: '₹5,999',
    features: [
      'Bulk Digitization Service',
      'Up to 500 Photos/Documents',
      'Professional Organization',
      'Backup Copies Included',
      'Organized Delivery',
      'Consultation Included',
    ],
    popular: false,
  },
];

const whyChooseUs = [
  {
    icon: Zap,
    title: 'Fast Turnaround',
    description: 'Most orders completed within 24-48 hours without compromising on quality.',
  },
  {
    icon: Shield,
    title: 'Safe Handling',
    description: 'Your original materials treated with utmost care and professional handling.',
  },
  {
    icon: Clock,
    title: '47+ Years Experience',
    description: 'Trusted expertise since 1977 in preserving and digitizing precious memories.',
  },
  {
    icon: FileImage,
    title: 'Professional Quality',
    description: 'State-of-the-art scanning equipment ensures superior quality output.',
  },
];

export default function Scanning() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <img
          src={images.outdoor[4]}
          alt="Scanning Services"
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
              Preserve Your Memories
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Scanning Services
            </h1>
            <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
              Professional digitization for documents, photos, films, and negatives. Preserve your precious memories in high-quality digital format.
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
                Digitize and Preserve Your Memories Forever
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Over the years, valuable photographs, important documents, and precious films can deteriorate. Our professional 
                scanning services ensure that your memories are preserved in high-quality digital format for generations to come. 
                Whether it's old family photos, important documents, or vintage film rolls, we handle each piece with care and expertise.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                We offer comprehensive digitization services including photo restoration, document scanning, film and negative 
                conversion, and bulk archiving. Our state-of-the-art equipment and experienced team ensure superior quality output 
                with professional color correction and damage repair.
              </p>
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => window.open('https://formbuilder.ccavenue.com/live/ccavenue/image-creator', '_blank')}
              >
                Start Your Scanning Project
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src={images.outdoor[5]}
                alt="Scanning Services"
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
            <h2 className="section-title">Our Scanning Expertise</h2>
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
              Affordable Preservation
            </p>
            <h2 className="text-4xl md:text-5xl font-display font-semibold mb-4">
              Our Packages
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Preserve your memories with professional quality at competitive prices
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
                  Get Started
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
              Ready to Digitize Your Memories?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Visit our studio or contact us to learn more about our professional scanning services. 
              We handle your precious originals with utmost care and expertise.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => window.open('https://formbuilder.ccavenue.com/live/ccavenue/image-creator', '_blank')}
              >
                Book Your Scanning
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
