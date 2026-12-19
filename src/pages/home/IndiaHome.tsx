
import IndiaHero from "./components/IndiaHero";
import WhyChooseSection from "./components/WhyChooseSection";
import HiringPartners from "./components/HiringPartners";
import ProgrammesSection from "./components/ProgrammesSection";
import CareerSupportSection from "./components/CareerSupportSection";
import StudentOutcomes from "./components/StudentOutcomes";
import TestimonialsSection from "./components/TestimonialsSection";
import ProgramReviewsSection from "./components/ProgramReviewsSection";
import UpcomingEvents from "./components/UpcomingEvents";
import CareerResources from "./components/CareerResources";
import ContactSection from "./components/ContactSection";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";
import "./Home.css";

export default function IndiaHome() {
  return (
    <main className="home-page">
      <IndiaHero />
      <WhyChooseSection />
      <HiringPartners />
      <ProgrammesSection />
      <CareerSupportSection />
      <StudentOutcomes />
      <TestimonialsSection />
      <ProgramReviewsSection />
      <UpcomingEvents />
      <CareerResources />
      <ContactSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
