
import Hero from "./components/Hero";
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

export default function Home() {
  return (
    <main className="home-page">
      <Hero />
      <WhyChooseSection />
      <HiringPartners />
      <ProgrammesSection />
      <CareerSupportSection />
      <StudentOutcomes />
      <TestimonialsSection />
      <ProgramReviewsSection />
      <UpcomingEvents />
      <CareerResources/>
      <ContactSection/>
      <FAQSection/>
      <Footer/>
    </main>
  );
}
