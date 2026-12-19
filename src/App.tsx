
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useParams,
} from "react-router-dom";

import Header from "./components/header/Header";

import Home from "./pages/home/Home";
import IndiaHome from "./pages/home/IndiaHome";

import DataAnalytics from "./pages/data-analytics/DataAnalytics";
import DataScience from "./pages/data-science/DataScience";
import GenerativeAI from "./pages/GenerativeAI/GenerativeAI";
import AgenticAI from "./pages/agentic-ai/AgenticAI";
import CyberSecurity from "./pages/cyber-security/CyberSecurity";
import InvestmentBanking from "./pages/investment-banking/InvestmentBanking";
import SupplyChainLogistics from "./pages/supply-chain-logistics/SupplyChainLogistics";

import ContactUs from "./pages/contact-us/ContactUs";
import AboutUs from "./pages/about-us/AboutUs";
import Blog from "./pages/blog/Blog";
import BlogDetail from "./pages/blog-detail/BlogDetail";

import DataAnalyticsEbook from "./pages/ebooks/DataAnalyticsEbook";
import Ebooks from "./pages/ebooks/Ebooks";
import CyberSecurityEbook from "./pages/ebooks/CyberSecurityEbook";
import DataScienceEbook from "./pages/ebooks/DataScienceEbook";
import GenerativeAIEbook from "./pages/ebooks/GenerativeAIEbook";

import CareerGuides from "./pages/career-guides/CareerGuides";
import SuccessStories from "./pages/success-stories/SuccessStories";
import FAQ from "./pages/faq/FAQ";
import Accreditations from "./pages/accreditations/Accreditations";
import CareerPaths from "./pages/career-paths/CareerPaths";
import IndustryProjects from "./pages/industry-projects/IndustryProjects";

import Classes1To10 from "./pages/india/Classes1To10";

import LanguageCourses from "./pages/languages/LanguageCourses";
import EnglishCourse from "./pages/languages/EnglishCourse";
import FrenchCourse from "./pages/languages/FrenchCourse";
import GermanCourse from "./pages/languages/GermanCourse";

import Enroll from "./pages/enroll/Enroll";

// Admin pages
import AdminLogin from "./admin/pages/AdminLogin";
import EnquiryDashboard from "./admin/pages/EnquiryDashboard";
import ProtectedRoute from "./admin/components/ProtectedRoute";

import "./admin/styles/Admin.css";

import { RegionProvider } from "./context/RegionContext";

const supportedRegions = ["uk", "in", "us", "au"];

// ==========================================
// REGIONAL HOMEPAGE
// ==========================================

function RegionalHome() {
  const { region } = useParams();

  if (region?.toLowerCase() === "in") {
    return <IndiaHome />;
  }

  return <Home />;
}

// ==========================================
// REGION LAYOUT
// ==========================================

function RegionLayout() {
  const { region } = useParams();

  if (!region || !supportedRegions.includes(region.toLowerCase())) {
    return <Navigate to="/in" replace />;
  }

  return (
    <RegionProvider region={region.toLowerCase()}>
      <Header />
      <Outlet />
    </RegionProvider>
  );
}

// ==========================================
// MAIN APP
// ==========================================

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* DEFAULT HOMEPAGE */}
        <Route
          path="/"
          element={<Navigate to="/in" replace />}
        />

        {/* STANDALONE ENROLMENT PAGE */}
        <Route
          path="/:region/enroll"
          element={<Enroll />}
        />

        {/* ADMIN LOGIN */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* PROTECTED ADMIN ROUTES */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/admin/enquiries"
            element={<EnquiryDashboard />}
          />
        </Route>

        {/* MAIN WEBSITE ROUTES */}
        <Route path="/:region" element={<RegionLayout />}>

          {/* HOMEPAGE */}
          <Route
            index
            element={<RegionalHome />}
          />

          {/* PROGRAMMES */}
          <Route
            path="data-analytics"
            element={<DataAnalytics />}
          />

          <Route
            path="data-science"
            element={<DataScience />}
          />

          <Route
            path="generative-ai"
            element={<GenerativeAI />}
          />

          <Route
            path="agentic-ai"
            element={<AgenticAI />}
          />

          <Route
            path="cyber-security"
            element={<CyberSecurity />}
          />

          <Route
            path="investment-banking"
            element={<InvestmentBanking />}
          />

          <Route
            path="supply-chain-logistics"
            element={<SupplyChainLogistics />}
          />

          {/* GENERAL PAGES */}
          <Route
            path="contact-us"
            element={<ContactUs />}
          />

          <Route
            path="about-us"
            element={<AboutUs />}
          />

          <Route
            path="blog"
            element={<Blog />}
          />

          <Route
            path="how-to-become-a-data-analyst"
            element={<BlogDetail />}
          />

          {/* EBOOKS */}
          <Route
            path="ebooks/data-analytics"
            element={<DataAnalyticsEbook />}
          />

          <Route
            path="ebooks"
            element={<Ebooks />}
          />

          <Route
            path="ebooks/cyber-security"
            element={<CyberSecurityEbook />}
          />

          <Route
            path="ebooks/data-science"
            element={<DataScienceEbook />}
          />

          <Route
            path="ebooks/generative-ai"
            element={<GenerativeAIEbook />}
          />

          {/* CAREER AND RESOURCES */}
          <Route
            path="career-guides"
            element={<CareerGuides />}
          />

          <Route
            path="success-stories"
            element={<SuccessStories />}
          />

          <Route
            path="faq"
            element={<FAQ />}
          />

          <Route
            path="accreditations"
            element={<Accreditations />}
          />

          <Route
            path="career-paths"
            element={<CareerPaths />}
          />

          <Route
            path="industry-projects"
            element={<IndustryProjects />}
          />

          {/* INDIA PAGES */}
          <Route
            path="india/classes-1-10"
            element={<Classes1To10 />}
          />

          {/* LANGUAGE COURSES */}
          <Route
            path="languages"
            element={<LanguageCourses />}
          />

          <Route
            path="languages/english"
            element={<EnglishCourse />}
          />

          <Route
            path="languages/french"
            element={<FrenchCourse />}
          />

          <Route
            path="languages/german"
            element={<GermanCourse />}
          />

        </Route>

        {/* FALLBACK */}
        <Route
          path="*"
          element={<Navigate to="/in" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
