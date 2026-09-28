import { Toaster as Sonner } from "@/components/ui/sonner";
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";

// Páginas secundárias ficam fora do bundle da home
const TrabalheConosco = lazy(() => import("./pages/TrabalheConosco"));
const NotFound = lazy(() => import("./pages/NotFound"));

// O Router fica em main.tsx (navegador) e entry-server.tsx (pré-renderização)
const App = () => (
  <>
    <Sonner />
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/trabalhe-conosco" element={<TrabalheConosco />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </>
);

export default App;
