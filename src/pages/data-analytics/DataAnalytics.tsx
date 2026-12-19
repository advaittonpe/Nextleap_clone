
import HeroSection from "./components/HeroSection";
import JobReadySection from "./components/JobReadySection";
import WhoIsThisFor from "./components/WhoIsThisFor";
import SkillsSection from "./components/SkillsSection";
import StickyCourseBar from "./components/StickyCourseBar";
import LearningOutcomes from "./components/LearningOutcomes";
import CurriculumSection from "./components/CurriculumSection";
import IndustryProjects from "./components/IndustryProjects";
import CertificationSection from "./components/CertificationSection";
import LearningExperience from "./components/LearningExperience";
import CareerSupport from "./components/CareerSupport";
import Testimonials from "./components/Testimonials";
import WhatsAppReviews from "./components/WhatsAppReviews";
import ProgrammeFees from "./components/ProgrammeFees";
import FAQSection from "./components/FAQSection";
import Footer from "../home/components/Footer";
import "./DataAnalytics.css";

export default function DataAnalytics() {
  return (
    <main className="data-analytics-page">
        <HeroSection />
        <JobReadySection />
        <WhoIsThisFor />
        <SkillsSection />
        <LearningOutcomes />
        <CurriculumSection />
        <IndustryProjects />
        <CertificationSection />
        <LearningExperience />
        <CareerSupport />
        <Testimonials />
        <WhatsAppReviews />
        <ProgrammeFees />
        <FAQSection />
        <Footer />
        <StickyCourseBar />
        
    </main>
  );
}
