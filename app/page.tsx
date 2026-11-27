import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FoodCategories from "@/components/FoodCategories";
import FeaturedRestaurants from "@/components/FeaturedRestaurants";
import SpecialOffers from "@/components/SpecialOffers";
import HowItWorks from "@/components/HowItWorks";
import WhyChooseUs from "@/components/WhyChooseUs";
import DeliveryCoverage from "@/components/DeliveryCoverage";
import Testimonials from "@/components/Testimonials";
import AboutSection from "@/components/AboutSection";
import Partnerships from "@/components/Partnerships";
import MobileAppBanner from "@/components/MobileAppBanner";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* 1. Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Navigation Menu */}
      <Navbar />

      {/* 3. Hero Banner & App Download */}
      <HeroSection />

      {/* 4. Popular Food Categories */}
      <FoodCategories />

      {/* 5. Featured Restaurants */}
      <FeaturedRestaurants />

      {/* 6. Special Offers & Promotions */}
      <SpecialOffers />

      {/* 7. How Kuzu Eats Works */}
      <HowItWorks />

      {/* 8. Why Choose Kuzu Eats */}
      <WhyChooseUs />

      {/* 9. Delivery Coverage & Operating Hours */}
      <DeliveryCoverage />

      {/* 10. Customer Testimonials & Achievements */}
      <Testimonials />

      {/* 11. About Kuzu Eats */}
      <AboutSection />

      {/* 12. Restaurant & Rider Partnerships */}
      <Partnerships />

      {/* 13. Mobile App Download Section */}
      <MobileAppBanner />

      {/* 14. Frequently Asked Questions */}
      <FaqSection />

      {/* 15. Contact & Customer Support */}
      <ContactSection />

      {/* 16. Professional Footer */}
      <Footer />
    </main>
  );
}