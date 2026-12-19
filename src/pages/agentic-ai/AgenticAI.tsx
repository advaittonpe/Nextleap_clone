
import HeroSection from "./components/HeroSection";
import JobReadySection from "./components/JobReadySection";
import StatsSection from "./components/StatsSection";
import WhoIsThisFor from "./components/WhoIsThisFor";
import SkillsSection from "./components/SkillsSection";
import ToolsSection from "./components/ToolsSection";
import CurriculumSection from "./components/CurriculumSection";
import IndustryProjects from "./components/IndustryProjects";
import AssessmentSection from "./components/AssessmentSection";
import CertificationSection from "./components/CertificationSection";
import LearningExperienceSection from "./components/LearningExperienceSection";
import CareerSupportSection from "./components/CareerSupportSection";
import Testimonials from "../data-science/components/Testimonials";
import WhatsAppReviews from "../data-analytics/components/WhatsAppReviews";
import ProgrammeFeesSection from "./components/ProgrammeFeesSection";
import FAQSection from "./components/FAQSection";
import Footer from "../home/components/Footer";
export default function AgenticAI() {
  return (
    <>
      <HeroSection />
      <JobReadySection/>
      <StatsSection/>
      <WhoIsThisFor/>
      <SkillsSection/>
      <ToolsSection/>
      <CurriculumSection/>
      <IndustryProjects/>
      <AssessmentSection/>
      <CertificationSection/>
      <LearningExperienceSection/>
      <CareerSupportSection/>
      <Testimonials/>
      <WhatsAppReviews/>
      <ProgrammeFeesSection/>
      <FAQSection/>
      <Footer/>
    </>
  );
}
