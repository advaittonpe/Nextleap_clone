import HeroSection from "./components/HeroSection";
import JobReadySection from "./components/JobReadySection";
import CourseStatsSection from "./components/CourseStatsSection";
import WhoIsThisFor from "./components/WhoIsThisFor";
import SkillsSection from "./components/SkillsSection";
import CurriculumSection from "./components/CurriculumSection";
import PortfolioSection from "./components/PortfolioSection";
import AssessmentSection from "./components/AssessmentSection";
import CertificationSection from "./components/CertificationSection";
import LearningExperienceSection from "./components/LearningExperienceSection";
import CareerSupportSection from "./components/CareerSupportSection";
import Testimonials from "../data-science/components/Testimonials";
import WhatsAppReviews from "../data-analytics/components/WhatsAppReviews";
import ProgrammeFeesSection from "./components/ProgrammeFeesSection";
import Footer from "../home/components/Footer";
import FAQSection from "./components/FAQSection";


export default function InvestmentBanking() {
  return (
    <>
      <HeroSection />
      <JobReadySection />
      <CourseStatsSection />
      <WhoIsThisFor />
      <SkillsSection />
      <CurriculumSection />
      <PortfolioSection />
      <AssessmentSection />
      <CertificationSection />
      <LearningExperienceSection />
      <CareerSupportSection />
      <Testimonials />
      <WhatsAppReviews />
      <ProgrammeFeesSection />
      <FAQSection />
      <Footer />
      
    </>
  );
}