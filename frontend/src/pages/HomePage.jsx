import SeoHead from '../components/common/SeoHead';
import HeroSection from '../components/home/HeroSection';
import FeatureStrip from '../components/home/FeatureStrip';
import CoreServicesSection from '../components/home/CoreServicesSection';
import GlobalVisionSection from '../components/home/GlobalVisionSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import ProcessSection from '../components/home/ProcessSection';
import WhoWeServeSection from '../components/home/WhoWeServeSection';
import WarehouseSpotlightSection from '../components/home/WarehouseSpotlightSection';
import PartnersPreviewSection from '../components/home/PartnersPreviewSection';
import CtaBannerSection from '../components/home/CtaBannerSection';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';

const HomePage = () => {
  const { pick } = useLanguage();
  const { content } = useSiteData();
  const seo = content.seo_pages?.home || {};

  return (
    <>
      <SeoHead
        title={pick(
          seo.title,
          'HELP AND HAPPINESS | China Warehousing & Global Logistics in Shanghai'
        )}
        description={pick(
          seo.description,
          'Your Gateway to China Warehousing & Global Logistics. Own warehouse in Songjiang, Shanghai offering China warehouse services, transit warehouse, cargo consolidation, and distribution.'
        )}
        keywords={seo.keywords || ''}
        image={content.home?.heroImage || '/images/hero-logistics.jpg'}
      />

      <HeroSection />
      <FeatureStrip />
      <CoreServicesSection />
      <GlobalVisionSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <WhoWeServeSection />
      <WarehouseSpotlightSection />
      <PartnersPreviewSection />
      <CtaBannerSection />
    </>
  );
};

export default HomePage;
