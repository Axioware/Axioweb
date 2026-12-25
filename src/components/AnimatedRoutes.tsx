import { useEffect, useRef, lazy, type ComponentType } from "react";
import { Routes, Route, useLocation, Navigate, matchPath } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import PageTransition from "./PageTransition";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import { solutions } from "@/data/navigation";
import { readAnalyticsConsent, trackAnalyticsEvent } from "@/lib/analytics";

async function routePage<Props>(
  paths: string[],
  load: () => Promise<{ default: ComponentType<Props> }>,
) {
  if (import.meta.env.SSR || paths.some((path) => matchPath(path, window.location.pathname))) {
    return (await load()).default;
  }
  return lazy(load);
}

const serviceTemplatePaths = [
  "/services/ai-receptionist",
  "/services/ai-lead-generation",
  "/services/linkedin-bdr",
  "/services/automated-follow-ups",
  "/services/outbound-ai-calling",
  "/services/whatsapp-and-chat-agents",
  "/services/crm-and-workflow-setup",
];

const [
  About, Contact, Services, Blog, BlogArticle, VoiceAgentsService, ChatbotsService,
  GenericService, ServicePage, PrivacyPolicy, TermsOfService, Careers, CaseStudies,
  CaseStudyDetail, IndustrySolutionPage, CustomAiSolutions, ChiropractorClinics,
  BookDemo, FollowUpsAndReminders, HowItWorks, ReceptionistFAQ, ChiropractorFeatures, DentalAgent,
] = await Promise.all([
  routePage(["/about"], () => import("@/pages/About")),
  routePage(["/contact"], () => import("@/pages/Contact")),
  routePage(["/services"], () => import("@/pages/Services")),
  routePage(["/blog"], () => import("@/pages/Blog")),
  routePage(["/blog/:id"], () => import("@/pages/BlogArticle")),
  routePage(["/services/voice-agents"], () => import("@/pages/services/VoiceAgents")),
  routePage(["/services/chatbots"], () => import("@/pages/services/Chatbots")),
  routePage(["/services/machine-learning", "/services/web-development", "/services/app-development"], () => import("@/pages/services/GenericService")),
  routePage(serviceTemplatePaths, () => import("@/pages/services/ServicePageTemplate").then(({ ServicePage }) => ({ default: ServicePage }))),
  routePage(["/privacy"], () => import("@/pages/PrivacyPolicy")),
  routePage(["/terms"], () => import("@/pages/TermsOfService")),
  routePage(["/careers"], () => import("@/pages/Careers")),
  routePage(["/case-studies", "/portfolio"], () => import("@/pages/CaseStudies")),
  routePage(["/case-studies/:slug"], () => import("@/pages/CaseStudyDetail")),
  routePage([solutions.dentists.href, ...solutions.dentists.aliases, solutions.spas.href], () => import("@/pages/IndustrySolutionPage")),
  routePage([solutions.customAi.href, ...solutions.customAi.aliases], () => import("@/pages/CustomAiSolutions")),
  routePage([solutions.chiropractors.href], () => import("@/pages/ChiropractorClinics")),
  routePage(["/book-demo"], () => import("@/pages/BookDemo")),
  routePage(["/follow-ups-and-reminders"], () => import("@/pages/FollowUpsAndReminders")),
  routePage(["/how-it-works"], () => import("@/pages/HowItWorks")),
  routePage(["/faq"], () => import("@/pages/ChiropractorInfoPages").then(({ ReceptionistFAQ }) => ({ default: ReceptionistFAQ }))),
  routePage(["/features"], () => import("@/pages/ChiropractorInfoPages").then(({ ChiropractorFeatures }) => ({ default: ChiropractorFeatures }))),
  routePage(["/dental-agent"], () => import("@/pages/DentalAgent")),
]);

export default function AnimatedRoutes() {
  const location = useLocation();
  const previousPageLocation = useRef<string | null>(null);

  // Instant scroll to top on route change (works on mobile too)
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      return;
    }

    const targetId = location.hash.slice(1);
    const observer = new MutationObserver(() => {
      const target = document.getElementById(targetId);
      if (!target) return;

      target.scrollIntoView({ block: "start" });
      observer.disconnect();
    });
    const target = document.getElementById(targetId);

    if (target) target.scrollIntoView({ block: "start" });
    else observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const pagePath = `${location.pathname}${location.search}`;
    const pageLocation = `${window.location.origin}${pagePath}`;
    const frame = window.requestAnimationFrame(() => {
      trackAnalyticsEvent("page_view", {
        page_title: document.title,
        page_location: pageLocation,
        page_path: pagePath,
        page_referrer: previousPageLocation.current ?? document.referrer,
      });
      previousPageLocation.current = pageLocation;
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleBookingClick = (event: MouseEvent) => {
      if (!readAnalyticsConsent()?.analytics) return;
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const destination = new URL(anchor.href, window.location.origin);
      if (!["/book-demo", "/book-consultation"].includes(destination.pathname.replace(/\/$/, ""))) return;

      trackAnalyticsEvent("booking_click", {
        page_path: window.location.pathname,
        link_url: `${destination.pathname}${destination.search}`,
      });
    };

    document.addEventListener("click", handleBookingClick, true);
    return () => document.removeEventListener("click", handleBookingClick, true);
  }, []);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Index />
            </PageTransition>
          }
        />
        <Route path="/features" element={<PageTransition><ChiropractorFeatures /></PageTransition>} />
        <Route path="/how-it-works" element={<PageTransition><HowItWorks /></PageTransition>} />
        <Route path="/follow-ups-and-reminders" element={<PageTransition><FollowUpsAndReminders /></PageTransition>} />
        <Route path="/faq" element={<PageTransition><ReceptionistFAQ /></PageTransition>} />
        <Route path="/book-consultation" element={<Navigate to={`/book-demo/${location.search}${location.hash}`} replace />} />
        <Route path="/book-demo" element={<PageTransition><BookDemo /></PageTransition>} />
        <Route
          path="/about"
          element={
            <PageTransition>
              <About />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <Contact />
            </PageTransition>
          }
        />
        {["/case-studies", "/portfolio"].map((href) => (
          <Route key={href} path={href} element={<PageTransition><CaseStudies /></PageTransition>} />
        ))}
        <Route
          path="/case-studies/:slug"
          element={
            <PageTransition>
              <CaseStudyDetail />
            </PageTransition>
          }
        />
        <Route
          path="/blog"
          element={
            <PageTransition>
              <Blog />
            </PageTransition>
          }
        />
        <Route
          path="/blog/:id"
          element={
            <PageTransition>
              <BlogArticle />
            </PageTransition>
          }
        />
        <Route
          path="/services"
          element={
            <PageTransition>
              <Services />
            </PageTransition>
          }
        />
        {[solutions.dentists.href, ...solutions.dentists.aliases].map((href) => (
          <Route key={href} path={href} element={<PageTransition><IndustrySolutionPage industry="dentists" /></PageTransition>} />
        ))}
        <Route path={solutions.chiropractors.href} element={<PageTransition><ChiropractorClinics /></PageTransition>} />
        <Route path={solutions.spas.href} element={<PageTransition><IndustrySolutionPage industry="spas" /></PageTransition>} />
        {[solutions.customAi.href, ...solutions.customAi.aliases].map((href) => (
          <Route key={href} path={href} element={<PageTransition><CustomAiSolutions /></PageTransition>} />
        ))}
        {serviceTemplatePaths.map((path) => (
          <Route key={path} path={path} element={<PageTransition><ServicePage slug={path.split("/").pop()!} /></PageTransition>} />
        ))}
        <Route
          path="/services/voice-agents"
          element={
            <PageTransition>
              <VoiceAgentsService />
            </PageTransition>
          }
        />
        <Route
          path="/services/chatbots"
          element={
            <PageTransition>
              <ChatbotsService />
            </PageTransition>
          }
        />
        <Route
          path="/dental-agent"
          element={
            <PageTransition>
              <DentalAgent />
            </PageTransition>
          }
        />
        <Route
          path="/privacy"
          element={
            <PageTransition>
              <PrivacyPolicy />
            </PageTransition>
          }
        />
        <Route
          path="/terms"
          element={
            <PageTransition>
              <TermsOfService />
            </PageTransition>
          }
        />
        <Route
          path="/careers"
          element={
            <PageTransition>
              <Careers />
            </PageTransition>
          }
        />
        <Route
          path="/services/:slug"
          element={
            <PageTransition>
              <GenericService />
            </PageTransition>
          }
        />
        <Route
          path="*"
          element={
            <PageTransition>
              <NotFound />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}
