import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { UserProvider, useUser } from "@/contexts/UserContext";
import Navbar from "./components/Navbar";
import Seo from "./components/Seo";
import Footer from "./components/Footer";
import WinterTheme from "./components/WinterTheme";
import Index from "./pages/Index";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Tools from "./pages/Tools";
import Practice from "./pages/Practice";
import ListeningTest from "./pages/ListeningTest";
import ListeningTest2 from "./pages/ListeningTest2";
import ReadingTest from "./pages/ReadingTest";
import ReadingTest2 from "./pages/ReadingTest2";
import ReadingTest3 from "./pages/ReadingTest3";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Vocabulary from "./pages/Vocabulary";
import Grammar from "./pages/Grammar";

import SpeakingGenerator from "./pages/SpeakingGenerator";
import ModelAnswers from "./pages/ModelAnswers";
import DailyChallenge from "./pages/DailyChallenge";
import Shop from "./pages/Shop";
import { startCoinSync } from "./lib/coins";
import MistakeAnalysis from "./pages/MistakeAnalysis";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import AdminPanel from "./pages/AdminPanel";
import Setup from "./pages/Setup";
import { RequireAuth } from "./pages/TestingMode";
import ListeningTest3 from "./pages/ListeningTest3";
import ListeningTest4 from "./pages/ListeningTest4";
import ReadingTest4 from "./pages/ReadingTest4";

import ListeningTest5 from "./pages/ListeningTest5";
import ListeningTest6 from "./pages/ListeningTest6";
import ListeningTest7 from "./pages/ListeningTest7";
import ListeningTest8 from "./pages/ListeningTest8";
import ListeningTest9 from "./pages/ListeningTest9";
import ReadingTest5 from "./pages/ReadingTest5";
import ReadingTest6 from "./pages/ReadingTest6";
import ReadingTest7 from "./pages/ReadingTest7";
import ReadingTest8 from "./pages/ReadingTest8";
import RealExamSpeaking from "./pages/RealExamSpeaking";
import FullMock from "./pages/FullMock";
import ListeningTest10 from "./pages/ListeningTest10";
import ReadingTest9 from "./pages/ReadingTest9";
import MaterialViewer from "./pages/MaterialViewer";

const queryClient = new QueryClient();

const HIDE_CHROME_ROUTES = ["/listening-test", "/listening-test-2", "/listening-test-3", "/listening-test-4", "/listening-test-5", "/listening-test-6", "/listening-test-7", "/listening-test-8", "/listening-test-9", "/reading-test", "/reading-test-2", "/reading-test-3", "/reading-test-4", "/reading-test-5", "/reading-test-6", "/reading-test-7", "/reading-test-8", "/mock", "/mock/test-1"];

const RequireAdmin = ({ children }: { children: React.ReactNode }) => {
  const { user } = useUser();
  if (!user || user.role !== "admin") return <Navigate to="/" replace />;
  return <>{children}</>;
};

const AppLayout = () => {
  useEffect(() => startCoinSync(), []);
  const location = useLocation();
  const navigate = useNavigate();

  const isExamRoute =
    HIDE_CHROME_ROUTES.includes(location.pathname) ||
    ["/listening-test-10", "/reading-test-9"].includes(location.pathname) ||
    location.pathname.startsWith("/materials/");
  const isAuthPage = location.pathname === "/login" || location.pathname === "/setup";
  const hideChrome = isExamRoute || isAuthPage;

  // Remember the real previous non-exam page so "Back to Previous Page" works reliably
  // even after submitting inside iframes or refreshing.
  useEffect(() => {
    if (!isExamRoute && !isAuthPage) {
      try {
        sessionStorage.setItem("ielts-prev-page", location.pathname + location.search);
      } catch {
        // ignore storage errors
      }
    }
  }, [isExamRoute, isAuthPage, location.pathname, location.search]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type === "IELTS_TEST_BACK") {
        let target = "/practice";
        try {
          const prev = sessionStorage.getItem("ielts-prev-page");
          if (prev && prev.startsWith("/") && prev !== location.pathname) {
            target = prev;
          }
        } catch {
          // fallback to /practice
        }
        navigate(target);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [navigate, location.pathname]);

  return (
    <>
      <Seo />
      <WinterTheme disabled={isExamRoute} />
      {!hideChrome && <Navbar />}
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/capabilities" element={<Pricing />} />
        <Route path="/pricing" element={<Navigate to="/capabilities" replace />} />
        <Route path="/practice" element={<Practice />} />

        {/* Free preview tests (1 Reading + 1 Listening) */}
        <Route path="/reading-test" element={<ReadingTest />} />
        <Route path="/listening-test" element={<ListeningTest />} />

        {/* Auth routes */}
        <Route path="/setup" element={<Setup />} />
        <Route path="/login" element={<Login />} />

        {/* Protected routes — authorized users only */}
        <Route path="*" element={
          <RequireAuth>
            <Routes>
              <Route path="/tools" element={<Tools />} />
              <Route path="/listening-test-2" element={<ListeningTest2 />} />
              <Route path="/reading-test-2" element={<ReadingTest2 />} />
              <Route path="/reading-test-3" element={<ReadingTest3 />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/vocabulary" element={<Vocabulary />} />
              <Route path="/grammar" element={<Grammar />} />
              <Route path="/speaking-generator" element={<SpeakingGenerator />} />
              <Route path="/model-answers" element={<ModelAnswers />} />
              <Route path="/daily-challenge" element={<DailyChallenge />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/leaderboard" element={<Navigate to="/shop" replace />} />
              <Route path="/mistake-analysis" element={<MistakeAnalysis />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/listening-test-3" element={<ListeningTest3 />} />
              <Route path="/listening-test-4" element={<ListeningTest4 />} />
              <Route path="/listening-test-5" element={<ListeningTest5 />} />
              <Route path="/listening-test-6" element={<ListeningTest6 />} />
              <Route path="/listening-test-7" element={<ListeningTest7 />} />
              <Route path="/listening-test-8" element={<ListeningTest8 />} />
              <Route path="/listening-test-9" element={<ListeningTest9 />} />
              <Route path="/reading-test-4" element={<ReadingTest4 />} />
              <Route path="/reading-test-5" element={<ReadingTest5 />} />
              <Route path="/reading-test-6" element={<ReadingTest6 />} />
              <Route path="/reading-test-7" element={<ReadingTest7 />} />
              <Route path="/reading-test-8" element={<ReadingTest8 />} />
              <Route path="/reading-test-9" element={<ReadingTest9 />} />
              <Route path="/listening-test-10" element={<ListeningTest10 />} />
              <Route path="/speaking-mock" element={<RealExamSpeaking />} />
              <Route path="/real-exam-speaking" element={<RealExamSpeaking />} />
              <Route path="/mock" element={<FullMock />} />
              <Route path="/mock/test-1" element={<FullMock />} />
              <Route path="/materials/:id" element={<MaterialViewer />} />
              <Route path="/admin" element={<RequireAdmin><AdminPanel /></RequireAdmin>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </RequireAuth>
        } />
      </Routes>
      {!hideChrome && <Footer />}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <LanguageProvider>
        <UserProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <AppLayout />
            </BrowserRouter>
          </TooltipProvider>
        </UserProvider>
      </LanguageProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
