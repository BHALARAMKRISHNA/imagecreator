import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/home/HeroSection';
import { FeaturedServices } from '@/components/home/FeaturedServices';
import { ServicesSection } from '@/components/home/ServicesSection';
import { GallerySection } from '@/components/home/GallerySection';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { HappeningsSection } from '@/components/home/HappeningsSection';
import { ContactSection } from '@/components/home/ContactSection';
import { WelcomePopup } from '@/components/home/WelcomePopup';

const Index = () => {
  return (
    <Layout>
      <WelcomePopup />
      <HeroSection />
      <FeaturedServices />
      <ServicesSection />
      <GallerySection />
      <WhyChooseUs />
      <HappeningsSection />
      <ContactSection />
    </Layout>
  );
};

export default Index;
