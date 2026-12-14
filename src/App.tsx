import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/header/Header";
import Home from "./pages/home/Home";
import DataAnalytics from "./pages/data-analytics/DataAnalytics";
import DataScience from "./pages/data-science/DataScience";
import GenerativeAI from "./pages/GenerativeAI/GenerativeAI";
import AgenticAI from "./pages/agentic-ai/AgenticAI";
import CyberSecurity from "./pages/cyber-security/CyberSecurity";
function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Navigate to="/uk" replace />} />
        <Route path="/uk" element={<Home />} />
        <Route path="/uk/data-analytics" element={<DataAnalytics />} />
        <Route path="/uk/data-science" element={<DataScience />} />
        <Route path="/uk/generative-ai" element={<GenerativeAI />} />
        <Route path="/uk/agentic-ai" element={<AgenticAI />} />
        <Route path="/uk/cyber-security" element={<CyberSecurity />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;