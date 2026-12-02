import { BrowserRouter, Route, Routes } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "./pages/Home";

// When the project pages are ready, load them lazily so each one gets its own
// chunk instead of growing the initial bundle:
//
// import { lazy, Suspense } from "react";
// const Gizmo = lazy(() => import("./pages/Gizmo"));
// const Vera = lazy(() => import("./pages/Vera"));
// const GizmoConso = lazy(() => import("./pages/GizmoConso"));
//
// ...and wrap <Routes> in <Suspense fallback={null}>.

function App() {
  return (
    <TooltipProvider delayDuration={300}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* <Route path="/gizmo" element={<Gizmo />} />
        <Route path="/vera" element={<Vera />} />
        <Route path="/gizmo-conso" element={<GizmoConso />} /> */}
      </Routes>
    </BrowserRouter>
    </TooltipProvider>
  );
}

export default App;
