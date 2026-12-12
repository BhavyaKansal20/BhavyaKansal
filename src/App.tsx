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

const CommandPalette = lazy(() => import("@/components/CommandPalette"));

const queryClient = new QueryClient();

const RootLayout = () => {
  const [paletteMounted, setPaletteMounted] = useState(false);

  useEffect(() => {
    if (paletteMounted) return;

    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteMounted(true);
      }
    };
    const handleOpen = () => setPaletteMounted(true);

    window.addEventListener("keydown", handleKey);
    window.addEventListener("open-command-palette", handleOpen);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("open-command-palette", handleOpen);
    };
  }, [paletteMounted]);

  return (
    <>
      <ScrollRestoration />
      <Outlet />
      {paletteMounted && (
        <Suspense fallback={null}>
          <CommandPalette defaultOpen={true} />
        </Suspense>
      )}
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

const isLocalPreview =
  typeof window !== "undefined" &&
  /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);

const App = () => {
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
        <Toaster />
        <Sonner />
        <RouterProvider router={router} />
        {!isLocalPreview && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
