import HeroSection from "./components/HeroSection";
import JobReadySection from "./components/JobReadySection";
import WhoIsThisFor from "./components/WhoIsThisFor";
import SkillsSection from "./components/SkillsSection";
import ToolsSection from "./components/ToolsSection";
import CurriculumSection from "./components/CurriculumSection";
import IndustryProjects from "./components/IndustryProjects";
import CertificationsSection from "./components/CertificationsSection";
import LearningExperience from "./components/LearningExperience";
import CareerSuccess from "./components/CareerSuccess";
import Testimonials from "../data-science/components/Testimonials";
import WhatsAppReviews from "../data-analytics/components/WhatsAppReviews";
import ProgrammeFees from "./components/ProgrammeFees";
import FAQSection from "./components/FAQSection";
import Footer from "../home/components/Footer";

export default function CyberSecurity() {
  return (
    <>
      <HeroSection />
      <JobReadySection />
      <WhoIsThisFor />
      <SkillsSection />
      <ToolsSection />
     <CurriculumSection />
     <IndustryProjects />
     <CertificationsSection />
     <LearningExperience />
     <CareerSuccess />
     <Testimonials />
     <WhatsAppReviews />
     <ProgrammeFees />
     <FAQSection />
     <Footer />
    </>
  );
}