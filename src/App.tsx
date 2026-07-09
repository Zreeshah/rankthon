import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "@/components/ThemeProvider";
import ScrollToHash from "./components/ScrollToHash";

// Eager-load homepage for LCP
import Index from "./pages/Index";

// Lazy-load all other routes
const Services = lazy(() => import("./pages/Services"));
const LocalCitations = lazy(() => import("./pages/LocalCitations"));
const GMBOptimization = lazy(() => import("./pages/GMBOptimization"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const LawFirmCaseStudy = lazy(() => import("./pages/LawFirmCaseStudy"));
const TherapistCaseStudy = lazy(() => import("./pages/TherapistCaseStudy"));
const EternalWigsCaseStudy = lazy(() => import("./pages/EternalWigsCaseStudy"));
const RoomzzzCaseStudy = lazy(() => import("./pages/RoomzzzCaseStudy"));
const BlacksheepCaseStudy = lazy(() => import("./pages/BlacksheepCaseStudy"));
const CustomDesignBoxesCaseStudy = lazy(() => import("./pages/CustomDesignBoxesCaseStudy"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
  </div>
);

const App = () => (
  <HelmetProvider>
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToHash />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/local-citations" element={<LocalCitations />} />
              <Route path="/services/gmb-optimization" element={<GMBOptimization />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/case-studies/law-firm-seo" element={<LawFirmCaseStudy />} />
              <Route path="/case-studies/therapist" element={<TherapistCaseStudy />} />
              <Route path="/case-studies/eternal-wigs" element={<EternalWigsCaseStudy />} />
              <Route path="/case-studies/roomzzz" element={<RoomzzzCaseStudy />} />
              <Route path="/case-studies/blacksheep" element={<BlacksheepCaseStudy />} />
              <Route path="/case-studies/custom-design-boxes" element={<CustomDesignBoxesCaseStudy />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </HelmetProvider>
);

export default App;
