import { BrowserRouter, Routes, Route } from "react-router";
import { MotionConfig } from "motion/react";
import { HomePage } from "./components/HomePage";
import { AboutPage } from "./components/AboutPage";
import { ComingSoon } from "./components/ComingSoon";
import { CurriculumPage } from "./components/CurriculumPage";
import { MasterclassPage } from "./components/MasterclassPage";
import { LegalPage } from "./components/LegalPage";
import { BlogPage } from "./components/BlogPage";
import { ArticlePage } from "./components/ArticlePage";
import { ScrollProgress } from "./components/motion-helpers";
import { WhatsAppButton } from "./components/WhatsAppButton";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollProgress />
        <WhatsAppButton />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/curriculum" element={<CurriculumPage />} />
          <Route path="/masterclass" element={<MasterclassPage />} />
          <Route path="/privacy" element={<LegalPage type="privacy" />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />
          <Route path="/cookies" element={<LegalPage type="cookies" />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<ArticlePage />} />
          <Route
            path="/services"
            element={
              <ComingSoon
                title="Services"
                description="Our full suite of design, consultation, and product services is on the way. Check back soon."
              />
            }
          />
          <Route
            path="/courses"
            element={
              <ComingSoon
                title="Courses"
                description="Self-paced Product Design courses are on the way. Join the mentorship in the meantime to start learning 1-on-1."
              />
            }
          />
          <Route
            path="/talent-hub"
            element={
              <ComingSoon
                title="Talent Hub"
                description="A space to connect designers with startups and founders. We're building it — check back soon."
              />
            }
          />
          <Route
            path="/resources"
            element={
              <ComingSoon
                title="Resources"
                description="Guides, templates, and design resources are coming soon to help you build with confidence."
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
