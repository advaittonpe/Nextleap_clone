
import HeroSection from "./components/HeroSection.tsx";
import JobReadySection from "./components/JobReadySection.tsx";
import WhoIsThisFor from "./components/WhoIsThisFor.tsx";
import SkillsSection from "./components/SkillsSection.tsx";
import ToolsSection from "./components/ToolsSection.tsx";
import CurriculumSection from "./components/CurriculumSection.tsx";
import IndustryProjects from "./components/IndustryProjects";
import CertificationSection from "./components/CertificationSection";
import LearningExperience from "./components/LearningExperience.tsx";
import CareerSuccess from "./components/CareerSuccess";
import Testimonials from "./components/Testimonials";
import WhatsAppReviews from "./components/WhatsAppReviews";
import ProgrammeFees from "./components/ProgrammeFees";
import FAQSection from "./components/FAQSection";
import Footer from "../home/components/Footer";
export default function DataScience() {
  return (
    <main className="data-science-page">
      <HeroSection />
        <JobReadySection />
        <WhoIsThisFor />
        <SkillsSection />
        <ToolsSection />
        <CurriculumSection />
        <IndustryProjects />
        <CertificationSection />
        <LearningExperience />
        <CareerSuccess />
        <Testimonials />
        <WhatsAppReviews />
        <ProgrammeFees />
        <FAQSection/>
        <Footer />
    </main>
  );
}
