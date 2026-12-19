import HeroSection from "./components/HeroSection";
import JobReadySection from "./components/JobReadySection";
import StatsSection from "./components/StatsSection";
import WhoIsThisFor from "./components/WhoIsThisFor";
import SkillsSection from "./components/SkillsSection";
import CurriculumSection from "./components/CurriculumSection";
import CapstoneProjects from "./components/CapstoneProjects";
import CertificationSection from "./components/CertificationSection";
import LearningExperience from "./components/LearningExperience";
import CareerSupportSection from "./components/CareerSupportSection";
import Testimonials from "../data-science/components/Testimonials";
import WhatsAppReviews from "../data-analytics/components/WhatsAppReviews";
import ProgrammeFees from "./components/ProgrammeFees";
import FAQSection from "./components/FAQSection";
import Footer from "../home/components/Footer";

export default function SupplyChainLogistics() {
  return (
    <>
      <HeroSection />
      <JobReadySection />
        <StatsSection />
        <WhoIsThisFor />
        <SkillsSection />
        <CurriculumSection />
        <CapstoneProjects />
        <CertificationSection />
        <LearningExperience />
        <CareerSupportSection />
        <Testimonials />
        <WhatsAppReviews />
        <ProgrammeFees />
        <FAQSection />
        <Footer />

    </>
  );
}