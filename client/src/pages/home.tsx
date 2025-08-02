import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ChiefMentorSection from "@/components/chief-mentor-section";
import JourneyTimeline from "@/components/journey-timeline";
import BenefitsSection from "@/components/benefits-section";
import ContactForm from "@/components/contact-form";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ChiefMentorSection />
      <JourneyTimeline />
      <BenefitsSection />
      <ContactForm />
      <Footer />
    </div>
  );
}
