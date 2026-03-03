import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "@/components/ThemeProvider";
import Index from "./pages/Index";
import Services from "./pages/Services";
import LocalCitations from "./pages/LocalCitations";
import GMBOptimization from "./pages/GMBOptimization";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CaseStudies from "./pages/CaseStudies";

import MarfourCaseStudy from "./pages/MarfourCaseStudy";
import TherapistCaseStudy from "./pages/TherapistCaseStudy";
import EternalWigsCaseStudy from "./pages/EternalWigsCaseStudy";
import RoomzzzCaseStudy from "./pages/RoomzzzCaseStudy";
import BlacksheepCaseStudy from "./pages/BlacksheepCaseStudy";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import NotFound from "./pages/NotFound";
import ScrollToHash from "./components/ScrollToHash";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToHash />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/local-citations" element={<LocalCitations />} />
            <Route path="/services/gmb-optimization" element={<GMBOptimization />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/case-studies/marfour" element={<MarfourCaseStudy />} />
            <Route path="/case-studies/therapist" element={<TherapistCaseStudy />} />
            <Route path="/case-studies/eternal-wigs" element={<EternalWigsCaseStudy />} />
            <Route path="/case-studies/roomzzz" element={<RoomzzzCaseStudy />} />
            <Route path="/case-studies/blacksheep" element={<BlacksheepCaseStudy />} />
            
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </HelmetProvider>
);

export default App;
