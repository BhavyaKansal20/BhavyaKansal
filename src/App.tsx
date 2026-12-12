import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  ScrollRestoration,
} from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Suspense, lazy, useEffect, useState } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import MobileFAB from "@/components/MobileFAB";
import Preloader from "@/components/Preloader";

const CommandPalette = lazy(() => import("@/components/CommandPalette"));

const queryClient = new QueryClient();
const isVercelHost =
  typeof window !== "undefined" && /\.vercel\.app$/i.test(window.location.hostname);

const RootLayout = () => {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
      <Suspense fallback={null}>
        <CommandPalette />
      </Suspense>
      <MobileFAB />
    </>
  );
};

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <Index /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

const App = () => {
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const ua = navigator.userAgent || "";
    const isIOS = /iPhone|iPad|iPod/.test(ua);

    if (isIOS) {
      document.body.classList.add("ios-safe");
    }

    return () => {
      document.body.classList.remove("ios-safe");
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {showPreloader && (
          <Preloader
            onDone={() => setShowPreloader(false)}
            enterDurationMs={260}
            exitAfterMs={380}
            exitDurationMs={240}
          />
        )}
        <Toaster />
        <Sonner />
        <RouterProvider router={router} />
        {isVercelHost && <Analytics />}
        {isVercelHost && <SpeedInsights />}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
