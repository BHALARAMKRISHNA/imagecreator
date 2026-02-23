import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import BabyPortraits from "./pages/BabyPhotoshoot";
import WeddingPhotography from "./pages/WeddingPhotography";
import OutdoorPhotography from "./pages/OutdoorPhotography";
import CandidPhotography from "./pages/CandidPhotography";
import Scanning from "./pages/Scanning";
import Gallery from "./pages/Gallery";
import CategoryGallery from "./pages/CategoryGallery";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/wedding-photography" element={<WeddingPhotography />} />
          <Route path="/outdoor-photography" element={<OutdoorPhotography />} />
          <Route path="/candid-photography" element={<CandidPhotography />} />
          <Route path="/baby-portraits" element={<BabyPortraits />} />
          <Route path="/scanning" element={<Scanning />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/gallery/:category" element={<CategoryGallery />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
