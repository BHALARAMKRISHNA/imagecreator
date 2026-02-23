import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { ContactSection } from '@/components/home/ContactSection';
import { images } from '@/assets/index';
import { CheckCircle, Camera, Palette, Shield, Award, Users } from 'lucide-react';

const About = () => {
  return (
    <Layout>
      {/* Hero section */}
      <section className="py-20 bg-cream">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-gold font-medium mb-3 tracking-wider uppercase">Our Brand Story</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
              45+ Years Shaping Visual Storytelling
            </h1>
            <div className="decorative-line mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                For more than <span className="font-semibold text-primary">45 years</span>, our studio has shaped the visual storytelling landscape of Madurai and across Tamil Nadu.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Our journey began in <span className="font-semibold text-primary">1977</span> with the establishment of <span className="font-semibold text-primary">Ministio</span> on Sivagangai Road, Madurai. Over the decades, Ministio became a trusted and respected name among families, institutions, and businesses.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                From this strong foundation, a specialized photography wing was created — dedicated exclusively to outdoor photography, corporate shoots, baby portraits, and advanced scanning technology. Today, we proudly step into our <span className="font-semibold text-primary">15th year</span> of this exclusive creative division.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 italic font-semibold">
                We are not just photographers.<br />We are visual storytellers backed by decades of technical mastery.
              </p>
              
              <div className="flex flex-wrap gap-8">
                <div className="text-center">
                  <p className="text-4xl font-display font-bold text-gold">45+</p>
                  <p className="text-muted-foreground">Years Experience</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-display font-bold text-gold">15+</p>
                  <p className="text-muted-foreground">Outdoor Expertise</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-display font-bold text-gold">20+</p>
                  <p className="text-muted-foreground">Institutional Partners</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <div className="relative">
                <img
                  src={images.founder}
                  alt="Our Legacy"
                  className="w-full rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-gold text-charcoal p-6 rounded-2xl shadow-xl">
                  <p className="font-display text-3xl font-bold">1977</p>
                  <p className="text-sm font-medium">Year Established</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="py-20 bg-background">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Our Journey Through Time</h2>
          </motion.div>

          <div className="space-y-12">
            {[
              {
                era: '1977 – The Beginning',
                title: 'Ministio Established',
                description: 'Ministio was established in Sivagangai Road, Madurai.',
                items: [],
              },
              {
                era: 'The Darkroom Era',
                title: 'Mastering Analog Craft',
                description: 'We mastered the technical and creative disciplines of analog photography.',
                items: [
                  'Manual enlarger printers',
                  'Black & white processing',
                  'Negative printing systems',
                  'Chemical-based developing techniques',
                ],
              },
              {
                era: 'The Digital Transition',
                title: 'Pioneering Digital Innovation',
                description: 'We were among the first to embrace digital technology in Tamil Nadu.',
                items: [
                  'Madurai\'s first Photoshop designer',
                  'Among the earliest to introduce digital cameras in Tamil Nadu',
                  'One of the first to operate SLR systems during digital transformation',
                ],
              },
              {
                era: 'Today',
                title: 'Blending Analog & Digital Mastery',
                description: 'We integrate cutting-edge technology with decades of photographic science.',
                items: [
                  'Advanced digital systems',
                  'AI-assisted workflows',
                  'Lightroom precision editing',
                  'High-resolution camera technology',
                ],
              },
            ].map((section, index) => (
              <motion.div
                key={section.era}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'md:auto-cols-reverse' : ''}`}
              >
                <div className={`order-${index % 2 === 0 ? '1' : '2'}`}>
                  <p className="text-gold font-semibold mb-2 tracking-wider uppercase">{section.era}</p>
                  <h3 className="text-3xl font-display font-bold mb-4">{section.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">{section.description}</p>
                  {section.items.length > 0 && (
                    <ul className="space-y-3">
                      {section.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <CheckCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className={`h-64 bg-gradient-to-br from-gold/20 to-gold/5 rounded-2xl border border-gold/30 flex items-center justify-center order-${index % 2 === 0 ? '2' : '1'}`}>
                  <div className="text-center">
                    <Camera className="w-16 h-16 text-gold/50 mx-auto mb-4" />
                    <p className="text-muted-foreground font-semibold">{section.era}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Strength */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-gold">Our Unique Strength</h2>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">Our strength lies in understanding both analog science and digital innovation.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Technical Mastery', desc: 'Decades of hands-on experience with camera systems, lighting, and composition techniques.' },
              { title: 'Analog Heritage', desc: 'Deep understanding of darkroom principles, exposure control, and chemical processing that inform our digital work.' },
              { title: 'Digital Innovation', desc: 'Advanced workflows combining AI assistance, Lightroom precision editing, and high-resolution technology.' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-primary-foreground/10 backdrop-blur-sm p-6 rounded-xl border border-gold/30 hover:border-gold transition-colors"
              >
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-primary-foreground/90">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-20 bg-cream">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Our Services</h2>
            <div className="decorative-line mx-auto mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Outdoor Photography', desc: 'Professional outdoor shoots with natural light expertise.' },
              { title: 'Corporate Profile Photography', desc: 'Executive portraits, company branding visuals, annual reports, website content.' },
              { title: 'Product Photography', desc: 'High-quality product images for catalogs, e-commerce, and advertising.' },
              { title: 'Event Photography', desc: 'Weddings, corporate events, institutional programs, and all special occasions.' },
              { title: 'Baby Photography', desc: 'Exclusive baby portraits handled with care, patience, and creativity.' },
              { title: 'Scanning Technology', desc: 'Photo restoration, archival scanning, and digital preservation services.' },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="bg-white p-6 rounded-xl border border-border hover:border-gold/50 transition-colors shadow-sm"
              >
                <h3 className="font-display text-xl font-semibold text-primary mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community & Contribution */}
      <section className="py-20 bg-background">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Community & Contribution</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">We believe in giving back to society.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                For over <span className="font-semibold text-primary">20+ years</span>, we have been associated with leading educational institutions such as <span className="font-semibold text-primary">Mahatma and Mahalakshmi institutions</span>. We maintain strong relationships with schools, colleges, and corporate organizations.
              </p>
              <h3 className="text-2xl font-display font-semibold mb-8">Our work contributes to:</h3>
              {[
                'Educational documentation',
                'Institutional branding',
                'Corporate identity building',
                'Community development initiatives',
              ].map((item) => (
                <div key={item} className="flex gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-gold flex-shrink-0 mt-0.5" />
                  <p className="text-lg text-muted-foreground">{item}</p>
                </div>
              ))}
              <p className="text-lg text-muted-foreground leading-relaxed mt-8 italic font-semibold">
                We are not only building a photography business — we are building relationships and supporting community growth.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gold/10 p-8 rounded-2xl border border-gold/20"
            >
              <h3 className="text-2xl font-display font-semibold mb-4 text-primary">Beyond Photography</h3>
              <h4 className="text-xl font-semibold text-primary mb-3">Our Flower Shop</h4>
              <p className="text-muted-foreground leading-relaxed mb-6">
                In addition to photography, we also operate a flower shop providing floral arrangements for:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-gold">•</span> Weddings
                </li>
                <li className="flex gap-2">
                  <span className="text-gold">•</span> Corporate functions
                </li>
                <li className="flex gap-2">
                  <span className="text-gold">•</span> Celebrations
                </li>
                <li className="flex gap-2">
                  <span className="text-gold">•</span> Religious events
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-6">
                Our commitment to beauty and celebration extends beyond photography.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-gold">Why Choose Us</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              '45+ years of experience',
              '15 years of exclusive outdoor specialization',
              'Deep technical knowledge of camera systems',
              'Mastery of lighting and composition',
              'Strong corporate & institutional partnerships',
              'Trusted by generations of families',
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="bg-primary-foreground/10 backdrop-blur-sm p-6 rounded-xl border border-gold/30 hover:border-gold transition-colors text-center"
              >
                <CheckCircle className="w-8 h-8 text-gold mx-auto mb-3" />
                <p className="font-semibold text-lg">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact section */}
      <ContactSection />
    </Layout>
  );
};

export default About;
